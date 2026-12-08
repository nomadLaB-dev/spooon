-- =============================================================================
-- Spooon Admin Initial Schema Migration (UI-First Draft)
-- Target DB: PostgreSQL 17 (Supabase)
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. ENUM Types (aligned with UI & EXCEL ENUM sheet)
-- -----------------------------------------------------------------------------
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
    CREATE TYPE public.user_role AS ENUM ('SuperAdmin', 'Admin', 'User');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'account_status') THEN
    CREATE TYPE public.account_status AS ENUM ('active', 'suspended', 'disabled');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'entity_status') THEN
    CREATE TYPE public.entity_status AS ENUM ('active', 'preparing', 'closed');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'master_item_status') THEN
    CREATE TYPE public.master_item_status AS ENUM ('active', 'inactive', 'archived');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'job_publish_status') THEN
    CREATE TYPE public.job_publish_status AS ENUM ('published', 'unpublished', 'draft', 'in_review');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'job_board_status') THEN
    CREATE TYPE public.job_board_status AS ENUM ('pending', 'active', 'paused', 'expired', 'closed');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'salary_type') THEN
    CREATE TYPE public.salary_type AS ENUM ('monthly', 'daily', 'hourly', 'yearly');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'age_limit_type') THEN
    CREATE TYPE public.age_limit_type AS ENUM ('none', 'limited');
  END IF;
END$$;

