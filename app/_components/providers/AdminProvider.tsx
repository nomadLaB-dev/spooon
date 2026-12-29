'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Account,
  BasicEntityRecord,
  ContactPerson,
  EntityType,
  JobFormData,
  JobSummaryItem,
  SummaryMediaItem,
  MasterCategory,
  MasterItem,
  OverviewCategory,
  OverviewData,
  OverviewItem,
  Role,
} from '../../_data/mockData';
import { BASIC_META, OVERVIEW_CONFIG } from '../master/EntityMasterBundle';
import { isPageAllowedForRole, pageIdFromPath, pathFor } from '../../_lib/routes';
import { createClient } from '../../_lib/supabase/client';

interface AdminContextValue {
  isLoggedIn: boolean;
  userEmail: string;
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
  toastMessage: string;
  showToast: (msg: string) => void;

  accounts: Account[];
  corpRecords: BasicEntityRecord[];
  deptRecords: BasicEntityRecord[];
  facilityRecords: BasicEntityRecord[];
  masterItems: Record<MasterCategory, MasterItem[]>;
  contactPersons: ContactPerson[];
  overviewData: OverviewData;
  jobs: JobFormData[];
  jobSummaries: JobSummaryItem[];
  viewingJobId: string | null;
  setViewingJobId: (id: string | null) => void;

  navigateTo: (page: string) => void;
  goToTopPage: () => void;
  handleBack: () => void;
  handleLogin: (email: string, role: Role) => void;
  handleLogout: () => void;
  handleRoleSwitch: (role: Role) => void;
  handleOpenJobDetailBySummary: (summary: JobSummaryItem) => void;
  handleUpdateSummaryMedia: (
    summaryId: string,
    mediaName: string,
    patch: { createdAt?: string; deadline?: string; updatedAt?: string }
  ) => void;

  handleSaveSummary: (
    summaryId: string,
    payload: {
      nextStatus?: JobSummaryItem['status'];
      selectedMediaBoardIds: string[];
      mediaDates: Record<string, { createdAt: string; deadline: string }>;
    }
  ) => void;

  handleToggleAccountStatus: (id: string) => void;
  handleCreateAccount: (newAcc: Omit<Account, 'id'>) => void;
  handleUpdateAccount: (updatedAcc: Account) => void;
  handleSaveBasicRecord: (type: EntityType, record: BasicEntityRecord) => void;
  handleDeleteBasicRecord: (type: EntityType, id: string) => void;
  handleUpdateMasterItems: (category: MasterCategory, updatedList: MasterItem[]) => void;
  handleUpdateContactPersons: (nextList: ContactPerson[]) => void;
  handleSaveOverviewItem: (category: OverviewCategory, savedItem: OverviewItem) => void;
  handleDeleteOverviewItem: (category: OverviewCategory, id: string) => void;
  handleSaveJob: (savedJob: JobFormData) => void;
  handleDeleteJob: (id: string) => void;
  handleToggleSummaryStatus: (id: string) => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin は AdminProvider の内側で使用してください。');
  return ctx;
};

const MASTER_TABLE_MAP = {
  employment: 'employment_types',
  jobType: 'job_types',
  media: 'job_boards',
} as const;

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const toUiMasterStatus = (status: string): '使用中' | '停止中' =>
  status === 'active' ? '使用中' : '停止中';

const toDbMasterStatus = (status: '使用中' | '停止中'): 'active' | 'inactive' =>
  status === '使用中' ? 'active' : 'inactive';

const BASIC_TABLE_MAP = {
  corporate: 'companies',
  department: 'divisions',
  facility: 'facilities',
} as const;

const toBasicEntityRecord = (r: {
  id: string;
  name: string;
  name_kana: string | null;
  postal_code: string | null;
  address: string | null;
  tel: string | null;
  fax: string | null;
  email: string | null;
  representative_name: string | null;
  representative_name_kana: string | null;
  representative_position: string | null;
  established_date: string | null;
  corporate_number?: string | null;
  invoice_number?: string | null;
  url: string | null;
  remarks: string | null;
  created_at: string;
  updated_at: string;
}): BasicEntityRecord => ({
  id: r.id,
  name: r.name,
  kana: r.name_kana ?? '',
  postalCode: r.postal_code ?? '',
  address: r.address ?? '',
  phone: r.tel ?? '',
  fax: r.fax ?? '',
  email: r.email ?? '',
  representativeName: r.representative_name ?? '',
  representativeKana: r.representative_name_kana ?? '',
  representativeTitle: r.representative_position ?? '',
  establishedDate: r.established_date ?? '',
  corporateNumber: r.corporate_number ?? '',
  invoiceNumber: r.invoice_number ?? '',
  websiteUrl: r.url ?? '',
  overviewTitle: '',
  overviewBody: '',
  remarks: r.remarks ?? '',
  createdAt: r.created_at.slice(0, 10),
  updatedAt: r.updated_at.slice(0, 10),
});

const toDbBasicPayload = (type: EntityType, record: BasicEntityRecord) => {
  const base = {
    name: record.name,
    name_kana: record.kana || null,
    postal_code: record.postalCode || null,
    address: record.address || null,
    tel: record.phone || null,
    fax: record.fax || null,
    email: record.email || null,
    representative_name: record.representativeName || null,
    representative_name_kana: record.representativeKana || null,
    representative_position: record.representativeTitle || null,
    established_date: record.establishedDate || null,
    url: record.websiteUrl || null,
    remarks: record.remarks || null,
  };

  if (type === 'corporate') {
    return {
      ...base,
      corporate_number: record.corporateNumber || null,
      invoice_number: record.invoiceNumber || null,
    };
  }
  return base;
};

