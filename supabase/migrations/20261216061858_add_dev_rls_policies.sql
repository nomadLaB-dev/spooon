-- =============================================================================
-- 5th Migration: 開発用の仮RLSポリシー（Auth実装時に本番用へ差し替え）
-- =============================================================================

BEGIN;

DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'companies',
    'divisions',
    'facilities',
    'company_overview_sections',
    'division_overview_sections',
    'facility_overview_sections',
    'employment_types',
    'job_types',
    'job_boards',
    'contact_persons',
    'accounts',
    'account_facilities',
    'job_postings',
    'job_summary_boards'
  ]
  LOOP
    EXECUTE format(
      'CREATE POLICY "dev_allow_all_%s" ON public.%I FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);',
      t, t
    );
  END LOOP;
END$$;

COMMIT;