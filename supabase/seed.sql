-- =============================================================================
-- Spooon 初期データ (seed.sql)
-- mockData.ts の初期データを DB の構造・ENUM に合わせて投入
-- =============================================================================

DO $$
DECLARE
  -- Companies
  v_corp_hd UUID;
  v_corp_care UUID;

  -- Divisions
  v_div_kanto UUID;
  v_div_kansai UUID;

  -- Facilities
  v_fac_shinjuku UUID;
  v_fac_nishishinjuku UUID;
  v_fac_osaka UUID;

  -- Overviews
  v_ov_comp_1 UUID;
  v_ov_comp_2 UUID;
  v_ov_div_1 UUID;
  v_ov_div_2 UUID;
  v_ov_fac_1 UUID;
  v_ov_fac_2 UUID;
  v_ov_fac_3 UUID;

  -- Masters
  v_emp_fulltime UUID;
  v_emp_parttime UUID;
  v_jobtype_care UUID;
  v_jobtype_counselor UUID;
  v_board_indeed UUID;
  v_board_kyujinbox UUID;
  v_board_own UUID;
  v_board_hellowork UUID;

  -- Contact Persons
  v_pic_1 UUID;
  v_pic_2 UUID;
  v_pic_3 UUID;

  -- Accounts
  v_acc_yamada UUID;
  v_acc_sato UUID;
  v_acc_suzuki UUID;
  v_acc_takahashi UUID;

  -- Job Postings
  v_job_1 UUID;
  v_job_2 UUID;