const OVERVIEW_TABLE_MAP = {
  company: 'company_overview_sections',
  division: 'division_overview_sections',
  facility: 'facility_overview_sections',
} as const;

const toOverviewItem = (r: {
  id: string;
  title: string;
  body: string;
  updated_at: string;
}) => ({
  id: r.id,
  title: r.title,
  body: r.body,
  updatedAt: r.updated_at.slice(0, 10),
});

const toNullableNumber = (v?: string): number | null => {
  if (!v || !v.trim()) return null;
  const n = Number(v.replace(/,/g, ''));
  return Number.isNaN(n) ? null : n;
};

const toNullableUuid = (v?: string): string | null =>
  v && UUID_REGEX.test(v) ? v : null;

const PUBLISH_TO_UI: Record<string, JobFormData['publishStatus']> = {
  published: '公開',
  unpublished: '未公開',
  draft: '未公開',
  in_review: '未公開',
};

const PUBLISH_TO_DB: Record<string, 'published' | 'unpublished' | 'draft' | 'in_review'> = {
  公開: 'published',
  未公開: 'unpublished',
  published: 'published',
  unpublished: 'unpublished',
  draft: 'draft',
  in_review: 'in_review',
};

const SALARY_TO_UI: Record<string, string> = {
  monthly: '月給',
  daily: '日給',
  hourly: '時給',
  yearly: '年俸',
};

const SALARY_TO_DB: Record<string, 'monthly' | 'daily' | 'hourly' | 'yearly'> = {
  月給: 'monthly',
  日給: 'daily',
  時給: 'hourly',
  年俸: 'yearly',
  monthly: 'monthly',
  daily: 'daily',
  hourly: 'hourly',
  yearly: 'yearly',
};

type DbAgeLimitReason =
  | 'retirement_age_cap'
  | 'legal_requirement'
  | 'career_formation'
  | 'skill_transfer'
  | 'artistic_authenticity'
  | 'senior_employment_promotion';

const AGE_REASON_TO_UI: Record<DbAgeLimitReason, string> = {
  retirement_age_cap: '定年年齢を上限とするため（省令1号）',
  legal_requirement: '労働基準法等法令の規定による年齢制限（省令2号）',
  career_formation: '長期勤続によるキャリア形成を図るため（省令3号のイ）',
  skill_transfer: '技能・ノウハウの継承の観点から（省令3号のロ）',
  artistic_authenticity: '芸術・芸能の分野における表現の真実性（省令3号のハ）',
  senior_employment_promotion: '高年齢者等の雇用の促進のため（省令3号のニ）',
};

const toDbAgeLimitReason = (enabled: string, reason: string): DbAgeLimitReason | null => {
  const isLimited = enabled === 'あり' || enabled === 'limited';
  if (!isLimited) return null;

  if (reason in AGE_REASON_TO_UI) return reason as DbAgeLimitReason;
  if (reason.includes('法令') || reason.includes('労働基準') || reason.includes('2号')) {
    return 'legal_requirement';
  }
  if (reason.includes('キャリア') || reason.includes('長期勤続') || reason.includes('3号のイ')) {
    return 'career_formation';
  }
  if (reason.includes('技能') || reason.includes('継承') || reason.includes('3号のロ')) {
    return 'skill_transfer';
  }
  if (reason.includes('芸術') || reason.includes('芸能') || reason.includes('3号のハ')) {
    return 'artistic_authenticity';
  }
  if (reason.includes('高年齢') || reason.includes('シニア') || reason.includes('3号のニ')) {
    return 'senior_employment_promotion';
  }
  return 'retirement_age_cap';
};

const toJobFormData = (r: Record<string, unknown>): JobFormData => {
  const s = (k: string) => (r[k] != null ? String(r[k]) : '');
  const imgs = Array.isArray(r.images) ? r.images : [];
  return {
    id: s('id'),
    title: s('title'),
    detail: s('detail'),
    publishStatus: PUBLISH_TO_UI[s('publish_status')] ?? '未公開',
    recruitmentBackground: s('recruitment_background'),
    requiredQualifications: s('required_qualifications'),
    education: s('education'),
    welfareSelect: s('welfare_select'),
    welfareText: s('welfare_text'),
    socialInsurance: s('social_insurance'),
    commutingMethod: s('commuting_method'),
    salaryType: SALARY_TO_UI[s('salary_type')] ?? '月給',
    baseSalaryMax: s('base_salary_max'),
    baseSalaryMin: s('base_salary_min'),
    treatmentImprovementMax: s('treatment_improvement_max'),
    treatmentImprovementMin: s('treatment_improvement_min'),
    qualificationAllowanceMax: s('qualification_allowance_max'),
    qualificationAllowanceMin: s('qualification_allowance_min'),
    businessAllowanceMax: s('business_allowance_max'),
    businessAllowanceMin: s('business_allowance_min'),
    adjustmentAllowanceMax: s('adjustment_allowance_max'),
    adjustmentAllowanceMin: s('adjustment_allowance_min'),
    standbyAllowanceMax: s('standby_allowance_max'),
    standbyAllowanceMin: s('standby_allowance_min'),
    visitAllowanceMax: s('visit_allowance_max'),
    visitAllowanceMin: s('visit_allowance_min'),
    nightShiftAllowanceMax: s('night_shift_allowance_max'),
    nightShiftAllowanceMin: s('night_shift_allowance_min'),
    bonusMax: s('bonus_max'),
    bonusMin: s('bonus_min'),
    salaryRemarks: s('salary_remarks'),
    workStyle: s('work_style'),
    workHours: s('work_hours'),
    holidays: s('holidays'),
    specialHolidays: s('special_holidays'),
    trainingSystem: s('training_system'),
    probationPeriod: s('probation_period'),
    jobDescription: s('job_description'),
    requirements: s('requirements'),
    welcomeRequirements: s('welcome_requirements'),
    selectionProcess: s('selection_process'),
    photoName: typeof imgs[0] === 'string' ? imgs[0] : '',
    ageLimitEnabled: r.age_limit_enabled === 'limited' ? 'あり' : 'なし',
    ageLimitReason:
      AGE_REASON_TO_UI[s('age_limit_reason') as DbAgeLimitReason] ?? s('age_limit_reason'),
    ageMax: s('age_max'),
    ageMin: s('age_min'),
    contactPersonId: s('contact_person_id'),
    companyOverviewId: s('company_overview_id'),
    divisionOverviewId: s('division_overview_id'),
    facilityOverviewId: s('facility_overview_id'),
    createdAt: s('created_at').slice(0, 10),
    updatedAt: s('updated_at').slice(0, 10),
  };
};