-- -----------------------------------------------------------------------------
-- 2. updated_at Trigger Function
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- -----------------------------------------------------------------------------
-- 3. Organization Hierarchy: companies -> divisions -> facilities
--    (UI manages 法人基本情報+会社概要統合, 事業部基本情報+事業概要, 施設基本情報+施設概要)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE,
  status public.entity_status NOT NULL DEFAULT 'active',
  name TEXT NOT NULL,
  name_kana TEXT,
  postal_code TEXT,
  address TEXT,
  tel TEXT,
  fax TEXT,
  email TEXT,
  url TEXT,
  corporate_number TEXT,
  invoice_number TEXT,
  representative_name TEXT,
  representative_name_kana TEXT,
  representative_position TEXT,
  established_date DATE,
  remarks TEXT,
  -- UI: 法人基本情報と会社概要を統合管理
  overview_title TEXT,
  overview_body TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.divisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE,
  company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
  status public.entity_status NOT NULL DEFAULT 'active',
  name TEXT NOT NULL,
  name_kana TEXT,
  postal_code TEXT,
  address TEXT,
  tel TEXT,
  fax TEXT,
  email TEXT,
  url TEXT,
  representative_name TEXT,
  representative_name_kana TEXT,
  representative_position TEXT,
  established_date DATE,
  remarks TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE,
  company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
  division_id UUID REFERENCES public.divisions(id) ON DELETE SET NULL,
  status public.entity_status NOT NULL DEFAULT 'active',
  name TEXT NOT NULL,
  name_kana TEXT,
  postal_code TEXT,
  address TEXT,
  tel TEXT,
  fax TEXT,
  email TEXT,
  url TEXT,
  representative_name TEXT,
  representative_name_kana TEXT,
  representative_position TEXT,
  established_date DATE,
  remarks TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 4. Overview Templates (会社概要 / 事業概要 / 施設概要)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.company_overview_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  status public.job_publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.division_overview_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  division_id UUID REFERENCES public.divisions(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  status public.job_publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.facility_overview_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  facility_id UUID REFERENCES public.facilities(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  status public.job_publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 5. Master Tables (雇用形態 / 職種 / 求人媒体)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.employment_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  status public.master_item_status NOT NULL DEFAULT 'active',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.job_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  status public.master_item_status NOT NULL DEFAULT 'active',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.job_boards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  status public.master_item_status NOT NULL DEFAULT 'active',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 6. Contact Persons (担当者情報 PIC-xxx)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.contact_persons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
  division_id UUID REFERENCES public.divisions(id) ON DELETE SET NULL,
  facility_id UUID REFERENCES public.facilities(id) ON DELETE SET NULL,
  corp_name TEXT NOT NULL,
  dept_name TEXT NOT NULL,
  facility_name TEXT NOT NULL,
  contact_info_lines JSONB NOT NULL DEFAULT '[]'::jsonb,
  status public.master_item_status NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 7. Accounts & Facility Assignments
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE,
  auth_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role public.user_role NOT NULL DEFAULT 'User',
  status public.account_status NOT NULL DEFAULT 'active',
  office_name TEXT,
  facility_name TEXT,
  company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
  division_id UUID REFERENCES public.divisions(id) ON DELETE SET NULL,
  facility_id UUID REFERENCES public.facilities(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.account_facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES public.accounts(id) ON DELETE CASCADE,
  facility_id UUID NOT NULL REFERENCES public.facilities(id) ON DELETE CASCADE,
  status public.account_status NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (account_id, facility_id)
);

-- -----------------------------------------------------------------------------
-- 8. Job Postings & Job Board Summary / Publication
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.job_postings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE,
  title TEXT NOT NULL,
  detail TEXT,
  publish_status public.job_publish_status NOT NULL DEFAULT 'published',
  recruitment_background TEXT,
  required_qualifications TEXT,
  education TEXT,
  welfare_select TEXT,
  welfare_text TEXT,
  social_insurance TEXT,
  commuting_method TEXT,

  salary_type public.salary_type NOT NULL DEFAULT 'monthly',
  base_salary_max INT,
  base_salary_min INT,
  treatment_improvement_max INT,
  treatment_improvement_min INT,
  qualification_allowance_max INT,
  qualification_allowance_min INT,
  business_allowance_max INT,
  business_allowance_min INT,
  adjustment_allowance_max INT,
  adjustment_allowance_min INT,
  standby_allowance_max INT,
  standby_allowance_min INT,
  visit_allowance_max INT,
  visit_allowance_min INT,
  night_shift_allowance_max INT,
  night_shift_allowance_min INT,
  bonus_max INT,
  bonus_min INT,
  salary_remarks TEXT,

  work_style TEXT,
  work_hours TEXT,
  holidays TEXT,
  special_holidays TEXT,
  training_system TEXT,
  probation_period TEXT,
  job_description TEXT,
  requirements TEXT,
  welcome_requirements TEXT,
  selection_process TEXT,
  photo_name TEXT,
  photo_url TEXT,
  images JSONB NOT NULL DEFAULT '[]'::jsonb,

  age_limit_enabled public.age_limit_type NOT NULL DEFAULT 'limited',
  age_limit_reason TEXT,
  age_max INT,
  age_min INT,

  contact_person_id UUID REFERENCES public.contact_persons(id) ON DELETE SET NULL,
  company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
  division_id UUID REFERENCES public.divisions(id) ON DELETE SET NULL,
  facility_id UUID REFERENCES public.facilities(id) ON DELETE SET NULL,
  company_overview_id UUID REFERENCES public.company_overview_sections(id) ON DELETE SET NULL,
  division_overview_id UUID REFERENCES public.division_overview_sections(id) ON DELETE SET NULL,
  facility_overview_id UUID REFERENCES public.facility_overview_sections(id) ON DELETE SET NULL,
  job_type_id UUID REFERENCES public.job_types(id) ON DELETE SET NULL,
  employment_type_id UUID REFERENCES public.employment_types(id) ON DELETE SET NULL,

  created_by UUID REFERENCES public.accounts(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.job_summaries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE,
  job_posting_id UUID REFERENCES public.job_postings(id) ON DELETE SET NULL,
  job_name TEXT NOT NULL,
  status public.job_board_status NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.job_summary_boards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_summary_id UUID NOT NULL REFERENCES public.job_summaries(id) ON DELETE CASCADE,
  job_board_id UUID NOT NULL REFERENCES public.job_boards(id) ON DELETE CASCADE,
  media_name TEXT NOT NULL,
  status public.job_board_status NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (job_summary_id, job_board_id)
);

-- -----------------------------------------------------------------------------
-- 9. Indexes & updated_at Triggers
-- -----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_divisions_company_id ON public.divisions(company_id);
CREATE INDEX IF NOT EXISTS idx_facilities_company_id ON public.facilities(company_id);
CREATE INDEX IF NOT EXISTS idx_facilities_division_id ON public.facilities(division_id);
CREATE INDEX IF NOT EXISTS idx_accounts_company_id ON public.accounts(company_id);
CREATE INDEX IF NOT EXISTS idx_accounts_division_id ON public.accounts(division_id);
CREATE INDEX IF NOT EXISTS idx_accounts_facility_id ON public.accounts(facility_id);
CREATE INDEX IF NOT EXISTS idx_job_postings_publish_status ON public.job_postings(publish_status);
CREATE INDEX IF NOT EXISTS idx_job_postings_contact_person_id ON public.job_postings(contact_person_id);
CREATE INDEX IF NOT EXISTS idx_job_summaries_status ON public.job_summaries(status);

DO $$
DECLARE
  t TEXT;
  tables TEXT[] := ARRAY[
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
    'job_summaries',
    'job_summary_boards'
  ];
BEGIN
  FOREACH t IN ARRAY tables LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%I_updated_at ON public.%I;', t, t);
    EXECUTE format(
      'CREATE TRIGGER trg_%I_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();',
      t, t
    );
  END LOOP;
END$$;

-- -----------------------------------------------------------------------------
-- 10. Row Level Security (Draft: enable RLS; configure policies per auth setup)
-- -----------------------------------------------------------------------------
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_overview_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.division_overview_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.facility_overview_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employment_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_boards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_persons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.account_facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_postings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_summaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_summary_boards ENABLE ROW LEVEL SECURITY;