export type Role = 'SuperAdmin' | 'Admin' | 'User';
export type AccountStatus = '有効' | '停止中';
export type PublishStatus = '公開' | '未公開';
export type SummaryStatus = '公開中' | '停止中';
export type MasterItemStatus = '使用中' | '停止中';
export type EntityType = 'corporate' | 'department' | 'facility';
export type OverviewCategory = 'company' | 'division' | 'facility';
export type MasterCategory = 'employment' | 'jobType' | 'media';

export interface Account {
  id: string;
  status: AccountStatus;
  name: string;
  email: string;
  role: Role;
  office: string;
  facility: string;
}

export interface BasicEntityRecord {
  id: string;
  name: string;
  kana: string;
  postalCode: string;
  address: string;
  phone: string;
  fax: string;
  email: string;
  representativeName: string;
  representativeKana: string;
  representativeTitle: string;
  establishedDate: string;
  corporateNumber: string;
  invoiceNumber: string;
  websiteUrl: string;
  overviewTitle: string;
  overviewBody: string;
  remarks: string;
  createdAt: string;
  updatedAt: string;
}

export interface MasterItem {
  id: string;
  name: string;
  status: MasterItemStatus;
  order: number;
}

export interface ContactPerson {
  id: string;
  code: string;
  corpName: string;
  deptName: string;
  facilityName: string;
  contactInfoLines: string[];
}

export interface OverviewItem {
  id: string;
  title: string;
  body: string;
  updatedAt: string;
}

export interface OverviewData {
  company: OverviewItem[];
  division: OverviewItem[];
  facility: OverviewItem[];
}

export interface JobFormData {
  id?: string;
  title: string;
  detail: string;
  publishStatus: PublishStatus;
  recruitmentBackground: string;
  requiredQualifications: string;
  education: string;
  welfareSelect: string;
  welfareText: string;
  socialInsurance: string;
  commutingMethod: string;
  salaryType: string;
  baseSalaryMax: string;
  baseSalaryMin: string;
  treatmentImprovementMax: string;
  treatmentImprovementMin: string;
  qualificationAllowanceMax: string;
  qualificationAllowanceMin: string;
  businessAllowanceMax: string;
  businessAllowanceMin: string;
  adjustmentAllowanceMax: string;
  adjustmentAllowanceMin: string;
  standbyAllowanceMax: string;
  standbyAllowanceMin: string;
  visitAllowanceMax: string;
  visitAllowanceMin: string;
  nightShiftAllowanceMax: string;
  nightShiftAllowanceMin: string;
  bonusMax: string;
  bonusMin: string;
  salaryRemarks: string;
  workStyle: string;
  workHours: string;
  holidays: string;
  specialHolidays: string;
  trainingSystem: string;
  probationPeriod: string;
  jobDescription: string;
  requirements: string;
  welcomeRequirements: string;
  selectionProcess: string;
  photoName: string;
  ageLimitEnabled: string;
  ageLimitReason: string;
  ageMax: string;
  ageMin: string;
  contactPersonId: string;
  companyOverviewId: string;
  divisionOverviewId: string;
  facilityOverviewId: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface JobSummaryItem {
  id: string;
  status: SummaryStatus;
  jobName: string;
  mediaList: string[];
  createdAt: string;
  updatedAt: string;
}

export type AllowanceKey = keyof Pick<
  JobFormData,
  | 'baseSalaryMax'
  | 'baseSalaryMin'
  | 'treatmentImprovementMax'
  | 'treatmentImprovementMin'
  | 'qualificationAllowanceMax'
  | 'qualificationAllowanceMin'
  | 'businessAllowanceMax'
  | 'businessAllowanceMin'
  | 'adjustmentAllowanceMax'
  | 'adjustmentAllowanceMin'
  | 'standbyAllowanceMax'
  | 'standbyAllowanceMin'
  | 'visitAllowanceMax'
  | 'visitAllowanceMin'
  | 'nightShiftAllowanceMax'
  | 'nightShiftAllowanceMin'
  | 'bonusMax'
  | 'bonusMin'
>;

export const OFFICES_WITH_FACILITIES: Record<string, string[]> = {
  本社: ['本社ビル', '本社別館'],
  新宿支店: ['新宿ケアセンター', '西新宿デイサービス'],
  大阪支店: ['大阪中央施設', 'なんばサテライト'],
  福岡支店: ['博多ケアハウス'],
};

export const ALLOWANCE_UPPER_LOWER_PAIRS: {
  label: string;
  maxKey: AllowanceKey;
  minKey: AllowanceKey;
}[] = [
  { label: '基本給', maxKey: 'baseSalaryMax', minKey: 'baseSalaryMin' },
  {
    label: '処遇改善手当',
    maxKey: 'treatmentImprovementMax',
    minKey: 'treatmentImprovementMin',
  },
  {
    label: '資格手当',
    maxKey: 'qualificationAllowanceMax',
    minKey: 'qualificationAllowanceMin',
  },
  { label: '業務手当', maxKey: 'businessAllowanceMax', minKey: 'businessAllowanceMin' },
  {
    label: '調整手当',
    maxKey: 'adjustmentAllowanceMax',
    minKey: 'adjustmentAllowanceMin',
  },
  { label: '待機手当', maxKey: 'standbyAllowanceMax', minKey: 'standbyAllowanceMin' },
  { label: '訪問手当', maxKey: 'visitAllowanceMax', minKey: 'visitAllowanceMin' },
  {
    label: '夜勤手当',
    maxKey: 'nightShiftAllowanceMax',
    minKey: 'nightShiftAllowanceMin',
  },
  { label: '賞与', maxKey: 'bonusMax', minKey: 'bonusMin' },
];

export const INITIAL_ACCOUNTS: Account[] = [
  {
    id: 'ACC-001',
    status: '有効',
    name: '山田 太郎',
    email: 'yamada@spoon-example.jp',
    role: 'SuperAdmin',
    office: '本社',
    facility: '本社ビル',
  },
  {
    id: 'ACC-002',
    status: '有効',
    name: '佐藤 花子',
    email: 'sato@spoon-example.jp',
    role: 'Admin',
    office: '新宿支店',
    facility: '新宿ケアセンター',
  },
  {
    id: 'ACC-003',
    status: '停止中',
    name: '鈴木 一郎',
    email: 'suzuki@spoon-example.jp',
    role: 'User',
    office: '大阪支店',
    facility: '大阪中央施設',
  },
  {
    id: 'ACC-004',
    status: '有効',
    name: '高橋 美咲',
    email: 'takahashi@spoon-example.jp',
    role: 'User',
    office: '新宿支店',
    facility: '西新宿デイサービス',
  },
];

export const INITIAL_CORP_DATA: BasicEntityRecord[] = [
  {
    id: 'CORP-001',
    name: '株式会社スプーンホールディングス',
    kana: 'カブシキガイシャスプーンホールディングス',
    postalCode: '100-0005',
    address: '東京都千代田区丸の内1-1-1',
    phone: '03-5555-0100',
    fax: '03-5555-0101',
    email: 'info@spoon-hd.example.jp',
    representativeName: '山田 太郎',
    representativeKana: 'ヤマダ タロウ',
    representativeTitle: '代表取締役',
    establishedDate: '2015-04-01',
    corporateNumber: '1010001122334',
    invoiceNumber: 'T1010001122334',
    websiteUrl: 'https://spoon-hd.example.jp',
    overviewTitle: '会社概要（株式会社スプーンホールディングス）',
    overviewBody:
      '地域密着型の介護・福祉サービスを全国展開する法人グループの概要です。働きやすい職場環境づくりと人材育成を推進しています。',
    remarks: 'グループ全体の統括法人。',
    createdAt: '2026-01-10',
    updatedAt: '2026-11-01',
  },
  {
    id: 'CORP-002',
    name: '株式会社スプーンケア',
    kana: 'カブシキガイシャスプーンケア',
    postalCode: '160-0023',
    address: '東京都新宿区西新宿2-8-1',
    phone: '03-5555-0200',
    fax: '03-5555-0201',
    email: 'care@spoon-care.example.jp',
    representativeName: '佐藤 花子',
    representativeKana: 'サトウ ハナコ',
    representativeTitle: '代表取締役社長',
    establishedDate: '2018-07-01',
    corporateNumber: '2010001998877',
    invoiceNumber: 'T2010001998877',
    websiteUrl: 'https://spoon-care.example.jp',
    overviewTitle: '会社概要（株式会社スプーンケア）',
    overviewBody:
      '在宅・施設ケアの専門法人として、スタッフのキャリア支援と地域連携を重視した運営を行っています。',
    remarks: '介護・福祉事業を展開。',
    createdAt: '2026-02-15',
    updatedAt: '2026-11-18',
  },
];

export const INITIAL_DEPT_DATA: BasicEntityRecord[] = [
  {
    id: 'DEPT-001',
    name: '首都圏介護事業部',
    kana: 'シュトケンカイゴジギョウブ',
    postalCode: '160-0023',
    address: '東京都新宿区西新宿2-8-1',
    phone: '03-5555-1100',
    fax: '03-5555-1101',
    email: 'kanto-dept@spoon-example.jp',
    representativeName: '佐藤 花子',
    representativeKana: 'サトウ ハナコ',
    representativeTitle: '事業部長',
    establishedDate: '2019-04-01',
    corporateNumber: '',
    invoiceNumber: '',
    websiteUrl: '',
    overviewTitle: '',
    overviewBody: '',
    remarks: '東京・神奈川エリアの施設を管轄。',
    createdAt: '2026-03-01',
    updatedAt: '2026-11-10',
  },
  {
    id: 'DEPT-002',
    name: '関西福祉事業部',
    kana: 'カンサイフクシジギョウブ',
    postalCode: '530-0001',
    address: '大阪府大阪市北区梅田1-1-1',
    phone: '06-5555-2100',
    fax: '06-5555-2101',
    email: 'kansai-dept@spoon-example.jp',
    representativeName: '田中 健太',
    representativeKana: 'タナカ ケンタ',
    representativeTitle: '事業部長',
    establishedDate: '2021-10-01',
    corporateNumber: '',
    invoiceNumber: '',
    websiteUrl: '',
    overviewTitle: '',
    overviewBody: '',
    remarks: '大阪・兵庫エリアの施設を管轄。',
    createdAt: '2026-04-05',
    updatedAt: '2026-11-12',
  },
];

export const INITIAL_FACILITY_DATA: BasicEntityRecord[] = [
  {
    id: 'FAC-001',
    name: '新宿ケアセンター',
    kana: 'シンジュクケアセンター',
    postalCode: '160-0022',
    address: '東京都新宿区新宿3-10-5',
    phone: '03-5555-3100',
    fax: '03-5555-3101',
    email: 'shinjuku-fac@spoon-example.jp',
    representativeName: '高橋 美咲',
    representativeKana: 'タカハシ ミサキ',
    representativeTitle: '施設長',
    establishedDate: '2020-05-01',
    corporateNumber: '',
    invoiceNumber: '',
    websiteUrl: '',
    overviewTitle: '',
    overviewBody: '',
    remarks: '定員80名の特別養護老人ホーム。',
    createdAt: '2026-05-01',
    updatedAt: '2026-11-20',
  },
  {
    id: 'FAC-002',
    name: '大阪中央施設',
    kana: 'オオサカチュウオウシセツ',
    postalCode: '542-0076',
    address: '大阪府大阪市中央区難波5-1-60',
    phone: '06-5555-4100',
    fax: '06-5555-4101',
    email: 'osaka-fac@spoon-example.jp',
    representativeName: '鈴木 一郎',
    representativeKana: 'スズキ イチロウ',
    representativeTitle: '施設長',
    establishedDate: '2022-09-01',
    corporateNumber: '',
    invoiceNumber: '',
    websiteUrl: '',
    overviewTitle: '',
    overviewBody: '',
    remarks: 'デイサービス併設施設。',
    createdAt: '2026-06-15',
    updatedAt: '2026-11-22',
  },
];

export const INITIAL_MASTER_ITEMS: Record<MasterCategory, MasterItem[]> = {
  employment: [
    { id: 'EMP-1', name: '正社員', status: '使用中', order: 1 },
    { id: 'EMP-2', name: 'パート・アルバイト', status: '使用中', order: 2 },
    { id: 'EMP-3', name: '派遣社員', status: '使用中', order: 3 },
    { id: 'EMP-4', name: '業務委託', status: '停止中', order: 4 },
  ],
  jobType: [
    { id: 'JOBT-1', name: '介護職', status: '使用中', order: 1 },
    { id: 'JOBT-2', name: '看護職', status: '使用中', order: 2 },
    { id: 'JOBT-3', name: '生活相談員', status: '使用中', order: 3 },
    { id: 'JOBT-4', name: 'ケアマネジャー', status: '停止中', order: 4 },
  ],
  media: [
    { id: 'MED-1', name: 'Indeed', status: '使用中', order: 1 },
    { id: 'MED-2', name: '求人ボックス', status: '使用中', order: 2 },
    { id: 'MED-3', name: '自社採用サイト', status: '使用中', order: 3 },
    { id: 'MED-4', name: 'ハローワーク', status: '停止中', order: 4 },
  ],
};

export const INITIAL_CONTACT_PERSONS: ContactPerson[] = [
  {
    id: 'PIC-001',
    code: 'PIC-001',
    corpName: '株式会社スプーンホールディングス',
    deptName: '首都圏介護事業部',
    facilityName: '新宿ケアセンター',
    contactInfoLines: [
      '採用担当者: 山田 太郎（人事採用グループ）',
      '連絡先: 03-5555-0100 / pic01@spoon-example.jp',
      '対応時間: 平日 09:00〜18:00',
    ],
  },
  {
    id: 'PIC-002',
    code: 'PIC-002',
    corpName: '株式会社スプーンケア',
    deptName: '首都圏介護事業部',
    facilityName: '西新宿デイサービス',
    contactInfoLines: [
      '採用担当者: 佐藤 花子（施設長兼採用担当）',
      '連絡先: 03-5555-0200 / pic02@spoon-example.jp',
      '対応時間: 月〜土 09:30〜17:30',
    ],
  },
  {
    id: 'PIC-003',
    code: 'PIC-003',
    corpName: '株式会社スプーンケア',
    deptName: '関西福祉事業部',
    facilityName: '大阪中央施設',
    contactInfoLines: [
      '採用担当者: 鈴木 一郎（関西採用窓口）',
      '連絡先: 06-5555-4100 / pic03@spoon-example.jp',
      '対応時間: 平日 09:00〜18:00',
    ],
  },
];

export const INITIAL_OVERVIEW_DATA: OverviewData = {
  company: [
    {
      id: 'OV-COMP-001',
      title: '会社概要（株式会社スプーンホールディングス）',
      body: '地域密着型の介護・福祉サービスを全国展開する法人グループの概要です。働きやすい職場環境づくりと人材育成を推進しています。',
      updatedAt: '2026-11-20',
    },
    {
      id: 'OV-COMP-002',
      title: '会社概要（株式会社スプーンケア）',
      body: '在宅・施設ケアの専門法人として、スタッフのキャリア支援と地域連携を重視した運営を行っています。',
      updatedAt: '2026-11-22',
    },
  ],
  division: [
    {
      id: 'OV-DIV-001',
      title: '事業概要（首都圏介護事業部）',
      body: '特別養護老人ホーム・デイサービス・居宅介護支援の運営管理を行っています。職員の資格取得支援やシフト柔軟化に注力しています。',
      updatedAt: '2026-11-21',
    },
    {
      id: 'OV-DIV-002',
      title: '事業概要（関西福祉事業部）',
      body: '関西エリアの介護施設・相談支援事業所を統括し、ICT活用による業務効率化と働き方改革を推進しています。',
      updatedAt: '2026-11-23',
    },
  ],
  facility: [
    {
      id: 'OV-FAC-001',
      title: '施設概要（新宿ケアセンター）',
      body: '定員80名の施設概要です。最寄駅から徒歩圏内で、多職種連携によるケアとチームワークを重視した運営を行っています。',
      updatedAt: '2026-11-22',
    },
    {
      id: 'OV-FAC-002',
      title: '施設概要（西新宿デイサービス）',
      body: '定員35名の通所介護施設です。小規模ならではの家庭的な雰囲気と個別機能訓練が特徴です。',
      updatedAt: '2026-11-23',
    },
    {
      id: 'OV-FAC-003',
      title: '施設概要（大阪中央施設）',
      body: '定員90名の複合型介護施設です。新人教育プログラムと夜勤専従・交替制の柔軟なシフトを用意しています。',
      updatedAt: '2026-11-24',
    },
  ],
};

export const EMPTY_JOB_FORM: JobFormData = {
  title: '',
  detail: '',
  publishStatus: '公開',
  recruitmentBackground: '',
  requiredQualifications: '',
  education: '',
  welfareSelect: '充実制度あり',
  welfareText: '',
  socialInsurance: '',
  commutingMethod: '',
  salaryType: '月給',
  baseSalaryMax: '',
  baseSalaryMin: '',
  treatmentImprovementMax: '',
  treatmentImprovementMin: '',
  qualificationAllowanceMax: '',
  qualificationAllowanceMin: '',
  businessAllowanceMax: '',
  businessAllowanceMin: '',
  adjustmentAllowanceMax: '',
  adjustmentAllowanceMin: '',
  standbyAllowanceMax: '',
  standbyAllowanceMin: '',
  visitAllowanceMax: '',
  visitAllowanceMin: '',
  nightShiftAllowanceMax: '',
  nightShiftAllowanceMin: '',
  bonusMax: '',
  bonusMin: '',
  salaryRemarks: '',
  workStyle: 'シフト制',
  workHours: '',
  holidays: '',
  specialHolidays: '',
  trainingSystem: '',
  probationPeriod: '',
  jobDescription: '',
  requirements: '',
  welcomeRequirements: '',
  selectionProcess: '',
  photoName: '',
  ageLimitEnabled: 'あり',
  ageLimitReason: '定年年齢を上限とするため（省令1号）',
  ageMax: '60',
  ageMin: '20',
  contactPersonId: 'PIC-001',
  companyOverviewId: 'OV-COMP-001',
  divisionOverviewId: 'OV-DIV-001',
  facilityOverviewId: 'OV-FAC-001',
};

export const INITIAL_JOBS: JobFormData[] = [
  {
    id: 'JOB-001',
    title: '介護スタッフ（正社員・夜勤あり）',
    detail: 'ご利用者様の日常生活支援および生活環境整備を担当していただきます。',
    publishStatus: '公開',
    recruitmentBackground: '施設稼働拡大およびチーム体制強化のため増員募集を行います。',
    requiredQualifications: '介護職員初任者研修（旧ヘルパー2級）以上、普通自動車免許（AT限定可）',
    education: '高校卒業以上',
    welfareSelect: '充実制度あり',
    welfareText: '退職金制度、資格取得支援制度、健康診断・予防接種補助、食事補助',
    socialInsurance: '健康保険、厚生年金保険、雇用保険、労災保険 完備',
    commutingMethod: '電車・バス・自転車・マイカー通勤可（駐車場規定あり）',
    salaryType: '月給',
    baseSalaryMax: '260000',
    baseSalaryMin: '220000',
    treatmentImprovementMax: '40000',
    treatmentImprovementMin: '30000',
    qualificationAllowanceMax: '20000',
    qualificationAllowanceMin: '10000',
    businessAllowanceMax: '10000',
    businessAllowanceMin: '5000',
    adjustmentAllowanceMax: '5000',
    adjustmentAllowanceMin: '0',
    standbyAllowanceMax: '3000',
    standbyAllowanceMin: '0',
    visitAllowanceMax: '0',
    visitAllowanceMin: '0',
    nightShiftAllowanceMax: '32000',
    nightShiftAllowanceMin: '24000',
    bonusMax: '600000',
    bonusMin: '400000',
    salaryRemarks: '昇給年1回・賞与年2回（業績連動）。交通費全額支給。',
    workStyle: 'シフト制',
    workHours: '早番 07:00〜16:00 / 日勤 09:00〜18:00 / 遅番 11:00〜20:00 / 夜勤 17:00〜翌09:00',
    holidays: '月9日休み（2月は月8日）、年間休日107日',
    specialHolidays: '年末年始休暇、慶弔休暇、産前産後・育児休暇',
    trainingSystem: '入社時オリエンテーション、プリセプター制度、外部研修支援あり',
    probationPeriod: '3ヶ月（条件変更なし）',
    jobDescription: '食事・入浴・排泄介助、レクリエーション企画・実施、記録作成など。',
    requirements: '介護職員初任者研修（旧ヘルパー2級）以上、普通自動車免許（AT限定可）',
    welcomeRequirements: '介護福祉士資格をお持ちの方、施設介護経験1年以上の方',
    selectionProcess: '書類選考 → 面接（1〜2回） → 内定',
    photoName: 'care_facility_01.jpg',
    ageLimitEnabled: 'あり',
    ageLimitReason: '定年年齢を上限とするため（例外事由1号）',
    ageMax: '60',
    ageMin: '20',
    contactPersonId: 'PIC-001',
    companyOverviewId: 'OV-COMP-001',
    divisionOverviewId: 'OV-DIV-001',
    facilityOverviewId: 'OV-FAC-001',
    createdAt: '2026-10-15',
    updatedAt: '2026-11-20',
  },
  {
    id: 'JOB-002',
    title: '生活相談員（日勤のみ・駅チカ施設）',
    detail: 'ご入居者様・ご家族様の相談対応やケアプラン作成支援、関係機関との連携を行います。',
    publishStatus: '公開',
    recruitmentBackground: '相談業務の専任体制拡充に伴う募集です。',
    requiredQualifications: '社会福祉主事任用資格、社会福祉士、精神保健福祉士、または介護福祉士',
    education: '短大・専門・大学卒業以上',
    welfareSelect: '標準制度あり',
    welfareText: '慶弔見舞金、永年勤続表彰、研修参加補助',
    socialInsurance: '健康保険、厚生年金保険、雇用保険、労災保険 完備',
    commutingMethod: '電車・バス通勤可（交通費支給規定あり）',
    salaryType: '月給',
    baseSalaryMax: '300000',
    baseSalaryMin: '250000',
    treatmentImprovementMax: '35000',
    treatmentImprovementMin: '25000',
    qualificationAllowanceMax: '25000',
    qualificationAllowanceMin: '15000',
    businessAllowanceMax: '15000',
    businessAllowanceMin: '10000',
    adjustmentAllowanceMax: '10000',
    adjustmentAllowanceMin: '5000',
    standbyAllowanceMax: '0',
    standbyAllowanceMin: '0',
    visitAllowanceMax: '0',
    visitAllowanceMin: '0',
    nightShiftAllowanceMax: '0',
    nightShiftAllowanceMin: '0',
    bonusMax: '700000',
    bonusMin: '500000',
    salaryRemarks: '役職手当別途支給。残業代1分単位支給。',
    workStyle: '日勤常勤',
    workHours: '09:00〜18:00（休憩60分）',
    holidays: '完全週休2日制（シフト制）、年間休日112日',
    specialHolidays: '夏季休暇、年末年始休暇、有給休暇',
    trainingSystem: '相談員向け業務マニュアル完備、本部スーパーバイザーによる同行指導',
    probationPeriod: '3ヶ月（試用期間中の給与同額）',
    jobDescription: '入退所手続き、ご家族面談、ケアマネジャー・医療機関との連絡調整。',
    requirements: '社会福祉主事任用資格、社会福祉士、精神保健福祉士、または介護福祉士',
    welcomeRequirements: '生活相談員経験、マネジメント経験',
    selectionProcess: '書類選考 → 面接 → 内定',
    photoName: 'consultation_room.jpg',
    ageLimitEnabled: 'あり',
    ageLimitReason: '定年年齢を上限とするため（例外事由1号）',
    ageMax: '65',
    ageMin: '22',
    contactPersonId: 'PIC-002',
    companyOverviewId: 'OV-COMP-002',
    divisionOverviewId: 'OV-DIV-001',
    facilityOverviewId: 'OV-FAC-002',
    createdAt: '2026-11-02',
    updatedAt: '2026-11-22',
  },
];

export const INITIAL_JOB_SUMMARIES: JobSummaryItem[] = [
  {
    id: 'SUM-001',
    status: '公開中',
    jobName: '介護スタッフ（正社員・夜勤あり）',
    mediaList: ['Indeed', '求人ボックス', '自社採用サイト'],
    createdAt: '2026-10-15',
    updatedAt: '2026-11-20',
  },
  {
    id: 'SUM-002',
    status: '公開中',
    jobName: '生活相談員（日勤のみ・駅チカ施設）',
    mediaList: ['Indeed', 'ハローワーク'],
    createdAt: '2026-11-02',
    updatedAt: '2026-11-22',
  },
  {
    id: 'SUM-003',
    status: '停止中',
    jobName: '看護スタッフ（パート・週2日〜）',
    mediaList: ['求人ボックス'],
    createdAt: '2026-09-10',
    updatedAt: '2026-11-05',
  },
];
```[cite: 1]

---

### 2. `components/ui/FormControls.tsx`
カード枠、フォーム項目、入力欄、ボタンなどの共通UI部品です[cite: 1]。

```tsx
'use client';

import React from 'react';

interface SectionCardProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const SectionCard = ({
  title,
  subtitle,
  actions,
  children,
  className = '',
}: SectionCardProps) => (
  <section className={`bg-white border-2 border-[#FFDB87] rounded-md shadow-xs ${className}`}>
    {(title || actions) && (
      <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex flex-wrap items-center justify-between gap-4 bg-white">
        <div>
          {title && <h2 className="text-lg font-bold text-[#2E1F00]">{title}</h2>}
          {subtitle && <p className="text-xs text-[#7A5400] mt-0.5">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    )}
    <div className="p-5">{children}</div>
  </section>
);

interface FieldRowProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  hint?: string;
}

export const FieldRow = ({ label, required = false, children, hint }: FieldRowProps) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-bold text-[#363636] flex items-center gap-1">
      <span>{label}</span>
      {required && <span className="text-red-600">*</span>}
    </label>
    {children}
    {hint && <span className="text-[11px] text-[#7A5400]">{hint}</span>}
  </div>
);

export const TextInput = ({
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={`w-full border-2 border-[#FFDB87] rounded px-3 py-2 text-sm text-[#363636] bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FFDB87] focus:border-[#FFDB87] disabled:bg-[#FFC547]/15 disabled:text-[#363636] ${className}`}
    {...props}
  />
);

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  rows?: number;
}

export const TextArea = ({ rows = 3, className = '', ...props }: TextAreaProps) => (
  <textarea
    rows={rows}
    className={`w-full border-2 border-[#FFDB87] rounded px-3 py-2 text-sm text-[#363636] bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FFDB87] focus:border-[#FFDB87] disabled:bg-[#FFC547]/15 disabled:text-[#363636] ${className}`}
    {...props}
  />
);

type SelectOption = string | { value: string; label: string };

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  placeholder?: string;
}