const toDbJobPayload = (job: JobFormData) => ({
  title: job.title || '無題',
  detail: job.detail || null,
  publish_status: PUBLISH_TO_DB[job.publishStatus] ?? 'draft',
  recruitment_background: job.recruitmentBackground || null,
  required_qualifications: job.requiredQualifications || null,
  education: job.education || null,
  welfare_select: job.welfareSelect || null,
  welfare_text: job.welfareText || null,
  social_insurance: job.socialInsurance || null,
  commuting_method: job.commutingMethod || null,
  salary_type: SALARY_TO_DB[job.salaryType] ?? 'monthly',
  base_salary_max: toNullableNumber(job.baseSalaryMax),
  base_salary_min: toNullableNumber(job.baseSalaryMin),
  treatment_improvement_max: toNullableNumber(job.treatmentImprovementMax),
  treatment_improvement_min: toNullableNumber(job.treatmentImprovementMin),
  qualification_allowance_max: toNullableNumber(job.qualificationAllowanceMax),
  qualification_allowance_min: toNullableNumber(job.qualificationAllowanceMin),
  business_allowance_max: toNullableNumber(job.businessAllowanceMax),
  business_allowance_min: toNullableNumber(job.businessAllowanceMin),
  adjustment_allowance_max: toNullableNumber(job.adjustmentAllowanceMax),
  adjustment_allowance_min: toNullableNumber(job.adjustmentAllowanceMin),
  standby_allowance_max: toNullableNumber(job.standbyAllowanceMax),
  standby_allowance_min: toNullableNumber(job.standbyAllowanceMin),
  visit_allowance_max: toNullableNumber(job.visitAllowanceMax),
  visit_allowance_min: toNullableNumber(job.visitAllowanceMin),
  night_shift_allowance_max: toNullableNumber(job.nightShiftAllowanceMax),
  night_shift_allowance_min: toNullableNumber(job.nightShiftAllowanceMin),
  bonus_max: toNullableNumber(job.bonusMax),
  bonus_min: toNullableNumber(job.bonusMin),
  salary_remarks: job.salaryRemarks || null,
  work_style: job.workStyle || null,
  work_hours: job.workHours || null,
  holidays: job.holidays || null,
  special_holidays: job.specialHolidays || null,
  training_system: job.trainingSystem || null,
  probation_period: job.probationPeriod || null,
  job_description: job.jobDescription || null,
  requirements: job.requirements || null,
  welcome_requirements: job.welcomeRequirements || null,
  selection_process: job.selectionProcess || null,
  images: job.photoName ? [job.photoName] : [],
  age_limit_enabled:
    job.ageLimitEnabled === 'あり' || job.ageLimitEnabled === 'limited'
      ? ('limited' as const)
      : ('none' as const),
  age_limit_reason: toDbAgeLimitReason(job.ageLimitEnabled, job.ageLimitReason),
  age_max: toNullableNumber(job.ageMax),
  age_min: toNullableNumber(job.ageMin),
  contact_person_id: toNullableUuid(job.contactPersonId),
  company_overview_id: toNullableUuid(job.companyOverviewId),
  division_overview_id: toNullableUuid(job.divisionOverviewId),
  facility_overview_id: toNullableUuid(job.facilityOverviewId),
});

const toContactPerson = (
  r: {
    id: string;
    corp_name: string;
    dept_name: string | null;
    facility_name: string | null;
    contact_info_lines: string;
  },
  index: number
): ContactPerson => ({
  id: r.id,
  code: `PIC-${String(index + 1).padStart(3, '0')}`,
  corpName: r.corp_name,
  deptName: r.dept_name ?? '',
  facilityName: r.facility_name ?? '',
  contactInfoLines: r.contact_info_lines
    ? r.contact_info_lines.split('\n').filter((line) => line.trim() !== '')
    : [],
});

const toDbContactPayload = (item: ContactPerson) => ({
  corp_name: item.corpName,
  dept_name: item.deptName || null,
  facility_name: item.facilityName || null,
  contact_info_lines: item.contactInfoLines.join('\n'),
});

const toUiAccountStatus = (status: string): '有効' | '停止中' =>
  status === 'active' ? '有効' : '停止中';

