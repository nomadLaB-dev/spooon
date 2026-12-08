DO $$
BEGIN
  -- 年齢制限の理由 (AGE_LIMIT_REASON)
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

  -- 施設のサービス形態 (SERVICE_TYPE)
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'service_type') THEN
    CREATE TYPE public.service_type AS ENUM (
      'care_paid_nursing_home',           -- 介護付き有料老人ホーム
      'residential_paid_nursing_home',    -- 住宅型有料老人ホーム
      'service_senior_housing',           -- サービス付き高齢者向け住宅
      'group_home',                       -- グループホーム
      'short_stay',                       -- ショートステイ
      'day_service_center',               -- デイサービスセンター
      'home_visit_care',                  -- 訪問介護事業所
      'home_visit_nursing',               -- 訪問看護ステーション
      'regular_patrol_home_care_nursing', -- 定期巡回・随時対応型訪問介護看護
      'home_care_support',                -- 居宅介護支援事業所
      'care_plan_center',                 -- ケアプランセンター
      'home_care_service',                -- 在宅ケアサービス
      'other'                             -- その他
    );
  END IF;
END$$;