export const SelectInput = ({
  options,
  placeholder,
  className = '',
  ...props
}: SelectInputProps) => (
  <select
    className={`w-full border-2 border-[#FFDB87] rounded px-3 py-2 text-sm text-[#363636] bg-white focus:outline-none focus:ring-2 focus:ring-[#FFDB87] focus:border-[#FFDB87] disabled:bg-[#FFC547]/15 ${className}`}
    {...props}
  >
    {placeholder && <option value="">{placeholder}</option>}
    {options.map((opt) => {
      const value = typeof opt === 'string' ? opt : opt.value;
      const label = typeof opt === 'string' ? opt : opt.label;
      return (
        <option key={value} value={value}>
          {label}
        </option>
      );
    })}
  </select>
);

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md';

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const ActionButton = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: ActionButtonProps) => {
  const base =
    'inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 cursor-pointer';
  const sizes: Record<ButtonSize, string> = {
    sm: 'px-2.5 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
  };
  const variants: Record<ButtonVariant, string> = {
    primary:
      'bg-[#FFB413] text-[#363636] font-bold hover:bg-[#FFC547] focus:ring-[#FFDB87] border-2 border-[#FFDB87]',
    secondary:
      'bg-[#7A5400] text-white hover:bg-[#5E4000] focus:ring-[#FFDB87] border-2 border-[#FFDB87]',
    danger:
      'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 border-2 border-[#FFDB87]',
    outline:
      'bg-white text-[#363636] border-2 border-[#FFDB87] hover:bg-[#FFC547]/20 focus:ring-[#FFDB87]',
    ghost:
      'bg-transparent text-[#363636] border-2 border-transparent hover:border-[#FFDB87] hover:bg-[#FFC547]/20 focus:ring-[#FFDB87]',
  };
  return (
    <button
      type={type}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
```[cite: 1]

---

### 3. `components/ui/StatusAndToast.tsx`
ステータスバッジと通知バナーです[cite: 1]。

```tsx
'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, string> = {
    有効: 'bg-emerald-100 text-emerald-800 border-2 border-[#FFDB87]',
    使用中: 'bg-emerald-100 text-emerald-800 border-2 border-[#FFDB87]',
    公開: 'bg-[#FFC547]/45 text-[#2E1F00] border-2 border-[#FFDB87]',
    公開中: 'bg-[#FFC547]/45 text-[#2E1F00] border-2 border-[#FFDB87]',
    停止中: 'bg-rose-100 text-rose-800 border-2 border-[#FFDB87]',
    未公開: 'bg-[#FFB413]/30 text-[#7A5400] border-2 border-[#FFDB87]',
  };
  const style = map[status] || 'bg-white text-[#363636] border-2 border-[#FFDB87]';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${style}`}
    >
      {status}
    </span>
  );
};

export const ToastBanner = ({ message }: { message: string }) => {
  if (!message) return null;
  return (
    <div className="mb-4 px-4 py-3 rounded-md bg-emerald-50 border-2 border-[#FFDB87] text-emerald-800 text-sm font-medium flex items-center gap-2 shadow-xs">
      <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
      <span>{message}</span>
    </div>
  );
};
```[cite: 1]

---

### 4. `components/ui/Modals.tsx`
削除確認、担当者選択、担当者新規追加、概要一括選択の各モーダルです[cite: 1]。

```tsx
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Plus, X } from 'lucide-react';
import {
  BasicEntityRecord,
  ContactPerson,
  OverviewItem,
} from '../../data/mockData';
import {
  ActionButton,
  FieldRow,
  SelectInput,
  TextArea,
} from './FormControls';

interface ConfirmModalProps {
  isOpen: boolean;
  title?: string;
  message?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmModal = ({
  isOpen,
  title,
  message,
  onCancel,
  onConfirm,
}: ConfirmModalProps) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4">
      <div className="bg-white border-2 border-[#FFDB87] rounded-md shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between bg-white">
          <h3 className="text-base font-bold text-[#2E1F00]">{title || '削除の確認'}</h3>
          <button
            type="button"
            onClick={onCancel}
            className="text-[#363636] hover:opacity-75 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5 text-sm text-[#363636] leading-relaxed">
          {message || '選択したデータを削除します。よろしいですか？'}
        </div>
        <div className="px-5 py-3.5 bg-white border-t-2 border-[#FFDB87] flex justify-end gap-2">
          <ActionButton variant="outline" onClick={onCancel}>
            キャンセル
          </ActionButton>
          <ActionButton variant="danger" onClick={onConfirm}>
            削除する
          </ActionButton>
        </div>
      </div>
    </div>
  );
};

interface ContactPersonModalProps {
  isOpen: boolean;
  contactPersons?: ContactPerson[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export const ContactPersonModal = ({
  isOpen,
  contactPersons = [],
  selectedId,
  onSelect,
  onClose,
}: ContactPersonModalProps) => {
  const [tempId, setTempId] = useState(selectedId || contactPersons[0]?.id || '');

  useEffect(() => {
    if (isOpen) {
      setTempId(selectedId || contactPersons[0]?.id || '');
    }
  }, [isOpen, selectedId, contactPersons]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4">
      <div className="bg-white border-2 border-[#FFDB87] rounded-md shadow-xl w-full max-w-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between bg-white">
          <h3 className="text-base font-bold text-[#2E1F00]">担当者IDの選択</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#363636] hover:opacity-75 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 max-h-[65vh] overflow-y-auto space-y-2.5">
          {contactPersons.length === 0 ? (
            <p className="text-xs text-[#7A5400]">選択可能な担当者が登録されていません。</p>
          ) : (
            contactPersons.map((cp) => {
              const checked = tempId === cp.id;
              return (
                <label
                  key={cp.id}
                  className={`flex items-start gap-3 p-3.5 rounded border-2 cursor-pointer transition-colors ${
                    checked
                      ? 'border-[#FFDB87] bg-[#FFC547]/25'
                      : 'border-[#FFDB87] bg-white hover:bg-[#FFC547]/10'
                  }`}
                >
                  <input
                    type="radio"
                    name="contactPersonRadio"
                    value={cp.id}
                    checked={checked}
                    onChange={() => setTempId(cp.id)}
                    className="mt-1 h-4 w-4 accent-[#C78800] cursor-pointer"
                  />
                  <div className="flex-1 min-w-0 text-sm space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#2E1F00] text-[#FFC547] text-xs font-bold">
                        {cp.code}
                      </span>
                      <span className="font-bold text-[#363636]">
                        {cp.corpName} / {cp.deptName} / {cp.facilityName}
                      </span>
                    </div>
                    <div className="text-xs text-[#363636] space-y-0.5">
                      {(cp.contactInfoLines || []).map((line, idx) => (
                        <div key={idx}>{line}</div>
                      ))}
                    </div>
                  </div>
                </label>
              );
            })
          )}
        </div>

        <div className="px-5 py-3.5 bg-white border-t-2 border-[#FFDB87] flex justify-end gap-2">
          <ActionButton variant="outline" onClick={onClose}>
            キャンセル
          </ActionButton>
          <ActionButton
            onClick={() => {
              if (tempId) onSelect(tempId);
              onClose();
            }}
          >
            決定
          </ActionButton>
        </div>
      </div>
    </div>
  );
};

interface ContactPersonCreateModalProps {
  isOpen: boolean;
  corpRecords?: BasicEntityRecord[];
  deptRecords?: BasicEntityRecord[];
  facilityRecords?: BasicEntityRecord[];
  existingCount?: number;
  onAddContactPerson: (created: ContactPerson) => void;
  onClose: () => void;
}

export const ContactPersonCreateModal = ({
  isOpen,
  corpRecords = [],
  deptRecords = [],
  facilityRecords = [],
  existingCount = 0,
  onAddContactPerson,
  onClose,
}: ContactPersonCreateModalProps) => {
  const corpOptions = useMemo(() => {
    const names = corpRecords.map((c) => c.name);
    return names.length > 0 ? names : ['株式会社スプーンホールディングス'];
  }, [corpRecords]);

  const deptOptions = useMemo(() => {
    const names = deptRecords.map((d) => d.name);
    return names.length > 0 ? names : ['首都圏介護事業部'];
  }, [deptRecords]);

  const facilityOptions = useMemo(() => {
    const names = facilityRecords.map((f) => f.name);
    return names.length > 0 ? names : ['新宿ケアセンター'];
  }, [facilityRecords]);

  const [selectedCorp, setSelectedCorp] = useState(corpOptions[0] || '');
  const [selectedDept, setSelectedDept] = useState(deptOptions[0] || '');
  const [selectedFacility, setSelectedFacility] = useState(facilityOptions[0] || '');
  const [contactInfoText, setContactInfoText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSelectedCorp(corpOptions[0] || '');
      setSelectedDept(deptOptions[0] || '');
      setSelectedFacility(facilityOptions[0] || '');
      setContactInfoText('');
      setErrorMsg('');
    }
  }, [isOpen, corpOptions, deptOptions, facilityOptions]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCorp || !selectedDept || !selectedFacility || !contactInfoText.trim()) {
      setErrorMsg('法人・事業部・施設名および担当者情報をすべて入力してください。');
      return;
    }
    const nextNumber = String(existingCount + 1).padStart(3, '0');
    const nextCode = `PIC-${nextNumber}`;
    const lines = contactInfoText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    onAddContactPerson({
      id: `${nextCode}-${Date.now()}`,
      code: nextCode,
      corpName: selectedCorp,
      deptName: selectedDept,
      facilityName: selectedFacility,
      contactInfoLines: lines,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white border-2 border-[#FFDB87] rounded-md shadow-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between bg-white">
          <h3 className="text-base font-bold text-[#363636]">担当者情報の追加</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#363636] hover:opacity-75 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-[#363636]">
          {errorMsg && (
            <div className="p-3 rounded bg-red-50 border-2 border-[#FFDB87] text-xs text-red-700 font-medium">
              {errorMsg}
            </div>
          )}

          <FieldRow label="法人" required>
            <SelectInput
              value={selectedCorp}
              onChange={(e) => setSelectedCorp(e.target.value)}
              options={corpOptions}
            />
          </FieldRow>

          <FieldRow label="事業部" required>
            <SelectInput
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              options={deptOptions}
            />
          </FieldRow>

          <FieldRow label="施設名" required>
            <SelectInput
              value={selectedFacility}
              onChange={(e) => setSelectedFacility(e.target.value)}
              options={facilityOptions}
            />
          </FieldRow>

          <FieldRow
            label="担当者情報"
            required
            hint="複数行で入力すると行ごとに整理して表示されます。"
          >
            <TextArea
              rows={4}
              value={contactInfoText}
              onChange={(e) => setContactInfoText(e.target.value)}
              placeholder={
                '例:\n採用担当者: 鈴木 一郎（採用支援グループ）\n連絡先: 03-5555-9999 / pic04@spoon-example.jp\n対応時間: 平日 09:00〜18:00'
              }
            />
          </FieldRow>

          <div className="pt-2 flex justify-end gap-2 border-t-2 border-[#FFDB87]">
            <ActionButton variant="outline" onClick={onClose}>
              キャンセル
            </ActionButton>
            <ActionButton type="submit">
              <Plus size={15} className="mr-1.5" />
              追加
            </ActionButton>
          </div>
        </form>
      </div>
    </div>
  );
};

interface CombinedOverviewModalProps {
  isOpen: boolean;
  companyItems?: OverviewItem[];
  divisionItems?: OverviewItem[];
  facilityItems?: OverviewItem[];
  selectedCompanyId?: string;
  selectedDivisionId?: string;
  selectedFacilityId?: string;
  onSelectAll: (ids: {
    companyOverviewId: string;
    divisionOverviewId: string;
    facilityOverviewId: string;
  }) => void;
  onClose: () => void;
}

export const CombinedOverviewModal = ({
  isOpen,
  companyItems = [],
  divisionItems = [],
  facilityItems = [],
  selectedCompanyId,
  selectedDivisionId,
  selectedFacilityId,
  onSelectAll,
  onClose,
}: CombinedOverviewModalProps) => {
  const [tempCompanyId, setTempCompanyId] = useState(selectedCompanyId || '');
  const [tempDivisionId, setTempDivisionId] = useState(selectedDivisionId || '');
  const [tempFacilityId, setTempFacilityId] = useState(selectedFacilityId || '');

  useEffect(() => {
    if (isOpen) {
      setTempCompanyId(selectedCompanyId || companyItems[0]?.id || '');
      setTempDivisionId(selectedDivisionId || divisionItems[0]?.id || '');
      setTempFacilityId(selectedFacilityId || facilityItems[0]?.id || '');
    }
  }, [
    isOpen,
    selectedCompanyId,
    selectedDivisionId,
    selectedFacilityId,
    companyItems,
    divisionItems,
    facilityItems,
  ]);

  if (!isOpen) return null;

  const renderRadioList = (
    items: OverviewItem[],
    groupName: string,
    tempId: string,
    setTempId: (id: string) => void,
    emptyMessage: string
  ) => {
    if (items.length === 0) {
      return <p className="text-xs text-[#7A5400]">{emptyMessage}</p>;
    }
    return (
      <div className="space-y-2">
        {items.map((item) => {
          const checked = tempId === item.id;
          return (
            <label
              key={item.id}
              className={`flex items-start gap-3 p-3 rounded border-2 cursor-pointer transition-colors ${
                checked
                  ? 'border-[#FFDB87] bg-[#FFC547]/25'
                  : 'border-[#FFDB87] bg-white hover:bg-[#FFC547]/10'
              }`}
            >
              <input
                type="radio"
                name={groupName}
                value={item.id}
                checked={checked}
                onChange={() => setTempId(item.id)}
                className="mt-1 h-4 w-4 accent-[#C78800] cursor-pointer"
              />
              <div className="flex-1 min-w-0 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#363636]">{item.title}</span>
                  {item.updatedAt && (
                    <span className="text-[11px] text-[#7A5400] shrink-0">
                      更新日: {item.updatedAt}
                    </span>
                  )}
                </div>
                {item.body && (
                  <p className="mt-1 text-xs text-[#363636] leading-relaxed">{item.body}</p>
                )}
              </div>
            </label>
          );
        })}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4">
      <div className="bg-white border-2 border-[#FFDB87] rounded-md shadow-xl w-full max-w-3xl overflow-hidden">
        <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between bg-white">
          <h3 className="text-base font-bold text-[#2E1F00]">概要の選択</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#363636] hover:opacity-75 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 max-h-[70vh] overflow-y-auto space-y-6">
          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[#2E1F00] border-b-2 border-[#FFDB87] pb-1.5">
              会社概要
            </h4>
            {renderRadioList(
              companyItems,
              'modalCompanyOverviewRadio',
              tempCompanyId,
              setTempCompanyId,
              '選択可能な会社概要がありません。'
            )}
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[#2E1F00] border-b-2 border-[#FFDB87] pb-1.5">
              事業概要
            </h4>
            {renderRadioList(
              divisionItems,
              'modalDivisionOverviewRadio',
              tempDivisionId,
              setTempDivisionId,
              '選択可能な事業概要がありません。'
            )}
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[#2E1F00] border-b-2 border-[#FFDB87] pb-1.5">
              施設概要
            </h4>
            {renderRadioList(
              facilityItems,
              'modalFacilityOverviewRadio',
              tempFacilityId,
              setTempFacilityId,
              '選択可能な施設概要がありません。'
            )}
          </div>
        </div>

        <div className="px-5 py-3.5 bg-white border-t-2 border-[#FFDB87] flex justify-end gap-2">
          <ActionButton variant="outline" onClick={onClose}>
            キャンセル
          </ActionButton>
          <ActionButton
            onClick={() => {
              onSelectAll({
                companyOverviewId: tempCompanyId,
                divisionOverviewId: tempDivisionId,
                facilityOverviewId: tempFacilityId,
              });
              onClose();
            }}
          >
            決定
          </ActionButton>
        </div>
      </div>
    </div>
  );
};
```[cite: 1]

---

### 5. `components/layout/LoginScreen.tsx` & `components/layout/RestrictedAccessScreen.tsx`
ログイン画面と権限不足時のアクセス制限画面です[cite: 1]。

#### `components/layout/LoginScreen.tsx`
```tsx
'use client';

import React, { useState } from 'react';
import { Role } from '../../data/mockData';
import { ActionButton, FieldRow, SelectInput, TextInput } from '../ui/FormControls';

interface LoginScreenProps {
  onLogin: (email: string, role: Role) => void;
  role: Role;
  setRole: (role: Role) => void;
}

export const LoginScreen = ({ onLogin, role, setRole }: LoginScreenProps) => {
  const [email, setEmail] = useState('yamada@spoon-example.jp');
  const [password, setPassword] = useState('password123');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('メールアドレスを入力してください。');
      return;
    }
    setErrorMsg('');
    onLogin(email.trim(), role);
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#363636] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border-2 border-[#FFDB87] rounded-md shadow-md overflow-hidden">
        <div className="px-6 py-5 bg-[#2E1F00] text-white border-b-2 border-[#FFDB87] flex items-center gap-3">
          <span className="w-9 h-9 rounded bg-[#FFB413] text-white font-black text-base flex items-center justify-center">
            S!
          </span>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-white">Spooon！ 管理画面</div>
            <div className="text-xs text-white/80">採用・拠点・マスタ統合管理システム</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3 rounded bg-red-50 border-2 border-[#FFDB87] text-xs text-red-700 font-medium">
              {errorMsg}
            </div>
          )}

          <FieldRow label="メールアドレス" required>
            <TextInput
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@spoon-example.jp"
            />
          </FieldRow>

          <FieldRow label="パスワード" required>
            <TextInput
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワードを入力"
            />
          </FieldRow>

          <FieldRow label="ログインロール（プロトタイプ検証用）">
            <SelectInput
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              options={[
                { value: 'SuperAdmin', label: 'SuperAdmin（全機能・法人・会社概要）' },
                { value: 'Admin', label: 'Admin（事業所・施設・求人・マスタ）' },
                { value: 'User', label: 'User（求人・施設系中心）' },
              ]}
            />
          </FieldRow>

          <div className="pt-2">
            <ActionButton type="submit" className="w-full py-2.5">
              ログイン
            </ActionButton>
          </div>
        </form>
      </div>
    </div>
  );
};
```[cite: 1]

#### `components/layout/RestrictedAccessScreen.tsx`
```tsx
'use client';

import React from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Role } from '../../data/mockData';
import { ActionButton, SectionCard } from '../ui/FormControls';

interface RestrictedAccessScreenProps {
  currentRole: Role;
  pageLabel: string;
  onGoTop: () => void;
  onBack: () => void;
}

export const RestrictedAccessScreen = ({
  currentRole,
  pageLabel,
  onGoTop,
  onBack,
}: RestrictedAccessScreenProps) => (
  <SectionCard title="アクセス制限">
    <div className="py-8 text-center space-y-4 max-w-md mx-auto">
      <div className="w-12 h-12 rounded-full bg-[#FFC547]/35 border-2 border-[#FFDB87] text-[#2E1F00] flex items-center justify-center mx-auto">
        <ShieldAlert size={24} />
      </div>
      <div className="space-y-1">
        <h3 className="text-base font-bold text-[#2E1F00]">
          「{pageLabel}」へのアクセス権限がありません
        </h3>
        <p className="text-xs text-[#363636] leading-relaxed">
          現在のロール（<strong className="text-[#2E1F00]">{currentRole}</strong>
          ）ではこの画面を表示できません。右上の「ロール切替」から権限を変更するか、許可された画面へ戻ってください。
        </p>
      </div>
      <div className="flex items-center justify-center gap-2 pt-2">
        <ActionButton variant="outline" onClick={onBack}>
          <ArrowLeft size={15} className="mr-1.5" />
          前の画面へ戻る
        </ActionButton>
        <ActionButton onClick={onGoTop}>トップ画面へ戻る</ActionButton>
      </div>
    </div>
  </SectionCard>
);
```[cite: 1]

---

### 6. `components/dashboard/TopDashboard.tsx`
KPIサマリとクイックアクセスを表示するトップ画面です[cite: 1]。

```tsx
'use client';

import React from 'react';
import {
  Account,
  BasicEntityRecord,
  ContactPerson,
  JobFormData,
  JobSummaryItem,
  MasterCategory,
  MasterItem,
  Role,
} from '../../data/mockData';
import { ActionButton, SectionCard } from '../ui/FormControls';

interface TopDashboardProps {
  currentRole: Role;
  userEmail: string;
  jobs: JobFormData[];
  jobSummaries: JobSummaryItem[];
  accounts: Account[];
  corpRecords: BasicEntityRecord[];
  deptRecords: BasicEntityRecord[];
  facilityRecords: BasicEntityRecord[];
  masterItems: Record<MasterCategory, MasterItem[]>;
  contactPersons: ContactPerson[];
  onNavigate: (page: string, masterTab?: string) => void;
}

export const TopDashboard = ({
  currentRole,
  userEmail,
  jobs,
  jobSummaries,
  accounts,
  corpRecords,
  deptRecords,
  facilityRecords,
  masterItems,
  contactPersons,
  onNavigate,
}: TopDashboardProps) => {
  const publishedJobsCount = jobs.filter((j) => j.publishStatus === '公開').length;
  const activeSummariesCount = jobSummaries.filter((s) => s.status === '公開中').length;
  const activeAccountsCount = accounts.filter((a) => a.status === '有効').length;
  const masterCountSum =
    (masterItems.employment?.length || 0) +
    (masterItems.jobType?.length || 0) +
    (masterItems.media?.length || 0) +
    (contactPersons?.length || 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2E1F00]">トップページ</h1>
          <p className="text-xs text-[#7A5400] mt-0.5">
            Spooon！ 管理システムの全体状況と主要メニューへのショートカットです。
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white border-2 border-[#FFDB87] text-xs font-semibold text-[#2E1F00]">
            ログイン中: {userEmail}（{currentRole}）
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-[#FFDB87] rounded-md p-4 shadow-xs">
          <div className="text-xs font-bold text-[#7A5400]">登録求人数</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-[#2E1F00]">{jobs.length}件</span>
            <span className="text-xs font-bold text-[#C78800]">
              公開中: {publishedJobsCount}件
            </span>
          </div>
        </div>

        <div className="bg-white border-2 border-[#FFDB87] rounded-md p-4 shadow-xs">
          <div className="text-xs font-bold text-[#7A5400]">求人サマリ</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-[#2E1F00]">
              {jobSummaries.length}件
            </span>
            <span className="text-xs font-bold text-[#C78800]">
              公開中: {activeSummariesCount}件
            </span>
          </div>
        </div>

        <div className="bg-white border-2 border-[#FFDB87] rounded-md p-4 shadow-xs">
          <div className="text-xs font-bold text-[#7A5400]">法人・事業・施設</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-[#2E1F00]">
              {corpRecords.length + deptRecords.length + facilityRecords.length}件
            </span>
            <span className="text-xs text-[#7A5400]">
              法{corpRecords.length} / 事{deptRecords.length} / 施{facilityRecords.length}
            </span>
          </div>
        </div>

        <div className="bg-white border-2 border-[#FFDB87] rounded-md p-4 shadow-xs">
          <div className="text-xs font-bold text-[#7A5400]">マスタ・アカウント</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-[#2E1F00]">{masterCountSum}項目</span>
            <span className="text-xs font-semibold text-[#7A5400]">
              有効アカウント: {activeAccountsCount}名
            </span>
          </div>
        </div>
      </div>

      <SectionCard
        title="主要機能クイックアクセス"
        subtitle="各業務画面へすぐに移動できます。"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border-2 border-[#FFDB87] rounded-md p-4 bg-white flex flex-col justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-[#2E1F00]">求人管理</div>
              <p className="text-xs text-[#363636] mt-1">
                求人の新規作成・編集・公開設定や、求人媒体掲載サマリの確認を行います。
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ActionButton size="sm" onClick={() => onNavigate('jobList')}>
                求人一覧へ
              </ActionButton>
              <ActionButton size="sm" variant="outline" onClick={() => onNavigate('jobSummary')}>
                求人サマリへ
              </ActionButton>
            </div>
          </div>

          <div className="border-2 border-[#FFDB87] rounded-md p-4 bg-white flex flex-col justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-[#2E1F00]">法人・事業・施設マスタ</div>
              <p className="text-xs text-[#363636] mt-1">
                法人基本情報・会社概要の統合管理や、事業・施設の基本情報・概要を管理します。
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ActionButton
                size="sm"
                onClick={() => onNavigate('masterCorporate', 'corporateBundle')}
              >
                法人（基本・会社概要）
              </ActionButton>
              <ActionButton
                size="sm"
                variant="outline"
                onClick={() => onNavigate('masterFacility', 'facilityBundle')}
              >
                施設マスタ
              </ActionButton>
            </div>
          </div>

          <div className="border-2 border-[#FFDB87] rounded-md p-4 bg-white flex flex-col justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-[#2E1F00]">マスタ管理・アカウント</div>
              <p className="text-xs text-[#363636] mt-1">
                雇用形態・職種・求人媒体・担当者情報や、システム利用アカウントを管理します。
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ActionButton
                size="sm"
                onClick={() => onNavigate('master', 'corporateBundle')}
              >
                マスタ管理へ
              </ActionButton>
              <ActionButton
                size="sm"
                variant="outline"
                onClick={() => onNavigate('accountList')}
              >
                アカウント管理へ
              </ActionButton>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
```[cite: 1]

---

### 7. `components/accounts/AccountViews.tsx`
アカウント一覧・作成・詳細の3画面をまとめたファイルです[cite: 1]。

```tsx
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Edit, Eye, Plus, Save } from 'lucide-react';
import {
  Account,
  AccountStatus,
  OFFICES_WITH_FACILITIES,
  Role,
} from '../../data/mockData';
import {
  ActionButton,
  FieldRow,
  SectionCard,
  SelectInput,
  TextInput,
} from '../ui/FormControls';
import { StatusBadge } from '../ui/StatusAndToast';

interface AccountListProps {
  accounts: Account[];
  onToggleStatus: (id: string) => void;
  onSelectDetail: (id: string) => void;
  onNavigateCreate: () => void;
  onBack: () => void;
}

export const AccountList = ({
  accounts,
  onToggleStatus,
  onSelectDetail,
  onNavigateCreate,
  onBack,
}: AccountListProps) => {
  const [keyword, setKeyword] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredAccounts = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return accounts.filter((acc) => {
      const matchKeyword =
        !q ||
        acc.name.toLowerCase().includes(q) ||
        acc.email.toLowerCase().includes(q) ||
        acc.office.toLowerCase().includes(q) ||
        acc.facility.toLowerCase().includes(q) ||
        acc.id.toLowerCase().includes(q);
      const matchRole = !roleFilter || acc.role === roleFilter;
      const matchStatus = !statusFilter || acc.status === statusFilter;
      return matchKeyword && matchRole && matchStatus;
    });
  }, [accounts, keyword, roleFilter, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">アカウント管理</h1>
        <div className="flex items-center gap-2">
          <ActionButton variant="outline" onClick={onBack}>
            <ArrowLeft size={15} className="mr-1.5" />
            戻る
          </ActionButton>
          <ActionButton onClick={onNavigateCreate}>
            <Plus size={16} className="mr-1.5" />
            アカウント作成
          </ActionButton>
        </div>
      </div>

      <SectionCard title="アカウント一覧">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
          <div className="md:col-span-2">
            <TextInput
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="氏名・メールアドレス・事業所・施設で検索..."
            />
          </div>
          <SelectInput
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            placeholder="すべてのロール"
            options={['SuperAdmin', 'Admin', 'User']}
          />
          <SelectInput
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            placeholder="すべてのステータス"
            options={['有効', '停止中']}
          />
        </div>

        <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
          <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
            <thead className="bg-white">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">ID</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">状態</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">氏名</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  メールアドレス
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">ロール</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  所属事業所 / 施設
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  アクション
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
              {filteredAccounts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-[#7A5400]">
                    該当するアカウントはありません。
                  </td>
                </tr>
              ) : (
                filteredAccounts.map((acc) => (
                  <tr key={acc.id} className="hover:bg-[#FFC547]/15">
                    <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-[#363636]">
                      {acc.id}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusBadge status={acc.status} />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-medium text-[#363636]">
                      {acc.name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">{acc.email}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-white border-2 border-[#FFDB87] text-xs font-semibold text-[#363636]">
                        {acc.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">
                      {acc.office} / {acc.facility}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => onSelectDetail(acc.id)}
                        >
                          <Eye size={13} className="mr-1" />
                          詳細
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant={acc.status === '有効' ? 'danger' : 'secondary'}
                          onClick={() => onToggleStatus(acc.id)}
                        >
                          {acc.status === '有効' ? '停止' : '有効化'}
                        </ActionButton>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
};

interface AccountCreateProps {
  onCreateAccount: (newAcc: Omit<Account, 'id'>) => void;
  onBack: () => void;
}

export const AccountCreate = ({ onCreateAccount, onBack }: AccountCreateProps) => {
  const officeNames = Object.keys(OFFICES_WITH_FACILITIES);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('User');
  const [status, setStatus] = useState<AccountStatus>('有効');
  const [office, setOffice] = useState(officeNames[0] || '本社');
  const [facility, setFacility] = useState(
    OFFICES_WITH_FACILITIES[officeNames[0]]?.[0] || ''
  );
  const [errorMsg, setErrorMsg] = useState('');

  const availableFacilities = OFFICES_WITH_FACILITIES[office] || [];

  const handleOfficeChange = (nextOffice: string) => {
    setOffice(nextOffice);
    const nextFacilities = OFFICES_WITH_FACILITIES[nextOffice] || [];
    setFacility(nextFacilities[0] || '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMsg('氏名とメールアドレスは必須です。');
      return;
    }
    setErrorMsg('');
    onCreateAccount({
      name: name.trim(),
      email: email.trim(),
      role,
      status,
      office,
      facility,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">アカウント作成</h1>
        <ActionButton variant="outline" onClick={onBack}>
          <ArrowLeft size={15} className="mr-1.5" />
          一覧へ戻る
        </ActionButton>
      </div>

      <SectionCard title="新規アカウント情報">
        <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl">
          {errorMsg && (
            <div className="p-3 rounded bg-red-50 border-2 border-[#FFDB87] text-xs text-red-700 font-medium">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldRow label="氏名" required>
              <TextInput
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例: 田中 花子"
              />
            </FieldRow>

            <FieldRow label="メールアドレス" required>
              <TextInput
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="例: tanaka@spoon-example.jp"
              />
            </FieldRow>

            <FieldRow label="ロール">
              <SelectInput
                value={role}
                onChange={(e) => setRole(e.target.value as Role)}
                options={['SuperAdmin', 'Admin', 'User']}
              />
            </FieldRow>

            <FieldRow label="ステータス">
              <SelectInput
                value={status}
                onChange={(e) => setStatus(e.target.value as AccountStatus)}
                options={['有効', '停止中']}
              />
            </FieldRow>

            <FieldRow label="所属事業所">
              <SelectInput
                value={office}
                onChange={(e) => handleOfficeChange(e.target.value)}
                options={officeNames}
              />
            </FieldRow>

            <FieldRow label="所属施設">
              <SelectInput
                value={facility}
                onChange={(e) => setFacility(e.target.value)}
                options={availableFacilities}
              />
            </FieldRow>
          </div>

          <div className="pt-2 flex items-center gap-2">
            <ActionButton type="submit">
              <Save size={15} className="mr-1.5" />
              作成して一覧へ戻る
            </ActionButton>
            <ActionButton variant="outline" onClick={onBack}>
              キャンセル
            </ActionButton>
          </div>
        </form>
      </SectionCard>
    </div>
  );
};

interface AccountDetailProps {
  account?: Account;
  onUpdateAccount: (updated: Account) => void;
  onBack: () => void;
}

export const AccountDetail = ({ account, onUpdateAccount, onBack }: AccountDetailProps) => {
  const officeNames = Object.keys(OFFICES_WITH_FACILITIES);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<Account | undefined>(account);

  useEffect(() => {
    setDraft(account);
    setIsEditing(false);
  }, [account]);

  if (!account || !draft) return null;

  const availableFacilities = OFFICES_WITH_FACILITIES[draft.office] || [];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAccount(draft);
    setIsEditing(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">アカウント詳細（{account.id}）</h1>
        <div className="flex items-center gap-2">
          <ActionButton variant="outline" onClick={onBack}>
            <ArrowLeft size={15} className="mr-1.5" />
            戻る
          </ActionButton>
          {!isEditing ? (
            <ActionButton onClick={() => setIsEditing(true)}>
              <Edit size={15} className="mr-1.5" />
              編集する
            </ActionButton>
          ) : (
            <ActionButton
              variant="outline"
              onClick={() => {
                setDraft(account);
                setIsEditing(false);
              }}
            >
              編集キャンセル
            </ActionButton>
          )}
        </div>
      </div>

      <SectionCard title="アカウント情報" actions={<StatusBadge status={draft.status} />}>
        <form onSubmit={handleSave} className="space-y-4 max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldRow label="アカウントID">
              <TextInput value={draft.id} disabled />
            </FieldRow>

            <FieldRow label="ステータス">
              <SelectInput
                value={draft.status}
                disabled={!isEditing}
                onChange={(e) =>
                  setDraft({ ...draft, status: e.target.value as AccountStatus })
                }
                options={['有効', '停止中']}
              />
            </FieldRow>

            <FieldRow label="氏名" required>
              <TextInput
                value={draft.name}
                disabled={!isEditing}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </FieldRow>

            <FieldRow label="メールアドレス" required>
              <TextInput
                type="email"
                value={draft.email}
                disabled={!isEditing}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              />
            </FieldRow>

            <FieldRow label="ロール">
              <SelectInput
                value={draft.role}
                disabled={!isEditing}
                onChange={(e) => setDraft({ ...draft, role: e.target.value as Role })}
                options={['SuperAdmin', 'Admin', 'User']}
              />
            </FieldRow>

            <FieldRow label="所属事業所">
              <SelectInput
                value={draft.office}
                disabled={!isEditing}
                onChange={(e) => {
                  const nextOffice = e.target.value;
                  const nextFac = OFFICES_WITH_FACILITIES[nextOffice]?.[0] || '';
                  setDraft({ ...draft, office: nextOffice, facility: nextFac });
                }}
                options={officeNames}
              />
            </FieldRow>

            <FieldRow label="所属施設">
              <SelectInput
                value={draft.facility}
                disabled={!isEditing}
                onChange={(e) => setDraft({ ...draft, facility: e.target.value })}
                options={availableFacilities}
              />
            </FieldRow>
          </div>

          {isEditing && (
            <div className="pt-2 flex items-center gap-2">
              <ActionButton type="submit">
                <Save size={15} className="mr-1.5" />
                変更を保存
              </ActionButton>
              <ActionButton
                variant="outline"
                onClick={() => {
                  setDraft(account);
                  setIsEditing(false);
                }}
              >
                キャンセル
              </ActionButton>
            </div>
          )}
        </form>
      </SectionCard>
    </div>
  );
};
```[cite: 1]

---

### 8. `components/master/EntityMasterBundle.tsx` & `components/master/MasterManagement.tsx`
法人・事業・施設の基本情報と概要、およびマスタ管理タブ全体を管理します[cite: 1]。

#### `components/master/EntityMasterBundle.tsx`
```tsx
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Edit, Eye, Plus, Save, Trash2 } from 'lucide-react';
import {
  BasicEntityRecord,
  EntityType,
  OverviewCategory,
  OverviewItem,
  Role,
} from '../../data/mockData';
import {
  ActionButton,
  FieldRow,
  SectionCard,
  TextArea,
  TextInput,
} from '../ui/FormControls';
import { ConfirmModal } from '../ui/Modals';

export const BASIC_META: Record<
  EntityType,
  {
    label: string;
    prefix: string;
    nameLabel: string;
    kanaLabel: string;
    repTitlePlaceholder: string;
  }
> = {
  corporate: {
    label: '法人',
    prefix: 'CORP',
    nameLabel: '法人名',
    kanaLabel: '法人名（カナ）',
    repTitlePlaceholder: '例: 代表取締役',
  },
  department: {
    label: '事業部',
    prefix: 'DEPT',
    nameLabel: '事業部名',
    kanaLabel: '事業部名（カナ）',
    repTitlePlaceholder: '例: 事業部長',
  },
  facility: {
    label: '施設',
    prefix: 'FAC',
    nameLabel: '施設名',
    kanaLabel: '施設名（カナ）',
    repTitlePlaceholder: '例: 施設長',
  },
};

export const createEmptyBasicRecord = (type: EntityType): BasicEntityRecord => ({
  id: '',
  name: '',
  kana: '',
  postalCode: '',
  address: '',
  phone: '',
  fax: '',
  email: '',
  representativeName: '',
  representativeKana: '',
  representativeTitle: BASIC_META[type].repTitlePlaceholder.replace('例: ', ''),
  establishedDate: '2026-04-01',
  corporateNumber: '',
  invoiceNumber: '',
  websiteUrl: '',
  overviewTitle: '',
  overviewBody: '',
  remarks: '',
  createdAt: '2026-12-02',
  updatedAt: '2026-12-02',
});

export const OVERVIEW_CONFIG: Record<OverviewCategory, { key: OverviewCategory; label: string }> = {
  company: { key: 'company', label: '会社概要' },
  division: { key: 'division', label: '事業概要' },
  facility: { key: 'facility', label: '施設概要' },
};

const BUNDLE_OVERVIEW_KEY_BY_TYPE: Record<EntityType, OverviewCategory> = {
  corporate: 'company',
  department: 'division',
  facility: 'facility',
};

interface EntityMasterBundleProps {
  type: EntityType;
  records: BasicEntityRecord[];
  overviewItems: OverviewItem[];
  onSaveRecord: (type: EntityType, record: BasicEntityRecord) => void;
  onDeleteRecord: (type: EntityType, id: string) => void;
  onSaveOverviewItem: (category: OverviewCategory, item: OverviewItem) => void;
  onDeleteOverviewItem: (category: OverviewCategory, id: string) => void;
  currentRole: Role;
}

export const EntityMasterBundle = ({
  type,
  records,
  overviewItems,
  onSaveRecord,
  onDeleteRecord,
  onSaveOverviewItem,
  onDeleteOverviewItem,
  currentRole,
}: EntityMasterBundleProps) => {
  const meta = BASIC_META[type];
  const isCorporateIntegrated = type === 'corporate';
  const overviewKey = BUNDLE_OVERVIEW_KEY_BY_TYPE[type];
  const overviewLabel = isCorporateIntegrated
    ? '会社概要'
    : OVERVIEW_CONFIG[overviewKey]?.label || `${meta.label}概要`;

  const [subSection, setSubSection] = useState<'basic' | 'overview'>('basic');
  const [mode, setMode] = useState<'list' | 'create' | 'edit' | 'view'>('list');
  const [form, setForm] = useState<BasicEntityRecord>(createEmptyBasicRecord(type));
  const [keyword, setKeyword] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<BasicEntityRecord | null>(null);

  const [overviewMode, setOverviewMode] = useState<'list' | 'input' | 'view'>('list');
  const [editingOverviewId, setEditingOverviewId] = useState<string | null>(null);
  const [overviewTitle, setOverviewTitle] = useState('');
  const [overviewBody, setOverviewBody] = useState('');
  const [overviewKeyword, setOverviewKeyword] = useState('');
  const [deleteOverviewTarget, setDeleteOverviewTarget] = useState<OverviewItem | null>(null);

  useEffect(() => {
    setSubSection('basic');
    setMode('list');
    setKeyword('');
    setOverviewMode('list');
    setEditingOverviewId(null);
    setOverviewTitle('');
    setOverviewBody('');
    setOverviewKeyword('');
  }, [type]);

  const isBasicRestricted =
    (type === 'corporate' && currentRole !== 'SuperAdmin') ||
    (type === 'department' && currentRole === 'User');

  const isOverviewRestricted =
    (overviewKey === 'company' && currentRole !== 'SuperAdmin') ||
    (overviewKey === 'division' && currentRole === 'User');

  const filteredRecords = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    if (!q) return records;
    return records.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        (r.address && r.address.toLowerCase().includes(q)) ||
        (r.representativeName && r.representativeName.toLowerCase().includes(q)) ||
        (r.overviewTitle && r.overviewTitle.toLowerCase().includes(q)) ||
        (r.overviewBody && r.overviewBody.toLowerCase().includes(q)) ||
        r.id.toLowerCase().includes(q)
    );
  }, [records, keyword]);

  const filteredOverviewItems = useMemo(() => {
    const q = overviewKeyword.trim().toLowerCase();
    if (!q) return overviewItems;
    return overviewItems.filter(
      (ov) =>
        ov.title.toLowerCase().includes(q) ||
        (ov.body && ov.body.toLowerCase().includes(q)) ||
        ov.id.toLowerCase().includes(q)
    );
  }, [overviewItems, overviewKeyword]);

  const isReadOnly = mode === 'view';

  const getLinkedCompanyOverview = (rec: BasicEntityRecord) => {
    if (rec.overviewTitle || rec.overviewBody) {
      return {
        title: rec.overviewTitle || `会社概要（${rec.name}）`,
        body: rec.overviewBody || '',
      };
    }
    return (
      overviewItems.find((ov) => ov.title.includes(rec.name)) ||
      overviewItems[0] || { title: '', body: '' }
    );
  };

  const openCreate = () => {
    setForm(createEmptyBasicRecord(type));
    setMode('create');
  };

  const openEdit = (rec: BasicEntityRecord) => {
    const linkedOv = isCorporateIntegrated ? getLinkedCompanyOverview(rec) : null;
    setForm({
      ...createEmptyBasicRecord(type),
      ...rec,
      overviewTitle: rec.overviewTitle ?? linkedOv?.title ?? '',
      overviewBody: rec.overviewBody ?? linkedOv?.body ?? '',
    });
    setMode('edit');
  };

  const openView = (rec: BasicEntityRecord) => {
    const linkedOv = isCorporateIntegrated ? getLinkedCompanyOverview(rec) : null;
    setForm({
      ...createEmptyBasicRecord(type),
      ...rec,
      overviewTitle: rec.overviewTitle ?? linkedOv?.title ?? '',
      overviewBody: rec.overviewBody ?? linkedOv?.body ?? '',
    });
    setMode('view');
  };

  const handleSaveBasic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const recordId =
      form.id || `${meta.prefix}-${String(records.length + 1).padStart(3, '0')}`;
    const saved: BasicEntityRecord = {
      ...form,
      id: recordId,
      updatedAt: '2026-12-02',
      createdAt: form.createdAt || '2026-12-02',
    };
    onSaveRecord(type, saved);

    if (isCorporateIntegrated && (form.overviewTitle?.trim() || form.overviewBody?.trim())) {
      onSaveOverviewItem('company', {
        id: `OV-COMP-${recordId}`,
        title: form.overviewTitle?.trim() || `会社概要（${form.name.trim()}）`,
        body: form.overviewBody || '',
        updatedAt: '2026-12-02',
      });
    }

    setMode('list');
  };

  const openNewOverviewInput = () => {
    setEditingOverviewId(null);
    setOverviewTitle('');
    setOverviewBody('');
    setOverviewMode('input');
  };

  const openEditOverviewInput = (item: OverviewItem) => {
    setEditingOverviewId(item.id);
    setOverviewTitle(item.title);
    setOverviewBody(item.body);
    setOverviewMode('input');
  };

  const openViewOverview = (item: OverviewItem) => {
    setEditingOverviewId(item.id);
    setOverviewTitle(item.title);
    setOverviewBody(item.body);
    setOverviewMode('view');
  };

  const handleCancelOverviewInput = () => {
    setEditingOverviewId(null);
    setOverviewTitle('');
    setOverviewBody('');
    setOverviewMode('list');
  };

  const handleSaveOverview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!overviewTitle.trim()) return;
    onSaveOverviewItem(overviewKey, {
      id: editingOverviewId || `OV-${overviewKey.toUpperCase()}-${Date.now()}`,
      title: overviewTitle.trim(),
      body: overviewBody,
      updatedAt: '2026-12-02',
    });
    setOverviewMode('list');
  };

  const renderBasicFormCard = () => (
    <SectionCard
      title={
        isCorporateIntegrated
          ? mode === 'create'
            ? '法人基本情報・会社概要（新規作成）'
            : mode === 'edit'
              ? '法人基本情報・会社概要（編集）'
              : '法人基本情報・会社概要（詳細閲覧）'
          : mode === 'create'
            ? `${meta.label}基本情報（新規作成）`
            : mode === 'edit'
              ? `${meta.label}基本情報（編集）`
              : `${meta.label}基本情報（詳細閲覧）`
      }
      actions={
        <div className="flex items-center gap-2">
          {mode === 'view' && (
            <ActionButton size="sm" variant="outline" onClick={() => setMode('edit')}>
              <Edit size={13} className="mr-1" />
              編集へ切替
            </ActionButton>
          )}
          <ActionButton size="sm" variant="outline" onClick={() => setMode('list')}>
            一覧へ戻る
          </ActionButton>
        </div>
      }
    >
      <form onSubmit={handleSaveBasic} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldRow label={meta.nameLabel} required>
            <TextInput
              value={form.name}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={`${meta.nameLabel}を入力`}
              required
            />
          </FieldRow>

          <FieldRow label={meta.kanaLabel}>
            <TextInput
              value={form.kana}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, kana: e.target.value })}
              placeholder={`${meta.kanaLabel}を入力`}
            />
          </FieldRow>

          <FieldRow label="郵便番号">
            <TextInput
              value={form.postalCode}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
              placeholder="例: 100-0005"
            />
          </FieldRow>

          <FieldRow label="設立・開設日">
            <TextInput
              type="date"
              value={form.establishedDate}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, establishedDate: e.target.value })}
            />
          </FieldRow>

          <div className="md:col-span-2">
            <FieldRow label="所在地">
              <TextInput
                value={form.address}
                disabled={isReadOnly}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="住所を入力"
              />
            </FieldRow>
          </div>

          <FieldRow label="電話番号">
            <TextInput
              value={form.phone}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="例: 03-5555-0100"
            />
          </FieldRow>

          <FieldRow label="FAX番号">
            <TextInput
              value={form.fax}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, fax: e.target.value })}
              placeholder="例: 03-5555-0101"
            />
          </FieldRow>

          <FieldRow label="メールアドレス">
            <TextInput
              type="email"
              value={form.email}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="info@example.jp"
            />
          </FieldRow>

          <FieldRow label="代表者・責任者役職">
            <TextInput
              value={form.representativeTitle}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, representativeTitle: e.target.value })}
              placeholder={meta.repTitlePlaceholder}
            />
          </FieldRow>

          <FieldRow label="代表者・責任者氏名">
            <TextInput
              value={form.representativeName}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, representativeName: e.target.value })}
              placeholder="氏名を入力"
            />
          </FieldRow>

          <FieldRow label="代表者・責任者（カナ）">
            <TextInput
              value={form.representativeKana}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, representativeKana: e.target.value })}
              placeholder="カナを入力"
            />
          </FieldRow>

          {type === 'corporate' && (
            <>
              <FieldRow label="法人番号">
                <TextInput
                  value={form.corporateNumber}
                  disabled={isReadOnly}
                  onChange={(e) => setForm({ ...form, corporateNumber: e.target.value })}
                  placeholder="13桁の法人番号"
                />
              </FieldRow>

              <FieldRow label="適格請求書発行事業者番号">
                <TextInput
                  value={form.invoiceNumber}
                  disabled={isReadOnly}
                  onChange={(e) => setForm({ ...form, invoiceNumber: e.target.value })}
                  placeholder="T + 13桁"
                />
              </FieldRow>
            </>
          )}

          <FieldRow label="WebサイトURL">
            <TextInput
              value={form.websiteUrl}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
              placeholder="https://..."
            />
          </FieldRow>

          <div className="md:col-span-2">
            <FieldRow label="備考">
              <TextArea
                rows={2}
                value={form.remarks}
                disabled={isReadOnly}
                onChange={(e) => setForm({ ...form, remarks: e.target.value })}
                placeholder="補足事項を入力"
              />
            </FieldRow>
          </div>
        </div>

        {isCorporateIntegrated && (
          <div className="pt-4 border-t-2 border-[#FFDB87] space-y-4">
            <div className="text-sm font-bold text-[#2E1F00]">
              会社概要（法人基本情報と統合管理）
            </div>
            <div className="grid grid-cols-1 gap-4">
              <FieldRow label="会社概要タイトル">
                <TextInput
                  value={form.overviewTitle}
                  disabled={isReadOnly}
                  onChange={(e) => setForm({ ...form, overviewTitle: e.target.value })}
                  placeholder={
                    form.name ? `会社概要（${form.name}）` : '会社概要のタイトルを入力'
                  }
                />
              </FieldRow>
              <FieldRow label="会社概要本文">
                <TextArea
                  rows={4}
                  value={form.overviewBody}
                  disabled={isReadOnly}
                  onChange={(e) => setForm({ ...form, overviewBody: e.target.value })}
                  placeholder="会社概要の本文を入力"
                />
              </FieldRow>
            </div>
          </div>
        )}

        {!isReadOnly && (
          <div className="pt-2 flex items-center gap-2">
            <ActionButton type="submit">
              <Save size={15} className="mr-1.5" />
              保存する
            </ActionButton>
            <ActionButton variant="outline" onClick={() => setMode('list')}>
              キャンセル
            </ActionButton>
          </div>
        )}
      </form>
    </SectionCard>
  );

  const renderOverviewSection = () => {
    if (isOverviewRestricted) {
      return (
        <SectionCard title={`${overviewLabel}（アクセス制限）`}>
          <div className="py-6 text-center space-y-2">
            <p className="text-sm font-bold text-[#2E1F00]">
              現在のロール（{currentRole}）では{overviewLabel}を操作できません。
            </p>
            <p className="text-xs text-[#7A5400]">上位ロールに切り替えると操作できます。</p>
          </div>
        </SectionCard>
      );
    }

    if (overviewMode === 'input' || overviewMode === 'view') {
      const ovReadOnly = overviewMode === 'view';
      return (
        <SectionCard
          title={
            ovReadOnly
              ? `${overviewLabel}（詳細閲覧）`
              : editingOverviewId
                ? `${overviewLabel}（編集）`
                : `${overviewLabel}（新規作成）`
          }
          actions={
            <div className="flex items-center gap-2">
              {ovReadOnly && (
                <ActionButton size="sm" variant="outline" onClick={() => setOverviewMode('input')}>
                  <Edit size={13} className="mr-1" />
                  編集へ切替
                </ActionButton>
              )}
              <ActionButton size="sm" variant="outline" onClick={handleCancelOverviewInput}>
                一覧へ戻る
              </ActionButton>
            </div>
          }
        >
          <form onSubmit={handleSaveOverview} className="space-y-4 max-w-3xl">
            <FieldRow label="タイトル" required>
              <TextInput
                value={overviewTitle}
                disabled={ovReadOnly}
                onChange={(e) => setOverviewTitle(e.target.value)}
                placeholder={`例: ${overviewLabel}（○○）`}
                required
              />
            </FieldRow>

            <FieldRow label="概要本文" required>
              <TextArea
                rows={5}
                value={overviewBody}
                disabled={ovReadOnly}
                onChange={(e) => setOverviewBody(e.target.value)}
                placeholder={`${overviewLabel}の詳細本文を入力してください`}
                required
              />
            </FieldRow>

            {!ovReadOnly && (
              <div className="pt-2 flex items-center gap-2">
                <ActionButton type="submit">
                  <Save size={15} className="mr-1.5" />
                  保存する
                </ActionButton>
                <ActionButton variant="outline" onClick={handleCancelOverviewInput}>
                  キャンセル
                </ActionButton>
              </div>
            )}
          </form>
        </SectionCard>
      );
    }

    return (
      <SectionCard
        title={`${overviewLabel}一覧`}
        subtitle={`求人に紐づける${overviewLabel}テンプレートを管理します。`}
        actions={
          <ActionButton size="sm" onClick={openNewOverviewInput}>
            <Plus size={14} className="mr-1" />
            新規登録
          </ActionButton>
        }
      >
        <div className="flex items-center gap-2 mb-4 max-w-md">
          <TextInput
            value={overviewKeyword}
            onChange={(e) => setOverviewKeyword(e.target.value)}
            placeholder="タイトル・本文・IDで検索..."
          />
          {overviewKeyword && (
            <ActionButton variant="outline" onClick={() => setOverviewKeyword('')}>
              クリア
            </ActionButton>
          )}
        </div>

        <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
          <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
            <thead className="bg-white">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">ID</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  タイトル
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  本文抜粋
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  更新日
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  アクション
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
              {filteredOverviewItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#7A5400]">
                    登録された{overviewLabel}はありません。
                  </td>
                </tr>
              ) : (
                filteredOverviewItems.map((ov) => (
                  <tr key={ov.id} className="hover:bg-[#FFC547]/15">
                    <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-[#363636]">
                      {ov.id}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#363636]">{ov.title}</td>
                    <td className="px-4 py-3 text-xs text-[#363636] max-w-md">
                      <div className="line-clamp-2">{ov.body}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">{ov.updatedAt}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => openEditOverviewInput(ov)}
                        >
                          <Edit size={13} className="mr-1" />
                          編集
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => openViewOverview(ov)}
                        >
                          <Eye size={13} className="mr-1" />
                          閲覧
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant="danger"
                          onClick={() => setDeleteOverviewTarget(ov)}
                        >
                          <Trash2 size={13} className="mr-1" />
                          削除
                        </ActionButton>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <ConfirmModal
          isOpen={Boolean(deleteOverviewTarget)}
          title={`${overviewLabel}の削除`}
          message={`「${deleteOverviewTarget?.title || ''}」を削除します。よろしいですか？`}
          onCancel={() => setDeleteOverviewTarget(null)}
          onConfirm={() => {
            if (deleteOverviewTarget) {
              onDeleteOverviewItem(overviewKey, deleteOverviewTarget.id);
            }
            setDeleteOverviewTarget(null);
          }}
        />
      </SectionCard>
    );
  };

  return (
    <div className="space-y-4">
      {!isCorporateIntegrated && (
        <div className="bg-white border-2 border-[#FFDB87] rounded-md p-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSubSection('basic');
                setOverviewMode('list');
              }}
              className={`px-3.5 py-1.5 rounded border-2 text-xs font-bold transition-colors cursor-pointer ${
                subSection === 'basic'
                  ? 'bg-[#FFB413] border-[#FFDB87] text-[#363636]'
                  : 'bg-white border-[#FFDB87] text-[#363636] hover:bg-[#FFC547]/20'
              }`}
            >
              {meta.label}基本情報（{records.length}件）
            </button>
            <button
              type="button"
              onClick={() => {
                setSubSection('overview');
                setMode('list');
              }}
              className={`px-3.5 py-1.5 rounded border-2 text-xs font-bold transition-colors cursor-pointer ${
                subSection === 'overview'
                  ? 'bg-[#FFB413] border-[#FFDB87] text-[#363636]'
                  : 'bg-white border-[#FFDB87] text-[#363636] hover:bg-[#FFC547]/20'
              }`}
            >
              {overviewLabel}（{overviewItems.length}件）
            </button>
          </div>

          <span className="text-xs text-[#7A5400]">
            {meta.label}の基本情報と概要をまとめて管理
          </span>
        </div>
      )}

      {isCorporateIntegrated || subSection === 'basic' ? (
        isBasicRestricted ? (
          <SectionCard title={`${meta.label}基本情報（アクセス制限）`}>
            <div className="py-6 text-center space-y-2">
              <p className="text-sm font-bold text-[#2E1F00]">
                現在のロール（{currentRole}）では{meta.label}基本情報を操作できません。
              </p>
              <p className="text-xs text-[#7A5400]">上位ロールに切り替えると操作できます。</p>
            </div>
          </SectionCard>
        ) : mode === 'create' || mode === 'edit' || mode === 'view' ? (
          renderBasicFormCard()
        ) : (
          <SectionCard
            title={
              isCorporateIntegrated
                ? '法人一覧（法人基本情報・会社概要統合）'
                : `${meta.label}基本情報一覧`
            }
            subtitle={
              isCorporateIntegrated
                ? '法人基本情報と会社概要を同一画面・同一データで管理します。'
                : undefined
            }
            actions={
              <ActionButton size="sm" onClick={openCreate}>
                <Plus size={14} className="mr-1" />
                新規登録
              </ActionButton>
            }
          >
            <div className="flex items-center gap-2 mb-4 max-w-md">
              <TextInput
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder={`${meta.nameLabel}・住所・代表者・概要で検索...`}
              />
              {keyword && (
                <ActionButton variant="outline" onClick={() => setKeyword('')}>
                  クリア
                </ActionButton>
              )}
            </div>

            <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
              <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
                <thead className="bg-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">ID</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      {meta.nameLabel}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      {isCorporateIntegrated ? '会社概要' : '所在地'}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      代表者・責任者
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      更新日
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      アクション
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-[#7A5400]">
                        該当する{meta.label}情報はありません。
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map((rec) => {
                      const linkedOv = isCorporateIntegrated
                        ? getLinkedCompanyOverview(rec)
                        : null;
                      return (
                        <tr key={rec.id} className="hover:bg-[#FFC547]/15">
                          <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-[#363636]">
                            {rec.id}
                          </td>
                          <td className="px-4 py-3 font-medium text-[#363636]">{rec.name}</td>
                          <td className="px-4 py-3 text-[#363636]">
                            {isCorporateIntegrated ? (
                              <div className="space-y-0.5 max-w-md">
                                <div className="text-xs font-bold text-[#2E1F00]">
                                  {linkedOv?.title || '-'}
                                </div>
                                <div className="text-xs text-[#363636] line-clamp-2">
                                  {linkedOv?.body || '-'}
                                </div>
                              </div>
                            ) : (
                              rec.address || '-'
                            )}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-[#363636]">
                            {rec.representativeTitle ? `${rec.representativeTitle} ` : ''}
                            {rec.representativeName || '-'}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-[#363636]">
                            {rec.updatedAt}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <ActionButton
                                size="sm"
                                variant="outline"
                                onClick={() => openEdit(rec)}
                              >
                                <Edit size={13} className="mr-1" />
                                編集
                              </ActionButton>
                              <ActionButton
                                size="sm"
                                variant="outline"
                                onClick={() => openView(rec)}
                              >
                                <Eye size={13} className="mr-1" />
                                閲覧
                              </ActionButton>
                              <ActionButton
                                size="sm"
                                variant="danger"
                                onClick={() => setDeleteTarget(rec)}
                              >
                                <Trash2 size={13} className="mr-1" />
                                削除
                              </ActionButton>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <ConfirmModal
              isOpen={Boolean(deleteTarget)}
              title={`${meta.label}基本情報の削除`}
              message={`「${deleteTarget?.name || ''}」を削除します。よろしいですか？`}
              onCancel={() => setDeleteTarget(null)}
              onConfirm={() => {
                if (deleteTarget) onDeleteRecord(type, deleteTarget.id);
                setDeleteTarget(null);
              }}
            />
          </SectionCard>
        )
      ) : (
        renderOverviewSection()
      )}
    </div>
  );
};
```[cite: 1]

#### `components/master/MasterManagement.tsx`
```tsx
'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Plus, Trash2 } from 'lucide-react';
import {
  BasicEntityRecord,
  ContactPerson,
  EntityType,
  INITIAL_CORP_DATA,
  INITIAL_DEPT_DATA,
  INITIAL_FACILITY_DATA,
  INITIAL_OVERVIEW_DATA,
  MasterCategory,
  MasterItem,
  OverviewCategory,
  OverviewData,
  OverviewItem,
  Role,
} from '../../data/mockData';
import { ActionButton, SectionCard, TextInput } from '../ui/FormControls';
import { ContactPersonCreateModal } from '../ui/Modals';
import { StatusBadge } from '../ui/StatusAndToast';
import { EntityMasterBundle } from './EntityMasterBundle';

type MasterTabKey =
  | 'corporateBundle'
  | 'departmentBundle'
  | 'facilityBundle'
  | MasterCategory
  | 'contacts';

const MASTER_TABS: { key: MasterTabKey; label: string; prefix: string }[] = [
  { key: 'corporateBundle', label: '法人マスタ（法人基本情報・会社概要統合）', prefix: 'CORP' },
  { key: 'departmentBundle', label: '事業マスタ（基本情報・概要）', prefix: 'DEPT' },
  { key: 'facilityBundle', label: '施設マスタ（基本情報・概要）', prefix: 'FAC' },
  { key: 'employment', label: '雇用形態', prefix: 'EMP' },
  { key: 'jobType', label: '職種', prefix: 'JOBT' },
  { key: 'media', label: '求人媒体', prefix: 'MED' },
  { key: 'contacts', label: '担当者情報', prefix: 'PIC' },
];

const BUNDLE_TYPE_BY_TAB: Partial<Record<MasterTabKey, EntityType>> = {
  corporateBundle: 'corporate',
  departmentBundle: 'department',
  facilityBundle: 'facility',
};

const BUNDLE_OVERVIEW_KEY_BY_TYPE: Record<EntityType, OverviewCategory> = {
  corporate: 'company',
  department: 'division',
  facility: 'facility',
};

interface MasterManagementProps {
  masterItems: Record<MasterCategory, MasterItem[]>;
  onUpdateMasterItems: (category: MasterCategory, updatedList: MasterItem[]) => void;
  contactPersons: ContactPerson[];
  onUpdateContactPersons: (nextList: ContactPerson[]) => void;
  corpRecords?: BasicEntityRecord[];
  deptRecords?: BasicEntityRecord[];
  facilityRecords?: BasicEntityRecord[];
  overviewData?: OverviewData;
  onSaveBasicRecord: (type: EntityType, record: BasicEntityRecord) => void;
  onDeleteBasicRecord: (type: EntityType, id: string) => void;
  onSaveOverviewItem: (category: OverviewCategory, item: OverviewItem) => void;
  onDeleteOverviewItem: (category: OverviewCategory, id: string) => void;
  currentRole?: Role;
  initialTab?: string;
  onBack: () => void;
}

export const MasterManagement = ({
  masterItems,
  onUpdateMasterItems,
  contactPersons,
  onUpdateContactPersons,
  corpRecords = INITIAL_CORP_DATA,
  deptRecords = INITIAL_DEPT_DATA,
  facilityRecords = INITIAL_FACILITY_DATA,
  overviewData = INITIAL_OVERVIEW_DATA,
  onSaveBasicRecord,
  onDeleteBasicRecord,
  onSaveOverviewItem,
  onDeleteOverviewItem,
  currentRole = 'SuperAdmin',
  initialTab = 'corporateBundle',
  onBack,
}: MasterManagementProps) => {
  const [activeTab, setActiveTab] = useState<MasterTabKey>(
    (initialTab as MasterTabKey) || 'corporateBundle'
  );
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab as MasterTabKey);
      setEditingId(null);
    }
  }, [initialTab]);

  const currentTabMeta = MASTER_TABS.find((t) => t.key === activeTab);
  const isItemMasterCategory =
    activeTab === 'employment' || activeTab === 'jobType' || activeTab === 'media';
  const currentList: MasterItem[] = isItemMasterCategory ? masterItems[activeTab] || [] : [];
  const bundleType = BUNDLE_TYPE_BY_TAB[activeTab];

  const handleAddMasterItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !isItemMasterCategory || !currentTabMeta) return;
    const nextItem: MasterItem = {
      id: `${currentTabMeta.prefix}-${Date.now()}`,
      name: newName.trim(),
      status: '使用中',
      order: currentList.length + 1,
    };
    onUpdateMasterItems(activeTab, [...currentList, nextItem]);
    setNewName('');
  };

  const handleSaveEditItem = (id: string) => {
    if (!editingName.trim() || !isItemMasterCategory) return;
    onUpdateMasterItems(
      activeTab,
      currentList.map((item) =>
        item.id === id ? { ...item, name: editingName.trim() } : item
      )
    );
    setEditingId(null);
    setEditingName('');
  };

  const handleToggleMasterStatus = (id: string) => {
    if (!isItemMasterCategory) return;
    onUpdateMasterItems(
      activeTab,
      currentList.map((item) =>
        item.id === id
          ? { ...item, status: item.status === '使用中' ? '停止中' : '使用中' }
          : item
      )
    );
  };

  const handleDeleteMasterItem = (id: string) => {
    if (!isItemMasterCategory) return;
    onUpdateMasterItems(
      activeTab,
      currentList.filter((item) => item.id !== id)
    );
  };

  const handleAddContactPerson = (created: ContactPerson) => {
    onUpdateContactPersons([...contactPersons, created]);
  };

  const handleDeleteContactPerson = (id: string) => {
    onUpdateContactPersons(contactPersons.filter((cp) => cp.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">マスタ管理</h1>
        <ActionButton variant="outline" onClick={onBack}>
          <ArrowLeft size={15} className="mr-1.5" />
          戻る
        </ActionButton>
      </div>

      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-md border-2 border-[#FFDB87]">
        {MASTER_TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key);
                setEditingId(null);
              }}
              className={`px-3.5 py-2 rounded border-2 text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#FFB413] border-[#FFDB87] text-[#363636] shadow-2xs'
                  : 'bg-white border-[#FFDB87] text-[#363636] hover:bg-[#FFC547]/20'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'contacts' ? (
        <div className="space-y-4">
          <SectionCard
            title="担当者情報一覧"
            subtitle="「追加」ボタンから法人・事業部・施設名と担当者情報を登録できます。"
            actions={
              <ActionButton onClick={() => setIsContactModalOpen(true)}>
                <Plus size={15} className="mr-1.5" />
                追加
              </ActionButton>
            }
          >
            <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
              <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
                <thead className="bg-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      コード
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      法人 / 事業部 / 施設名
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      担当者情報
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      アクション
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
                  {contactPersons.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-[#7A5400]">
                        登録された担当者情報はありません。
                      </td>
                    </tr>
                  ) : (
                    contactPersons.map((cp) => (
                      <tr key={cp.id} className="hover:bg-[#FFC547]/15">
                        <td className="px-4 py-3 whitespace-nowrap font-mono text-xs font-bold text-[#2E1F00]">
                          {cp.code}
                        </td>
                        <td className="px-4 py-3 text-[#363636]">
                          {cp.corpName} / {cp.deptName} / {cp.facilityName}
                        </td>
                        <td className="px-4 py-3 text-xs text-[#363636] space-y-0.5">
                          {(cp.contactInfoLines || []).map((line, i) => (
                            <div key={i}>{line}</div>
                          ))}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <ActionButton
                            size="sm"
                            variant="danger"
                            onClick={() => handleDeleteContactPerson(cp.id)}
                          >
                            <Trash2 size={13} className="mr-1" />
                            削除
                          </ActionButton>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </SectionCard>

          <ContactPersonCreateModal
            isOpen={isContactModalOpen}
            corpRecords={corpRecords}
            deptRecords={deptRecords}
            facilityRecords={facilityRecords}
            existingCount={contactPersons.length}
            onAddContactPerson={handleAddContactPerson}
            onClose={() => setIsContactModalOpen(false)}
          />
        </div>
      ) : bundleType ? (
        <EntityMasterBundle
          type={bundleType}
          records={
            bundleType === 'corporate'
              ? corpRecords
              : bundleType === 'department'
                ? deptRecords
                : facilityRecords
          }
          overviewItems={overviewData[BUNDLE_OVERVIEW_KEY_BY_TYPE[bundleType]] || []}
          onSaveRecord={onSaveBasicRecord}
          onDeleteRecord={onDeleteBasicRecord}
          onSaveOverviewItem={onSaveOverviewItem}
          onDeleteOverviewItem={onDeleteOverviewItem}
          currentRole={currentRole}
        />
      ) : (
        <SectionCard title={`${currentTabMeta?.label}一覧`}>
          <form
            onSubmit={handleAddMasterItem}
            className="flex flex-wrap items-center gap-2 mb-4 max-w-lg"
          >
            <TextInput
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder={`新しい${currentTabMeta?.label}名を入力...`}
            />
            <ActionButton type="submit">
              <Plus size={15} className="mr-1.5" />
              追加
            </ActionButton>
          </form>

          <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
            <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
              <thead className="bg-white">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">ID</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">状態</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">項目名</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                    アクション
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
                {currentList.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-[#7A5400]">
                      マスタ項目が登録されていません。
                    </td>
                  </tr>
                ) : (
                  currentList.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FFC547]/15">
                      <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-[#363636]">
                        {item.id}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-4 py-3 text-[#363636] font-medium">
                        {editingId === item.id ? (
                          <div className="flex items-center gap-2 max-w-sm">
                            <TextInput
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                            />
                            <ActionButton size="sm" onClick={() => handleSaveEditItem(item.id)}>
                              保存
                            </ActionButton>
                            <ActionButton
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingId(null)}
                            >
                              取消
                            </ActionButton>
                          </div>
                        ) : (
                          item.name
                        )}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <ActionButton
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingId(item.id);
                              setEditingName(item.name);
                            }}
                          >
                            <Edit size={13} className="mr-1" />
                            編集
                          </ActionButton>
                          <ActionButton
                            size="sm"
                            variant={item.status === '使用中' ? 'secondary' : 'primary'}
                            onClick={() => handleToggleMasterStatus(item.id)}
                          >
                            {item.status === '使用中' ? '停止' : '使用'}
                          </ActionButton>
                          <ActionButton
                            size="sm"
                            variant="danger"
                            onClick={() => handleDeleteMasterItem(item.id)}
                          >
                            <Trash2 size={13} className="mr-1" />
                            削除
                          </ActionButton>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}
    </div>
  );
};
```[cite: 1]

---

### 9. `components/jobs/JobFormView.tsx` & `components/jobs/JobViews.tsx`
求人作成・編集・閲覧フォーム、求人一覧、求人サマリをまとめたファイルです[cite: 1]。

#### `components/jobs/JobFormView.tsx`
```tsx
'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Upload } from 'lucide-react';
import {
  ALLOWANCE_UPPER_LOWER_PAIRS,
  ContactPerson,
  EMPTY_JOB_FORM,
  INITIAL_CONTACT_PERSONS,
  INITIAL_OVERVIEW_DATA,
  JobFormData,
  OverviewData,
  PublishStatus,
} from '../../data/mockData';
import {
  ActionButton,
  FieldRow,
  SectionCard,
  SelectInput,
  TextArea,
  TextInput,
} from '../ui/FormControls';
import { CombinedOverviewModal, ContactPersonModal } from '../ui/Modals';
import { StatusBadge } from '../ui/StatusAndToast';

interface JobFormViewProps {
  initialJob?: JobFormData | null;
  isReadOnly?: boolean;
  contactPersons?: ContactPerson[];
  overviewData?: OverviewData;
  onSave: (job: JobFormData) => void;
  onBack: () => void;
  onSwitchToEdit?: () => void;
}

export const JobFormView = ({
  initialJob,
  isReadOnly = false,
  contactPersons = INITIAL_CONTACT_PERSONS,
  overviewData = INITIAL_OVERVIEW_DATA,
  onSave,
  onBack,
  onSwitchToEdit,
}: JobFormViewProps) => {
  const [form, setForm] = useState<JobFormData>({ ...EMPTY_JOB_FORM, ...(initialJob || {}) });
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isOverviewModalOpen, setIsOverviewModalOpen] = useState(false);

  useEffect(() => {
    setForm({ ...EMPTY_JOB_FORM, ...(initialJob || {}) });
  }, [initialJob]);

  const setField = <K extends keyof JobFormData>(key: K, value: JobFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (statusOverride?: PublishStatus) => {
    const payload: JobFormData = {
      ...form,
      publishStatus: statusOverride || form.publishStatus,
      updatedAt: '2026-12-02',
      createdAt: form.createdAt || '2026-12-02',
      id: form.id || `JOB-${Date.now()}`,
    };
    onSave(payload);
  };

  const selectedContact =
    contactPersons.find((cp) => cp.id === form.contactPersonId) || contactPersons[0];

  const companyOptions = overviewData.company || [];
  const divisionOptions = overviewData.division || [];
  const facilityOptions = overviewData.facility || [];

  const selectedCompanyOverview =
    companyOptions.find((item) => item.id === form.companyOverviewId) || companyOptions[0];
  const selectedDivisionOverview =
    divisionOptions.find((item) => item.id === form.divisionOverviewId) || divisionOptions[0];
  const selectedFacilityOverview =
    facilityOptions.find((item) => item.id === form.facilityOverviewId) || facilityOptions[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">
          {isReadOnly
            ? '求人詳細'
            : initialJob?.id
              ? '求人編集・公開設定'
              : '求人公開（新規作成）'}
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          {isReadOnly && onSwitchToEdit && (
            <ActionButton variant="outline" onClick={onSwitchToEdit}>
              <Edit size={15} className="mr-1.5" />
              編集
            </ActionButton>
          )}
          <ActionButton variant="outline" onClick={onBack}>
            <ArrowLeft size={15} className="mr-1.5" />
            戻る
          </ActionButton>
          {!isReadOnly && (
            <>
              <ActionButton variant="secondary" onClick={() => handleSubmit('未公開')}>
                一時保存
              </ActionButton>
              <ActionButton onClick={() => handleSubmit('公開')}>公開</ActionButton>
            </>
          )}
        </div>
      </div>

      <SectionCard title="基本情報・公開設定・募集背景">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldRow label="求人タイトル" required>
            <TextInput
              value={form.title}
              disabled={isReadOnly}
              onChange={(e) => setField('title', e.target.value)}
              placeholder="求人タイトルを入力"
            />
          </FieldRow>

          <FieldRow label="公開状態">
            <div className="flex items-center gap-4 h-[38px]">
              {(['公開', '未公開'] as PublishStatus[]).map((st) => (
                <label
                  key={st}
                  className="inline-flex items-center gap-1.5 text-sm cursor-pointer"
                >
                  <input
                    type="radio"
                    name="publishStatus"
                    value={st}
                    checked={form.publishStatus === st}
                    disabled={isReadOnly}
                    onChange={(e) => setField('publishStatus', e.target.value as PublishStatus)}
                    className="accent-[#C78800]"
                  />
                  <span>{st}</span>
                </label>
              ))}
              <StatusBadge status={form.publishStatus} />
            </div>
          </FieldRow>

          <div className="md:col-span-2">
            <FieldRow label="求人詳細">
              <TextArea
                rows={3}
                value={form.detail}
                disabled={isReadOnly}
                onChange={(e) => setField('detail', e.target.value)}
                placeholder="求人の概要・魅力を入力"
              />
            </FieldRow>
          </div>

          <div className="md:col-span-2">
            <FieldRow label="募集背景">
              <TextArea
                rows={2}
                value={form.recruitmentBackground}
                disabled={isReadOnly}
                onChange={(e) => setField('recruitmentBackground', e.target.value)}
                placeholder="募集背景を入力"
              />
            </FieldRow>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="給与・各種手当・賞与（上限・下限）">
        <div className="mb-4 max-w-xs">
          <FieldRow label="給与形態">
            <SelectInput
              value={form.salaryType}
              disabled={isReadOnly}
              onChange={(e) => setField('salaryType', e.target.value)}
              options={['月給', '日給', '時給', '年俸']}
            />
          </FieldRow>
        </div>

        <div className="border-2 border-[#FFDB87] rounded overflow-x-auto mb-4">
          <div className="min-w-[540px]">
            <div className="grid grid-cols-12 bg-white border-b-2 border-[#FFDB87] text-xs font-bold text-[#2E1F00]">
              <div className="col-span-4 px-4 py-2.5">項目</div>
              <div className="col-span-4 px-4 py-2.5 border-l-2 border-[#FFDB87]">上限</div>
              <div className="col-span-4 px-4 py-2.5 border-l-2 border-[#FFDB87]">下限</div>
            </div>

            <div className="divide-y-2 divide-[#FFDB87] bg-white">
              {ALLOWANCE_UPPER_LOWER_PAIRS.map((pair) => (
                <div key={pair.label} className="grid grid-cols-12 items-center">
                  <div className="col-span-4 px-4 py-2.5 text-sm font-semibold text-[#363636]">
                    {pair.label}
                  </div>
                  <div className="col-span-4 px-4 py-2 border-l-2 border-[#FFDB87]">
                    <div className="flex items-center gap-2">
                      <TextInput
                        type="number"
                        value={form[pair.maxKey]}
                        disabled={isReadOnly}
                        onChange={(e) => setField(pair.maxKey, e.target.value)}
                        placeholder="上限金額"
                      />
                      <span className="text-xs text-[#363636] shrink-0">円</span>
                    </div>
                  </div>
                  <div className="col-span-4 px-4 py-2 border-l-2 border-[#FFDB87]">
                    <div className="flex items-center gap-2">
                      <TextInput
                        type="number"
                        value={form[pair.minKey]}
                        disabled={isReadOnly}
                        onChange={(e) => setField(pair.minKey, e.target.value)}
                        placeholder="下限金額"
                      />
                      <span className="text-xs text-[#363636] shrink-0">円</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <FieldRow label="給与の備考">
          <TextArea
            rows={2}
            value={form.salaryRemarks}
            disabled={isReadOnly}
            onChange={(e) => setField('salaryRemarks', e.target.value)}
            placeholder="昇給・賞与・固定残業代・交通費などの補足"
          />
        </FieldRow>
      </SectionCard>

      <SectionCard title="勤務条件・業務内容・募集要項">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldRow label="勤務形態">
            <TextInput
              value={form.workStyle}
              disabled={isReadOnly}
              onChange={(e) => setField('workStyle', e.target.value)}
              placeholder="例: シフト制 / 日勤常勤"
            />
          </FieldRow>

          <FieldRow label="試用・研修期間">
            <TextInput
              value={form.probationPeriod}
              disabled={isReadOnly}
              onChange={(e) => setField('probationPeriod', e.target.value)}
              placeholder="例: 3ヶ月"
            />
          </FieldRow>

          <FieldRow label="勤務時間">
            <TextArea
              rows={2}
              value={form.workHours}
              disabled={isReadOnly}
              onChange={(e) => setField('workHours', e.target.value)}
              placeholder="勤務時間を入力"
            />
          </FieldRow>

          <FieldRow label="休日">
            <TextArea
              rows={2}
              value={form.holidays}
              disabled={isReadOnly}
              onChange={(e) => setField('holidays', e.target.value)}
              placeholder="休日を入力"
            />
          </FieldRow>

          <FieldRow label="長期休暇・特別休暇">
            <TextArea
              rows={2}
              value={form.specialHolidays}
              disabled={isReadOnly}
              onChange={(e) => setField('specialHolidays', e.target.value)}
              placeholder="長期休暇・特別休暇を入力"
            />
          </FieldRow>

          <FieldRow label="教育体制・研修">
            <TextArea
              rows={2}
              value={form.trainingSystem}
              disabled={isReadOnly}
              onChange={(e) => setField('trainingSystem', e.target.value)}
              placeholder="教育体制・研修を入力"
            />
          </FieldRow>

          <FieldRow label="保有資格">
            <TextInput
              value={form.requiredQualifications}
              disabled={isReadOnly}
              onChange={(e) => setField('requiredQualifications', e.target.value)}
              placeholder="保有資格を入力"
            />
          </FieldRow>

          <FieldRow label="学歴">
            <TextInput
              value={form.education}
              disabled={isReadOnly}
              onChange={(e) => setField('education', e.target.value)}
              placeholder="学歴を入力"
            />
          </FieldRow>

          <FieldRow label="福利厚生（プルダウン）">
            <SelectInput
              value={form.welfareSelect}
              disabled={isReadOnly}
              onChange={(e) => setField('welfareSelect', e.target.value)}
              options={['充実制度あり', '標準制度あり', '施設規定による']}
            />
          </FieldRow>

          <FieldRow label="福利厚生">
            <TextInput
              value={form.welfareText}
              disabled={isReadOnly}
              onChange={(e) => setField('welfareText', e.target.value)}
              placeholder="福利厚生を入力"
            />
          </FieldRow>

          <FieldRow label="社会保険">
            <TextInput
              value={form.socialInsurance}
              disabled={isReadOnly}
              onChange={(e) => setField('socialInsurance', e.target.value)}
              placeholder="社会保険を入力"
            />
          </FieldRow>

          <FieldRow label="通勤方法">
            <TextInput
              value={form.commutingMethod}
              disabled={isReadOnly}
              onChange={(e) => setField('commutingMethod', e.target.value)}
              placeholder="通勤方法を入力"
            />
          </FieldRow>

          <div className="md:col-span-2">
            <FieldRow label="仕事内容">
              <TextArea
                rows={3}
                value={form.jobDescription}
                disabled={isReadOnly}
                onChange={(e) => setField('jobDescription', e.target.value)}
                placeholder="仕事内容を入力"
              />
            </FieldRow>
          </div>

          <FieldRow label="必須要件">
            <TextArea
              rows={3}
              value={form.requirements}
              disabled={isReadOnly}
              onChange={(e) => setField('requirements', e.target.value)}
              placeholder="必須要件を入力"
            />
          </FieldRow>

          <FieldRow label="歓迎要件">
            <TextArea
              rows={3}
              value={form.welcomeRequirements}
              disabled={isReadOnly}
              onChange={(e) => setField('welcomeRequirements', e.target.value)}
              placeholder="歓迎要件を入力"
            />
          </FieldRow>

          <FieldRow label="選考プロセス">
            <TextArea
              rows={2}
              value={form.selectionProcess}
              disabled={isReadOnly}
              onChange={(e) => setField('selectionProcess', e.target.value)}
              placeholder="選考プロセスを入力"
            />
          </FieldRow>

          <FieldRow label="写真">
            <div className="flex items-center gap-3">
              {!isReadOnly && (
                <label className="inline-flex items-center px-3 py-2 rounded border-2 border-[#FFDB87] bg-white text-sm text-[#363636] hover:bg-[#FFC547]/25 cursor-pointer">
                  <Upload size={15} className="mr-1.5" />
                  <span>画像を選択</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setField('photoName', file.name);
                    }}
                  />
                </label>
              )}
              <span className="text-xs text-[#363636]">
                {form.photoName || '未選択（サンプル画像表示）'}
              </span>
            </div>
          </FieldRow>
        </div>
      </SectionCard>

      <SectionCard title="年齢制限">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldRow label="年齢制限の有無">
            <SelectInput
              value={form.ageLimitEnabled}
              disabled={isReadOnly}
              onChange={(e) => setField('ageLimitEnabled', e.target.value)}
              options={['あり', 'なし']}
            />
          </FieldRow>

          <FieldRow label="年齢制限の理由">
            <TextInput
              value={form.ageLimitReason}
              disabled={isReadOnly || form.ageLimitEnabled === 'なし'}
              onChange={(e) => setField('ageLimitReason', e.target.value)}
              placeholder="例外事由などを入力"
            />
          </FieldRow>

          <FieldRow label="年齢上限">
            <div className="flex items-center gap-2">
              <TextInput
                type="number"
                value={form.ageMax}
                disabled={isReadOnly || form.ageLimitEnabled === 'なし'}
                onChange={(e) => setField('ageMax', e.target.value)}
                placeholder="上限年齢"
              />
              <span className="text-xs text-slate-500">歳</span>
            </div>
          </FieldRow>

          <FieldRow label="年齢下限">
            <div className="flex items-center gap-2">
              <TextInput
                type="number"
                value={form.ageMin}
                disabled={isReadOnly || form.ageLimitEnabled === 'なし'}
                onChange={(e) => setField('ageMin', e.target.value)}
                placeholder="下限年齢"
              />
              <span className="text-xs text-slate-500">歳</span>
            </div>
          </FieldRow>
        </div>
      </SectionCard>

      <SectionCard title="担当者ID">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-bold text-[#2E1F00]">
              担当者ID: {selectedContact?.code || '未選択'}
            </div>
            {selectedContact && (
              <div className="text-xs text-slate-600 space-y-0.5">
                <div>
                  {selectedContact.corpName} / {selectedContact.deptName} /{' '}
                  {selectedContact.facilityName}
                </div>
                <div>{selectedContact.contactInfoLines?.[0]}</div>
              </div>
            )}
          </div>
          {!isReadOnly && (
            <ActionButton variant="outline" onClick={() => setIsContactModalOpen(true)}>
              担当者IDを選択
            </ActionButton>
          )}
        </div>
      </SectionCard>

      <SectionCard
        title="概要"
        actions={
          !isReadOnly && (
            <ActionButton variant="outline" onClick={() => setIsOverviewModalOpen(true)}>
              概要の選択
            </ActionButton>
          )
        }
      >
        <div className="space-y-4">
          <div className="pb-4 border-b-2 border-[#FFDB87] space-y-1">
            <div className="text-xs font-bold text-[#7A5400]">会社概要</div>
            <div className="text-sm font-bold text-[#363636]">
              {selectedCompanyOverview?.title || '未選択'}
            </div>
            {selectedCompanyOverview?.body && (
              <div className="text-xs text-[#363636]">{selectedCompanyOverview.body}</div>
            )}
          </div>

          <div className="pb-4 border-b-2 border-[#FFDB87] space-y-1">
            <div className="text-xs font-bold text-[#7A5400]">事業概要</div>
            <div className="text-sm font-bold text-[#363636]">
              {selectedDivisionOverview?.title || '未選択'}
            </div>
            {selectedDivisionOverview?.body && (
              <div className="text-xs text-[#363636]">{selectedDivisionOverview.body}</div>
            )}
          </div>

          <div className="space-y-1">
            <div className="text-xs font-bold text-[#7A5400]">施設概要</div>
            <div className="text-sm font-bold text-[#363636]">
              {selectedFacilityOverview?.title || '未選択'}
            </div>
            {selectedFacilityOverview?.body && (
              <div className="text-xs text-[#363636]">{selectedFacilityOverview.body}</div>
            )}
          </div>
        </div>
      </SectionCard>

      <div className="flex flex-wrap items-center gap-2">
        <ActionButton variant="outline" onClick={onBack}>
          <ArrowLeft size={15} className="mr-1.5" />
          戻る
        </ActionButton>
        {!isReadOnly && (
          <>
            <ActionButton variant="secondary" onClick={() => handleSubmit('未公開')}>
              一時保存
            </ActionButton>
            <ActionButton onClick={() => handleSubmit('公開')}>公開</ActionButton>
          </>
        )}
      </div>

      <ContactPersonModal
        isOpen={isContactModalOpen}
        contactPersons={contactPersons}
        selectedId={form.contactPersonId}
        onSelect={(nextId) => setField('contactPersonId', nextId)}
        onClose={() => setIsContactModalOpen(false)}
      />

      <CombinedOverviewModal
        isOpen={isOverviewModalOpen}
        companyItems={companyOptions}
        divisionItems={divisionOptions}
        facilityItems={facilityOptions}
        selectedCompanyId={selectedCompanyOverview?.id}
        selectedDivisionId={selectedDivisionOverview?.id}
        selectedFacilityId={selectedFacilityOverview?.id}
        onSelectAll={({ companyOverviewId, divisionOverviewId, facilityOverviewId }) => {
          setForm((prev) => ({
            ...prev,
            companyOverviewId: companyOverviewId || prev.companyOverviewId,
            divisionOverviewId: divisionOverviewId || prev.divisionOverviewId,
            facilityOverviewId: facilityOverviewId || prev.facilityOverviewId,
          }));
        }}
        onClose={() => setIsOverviewModalOpen(false)}
      />
    </div>
  );
};
```[cite: 1]

#### `components/jobs/JobViews.tsx`
```tsx
'use client';

import React, { useState, useMemo } from 'react';
import { ArrowLeft, Edit, Eye, Plus, Search, Trash2 } from 'lucide-react';
import {
  ContactPerson,
  JobFormData,
  JobSummaryItem,
  OverviewData,
} from '../../data/mockData';
import {
  ActionButton,
  SectionCard,
  SelectInput,
  TextInput,
} from '../ui/FormControls';
import { ConfirmModal } from '../ui/Modals';
import { StatusBadge } from '../ui/StatusAndToast';
import { JobFormView } from './JobFormView';

interface JobListProps {
  jobs: JobFormData[];
  contactPersons: ContactPerson[];
  overviewData: OverviewData;
  onSaveJob: (saved: JobFormData) => void;
  onDeleteJob: (id: string) => void;
  onBack: () => void;
}

export const JobList = ({
  jobs,
  contactPersons,
  overviewData,
  onSaveJob,
  onDeleteJob,
  onBack,
}: JobListProps) => {
  const [subView, setSubView] = useState<'list' | 'create' | 'edit' | 'view'>('list');
  const [activeJob, setActiveJob] = useState<JobFormData | null>(null);
  const [keyword, setKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<JobFormData | null>(null);

  const filteredJobs = useMemo(() => {
    const q = appliedKeyword.trim().toLowerCase();
    if (!q) return jobs;
    return jobs.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.salaryType.toLowerCase().includes(q) ||
        (j.jobDescription && j.jobDescription.toLowerCase().includes(q))
    );
  }, [jobs, appliedKeyword]);

  if (subView === 'create') {
    return (
      <JobFormView
        initialJob={null}
        isReadOnly={false}
        contactPersons={contactPersons}
        overviewData={overviewData}
        onSave={(saved) => {
          onSaveJob(saved);
          setSubView('list');
        }}
        onBack={() => setSubView('list')}
      />
    );
  }

  if (subView === 'edit') {
    return (
      <JobFormView
        initialJob={activeJob}
        isReadOnly={false}
        contactPersons={contactPersons}
        overviewData={overviewData}
        onSave={(saved) => {
          onSaveJob(saved);
          setSubView('list');
        }}
        onBack={() => setSubView('list')}
      />
    );
  }

  if (subView === 'view') {
    return (
      <JobFormView
        initialJob={activeJob}
        isReadOnly={true}
        contactPersons={contactPersons}
        overviewData={overviewData}
        onSave={() => {}}
        onBack={() => setSubView('list')}
        onSwitchToEdit={() => setSubView('edit')}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">求人一覧</h1>
        <div className="flex items-center gap-2">
          <ActionButton variant="outline" onClick={onBack}>
            <ArrowLeft size={15} className="mr-1.5" />
            戻る
          </ActionButton>
          <ActionButton
            onClick={() => {
              setActiveJob(null);
              setSubView('create');
            }}
          >
            <Plus size={16} className="mr-1.5" />
            新規作成
          </ActionButton>
        </div>
      </div>

      <SectionCard>
        <div className="flex flex-wrap items-center gap-2 mb-4 max-w-lg">
          <TextInput
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setAppliedKeyword(keyword);
            }}
            placeholder="求人タイトル・給与形態・仕事内容で検索..."
          />
          <ActionButton onClick={() => setAppliedKeyword(keyword)}>
            <Search size={15} className="mr-1.5" />
            検索
          </ActionButton>
          {appliedKeyword && (
            <ActionButton
              variant="outline"
              onClick={() => {
                setKeyword('');
                setAppliedKeyword('');
              }}
            >
              クリア
            </ActionButton>
          )}
        </div>

        <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
          <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
            <thead className="bg-white">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">公開状態</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  求人タイトル
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  給与形態・基本給
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">作成日</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">更新日</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  アクション
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
              {filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#7A5400]">
                    該当する求人はありません。
                  </td>
                </tr>
              ) : (
                filteredJobs.map((job) => (
                  <tr key={job.id || job.title} className="hover:bg-[#FFC547]/15">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusBadge status={job.publishStatus} />
                    </td>
                    <td className="px-4 py-3 font-medium text-[#363636]">{job.title}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">
                      {job.salaryType}：
                      {job.baseSalaryMin
                        ? `${Number(job.baseSalaryMin).toLocaleString()}円`
                        : '-'}{' '}
                      〜{' '}
                      {job.baseSalaryMax
                        ? `${Number(job.baseSalaryMax).toLocaleString()}円`
                        : '-'}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">{job.createdAt}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">{job.updatedAt}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setActiveJob(job);
                            setSubView('edit');
                          }}
                        >
                          <Edit size={13} className="mr-1" />
                          編集
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setActiveJob(job);
                            setSubView('view');
                          }}
                        >
                          <Eye size={13} className="mr-1" />
                          閲覧
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant="danger"
                          onClick={() => setDeleteTarget(job)}
                        >
                          <Trash2 size={13} className="mr-1" />
                          削除
                        </ActionButton>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="求人の削除"
        message={`求人「${deleteTarget?.title || ''}」を削除します。よろしいですか？`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget?.id) onDeleteJob(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};

interface JobSummaryProps {
  summaries: JobSummaryItem[];
  onToggleSummaryStatus: (id: string) => void;
  onNavigateJobList: () => void;
  onBack: () => void;
}

export const JobSummary = ({
  summaries,
  onToggleSummaryStatus,
  onNavigateJobList,
  onBack,
}: JobSummaryProps) => {
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('すべて');

  const filteredRows = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return summaries.filter((s) => {
      const matchesKeyword =
        !q ||
        s.id.toLowerCase().includes(q) ||
        s.jobName.toLowerCase().includes(q) ||
        (s.mediaList || []).some((m) => m.toLowerCase().includes(q));
      const matchesStatus = statusFilter === 'すべて' || s.status === statusFilter;
      return matchesKeyword && matchesStatus;
    });
  }, [summaries, keyword, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">求人サマリ</h1>
        <ActionButton variant="outline" onClick={onBack}>
          <ArrowLeft size={15} className="mr-1.5" />
          戻る
        </ActionButton>
      </div>

      <SectionCard
        title="求人媒体掲載状況"
        subtitle="求人ごとの掲載媒体一覧と公開状況を確認できます。"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <div className="md:col-span-2">
            <TextInput
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="ID・求人名・媒体名で検索..."
            />
          </div>
          <SelectInput
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={['すべて', '公開中', '停止中']}
          />
        </div>

        <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
          <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
            <thead className="bg-white">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">状態</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">求人名</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">掲載媒体</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">作成日</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">更新日</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  アクション
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#7A5400]">
                    該当する求人サマリはありません。
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FFC547]/15">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-4 py-3 font-medium text-[#363636]">{row.jobName}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {(row.mediaList || []).map((m) => (
                          <span
                            key={m}
                            className="px-2 py-0.5 rounded bg-white border-2 border-[#FFDB87] text-xs font-medium text-[#363636]"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">{row.createdAt}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">{row.updatedAt}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <ActionButton size="sm" variant="outline" onClick={onNavigateJobList}>
                          <Edit size={13} className="mr-1" />
                          編集
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant={row.status === '公開中' ? 'danger' : 'secondary'}
                          onClick={() => onToggleSummaryStatus(row.id)}
                        >
                          {row.status === '公開中' ? '停止' : '公開'}
                        </ActionButton>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
};
```[cite: 1]

---

### 10. `app/page.tsx`
各コンポーネントを読み込み、サイドバー・ヘッダー・ページ状態・ロール権限を統括するエントリーページです[cite: 1]。

```tsx
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Briefcase,
  ChevronDown,
  ChevronRight,
  Home,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  User,
} from 'lucide-react';
import {
  Account,
  BasicEntityRecord,
  ContactPerson,
  EntityType,
  INITIAL_ACCOUNTS,
  INITIAL_CONTACT_PERSONS,
  INITIAL_CORP_DATA,
  INITIAL_DEPT_DATA,
  INITIAL_FACILITY_DATA,
  INITIAL_JOBS,
  INITIAL_JOB_SUMMARIES,
  INITIAL_MASTER_ITEMS,
  INITIAL_OVERVIEW_DATA,
  JobFormData,
  JobSummaryItem,
  MasterCategory,
  MasterItem,
  OverviewCategory,
  OverviewData,
  OverviewItem,
  Role,
} from '../data/mockData';
import { ActionButton, SelectInput } from '../components/ui/FormControls';
import { ToastBanner } from '../components/ui/StatusAndToast';
import { LoginScreen } from '../components/layout/LoginScreen';
import { RestrictedAccessScreen } from '../components/layout/RestrictedAccessScreen';
import { TopDashboard } from '../components/dashboard/TopDashboard';
import { AccountCreate, AccountDetail, AccountList } from '../components/accounts/AccountViews';
import { BASIC_META, OVERVIEW_CONFIG } from '../components/master/EntityMasterBundle';
import { MasterManagement } from '../components/master/MasterManagement';
import { JobList, JobSummary } from '../components/jobs/JobViews';

interface NavChild {
  id: string;
  label: string;
  masterTab?: string;
  matchPages?: string[];
}

interface NavGroup {
  key: 'job' | 'settings';
  label: string;
  icon: React.ReactNode;
  children: NavChild[];
}

export default function Page() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userEmail, setUserEmail] = useState('yamada@spoon-example.jp');
  const [currentRole, setCurrentRole] = useState<Role>('SuperAdmin');
  const [toastMessage, setToastMessage] = useState('');

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openGroups, setOpenGroups] = useState<{ job: boolean; settings: boolean }>({
    job: true,
    settings: true,
  });

  const [activePage, setActivePage] = useState('dashboard');
  const [masterInitialTab, setMasterInitialTab] = useState('corporateBundle');
  const [pageHistory, setPageHistory] = useState<string[]>(['dashboard']);
  const [selectedAccountId, setSelectedAccountId] = useState('ACC-001');

  const [accounts, setAccounts] = useState<Account[]>(INITIAL_ACCOUNTS);
  const [corpRecords, setCorpRecords] = useState<BasicEntityRecord[]>(INITIAL_CORP_DATA);
  const [deptRecords, setDeptRecords] = useState<BasicEntityRecord[]>(INITIAL_DEPT_DATA);
  const [facilityRecords, setFacilityRecords] =
    useState<BasicEntityRecord[]>(INITIAL_FACILITY_DATA);
  const [masterItems, setMasterItems] =
    useState<Record<MasterCategory, MasterItem[]>>(INITIAL_MASTER_ITEMS);
  const [contactPersons, setContactPersons] =
    useState<ContactPerson[]>(INITIAL_CONTACT_PERSONS);
  const [overviewData, setOverviewData] = useState<OverviewData>(INITIAL_OVERVIEW_DATA);
  const [jobs, setJobs] = useState<JobFormData[]>(INITIAL_JOBS);
  const [jobSummaries, setJobSummaries] = useState<JobSummaryItem[]>(INITIAL_JOB_SUMMARIES);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const isPageAllowedForRole = (page: string, role: Role) => {
    if (page === 'dashboard') return true;
    const accountPages = ['accountList', 'accountCreate', 'accountDetail'];
    if (role === 'SuperAdmin') {
      return true;
    }
    if (role === 'Admin') {
      return (
        page !== 'basicCorporate' &&
        page !== 'overviewCompany' &&
        page !== 'masterCorporate'
      );
    }
    if (role === 'User') {
      if (accountPages.includes(page)) return false;
      if (
        page === 'basicCorporate' ||
        page === 'basicDepartment' ||
        page === 'overviewCompany' ||
        page === 'overviewDivision' ||
        page === 'masterCorporate' ||
        page === 'masterDepartment'
      ) {
        return false;
      }
      return true;
    }
    return false;
  };

  const getTopPageForRole = () => 'dashboard';

  const getPageLabel = (page: string) => {
    const labels: Record<string, string> = {
      dashboard: 'トップページ',
      jobList: '求人一覧',
      jobSummary: '求人サマリ',
      accountList: 'アカウント管理',
      accountCreate: 'アカウント作成',
      accountDetail: 'アカウント詳細',
      master: 'マスタ管理',
      masterCorporate: '法人マスタ（基本情報・会社概要統合）',
      masterDepartment: '事業マスタ（基本情報・概要）',
      masterFacility: '施設マスタ（基本情報・概要）',
      basicCorporate: '法人基本情報・会社概要',
      basicDepartment: '事業部基本情報',
      basicFacility: '施設基本情報',
      overviewCompany: '会社概要',
      overviewDivision: '事業概要',
      overviewFacility: '施設概要',
    };
    return labels[page] || page;
  };

  const navigateTo = (page: string, masterTab: string | null = null) => {
    if (masterTab) {
      setMasterInitialTab(masterTab);
    } else if (page === 'master') {
      setMasterInitialTab(currentRole === 'SuperAdmin' ? 'corporateBundle' : 'facilityBundle');
    }
    setActivePage(page);
    setPageHistory((prev) => [...prev, page]);
  };

  const goToTopPage = () => {
    setActivePage('dashboard');
    setPageHistory((prev) => [...prev, 'dashboard']);
  };

  const handleBack = () => {
    setPageHistory((prev) => {
      if (prev.length <= 1) {
        const fallback = getTopPageForRole();
        setActivePage(fallback);
        return [fallback];
      }
      const next = prev.slice(0, -1);
      setActivePage(next[next.length - 1]);
      return next;
    });
  };

  const handleRoleSwitch = (nextRole: Role) => {
    setCurrentRole(nextRole);
    showToast(`ロールを「${nextRole}」に切り替えました。`);
    if (!isPageAllowedForRole(activePage, nextRole)) {
      const topPage = getTopPageForRole();
      setActivePage(topPage);
      setPageHistory([topPage]);
    }
  };

  const toggleGroup = (groupKey: 'job' | 'settings') => {
    if (!sidebarOpen) {
      setSidebarOpen(true);
      setOpenGroups((prev) => ({ ...prev, [groupKey]: true }));
      return;
    }
    setOpenGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }));
  };

  const handleLogin = (email: string, role: Role) => {
    setUserEmail(email);
    setCurrentRole(role);
    setIsLoggedIn(true);
    const startPage = getTopPageForRole();
    setActivePage(startPage);
    setPageHistory([startPage]);
    showToast(`${email}（${role}）としてログインしました。`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleToggleAccountStatus = (id: string) => {
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === '有効' ? '停止中' : '有効' } : a
      )
    );
    showToast('アカウントのステータスを更新しました。');
  };

  const handleCreateAccount = (newAcc: Omit<Account, 'id'>) => {
    const created: Account = {
      ...newAcc,
      id: `ACC-${String(accounts.length + 1).padStart(3, '0')}`,
    };
    setAccounts((prev) => [...prev, created]);
    navigateTo('accountList');
    showToast(`アカウント「${created.name}」を作成しました。`);
  };

  const handleUpdateAccount = (updatedAcc: Account) => {
    setAccounts((prev) => prev.map((a) => (a.id === updatedAcc.id ? updatedAcc : a)));
    showToast(`アカウント「${updatedAcc.name}」を更新しました。`);
  };

  const handleSaveBasicRecord = (type: EntityType, record: BasicEntityRecord) => {
    const setter =
      type === 'corporate'
        ? setCorpRecords
        : type === 'department'
          ? setDeptRecords
          : setFacilityRecords;

    setter((prev) => {
      const exists = prev.some((item) => item.id === record.id);
      if (exists) {
        return prev.map((item) => (item.id === record.id ? record : item));
      }
      return [...prev, record];
    });
    showToast(`${BASIC_META[type].label}基本情報「${record.name}」を保存しました。`);
  };

  const handleDeleteBasicRecord = (type: EntityType, id: string) => {
    const setter =
      type === 'corporate'
        ? setCorpRecords
        : type === 'department'
          ? setDeptRecords
          : setFacilityRecords;

    setter((prev) => prev.filter((item) => item.id !== id));
    showToast(`${BASIC_META[type].label}基本情報を削除しました。`);
  };

  const handleUpdateMasterItems = (category: MasterCategory, updatedList: MasterItem[]) => {
    setMasterItems((prev) => ({ ...prev, [category]: updatedList }));
    showToast('マスタ情報を更新しました。');
  };

  const handleUpdateContactPersons = (nextList: ContactPerson[]) => {
    setContactPersons(nextList);
    showToast('担当者マスタを更新しました。');
  };

  const handleSaveOverviewItem = (category: OverviewCategory, savedItem: OverviewItem) => {
    setOverviewData((prev) => {
      const list = prev[category] || [];
      const exists = list.some((item) => item.id === savedItem.id);
      const nextList = exists
        ? list.map((item) => (item.id === savedItem.id ? savedItem : item))
        : [...list, savedItem];
      return { ...prev, [category]: nextList };
    });
    showToast(`${OVERVIEW_CONFIG[category].label}「${savedItem.title}」を保存しました。`);
  };

  const handleDeleteOverviewItem = (category: OverviewCategory, id: string) => {
    setOverviewData((prev) => ({
      ...prev,
      [category]: (prev[category] || []).filter((item) => item.id !== id),
    }));
    showToast(`${OVERVIEW_CONFIG[category].label}を削除しました。`);
  };

  const handleSaveJob = (savedJob: JobFormData) => {
    setJobs((prev) => {
      const exists = prev.some((j) => j.id === savedJob.id);
      if (exists) {
        return prev.map((j) => (j.id === savedJob.id ? savedJob : j));
      }
      return [...prev, savedJob];
    });
    showToast(
      `求人「${savedJob.title || '無題'}」を${savedJob.publishStatus}で保存しました。`
    );
  };

  const handleDeleteJob = (id: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    showToast('求人を削除しました。');
  };

  const handleToggleSummaryStatus = (id: string) => {
    setJobSummaries((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: s.status === '公開中' ? '停止中' : '公開中',
              updatedAt: '2026-12-02',
            }
          : s
      )
    );
    showToast('求人サマリのステータスを更新しました。');
  };

  const menuGroups: NavGroup[] = useMemo(() => {
    const rawGroups: NavGroup[] = [
      {
        key: 'job',
        label: '求人',
        icon: <Briefcase size={16} />,
        children: [
          { id: 'jobList', label: '求人一覧' },
          { id: 'jobSummary', label: '求人サマリ' },
        ],
      },
    ];

    return rawGroups
      .map((group) => ({
        ...group,
        children: group.children.filter((child) => isPageAllowedForRole(child.id, currentRole)),
      }))
      .filter((group) => group.children.length > 0);
  }, [currentRole]);

  const settingsGroup: NavGroup | null = useMemo(() => {
    const allowedChildren: NavChild[] = [
      {
        id: 'master',
        label: 'マスタ管理',
        masterTab: currentRole === 'SuperAdmin' ? 'corporateBundle' : 'facilityBundle',
        matchPages: ['master', 'masterCorporate', 'masterDepartment', 'masterFacility'],
      },
      {
        id: 'accountList',
        label: 'アカウント',
        matchPages: ['accountList', 'accountCreate', 'accountDetail'],
      },
    ].filter((child) => isPageAllowedForRole(child.id, currentRole));

    if (allowedChildren.length === 0) return null;

    return {
      key: 'settings',
      label: '設定',
      icon: <Settings size={16} />,
      children: allowedChildren,
    };
  }, [currentRole]);

  const isChildActive = (child: NavChild) => {
    if (child.id === 'masterCorporate') return activePage === 'masterCorporate';
    if (child.id === 'masterDepartment') return activePage === 'masterDepartment';
    if (child.id === 'masterFacility') return activePage === 'masterFacility';
    if (child.matchPages) return child.matchPages.includes(activePage);
    return activePage === child.id;
  };

  const renderCurrentPage = () => {
    if (!isPageAllowedForRole(activePage, currentRole)) {
      return (
        <RestrictedAccessScreen
          currentRole={currentRole}
          pageLabel={getPageLabel(activePage)}
          onGoTop={() => {
            const topPage = getTopPageForRole();
            setActivePage(topPage);
            setPageHistory([topPage]);
          }}
          onBack={handleBack}
        />
      );
    }

    switch (activePage) {
      case 'dashboard':
        return (
          <TopDashboard
            currentRole={currentRole}
            userEmail={userEmail}
            jobs={jobs}
            jobSummaries={jobSummaries}
            accounts={accounts}
            corpRecords={corpRecords}
            deptRecords={deptRecords}
            facilityRecords={facilityRecords}
            masterItems={masterItems}
            contactPersons={contactPersons}
            onNavigate={navigateTo}
          />
        );
      case 'accountList':
        return (
          <AccountList
            accounts={accounts}
            onToggleStatus={handleToggleAccountStatus}
            onSelectDetail={(id) => {
              setSelectedAccountId(id);
              navigateTo('accountDetail');
            }}
            onNavigateCreate={() => navigateTo('accountCreate')}
            onBack={handleBack}
          />
        );
      case 'accountCreate':
        return <AccountCreate onCreateAccount={handleCreateAccount} onBack={handleBack} />;
      case 'accountDetail': {
        const target = accounts.find((a) => a.id === selectedAccountId) || accounts[0];
        return (
          <AccountDetail
            account={target}
            onUpdateAccount={handleUpdateAccount}
            onBack={handleBack}
          />
        );
      }
      case 'masterCorporate':
      case 'basicCorporate':
      case 'overviewCompany':
        return (
          <MasterManagement
            masterItems={masterItems}
            onUpdateMasterItems={handleUpdateMasterItems}
            contactPersons={contactPersons}
            onUpdateContactPersons={handleUpdateContactPersons}
            corpRecords={corpRecords}
            deptRecords={deptRecords}
            facilityRecords={facilityRecords}
            overviewData={overviewData}
            onSaveBasicRecord={handleSaveBasicRecord}
            onDeleteBasicRecord={handleDeleteBasicRecord}
            onSaveOverviewItem={handleSaveOverviewItem}
            onDeleteOverviewItem={handleDeleteOverviewItem}
            currentRole={currentRole}
            initialTab="corporateBundle"
            onBack={handleBack}
          />
        );
      case 'masterDepartment':
      case 'basicDepartment':
      case 'overviewDivision':
        return (
          <MasterManagement
            masterItems={masterItems}
            onUpdateMasterItems={handleUpdateMasterItems}
            contactPersons={contactPersons}
            onUpdateContactPersons={handleUpdateContactPersons}
            corpRecords={corpRecords}
            deptRecords={deptRecords}
            facilityRecords={facilityRecords}
            overviewData={overviewData}
            onSaveBasicRecord={handleSaveBasicRecord}
            onDeleteBasicRecord={handleDeleteBasicRecord}
            onSaveOverviewItem={handleSaveOverviewItem}
            onDeleteOverviewItem={handleDeleteOverviewItem}
            currentRole={currentRole}
            initialTab="departmentBundle"
            onBack={handleBack}
          />
        );
      case 'masterFacility':
      case 'basicFacility':
      case 'overviewFacility':
        return (
          <MasterManagement
            masterItems={masterItems}
            onUpdateMasterItems={handleUpdateMasterItems}
            contactPersons={contactPersons}
            onUpdateContactPersons={handleUpdateContactPersons}
            corpRecords={corpRecords}
            deptRecords={deptRecords}
            facilityRecords={facilityRecords}
            overviewData={overviewData}
            onSaveBasicRecord={handleSaveBasicRecord}
            onDeleteBasicRecord={handleDeleteBasicRecord}
            onSaveOverviewItem={handleSaveOverviewItem}
            onDeleteOverviewItem={handleDeleteOverviewItem}
            currentRole={currentRole}
            initialTab="facilityBundle"
            onBack={handleBack}
          />
        );
      case 'master':
        return (
          <MasterManagement
            masterItems={masterItems}
            onUpdateMasterItems={handleUpdateMasterItems}
            contactPersons={contactPersons}
            onUpdateContactPersons={handleUpdateContactPersons}
            corpRecords={corpRecords}
            deptRecords={deptRecords}
            facilityRecords={facilityRecords}
            overviewData={overviewData}
            onSaveBasicRecord={handleSaveBasicRecord}
            onDeleteBasicRecord={handleDeleteBasicRecord}
            onSaveOverviewItem={handleSaveOverviewItem}
            onDeleteOverviewItem={handleDeleteOverviewItem}
            currentRole={currentRole}
            initialTab={masterInitialTab}
            onBack={handleBack}
          />
        );
      case 'jobList':
        return (
          <JobList
            jobs={jobs}
            contactPersons={contactPersons}
            overviewData={overviewData}
            onSaveJob={handleSaveJob}
            onDeleteJob={handleDeleteJob}
            onBack={handleBack}
          />
        );
      case 'jobSummary':
        return (
          <JobSummary
            summaries={jobSummaries}
            onToggleSummaryStatus={handleToggleSummaryStatus}
            onNavigateJobList={() => navigateTo('jobList')}
            onBack={handleBack}
          />
        );
      default:
        return (
          <TopDashboard
            currentRole={currentRole}
            userEmail={userEmail}
            jobs={jobs}
            jobSummaries={jobSummaries}
            accounts={accounts}
            corpRecords={corpRecords}
            deptRecords={deptRecords}
            facilityRecords={facilityRecords}
            masterItems={masterItems}
            contactPersons={contactPersons}
            onNavigate={navigateTo}
          />
        );
    }
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} role={currentRole} setRole={setCurrentRole} />;
  }

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#363636] flex">
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-16'
        } sticky top-0 h-screen shrink-0 bg-[#2E1F00] text-white flex flex-col transition-all duration-150 border-r-2 border-[#FFDB87]`}
      >
        <div className="h-14 px-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between shrink-0">
          {sidebarOpen ? (
            <button
              type="button"
              onClick={goToTopPage}
              title="トップページへ移動"
              className="flex items-center gap-2 min-w-0 text-left hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span className="w-7 h-7 rounded bg-[#FFB413] text-white font-black text-sm flex items-center justify-center shrink-0">
                S!
              </span>
              <span className="text-lg font-extrabold tracking-tight text-white whitespace-nowrap truncate">
                Spooon！
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={goToTopPage}
              title="トップページへ移動"
              className="w-8 h-8 rounded bg-[#FFB413] text-white font-black text-sm flex items-center justify-center mx-auto hover:bg-[#FFC547] transition-colors cursor-pointer"
            >
              S!
            </button>
          )}
          {sidebarOpen && (
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              title="メニューを隠す"
              className="p-1.5 rounded text-white/80 hover:text-white hover:bg-[#7A5400]/50 shrink-0 cursor-pointer"
            >
              <PanelLeftClose size={17} />
            </button>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto p-2.5 space-y-2" aria-label="メインメニュー">
          <div>
            <button
              type="button"
              onClick={goToTopPage}
              title="トップページ"
              className={`w-full flex items-center ${
                sidebarOpen ? 'gap-2 px-3 py-2.5' : 'justify-center py-2.5'
              } rounded text-xs font-bold transition-colors cursor-pointer ${
                activePage === 'dashboard'
                  ? 'bg-[#FFB413] text-white shadow-xs'
                  : 'bg-[#7A5400]/35 text-white hover:bg-[#7A5400]/55'
              }`}
            >
              <Home size={15} className="shrink-0 text-white" />
              {sidebarOpen && <span className="text-white">トップページ</span>}
            </button>
          </div>

          {menuGroups.map((group) => {
            const isExpanded = sidebarOpen && Boolean(openGroups[group.key]);
            return (
              <div
                key={group.key}
                className="rounded bg-[#7A5400]/25 border-2 border-[#FFDB87]"
              >
                <button
                  type="button"
                  onClick={() => toggleGroup(group.key)}
                  className={`w-full flex items-center ${
                    sidebarOpen ? 'justify-between px-3 py-2.5' : 'justify-center py-2.5'
                  } text-xs font-bold text-white hover:bg-[#7A5400]/40 rounded transition-colors cursor-pointer`}
                >
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <span className="text-white shrink-0">{group.icon}</span>
                    {sidebarOpen && <span className="text-white">{group.label}</span>}
                  </span>
                  {sidebarOpen &&
                    (isExpanded ? (
                      <ChevronDown size={15} className="shrink-0 text-white" />
                    ) : (
                      <ChevronRight size={15} className="shrink-0 text-white" />
                    ))}
                </button>

                {isExpanded && (
                  <ul className="pb-1.5 pt-0.5 space-y-0.5">
                    {group.children.map((child) => {
                      const active = isChildActive(child);
                      return (
                        <li key={child.id}>
                          <button
                            type="button"
                            onClick={() => navigateTo(child.id, child.masterTab)}
                            className={`w-full text-left pl-9 pr-3 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#FFB413] text-white font-bold'
                                : 'text-white/90 hover:bg-[#7A5400]/45 hover:text-white'
                            }`}
                          >
                            {child.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-2.5 border-t-2 border-[#FFDB87] bg-[#2E1F00] shrink-0 space-y-2.5">
          {settingsGroup && (() => {
            const isExpanded = sidebarOpen && Boolean(openGroups[settingsGroup.key]);
            return (
              <div className="rounded bg-[#7A5400]/25 border-2 border-[#FFDB87]">
                <button
                  type="button"
                  onClick={() => toggleGroup(settingsGroup.key)}
                  className={`w-full flex items-center ${
                    sidebarOpen ? 'justify-between px-3 py-2' : 'justify-center py-2'
                  } text-xs font-bold text-white hover:bg-[#7A5400]/40 rounded transition-colors cursor-pointer`}
                >
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <span className="text-white shrink-0">{settingsGroup.icon}</span>
                    {sidebarOpen && <span className="text-white">{settingsGroup.label}</span>}
                  </span>
                  {sidebarOpen &&
                    (isExpanded ? (
                      <ChevronDown size={15} className="shrink-0 text-white" />
                    ) : (
                      <ChevronRight size={15} className="shrink-0 text-white" />
                    ))}
                </button>

                {isExpanded && (
                  <ul className="pb-1.5 pt-0.5 space-y-0.5">
                    {settingsGroup.children.map((child) => {
                      const active = isChildActive(child);
                      return (
                        <li key={child.id}>
                          <button
                            type="button"
                            onClick={() => navigateTo(child.id, child.masterTab)}
                            className={`w-full text-left pl-9 pr-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#FFB413] text-white font-bold'
                                : 'text-white/90 hover:bg-[#7A5400]/45 hover:text-white'
                            }`}
                          >
                            {child.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })()}

          {sidebarOpen ? (
            <>
              <div className="flex items-center gap-2.5 px-1 pt-1">
                <div className="w-8 h-8 rounded-full bg-[#7A5400]/50 flex items-center justify-center text-white shrink-0">
                  <User size={16} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{currentRole}</div>
                  <div className="text-[11px] text-white/80 truncate">{userEmail}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded border-2 border-[#FFDB87] text-xs font-semibold text-white hover:bg-[#7A5400]/45 whitespace-nowrap transition-colors cursor-pointer"
              >
                <LogOut size={14} className="shrink-0 text-white" />
                <span>ログアウト</span>
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2 pt-1">
              <div
                title={`${currentRole} (${userEmail})`}
                className="w-8 h-8 rounded-full bg-[#7A5400]/50 flex items-center justify-center text-white"
              >
                <User size={15} />
              </div>
              <button
                type="button"
                onClick={handleLogout}
                title="ログアウト"
                className="p-2 rounded text-white hover:bg-[#7A5400]/45 cursor-pointer"
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 bg-[#ffffff]">
        <header className="h-14 bg-[#ffffff] border-b-2 border-[#FFDB87] px-4 md:px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={goToTopPage}
              title="トップページへ移動"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border-2 border-[#FFDB87] text-xs font-bold text-[#363636] hover:bg-[#FFC547]/25 transition-colors cursor-pointer shrink-0"
            >
              <Home size={15} className="text-[#363636]" />
              <span className="hidden md:inline">トップ</span>
            </button>
            {!sidebarOpen && (
              <ActionButton
                size="sm"
                variant="outline"
                onClick={() => setSidebarOpen(true)}
              >
                <PanelLeftOpen size={15} className="mr-1.5" />
                メニューを表示
              </ActionButton>
            )}
            <span className="text-xs text-[#363636] whitespace-nowrap truncate">
              Spooon！ プロトタイプ画面（ロール:{' '}
              <strong className="text-[#363636]">{currentRole}</strong> / 現在:{' '}
              <strong className="text-[#363636]">{getPageLabel(activePage)}</strong>）
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label
              htmlFor="header-role-select"
              className="text-xs text-[#363636] whitespace-nowrap hidden sm:inline"
            >
              ロール切替:
            </label>
            <SelectInput
              id="header-role-select"
              value={currentRole}
              onChange={(e) => handleRoleSwitch(e.target.value as Role)}
              options={['SuperAdmin', 'Admin', 'User']}
              className="w-32 sm:w-36 py-1.5 text-xs"
            />
            <ActionButton size="sm" variant="outline" onClick={handleLogout}>
              ログイン画面へ
            </ActionButton>
          </div>
        </header>

        <main className="flex-1 bg-[#ffffff] p-4 md:p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <ToastBanner message={toastMessage} />
            {renderCurrentPage()}
          </div>
        </main>
      </div>
    </div>
  );
}
```[cite: 1]

---

※ `app/layout.tsx` と `app/globals.css` はすでに整っている前提で、`spooon.html` の `<!DOCTYPE html>` や CDN `<script>` は省いてあります[cite: 1]。貼り付けてビルドした際に出るエラーや気になる箇所があれば教えてください。