BEGIN
  -- 1. 法人 (companies)
  INSERT INTO public.companies (
    status, name, name_kana, postal_code, address, tel, fax, email, url,
    corporate_number, invoice_number, representative_name, representative_name_kana,
    representative_position, established_date, remarks
  ) VALUES (
    'active', '株式会社スプーンホールディングス', 'カブシキガイシャスプーンホールディングス',
    '100-0005', '東京都千代田区丸の内1-1-1', '03-5555-0100', '03-5555-0101',
    'info@spoon-hd.example.jp', 'https://spoon-hd.example.jp',
    '1010001122334', 'T1010001122334', '山田 太郎', 'ヤマダ タロウ',
    '代表取締役', '2015-04-01', 'グループ全体の統括法人。'
  ) RETURNING id INTO v_corp_hd;

  INSERT INTO public.companies (
    status, name, name_kana, postal_code, address, tel, fax, email, url,
    corporate_number, invoice_number, representative_name, representative_name_kana,
    representative_position, established_date, remarks
  ) VALUES (
    'active', '株式会社スプーンケア', 'カブシキガイシャスプーンケア',
    '160-0023', '東京都新宿区西新宿2-8-1', '03-5555-0200', '03-5555-0201',
    'care@spoon-care.example.jp', 'https://spoon-care.example.jp',
    '2010001998877', 'T2010001998877', '佐藤 花子', 'サトウ ハナコ',
    '代表取締役社長', '2018-07-01', '介護・福祉事業を展開。'
  ) RETURNING id INTO v_corp_care;

  -- 2. 事業部 (divisions)
  INSERT INTO public.divisions (
    company_id, status, name, name_kana, postal_code, address, tel, fax, email,
    representative_name, representative_name_kana, representative_position, established_date, remarks
  ) VALUES (
    v_corp_care, 'active', '首都圏介護事業部', 'シュトケンカイゴジギョウブ',
    '160-0023', '東京都新宿区西新宿2-8-1', '03-5555-1100', '03-5555-1101',
    'kanto-dept@spoon-example.jp', '佐藤 花子', 'サトウ ハナコ',
    '事業部長', '2019-04-01', '東京・神奈川エリアの施設を管轄。'
  ) RETURNING id INTO v_div_kanto;

  INSERT INTO public.divisions (
    company_id, status, name, name_kana, postal_code, address, tel, fax, email,
    representative_name, representative_name_kana, representative_position, established_date, remarks
  ) VALUES (
    v_corp_care, 'active', '関西福祉事業部', 'カンサイフクシジギョウブ',
    '530-0001', '大阪府大阪市北区梅田1-1-1', '06-5555-2100', '06-5555-2101',
    'kansai-dept@spoon-example.jp', '田中 健太', 'タナカ ケンタ',
    '事業部長', '2021-10-01', '大阪・兵庫エリアの施設を管轄。'
  ) RETURNING id INTO v_div_kansai;

  -- 3. 施設 (facilities)
  INSERT INTO public.facilities (
    company_id, division_id, status, name, name_kana, postal_code, address, tel, fax, email,
    representative_name, representative_name_kana, representative_position, established_date, remarks
  ) VALUES (
    v_corp_care, v_div_kanto, 'active', '新宿ケアセンター', 'シンジュクケアセンター',
    '160-0022', '東京都新宿区新宿3-10-5', '03-5555-3100', '03-5555-3101',
    'shinjuku-fac@spoon-example.jp', '高橋 美咲', 'タカハシ ミサキ',
    '施設長', '2020-05-01', '定員80名の特別養護老人ホーム。'
  ) RETURNING id INTO v_fac_shinjuku;

  INSERT INTO public.facilities (
    company_id, division_id, status, name, name_kana, postal_code, address, tel, fax, email,
    representative_name, representative_name_kana, representative_position, established_date, remarks
  ) VALUES (
    v_corp_care, v_div_kanto, 'active', '西新宿デイサービス', 'ニシシンジュクデイサービス',
    '160-0023', '東京都新宿区西新宿2-8-1', '03-5555-3200', '03-5555-3201',
    'nishishinjuku-fac@spoon-example.jp', '佐藤 花子', 'サトウ ハナコ',
    '施設長', '2021-04-01', '定員35名の通所介護施設。'
  ) RETURNING id INTO v_fac_nishishinjuku;

  INSERT INTO public.facilities (
    company_id, division_id, status, name, name_kana, postal_code, address, tel, fax, email,
    representative_name, representative_name_kana, representative_position, established_date, remarks
  ) VALUES (
    v_corp_care, v_div_kansai, 'active', '大阪中央施設', 'オオサカチュウオウシセツ',
    '542-0076', '大阪府大阪市中央区難波5-1-60', '06-5555-4100', '06-5555-4101',
    'osaka-fac@spoon-example.jp', '鈴木 一郎', 'スズキ イチロウ',
    '施設長', '2022-09-01', 'デイサービス併設施設。'
  ) RETURNING id INTO v_fac_osaka;

  -- 4. 概要 (overview_sections)
  INSERT INTO public.company_overview_sections (company_id, title, body, status)
  VALUES (
    v_corp_hd,
    '会社概要（株式会社スプーンホールディングス）',
    '地域密着型の介護・福祉サービスを全国展開する法人グループの概要です。働きやすい職場環境づくりと人材育成を推進しています。',
    'published'
  ) RETURNING id INTO v_ov_comp_1;

  INSERT INTO public.company_overview_sections (company_id, title, body, status)
  VALUES (
    v_corp_care,
    '会社概要（株式会社スプーンケア）',
    '在宅・施設ケアの専門法人として、スタッフのキャリア支援と地域連携を重視した運営を行っています。',
    'published'
  ) RETURNING id INTO v_ov_comp_2;

  INSERT INTO public.division_overview_sections (division_id, title, body, status)
  VALUES (
    v_div_kanto,
    '事業概要（首都圏介護事業部）',
    '特別養護老人ホーム・デイサービス・居宅介護支援の運営管理を行っています。職員の資格取得支援やシフト柔軟化に注力しています。',
    'published'
  ) RETURNING id INTO v_ov_div_1;

  INSERT INTO public.division_overview_sections (division_id, title, body, status)
  VALUES (
    v_div_kansai,
    '事業概要（関西福祉事業部）',
    '関西エリアの介護施設・相談支援事業所を統括し、ICT活用による業務効率化と働き方改革を推進しています。',
    'published'
  ) RETURNING id INTO v_ov_div_2;

  INSERT INTO public.facility_overview_sections (facility_id, title, body, status)
  VALUES (
    v_fac_shinjuku,
    '施設概要（新宿ケアセンター）',
    '定員80名の施設概要です。最寄駅から徒歩圏内で、多職種連携によるケアとチームワークを重視した運営を行っています。',
    'published'
  ) RETURNING id INTO v_ov_fac_1;

  INSERT INTO public.facility_overview_sections (facility_id, title, body, status)
  VALUES (
    v_fac_nishishinjuku,
    '施設概要（西新宿デイサービス）',
    '定員35名の通所介護施設です。小規模ならではの家庭的な雰囲気と個別機能訓練が特徴です。',
    'published'
  ) RETURNING id INTO v_ov_fac_2;

  INSERT INTO public.facility_overview_sections (facility_id, title, body, status)
  VALUES (
    v_fac_osaka,
    '施設概要（大阪中央施設）',
    '定員90名の複合型介護施設です。新人教育プログラムと夜勤専従・交替制の柔軟なシフトを用意しています。',
    'published'
  ) RETURNING id INTO v_ov_fac_3;

  -- 5. マスタ (employment_types / job_types / job_boards)
  INSERT INTO public.employment_types (name, status, sort_order) VALUES ('正社員', 'active', 1) RETURNING id INTO v_emp_fulltime;
  INSERT INTO public.employment_types (name, status, sort_order) VALUES ('パート・アルバイト', 'active', 2) RETURNING id INTO v_emp_parttime;
  INSERT INTO public.employment_types (name, status, sort_order) VALUES ('派遣社員', 'active', 3);
  INSERT INTO public.employment_types (name, status, sort_order) VALUES ('業務委託', 'inactive', 4);

  INSERT INTO public.job_types (name, status, sort_order) VALUES ('介護職', 'active', 1) RETURNING id INTO v_jobtype_care;
  INSERT INTO public.job_types (name, status, sort_order) VALUES ('看護職', 'active', 2);
  INSERT INTO public.job_types (name, status, sort_order) VALUES ('生活相談員', 'active', 3) RETURNING id INTO v_jobtype_counselor;
  INSERT INTO public.job_types (name, status, sort_order) VALUES ('ケアマネジャー', 'inactive', 4);

  INSERT INTO public.job_boards (name, status, sort_order) VALUES ('Indeed', 'active', 1) RETURNING id INTO v_board_indeed;
  INSERT INTO public.job_boards (name, status, sort_order) VALUES ('求人ボックス', 'active', 2) RETURNING id INTO v_board_kyujinbox;
  INSERT INTO public.job_boards (name, status, sort_order) VALUES ('自社採用サイト', 'active', 3) RETURNING id INTO v_board_own;
  INSERT INTO public.job_boards (name, status, sort_order) VALUES ('ハローワーク', 'inactive', 4) RETURNING id INTO v_board_hellowork;

  -- 6. 担当者 (contact_persons)
  INSERT INTO public.contact_persons (
    company_id, division_id, facility_id, corp_name, dept_name, facility_name, contact_info_lines, status
  ) VALUES (
    v_corp_hd, v_div_kanto, v_fac_shinjuku,
    '株式会社スプーンホールディングス', '首都圏介護事業部', '新宿ケアセンター',
    E'採用担当者: 山田 太郎（人事採用グループ）\n連絡先: 03-5555-0100 / pic01@spoon-example.jp\n対応時間: 平日 09:00〜18:00',
    'active'
  ) RETURNING id INTO v_pic_1;

  INSERT INTO public.contact_persons (
    company_id, division_id, facility_id, corp_name, dept_name, facility_name, contact_info_lines, status
  ) VALUES (
    v_corp_care, v_div_kanto, v_fac_nishishinjuku,
    '株式会社スプーンケア', '首都圏介護事業部', '西新宿デイサービス',
    E'採用担当者: 佐藤 花子（施設長兼採用担当）\n連絡先: 03-5555-0200 / pic02@spoon-example.jp\n対応時間: 月〜土 09:30〜17:30',
    'active'
  ) RETURNING id INTO v_pic_2;

  INSERT INTO public.contact_persons (
    company_id, division_id, facility_id, corp_name, dept_name, facility_name, contact_info_lines, status
  ) VALUES (
    v_corp_care, v_div_kansai, v_fac_osaka,
    '株式会社スプーンケア', '関西福祉事業部', '大阪中央施設',
    E'採用担当者: 鈴木 一郎（関西採用窓口）\n連絡先: 06-5555-4100 / pic03@spoon-example.jp\n対応時間: 平日 09:00〜18:00',
    'active'
  ) RETURNING id INTO v_pic_3;

  -- 7. アカウント (accounts) & 施設紐づけ (account_facilities)
  INSERT INTO public.accounts (name, email, role, status, company_id, division_id)
  VALUES ('山田 太郎', 'yamada@spoon-example.jp', 'SuperAdmin', 'active', v_corp_hd, NULL)
  RETURNING id INTO v_acc_yamada;

  INSERT INTO public.accounts (name, email, role, status, company_id, division_id)
  VALUES ('佐藤 花子', 'sato@spoon-example.jp', 'Admin', 'active', v_corp_care, v_div_kanto)
  RETURNING id INTO v_acc_sato;

  INSERT INTO public.accounts (name, email, role, status, company_id, division_id)
  VALUES ('鈴木 一郎', 'suzuki@spoon-example.jp', 'User', 'suspended', v_corp_care, v_div_kansai)
  RETURNING id INTO v_acc_suzuki;

  INSERT INTO public.accounts (name, email, role, status, company_id, division_id)
  VALUES ('高橋 美咲', 'takahashi@spoon-example.jp', 'User', 'active', v_corp_care, v_div_kanto)
  RETURNING id INTO v_acc_takahashi;

  INSERT INTO public.account_facilities (account_id, facility_id, status) VALUES
    (v_acc_sato, v_fac_shinjuku, 'active'),
    (v_acc_suzuki, v_fac_osaka, 'suspended'),
    (v_acc_takahashi, v_fac_nishishinjuku, 'active');

  -- 8. 求人 (job_postings)
  INSERT INTO public.job_postings (
    title, detail, publish_status, recruitment_background, required_qualifications,
    education, welfare_select, welfare_text, social_insurance, commuting_method,
    salary_type, base_salary_max, base_salary_min,
    treatment_improvement_max, treatment_improvement_min,
    qualification_allowance_max, qualification_allowance_min,
    business_allowance_max, business_allowance_min,
    adjustment_allowance_max, adjustment_allowance_min,
    standby_allowance_max, standby_allowance_min,
    visit_allowance_max, visit_allowance_min,
    night_shift_allowance_max, night_shift_allowance_min,
    bonus_max, bonus_min, salary_remarks,
    work_style, work_hours, holidays, special_holidays, training_system, probation_period,
    job_description, requirements, welcome_requirements, selection_process,
    age_limit_enabled, age_limit_reason, age_max, age_min,
    contact_person_id, company_id, division_id, facility_id,
    company_overview_id, division_overview_id, facility_overview_id,
    job_type_id, employment_type_id, created_by
  ) VALUES (
    '介護スタッフ（正社員・夜勤あり）',
    'ご利用者様の日常生活支援および生活環境整備を担当していただきます。',
    'published',
    '施設稼働拡大およびチーム体制強化のため増員募集を行います。',
    '介護職員初任者研修（旧ヘルパー2級）以上、普通自動車免許（AT限定可）',
    '高校卒業以上', '充実制度あり',
    '退職金制度、資格取得支援制度、健康診断・予防接種補助、食事補助',
    '健康保険、厚生年金保険、雇用保険、労災保険 完備',
    '電車・バス・自転車・マイカー通勤可（駐車場規定あり）',
    'monthly', 260000, 220000, 40000, 30000, 20000, 10000, 10000, 5000,
    5000, 0, 3000, 0, 0, 0, 32000, 24000, 600000, 400000,
    '昇給年1回・賞与年2回（業績連動）。交通費全額支給。',
    'シフト制',
    '早番 07:00〜16:00 / 日勤 09:00〜18:00 / 遅番 11:00〜20:00 / 夜勤 17:00〜翌09:00',
    '月9日休み（2月は月8日）、年間休日107日',
    '年末年始休暇、慶弔休暇、産前産後・育児休暇',
    '入社時オリエンテーション、プリセプター制度、外部研修支援あり',
    '3ヶ月（条件変更なし）',
    '食事・入浴・排泄介助、レクリエーション企画・実施、記録作成など。',
    '介護職員初任者研修（旧ヘルパー2級）以上、普通自動車免許（AT限定可）',
    '介護福祉士資格をお持ちの方、施設介護経験1年以上の方',
    '書類選考 → 面接（1〜2回） → 内定',
    'limited', 'retirement_age_cap', 60, 20,
    v_pic_1, v_corp_hd, v_div_kanto, v_fac_shinjuku,
    v_ov_comp_1, v_ov_div_1, v_ov_fac_1,
    v_jobtype_care, v_emp_fulltime, v_acc_yamada
  ) RETURNING id INTO v_job_1;

  INSERT INTO public.job_postings (
    title, detail, publish_status, recruitment_background, required_qualifications,
    education, welfare_select, welfare_text, social_insurance, commuting_method,
    salary_type, base_salary_max, base_salary_min,
    treatment_improvement_max, treatment_improvement_min,
    qualification_allowance_max, qualification_allowance_min,
    business_allowance_max, business_allowance_min,
    adjustment_allowance_max, adjustment_allowance_min,
    standby_allowance_max, standby_allowance_min,
    visit_allowance_max, visit_allowance_min,
    night_shift_allowance_max, night_shift_allowance_min,
    bonus_max, bonus_min, salary_remarks,
    work_style, work_hours, holidays, special_holidays, training_system, probation_period,
    job_description, requirements, welcome_requirements, selection_process,
    age_limit_enabled, age_limit_reason, age_max, age_min,
    contact_person_id, company_id, division_id, facility_id,
    company_overview_id, division_overview_id, facility_overview_id,
    job_type_id, employment_type_id, created_by
  ) VALUES (
    '生活相談員（日勤のみ・駅チカ施設）',
    'ご入居者様・ご家族様の相談対応やケアプラン作成支援、関係機関との連携を行います。',
    'published',
    '相談業務の専任体制拡充に伴う募集です。',
    '社会福祉主事任用資格、社会福祉士、精神保健福祉士、または介護福祉士',
    '短大・専門・大学卒業以上', '標準制度あり',
    '慶弔見舞金、永年勤続表彰、研修参加補助',
    '健康保険、厚生年金保険、雇用保険、労災保険 完備',
    '電車・バス通勤可（交通費支給規定あり）',
    'monthly', 300000, 250000, 35000, 25000, 25000, 15000, 15000, 10000,
    10000, 5000, 0, 0, 0, 0, 0, 0, 700000, 500000,
    '役職手当別途支給。残業代1分単位支給。',
    '日勤常勤', '09:00〜18:00（休憩60分）',
    '完全週休2日制（シフト制）、年間休日112日',
    '夏季休暇、年末年始休暇、有給休暇',
    '相談員向け業務マニュアル完備、本部スーパーバイザーによる同行指導',
    '3ヶ月（試用期間中の給与同額）',
    '入退所手続き、ご家族面談、ケアマネジャー・医療機関との連絡調整。',
    '社会福祉主事任用資格、社会福祉士、精神保健福祉士、または介護福祉士',
    '生活相談員経験、マネジメント経験',
    '書類選考 → 面接 → 内定',
    'limited', 'retirement_age_cap', 65, 22,
    v_pic_2, v_corp_care, v_div_kanto, v_fac_nishishinjuku,
    v_ov_comp_2, v_ov_div_1, v_ov_fac_2,
    v_jobtype_counselor, v_emp_fulltime, v_acc_sato
  ) RETURNING id INTO v_job_2;

  -- 9. 掲載媒体管理 (job_summary_boards)
  INSERT INTO public.job_summary_boards (job_posting_id, job_board_id, media_name, status, deadline) VALUES
    (v_job_1, v_board_indeed, 'Indeed', 'active', '2026-12-05'),
    (v_job_1, v_board_kyujinbox, '求人ボックス', 'active', '2026-12-22'),
    (v_job_1, v_board_own, '自社採用サイト', 'active', '2027-01-15'),
    (v_job_2, v_board_indeed, 'Indeed', 'active', '2026-12-14'),
    (v_job_2, v_board_hellowork, 'ハローワーク', 'active', '2026-12-25');
END$$;