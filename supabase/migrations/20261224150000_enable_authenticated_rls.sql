BEGIN;

-- 1. account_facilities
DROP POLICY IF EXISTS "dev_allow_all_account_facilities" ON public.account_facilities;
CREATE POLICY "auth_allow_all_account_facilities" ON public.account_facilities
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 2. accounts
DROP POLICY IF EXISTS "dev_allow_all_accounts" ON public.accounts;
CREATE POLICY "auth_allow_all_accounts" ON public.accounts
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 3. companies
DROP POLICY IF EXISTS "dev_allow_all_companies" ON public.companies;
CREATE POLICY "auth_allow_all_companies" ON public.companies
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 4. company_overview_sections
DROP POLICY IF EXISTS "dev_allow_all_company_overview_sections" ON public.company_overview_sections;
CREATE POLICY "auth_allow_all_company_overview_sections" ON public.company_overview_sections
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 5. contact_persons
DROP POLICY IF EXISTS "dev_allow_all_contact_persons" ON public.contact_persons;
CREATE POLICY "auth_allow_all_contact_persons" ON public.contact_persons
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 6. division_overview_sections
DROP POLICY IF EXISTS "dev_allow_all_division_overview_sections" ON public.division_overview_sections;
CREATE POLICY "auth_allow_all_division_overview_sections" ON public.division_overview_sections
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 7. divisions
DROP POLICY IF EXISTS "dev_allow_all_divisions" ON public.divisions;
CREATE POLICY "auth_allow_all_divisions" ON public.divisions
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 8. employment_types
DROP POLICY IF EXISTS "dev_allow_all_employment_types" ON public.employment_types;
CREATE POLICY "auth_allow_all_employment_types" ON public.employment_types
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 9. facilities
DROP POLICY IF EXISTS "dev_allow_all_facilities" ON public.facilities;
CREATE POLICY "auth_allow_all_facilities" ON public.facilities
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 10. facility_overview_sections
DROP POLICY IF EXISTS "dev_allow_all_facility_overview_sections" ON public.facility_overview_sections;
CREATE POLICY "auth_allow_all_facility_overview_sections" ON public.facility_overview_sections
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 11. job_boards
DROP POLICY IF EXISTS "dev_allow_all_job_boards" ON public.job_boards;
CREATE POLICY "auth_allow_all_job_boards" ON public.job_boards
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 12. job_postings
DROP POLICY IF EXISTS "dev_allow_all_job_postings" ON public.job_postings;
CREATE POLICY "auth_allow_all_job_postings" ON public.job_postings
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 13. job_summary_boards
DROP POLICY IF EXISTS "dev_allow_all_job_summary_boards" ON public.job_summary_boards;
CREATE POLICY "auth_allow_all_job_summary_boards" ON public.job_summary_boards
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 14. job_types
DROP POLICY IF EXISTS "dev_allow_all_job_types" ON public.job_types;
CREATE POLICY "auth_allow_all_job_types" ON public.job_types
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

COMMIT;