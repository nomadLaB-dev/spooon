-- =============================================================================
-- 4th Migration: job_summary_boards の紐づけ・更新期限追加 & 制約強化
-- =============================================================================

BEGIN;

-- 1. job_summary_boards に求人ID（job_posting_id）と更新期限（deadline）を追加
ALTER TABLE public.job_summary_boards
  ADD COLUMN job_posting_id UUID NOT NULL REFERENCES public.job_postings(id) ON DELETE CASCADE,
  ADD COLUMN deadline DATE;

ALTER TABLE public.job_summary_boards
  ADD CONSTRAINT uq_job_summary_boards_posting_board UNIQUE (job_posting_id, job_board_id);

CREATE INDEX IF NOT EXISTS idx_job_summary_boards_job_posting_id
  ON public.job_summary_boards(job_posting_id);

-- 2. job_postings の年齢制限デフォルトを 'none' に変更し、制限あり時の理由必須チェックを追加
ALTER TABLE public.job_postings
  ALTER COLUMN age_limit_enabled SET DEFAULT 'none';

ALTER TABLE public.job_postings
  ADD CONSTRAINT chk_job_postings_age_limit_reason
  CHECK (age_limit_enabled = 'none' OR age_limit_reason IS NOT NULL);

-- 3. 金額・年齢の下限 <= 上限チェック制約を追加（どちらも入力されている場合のみ判定）
ALTER TABLE public.job_postings
  ADD CONSTRAINT chk_base_salary_range
    CHECK (base_salary_min IS NULL OR base_salary_max IS NULL OR base_salary_min <= base_salary_max),
  ADD CONSTRAINT chk_treatment_improvement_range
    CHECK (treatment_improvement_min IS NULL OR treatment_improvement_max IS NULL OR treatment_improvement_min <= treatment_improvement_max),
  ADD CONSTRAINT chk_qualification_allowance_range
    CHECK (qualification_allowance_min IS NULL OR qualification_allowance_max IS NULL OR qualification_allowance_min <= qualification_allowance_max),
  ADD CONSTRAINT chk_business_allowance_range
    CHECK (business_allowance_min IS NULL OR business_allowance_max IS NULL OR business_allowance_min <= business_allowance_max),
  ADD CONSTRAINT chk_adjustment_allowance_range
    CHECK (adjustment_allowance_min IS NULL OR adjustment_allowance_max IS NULL OR adjustment_allowance_min <= adjustment_allowance_max),
  ADD CONSTRAINT chk_standby_allowance_range
    CHECK (standby_allowance_min IS NULL OR standby_allowance_max IS NULL OR standby_allowance_min <= standby_allowance_max),
  ADD CONSTRAINT chk_visit_allowance_range
    CHECK (visit_allowance_min IS NULL OR visit_allowance_max IS NULL OR visit_allowance_min <= visit_allowance_max),
  ADD CONSTRAINT chk_night_shift_allowance_range
    CHECK (night_shift_allowance_min IS NULL OR night_shift_allowance_max IS NULL OR night_shift_allowance_min <= night_shift_allowance_max),
  ADD CONSTRAINT chk_bonus_range
    CHECK (bonus_min IS NULL OR bonus_max IS NULL OR bonus_min <= bonus_max),
  ADD CONSTRAINT chk_age_range
    CHECK (age_min IS NULL OR age_max IS NULL OR age_min <= age_max);

COMMIT;