const toDbAccountStatus = (status: '有効' | '停止中'): 'active' | 'suspended' =>
  status === '有効' ? 'active' : 'suspended';

const toAccount = (r: {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: string;
}): Account => ({
  id: r.id,
  name: r.name,
  email: r.email,
  role: r.role,
  status: toUiAccountStatus(r.status),
  office: '',
  facility: '',
});

const toDbAccountPayload = (acc: Omit<Account, 'id'>) => ({
  name: acc.name,
  email: acc.email,
  role: acc.role,
  status: toDbAccountStatus(acc.status),
});

export const AdminProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();

  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userEmail, setUserEmail] = useState('yamada@spoon-example.jp');
  const [currentRole, setCurrentRole] = useState<Role>('SuperAdmin');
  const [toastMessage, setToastMessage] = useState('');

  const [accounts, setAccounts] = useState<Account[]>([]);
  const [corpRecords, setCorpRecords] = useState<BasicEntityRecord[]>([]);
  const [deptRecords, setDeptRecords] = useState<BasicEntityRecord[]>([]);
  const [facilityRecords, setFacilityRecords] = useState<BasicEntityRecord[]>([]);
  const [masterItems, setMasterItems] = useState<Record<MasterCategory, MasterItem[]>>({
    employment: [],
    jobType: [],
    media: [],
  });
  const [contactPersons, setContactPersons] = useState<ContactPerson[]>([]);
  const [overviewData, setOverviewData] = useState<OverviewData>({
    company: [],
    division: [],
    facility: [],
  });
  const [jobs, setJobs] = useState<JobFormData[]>([]);
  const [jobSummaries, setJobSummaries] = useState<JobSummaryItem[]>([]);
  const [viewingJobId, setViewingJobId] = useState<string | null>(null);

  // ローカルDBからマスタ3種（雇用形態・職種・求人媒体）を読み込む
  const fetchMasterItems = async () => {
    const supabase = createClient();
    const [empRes, jobTypeRes, mediaRes] = await Promise.all([
      supabase.from('employment_types').select('*').order('sort_order', { ascending: true }),
      supabase.from('job_types').select('*').order('sort_order', { ascending: true }),
      supabase.from('job_boards').select('*').order('sort_order', { ascending: true }),
    ]);

    if (empRes.error || jobTypeRes.error || mediaRes.error) {
      console.error('マスタ取得エラー:', empRes.error || jobTypeRes.error || mediaRes.error);
      return;
    }

    setMasterItems({
      employment: (empRes.data || []).map((r) => ({
        id: r.id,
        name: r.name,
        status: toUiMasterStatus(r.status),
        order: r.sort_order,
      })),
      jobType: (jobTypeRes.data || []).map((r) => ({
        id: r.id,
        name: r.name,
        status: toUiMasterStatus(r.status),
        order: r.sort_order,
      })),
      media: (mediaRes.data || []).map((r) => ({
        id: r.id,
        name: r.name,
        status: toUiMasterStatus(r.status),
        order: r.sort_order,
      })),
    });
  };

  // ローカルDBから法人・事業部・施設を読み込む（法人は会社概要も紐づける）
  const fetchBasicEntities = async () => {
    const supabase = createClient();
    const [corpRes, deptRes, facilityRes, corpOvRes] = await Promise.all([
      supabase.from('companies').select('*').order('created_at', { ascending: true }),
      supabase.from('divisions').select('*').order('created_at', { ascending: true }),
      supabase.from('facilities').select('*').order('created_at', { ascending: true }),
      supabase.from('company_overview_sections').select('*').order('created_at', { ascending: true }),
    ]);

    if (corpRes.error || deptRes.error || facilityRes.error || corpOvRes.error) {
      console.error(
        '基本情報取得エラー:',
        corpRes.error || deptRes.error || facilityRes.error || corpOvRes.error
      );
      return;
    }

    const overviewByCompanyId = new Map(
      (corpOvRes.data || [])
        .filter((ov) => ov.company_id)
        .map((ov) => [ov.company_id as string, ov])
    );

    setCorpRecords(
      (corpRes.data || []).map((r) => {
        const base = toBasicEntityRecord(r);
        const ov = overviewByCompanyId.get(r.id);
        return {
          ...base,
          overviewTitle: ov?.title ?? '',
          overviewBody: ov?.body ?? '',
        };
      })
    );
    setDeptRecords((deptRes.data || []).map(toBasicEntityRecord));
    setFacilityRecords((facilityRes.data || []).map(toBasicEntityRecord));
  };

  // ローカルDBから会社・事業部・施設の概要を読み込む
  const fetchOverviewData = async () => {
    const supabase = createClient();
    const [companyRes, divisionRes, facilityRes] = await Promise.all([
      supabase.from('company_overview_sections').select('*').order('created_at', { ascending: true }),
      supabase.from('division_overview_sections').select('*').order('created_at', { ascending: true }),
      supabase.from('facility_overview_sections').select('*').order('created_at', { ascending: true }),
    ]);

    if (companyRes.error || divisionRes.error || facilityRes.error) {
      console.error(
        '概要取得エラー:',
        companyRes.error || divisionRes.error || facilityRes.error
      );
      return;
    }

    setOverviewData({
      company: (companyRes.data || []).map(toOverviewItem),
      division: (divisionRes.data || []).map(toOverviewItem),
      facility: (facilityRes.data || []).map(toOverviewItem),
    });
  };

  // ローカルDBから求人情報を読み込む
  const fetchJobs = async () => {
  const supabase = createClient();
  const [jobsRes, boardsRes] = await Promise.all([
    supabase
      .from('job_postings')
      .select('*')
      .order('created_at', { ascending: false }),
    supabase
      .from('job_summary_boards')
      .select('job_posting_id, job_board_id'),
  ]);

  if (jobsRes.error || boardsRes.error) {
    console.error('求人情報取得エラー:', jobsRes.error || boardsRes.error);
    return;
  }

  const boardsByJobId = new Map<string, string[]>();
  (boardsRes.data || []).forEach((b) => {
    const list = boardsByJobId.get(b.job_posting_id) || [];
    if (!list.includes(b.job_board_id)) {
      list.push(b.job_board_id);
    }
    boardsByJobId.set(b.job_posting_id, list);
  });

  setJobs(
    (jobsRes.data || []).map((r) => ({
      ...toJobFormData(r as Record<string, unknown>),
      mediaBoardIds: boardsByJobId.get(r.id) || [],
    }))
  );
};

  // ローカルDBから担当者マスタを読み込む
  const fetchContactPersons = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('contact_persons')
      .select('id, corp_name, dept_name, facility_name, contact_info_lines')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('担当者マスタ取得エラー:', error);
      return;
    }

    setContactPersons((data || []).map((r, index) => toContactPerson(r, index)));
  };

  // ローカルDBからアカウント一覧を読み込む
  const fetchAccounts = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('accounts')
      .select('id, name, email, role, status')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('アカウント取得エラー:', error);
      return;
    }

    setAccounts((data || []).map(toAccount));
  };

  // ローカルDBから求人サマリー（求人＋媒体連携）を読み込む
  const fetchJobSummaries = async () => {
    const supabase = createClient();
    const [jobsRes, boardsRes] = await Promise.all([
      supabase
        .from('job_postings')
        .select('id, title, publish_status, created_at, updated_at')
        .order('created_at', { ascending: false }),
      supabase
        .from('job_summary_boards')
        .select('id, job_posting_id, job_board_id, media_name, deadline, created_at, updated_at')
        .order('created_at', { ascending: true }),
    ]);

    if (jobsRes.error || boardsRes.error) {
      console.error('求人サマリー取得エラー:', jobsRes.error || boardsRes.error);
      return;
    }

    const boardsByJobId = new Map<string, SummaryMediaItem[]>();
    (boardsRes.data || []).forEach((b) => {
      const list = boardsByJobId.get(b.job_posting_id) || [];
      list.push({
        jobBoardId: b.job_board_id,
        name: b.media_name,
        createdAt: b.created_at ? b.created_at.slice(0, 10) : '',
        updatedAt: b.updated_at ? b.updated_at.slice(0, 10) : '',
        deadline: b.deadline ? b.deadline.slice(0, 10) : '',
      });
      boardsByJobId.set(b.job_posting_id, list);
    });

    const summaries: JobSummaryItem[] = (jobsRes.data || []).map((j) => ({
      id: j.id,
      status: j.publish_status === 'published' ? '公開中' : '停止中',
      jobName: j.title,
      mediaList: boardsByJobId.get(j.id) || [],
      createdAt: j.created_at ? j.created_at.slice(0, 10) : '',
      updatedAt: j.updated_at ? j.updated_at.slice(0, 10) : '',
    }));

    setJobSummaries(summaries);
  };

  useEffect(() => {
    fetchMasterItems();
    fetchBasicEntities();
    fetchOverviewData();
    fetchJobs();
    fetchContactPersons();
    fetchAccounts();
    fetchJobSummaries();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const navigateTo = (page: string) => {
    router.push(pathFor(page));
  };

  const goToTopPage = () => {
    router.push('/');
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  const handleLogin = (email: string, role: Role) => {
    setUserEmail(email);
    setCurrentRole(role);
    setIsLoggedIn(true);
    router.push('/');
    showToast(`${email}（${role}）としてログインしました。`);
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    document.cookie = 'user_role=; path=/; max-age=0; SameSite=Lax';
    router.push('/login');
    router.refresh();
  };

  const handleRoleSwitch = (nextRole: Role) => {
    setCurrentRole(nextRole);
    showToast(`ロールを「${nextRole}」に切り替えました。`);
    if (!isPageAllowedForRole(pageIdFromPath(window.location.pathname), nextRole)) {
      router.replace('/');
    }
  };

  const handleOpenJobDetailBySummary = (summary: JobSummaryItem) => {
    const matchedJob =
      jobs.find(
        (j) =>
          j.id === (summary as JobSummaryItem & { jobId?: string }).jobId ||
          j.id === summary.id ||
          j.title === summary.jobName
      ) || null;

    setViewingJobId(matchedJob?.id ?? summary.id);
    navigateTo('jobList');
  };

  const handleUpdateSummaryMedia = async (
    summaryId: string,
    mediaName: string,
    patch: { createdAt?: string; deadline?: string; updatedAt?: string }
  ) => {
    const supabase = createClient();
    const updatePayload: {
      created_at?: string;
      deadline?: string | null;
      updated_at: string;
    } = {
      updated_at: patch.updatedAt || new Date().toISOString(),
    };

    if (patch.createdAt !== undefined && patch.createdAt !== '') {
      updatePayload.created_at = patch.createdAt;
    }
    if (patch.deadline !== undefined) {
      updatePayload.deadline = patch.deadline || null;
    }

    const { error } = await supabase
      .from('job_summary_boards')
      .update(updatePayload)
      .eq('job_posting_id', summaryId)
      .eq('media_name', mediaName);

    if (error) {
      showToast(`媒体情報の更新に失敗しました: ${error.message}`);
      return;
    }

    await fetchJobSummaries();
    showToast(`「${mediaName}」の作成日・更新期限をDBに保存しました。`);
  };

  const handleToggleAccountStatus = async (id: string) => {
    const target = accounts.find((a) => a.id === id);
    if (!target) return;

    const nextStatus = target.status === '有効' ? '停止中' : '有効';
    const supabase = createClient();
    const { error } = await supabase
      .from('accounts')
      .update({ status: toDbAccountStatus(nextStatus) })
      .eq('id', id);

    if (error) {
      showToast(`ステータスの更新に失敗しました: ${error.message}`);
      return;
    }

    await fetchAccounts();
    showToast('アカウントのステータスをDBに保存しました。');
  };

  const handleCreateAccount = async (newAcc: Omit<Account, 'id'>) => {
    const supabase = createClient();
    const { error } = await supabase
      .from('accounts')
      .insert(toDbAccountPayload(newAcc));

    if (error) {
      showToast(`アカウントの作成に失敗しました: ${error.message}`);
      return;
    }

    await fetchAccounts();
    navigateTo('accountList');
    showToast(`アカウント「${newAcc.name}」をDBに作成しました。`);
  };

  const handleUpdateAccount = async (updatedAcc: Account) => {
    const supabase = createClient();
    const { error } = await supabase
      .from('accounts')
      .update(toDbAccountPayload(updatedAcc))
      .eq('id', updatedAcc.id);

    if (error) {
      showToast(`アカウントの更新に失敗しました: ${error.message}`);
      return;
    }

    await fetchAccounts();
    showToast(`アカウント「${updatedAcc.name}」をDBに更新しました。`);
  };

  const basicSetterFor = (type: EntityType) =>
    type === 'corporate'
      ? setCorpRecords
      : type === 'department'
        ? setDeptRecords
        : setFacilityRecords;

  const handleSaveBasicRecord = async (type: EntityType, record: BasicEntityRecord) => {
    const supabase = createClient();
    const table = BASIC_TABLE_MAP[type];
    const payload = toDbBasicPayload(type, record);
    let savedCompanyId = UUID_REGEX.test(record.id) ? record.id : null;

    if (UUID_REGEX.test(record.id)) {
      const { error } = await supabase
        .from(table)
        .update(payload as never)
        .eq('id', record.id);
      if (error) {
        showToast(`更新に失敗しました: ${error.message}`);
        return;
      }
    } else {
      const { data, error } = await supabase
        .from(table)
        .insert(payload as never)
        .select('id')
        .single();
      if (error) {
        showToast(`登録に失敗しました: ${error.message}`);
        return;
      }
      savedCompanyId = (data as { id: string } | null)?.id ?? null;
    }

    // 法人の場合は、会社概要も company_id に紐づけて保存する
    if (
      type === 'corporate' &&
      savedCompanyId &&
      (record.overviewTitle?.trim() || record.overviewBody?.trim())
    ) {
      const ovPayload = {
        company_id: savedCompanyId,
        title: record.overviewTitle?.trim() || `会社概要（${record.name.trim()}）`,
        body: record.overviewBody || '',
      };

      const { data: existingOv } = await supabase
        .from('company_overview_sections')
        .select('id')
        .eq('company_id', savedCompanyId)
        .maybeSingle();

      if (existingOv?.id) {
        const { error: ovError } = await supabase
          .from('company_overview_sections')
          .update(ovPayload)
          .eq('id', existingOv.id);
        if (ovError) {
          showToast(`会社概要の更新に失敗しました: ${ovError.message}`);
          return;
        }
      } else {
        const { error: ovError } = await supabase
          .from('company_overview_sections')
          .insert(ovPayload);
        if (ovError) {
          showToast(`会社概要の登録に失敗しました: ${ovError.message}`);
          return;
        }
      }
    }

    await Promise.all([fetchBasicEntities(), fetchOverviewData()]);
    showToast(`${BASIC_META[type].label}基本情報「${record.name}」をDBに保存しました。`);
  };

  const handleDeleteBasicRecord = async (type: EntityType, id: string) => {
    const supabase = createClient();
    const table = BASIC_TABLE_MAP[type];

    if (UUID_REGEX.test(id)) {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) {
        showToast(`削除に失敗しました: ${error.message}`);
        return;
      }
    }

    await fetchBasicEntities();
    showToast(`${BASIC_META[type].label}基本情報をDBから削除しました。`);
  };

  const handleUpdateMasterItems = async (
    category: MasterCategory,
    updatedList: MasterItem[]
  ) => {
    const supabase = createClient();
    const table = MASTER_TABLE_MAP[category];
    const currentList = masterItems[category] || [];

    // 1. 画面上で消された項目をDBから削除
    const updatedIds = new Set(updatedList.map((item) => item.id));
    const deletedIds = currentList
      .filter((item) => UUID_REGEX.test(item.id) && !updatedIds.has(item.id))
      .map((item) => item.id);

    if (deletedIds.length > 0) {
      const { error } = await supabase.from(table).delete().in('id', deletedIds);
      if (error) {
        showToast(`削除に失敗しました: ${error.message}`);
        return;
      }
    }

    // 2. 既存項目の更新（UUIDを持つもの）と新規追加（仮IDのもの）
    for (const item of updatedList) {
      const payload = {
        name: item.name,
        status: toDbMasterStatus(item.status),
        sort_order: item.order,
      };

      if (UUID_REGEX.test(item.id)) {
        const { error } = await supabase.from(table).update(payload).eq('id', item.id);
        if (error) {
          showToast(`更新に失敗しました: ${error.message}`);
          return;
        }
      } else {
        const { error } = await supabase.from(table).insert(payload);
        if (error) {
          showToast(`追加に失敗しました: ${error.message}`);
          return;
        }
      }
    }

    // 3. DBから最新の一覧を取り直して画面に反映
    await fetchMasterItems();
    showToast('マスタ情報をDBに保存しました。');
  };

  const handleUpdateContactPersons = async (nextList: ContactPerson[]) => {
    const supabase = createClient();
    const prevMap = new Map(contactPersons.map((p) => [p.id, p]));
    const nextIds = new Set(nextList.map((p) => p.id));

    // 1. 削除された担当者をDBから削除
    const deleteIds = contactPersons
      .filter((p) => UUID_REGEX.test(p.id) && !nextIds.has(p.id))
      .map((p) => p.id);

    if (deleteIds.length > 0) {
      const { error } = await supabase
        .from('contact_persons')
        .delete()
        .in('id', deleteIds);
      if (error) {
        showToast(`担当者の削除に失敗しました: ${error.message}`);
        return;
      }
    }

    // 2. 新規追加・更新をDBに反映
    for (const item of nextList) {
      const payload = toDbContactPayload(item);

      if (UUID_REGEX.test(item.id) && prevMap.has(item.id)) {
        const prev = prevMap.get(item.id)!;
        const isChanged =
          prev.corpName !== item.corpName ||
          prev.deptName !== item.deptName ||
          prev.facilityName !== item.facilityName ||
          prev.contactInfoLines.join('\n') !== item.contactInfoLines.join('\n');

        if (isChanged) {
          const { error } = await supabase
            .from('contact_persons')
            .update(payload)
            .eq('id', item.id);
          if (error) {
            showToast(`担当者の更新に失敗しました: ${error.message}`);
            return;
          }
        }
      } else {
        const { error } = await supabase.from('contact_persons').insert(payload);
        if (error) {
          showToast(`担当者の登録に失敗しました: ${error.message}`);
          return;
        }
      }
    }

    await fetchContactPersons();
    if (deleteIds.length > 0) {
      showToast('担当者をDBから削除しました。');
    } else {
      showToast('担当者マスタをDBに保存しました。');
    }
  };

  const handleSaveOverviewItem = async (
    category: OverviewCategory,
    savedItem: OverviewItem
  ) => {
    const supabase = createClient();
    const table = OVERVIEW_TABLE_MAP[category];
    const payload = {
      title: savedItem.title,
      body: savedItem.body,
    };

    if (UUID_REGEX.test(savedItem.id)) {
      const { error } = await supabase
        .from(table)
        .update(payload)
        .eq('id', savedItem.id);
      if (error) {
        showToast(`更新に失敗しました: ${error.message}`);
        return;
      }
    } else {
      const { error } = await supabase.from(table).insert(payload);
      if (error) {
        showToast(`登録に失敗しました: ${error.message}`);
        return;
      }
    }

    await fetchOverviewData();
    showToast(`${OVERVIEW_CONFIG[category].label}「${savedItem.title}」をDBに保存しました。`);
  };

  const handleDeleteOverviewItem = async (category: OverviewCategory, id: string) => {
    const supabase = createClient();
    const table = OVERVIEW_TABLE_MAP[category];

    if (UUID_REGEX.test(id)) {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) {
        showToast(`削除に失敗しました: ${error.message}`);
        return;
      }
    }

    await fetchOverviewData();
    showToast(`${OVERVIEW_CONFIG[category].label}をDBから削除しました。`);
  };

  const syncJobMediaBoards = async (
    jobId: string,
    selectedBoardIds: string[],
    mediaDates?: Record<string, { createdAt: string; deadline: string }>
  ): Promise<string | null> => {
    const supabase = createClient();
    const uniqueSelectedIds = Array.from(new Set(selectedBoardIds));

    const { data: existingRows, error: fetchError } = await supabase
      .from('job_summary_boards')
      .select('id, job_board_id, created_at, deadline')
      .eq('job_posting_id', jobId);

    if (fetchError) return fetchError.message;

    const existing = existingRows || [];
    const selectedSet = new Set(uniqueSelectedIds);
    const deleteIds = existing
      .filter((row) => !selectedSet.has(row.job_board_id))
      .map((row) => row.id);

    if (deleteIds.length > 0) {
      const { error: deleteError } = await supabase
        .from('job_summary_boards')
        .delete()
        .in('id', deleteIds);
      if (deleteError) return deleteError.message;
    }

    const mediaMap = new Map(masterItems.media.map((m) => [m.id, m]));
    const existingMap = new Map(existing.map((row) => [row.job_board_id, row]));
    const nowIso = new Date().toISOString();

    const toInsert = uniqueSelectedIds
      .filter((boardId) => !existingMap.has(boardId) && mediaMap.has(boardId))
      .map((boardId) => {
        const board = mediaMap.get(boardId)!;
        const draft = mediaDates?.[boardId];
        return {
          job_posting_id: jobId,
          job_board_id: board.id,
          media_name: board.name,
          ...(draft?.createdAt ? { created_at: draft.createdAt } : {}),
          deadline: draft?.deadline || null,
          updated_at: nowIso,
        };
      });

    if (toInsert.length > 0) {
      const { error: insertError } = await supabase
        .from('job_summary_boards')
        .insert(toInsert);
      if (insertError) return insertError.message;
    }

    if (mediaDates) {
      for (const boardId of uniqueSelectedIds) {
        const current = existingMap.get(boardId);
        const draft = mediaDates[boardId];
        if (!current || !draft) continue;

        const currentCreated = current.created_at ? current.created_at.slice(0, 10) : '';
        const currentDeadline = current.deadline ? current.deadline.slice(0, 10) : '';
        if (draft.createdAt === currentCreated && draft.deadline === currentDeadline) {
          continue;
        }

        const updatePayload: {
          created_at?: string;
          deadline: string | null;
          updated_at: string;
        } = {
          deadline: draft.deadline || null,
          updated_at: nowIso,
        };
        if (draft.createdAt) {
          updatePayload.created_at = draft.createdAt;
        }

        const { error: updateError } = await supabase
          .from('job_summary_boards')
          .update(updatePayload)
          .eq('id', current.id);
        if (updateError) return updateError.message;
      }
    }

    return null;
  };

  const handleSaveJob = async (savedJob: JobFormData) => {
    const supabase = createClient();
    const payload = toDbJobPayload(savedJob);
    let targetJobId = savedJob.id && UUID_REGEX.test(savedJob.id) ? savedJob.id : '';

    if (targetJobId) {
      const { error } = await supabase
        .from('job_postings')
        .update(payload)
        .eq('id', targetJobId);
      if (error) {
        showToast(`求人の更新に失敗しました: ${error.message}`);
        return;
      }
    } else {
      const { data, error } = await supabase
        .from('job_postings')
        .insert(payload)
        .select('id')
        .single();
      if (error || !data) {
        showToast(`求人の登録に失敗しました: ${error?.message || 'ID取得エラー'}`);
        return;
      }
      targetJobId = data.id;
    }

    const syncError = await syncJobMediaBoards(targetJobId, savedJob.mediaBoardIds || []);
    if (syncError) {
      showToast(`求人は保存しましたが、掲載媒体の更新に失敗しました: ${syncError}`);
      await Promise.all([fetchJobs(), fetchJobSummaries()]);
      return;
    }

    await Promise.all([fetchJobs(), fetchJobSummaries()]);
    showToast(
      `求人「${savedJob.title || '無題'}」を${savedJob.publishStatus}でDBに保存しました。`
    );
  };

  const handleDeleteJob = async (id: string) => {
    const supabase = createClient();

    if (UUID_REGEX.test(id)) {
      const { error } = await supabase.from('job_postings').delete().eq('id', id);
      if (error) {
        showToast(`求人の削除に失敗しました: ${error.message}`);
        return;
      }
    }

    await fetchJobs();
    showToast('求人をDBから削除しました。');
  };

  const handleToggleSummaryStatus = async (id: string) => {
    const target = jobSummaries.find((s) => s.id === id);
    if (!target) return;

    const nextPublishStatus = target.status === '公開中' ? 'unpublished' : 'published';
    const supabase = createClient();
    const { error } = await supabase
      .from('job_postings')
      .update({ publish_status: nextPublishStatus })
      .eq('id', id);

    if (error) {
      showToast(`ステータスの更新に失敗しました: ${error.message}`);
      return;
    }

    await Promise.all([fetchJobSummaries(), fetchJobs()]);
    showToast('求人サマリのステータスをDBに保存しました。');
  };

  const handleSaveSummary = async (
  summaryId: string,
  payload: {
    nextStatus?: JobSummaryItem['status'];
    selectedMediaBoardIds: string[];
    mediaDates: Record<string, { createdAt: string; deadline: string }>;
  }
) => {
  const supabase = createClient();

  if (payload.nextStatus !== undefined) {
    const nextPublishStatus =
      payload.nextStatus === '公開中' ? 'published' : 'unpublished';
    const { error } = await supabase
      .from('job_postings')
      .update({ publish_status: nextPublishStatus })
      .eq('id', summaryId);
    if (error) {
      showToast(`ステータスの更新に失敗しました: ${error.message}`);
      return;
    }
  }

  const syncError = await syncJobMediaBoards(
    summaryId,
    payload.selectedMediaBoardIds,
    payload.mediaDates
  );
  if (syncError) {
    showToast(`媒体情報の保存に失敗しました: ${syncError}`);
    await Promise.all([fetchJobSummaries(), fetchJobs()]);
    return;
  }

  await Promise.all([fetchJobSummaries(), fetchJobs()]);
  showToast('求人サマリの変更をDBに保存しました。');
};

  const value: AdminContextValue = {
    isLoggedIn,
    userEmail,
    currentRole,
    setCurrentRole,
    toastMessage,
    showToast,
    accounts,
    corpRecords,
    deptRecords,
    facilityRecords,
    masterItems,
    contactPersons,
    overviewData,
    jobs,
    jobSummaries,
    viewingJobId,
    setViewingJobId,
    navigateTo,
    goToTopPage,
    handleBack,
    handleLogin,
    handleLogout,
    handleRoleSwitch,
    handleOpenJobDetailBySummary,
    handleUpdateSummaryMedia,
    handleSaveSummary,
    handleToggleAccountStatus,
    handleCreateAccount,
    handleUpdateAccount,
    handleSaveBasicRecord,
    handleDeleteBasicRecord,
    handleUpdateMasterItems,
    handleUpdateContactPersons,
    handleSaveOverviewItem,
    handleDeleteOverviewItem,
    handleSaveJob,
    handleDeleteJob,
    handleToggleSummaryStatus,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};