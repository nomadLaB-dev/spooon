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
  mediaBoardIds?: string[];
}

export interface SummaryMediaItem {
  jobBoardId?: string;
  name: string;
  createdAt: string;
  updatedAt?: string;
  deadline: string;
}

export interface JobSummaryItem {
  id: string;
  status: SummaryStatus;
  jobName: string;
  mediaList: SummaryMediaItem[];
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
  publishStatus: '未公開',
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
    mediaList: [
      {
        name: 'Indeed',
        createdAt: '2026-10-15',
        updatedAt: '2026-11-20',
        deadline: '2026-12-05',
      },
      {
        name: '求人ボックス',
        createdAt: '2026-10-20',
        updatedAt: '2026-11-18',
        deadline: '2026-12-22',
      },
      {
        name: '自社採用サイト',
        createdAt: '2026-10-15',
        updatedAt: '2026-11-10',
        deadline: '2027-01-15',
      },
    ],
    createdAt: '2026-10-15',
    updatedAt: '2026-11-20',
  },
  {
    id: 'SUM-002',
    status: '公開中',
    jobName: '生活相談員（日勤のみ・駅チカ施設）',
    mediaList: [
      {
        name: 'Indeed',
        createdAt: '2026-11-02',
        updatedAt: '2026-11-22',
        deadline: '2026-12-14',
      },
      {
        name: 'ハローワーク',
        createdAt: '2026-11-05',
        updatedAt: '2026-11-19',
        deadline: '2026-12-25',
      },
    ],
    createdAt: '2026-11-02',
    updatedAt: '2026-11-22',
  },
  {
    id: 'SUM-003',
    status: '停止中',
    jobName: '看護スタッフ（パート・週2日〜）',
    mediaList: [
      {
        name: '求人ボックス',
        createdAt: '2026-09-10',
        updatedAt: '2026-11-05',
        deadline: '2026-12-01',
      },
    ],
    createdAt: '2026-09-10',
    updatedAt: '2026-11-05',
  },
];