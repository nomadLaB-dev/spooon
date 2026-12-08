-- =============================================================================
-- Spooon Schema Refactoring Migration
-- Target DB: PostgreSQL 17 (Supabase)
-- =============================================================================

BEGIN;

-- -----------------------------------------------------------------------------
-- 1. ENUM Type: age_limit_reason (ensure existence before ALTER COLUMN)
-- -----------------------------------------------------------------------------
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'age_limit_reason') THEN
    CREATE TYPE public.age_limit_reason AS ENUM (
      'retirement_age_cap',          -- 定年年齢を上限とする（1号）
      'legal_requirement',           -- 法令による制限（2号）
      'career_formation',            -- 長期勤続によるキャリア形成（3号イ）
      'skill_transfer',              -- 技能・ノウハウの継承（3号ロ）
      'artistic_authenticity',       -- 芸術・芸能分野の表現上の要請
      'senior_employment_promotion'  -- 高年齢者等の雇用促進施策の活用
    );
  END IF;
END$$;

-- -----------------------------------------------------------------------------
-- 2. job_summary_boards / job_summaries
--    - job_summary_boards から job_summary_id を削除（関連するFK・UNIQUE制約含む）
--    - job_summaries テーブルを削除
-- -----------------------------------------------------------------------------
ALTER TABLE public.job_summary_boards
  DROP COLUMN IF EXISTS job_summary_id CASCADE;

DROP TABLE IF EXISTS public.job_summaries CASCADE;

-- -----------------------------------------------------------------------------
-- 3. Drop code column from all tables that have it
--    (companies, divisions, facilities, contact_persons, accounts, job_postings)
-- -----------------------------------------------------------------------------
ALTER TABLE public.companies
  DROP COLUMN IF EXISTS code;

ALTER TABLE public.divisions
  DROP COLUMN IF EXISTS code;

ALTER TABLE public.facilities
  DROP COLUMN IF EXISTS code;

ALTER TABLE public.contact_persons
  DROP COLUMN IF EXISTS code;

ALTER TABLE public.accounts
  DROP COLUMN IF EXISTS code;

ALTER TABLE public.job_postings
  DROP COLUMN IF EXISTS code;

-- -----------------------------------------------------------------------------
-- 4. companies: detach overview columns to company_overview_sections
--    - 既存データがあれば company_overview_sections へ退避したうえでカラム削除
-- -----------------------------------------------------------------------------
INSERT INTO public.company_overview_sections (company_id, title, body, status)
SELECT
  c.id,
  COALESCE(NULLIF(BTRIM(c.overview_title), ''), '会社概要（' || c.name || '）'),
  COALESCE(c.overview_body, ''),
  'published'::public.job_publish_status
FROM public.companies c
WHERE (
    NULLIF(BTRIM(c.overview_title), '') IS NOT NULL
    OR NULLIF(BTRIM(c.overview_body), '') IS NOT NULL
  )
  AND NOT EXISTS (
    SELECT 1
    FROM public.company_overview_sections cos
    WHERE cos.company_id = c.id
  );

ALTER TABLE public.companies
  DROP COLUMN IF EXISTS overview_title,
  DROP COLUMN IF EXISTS overview_body;

CREATE INDEX IF NOT EXISTS idx_company_overview_sections_company_id
  ON public.company_overview_sections(company_id);

-- -----------------------------------------------------------------------------
-- 5. contact_persons
--    - division_id, facility_id, dept_name, facility_name を NULL 可に設定
--    - contact_info_lines を JSONB から TEXT に変更
-- -----------------------------------------------------------------------------
ALTER TABLE public.contact_persons
  ALTER COLUMN division_id DROP NOT NULL,
  ALTER COLUMN facility_id DROP NOT NULL,
  ALTER COLUMN dept_name DROP NOT NULL,
  ALTER COLUMN facility_name DROP NOT NULL;

ALTER TABLE public.contact_persons
  ALTER COLUMN contact_info_lines DROP DEFAULT;

ALTER TABLE public.contact_persons
  ALTER COLUMN contact_info_lines TYPE TEXT
  USING (
    CASE
      WHEN contact_info_lines IS NULL THEN NULL
      WHEN jsonb_typeof(contact_info_lines) = 'array' THEN (
        SELECT COALESCE(string_agg(elem, E'\n'), '')
        FROM jsonb_array_elements_text(contact_info_lines) AS elem
      )
      WHEN jsonb_typeof(contact_info_lines) = 'string' THEN contact_info_lines #>> '{}'
      ELSE contact_info_lines::TEXT
    END
  );

ALTER TABLE public.contact_persons
  ALTER COLUMN contact_info_lines SET DEFAULT '';

-- -----------------------------------------------------------------------------
-- 6. accounts
--    - office_name, facility_name, facility_id を削除
-- -----------------------------------------------------------------------------
DROP INDEX IF EXISTS public.idx_accounts_facility_id;

ALTER TABLE public.accounts
  DROP COLUMN IF EXISTS office_name,
  DROP COLUMN IF EXISTS facility_name,
  DROP COLUMN IF EXISTS facility_id;

-- -----------------------------------------------------------------------------
-- 7. job_postings
--    - photo_name, photo_url を削除
--    - age_limit_reason を TEXT から public.age_limit_reason ENUM に変更
-- -----------------------------------------------------------------------------
ALTER TABLE public.job_postings
  DROP COLUMN IF EXISTS photo_name,
  DROP COLUMN IF EXISTS photo_url;

ALTER TABLE public.job_postings
  ALTER COLUMN age_limit_reason TYPE public.age_limit_reason
  USING NULLIF(BTRIM(age_limit_reason), '')::public.age_limit_reason;

COMMIT;