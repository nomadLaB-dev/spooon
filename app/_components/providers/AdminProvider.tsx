'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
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

export const AdminProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();

  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userEmail, setUserEmail] = useState('yamada@spoon-example.jp');
  const [currentRole, setCurrentRole] = useState<Role>('SuperAdmin');
  const [toastMessage, setToastMessage] = useState('');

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

  useEffect(() => {
    fetchMasterItems();
    fetchBasicEntities();
    fetchOverviewData();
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

  const handleLogout = () => {
    setIsLoggedIn(false);
    document.cookie = 'session_token=; path=/; max-age=0; SameSite=Lax';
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

  const handleUpdateSummaryMedia = (
    summaryId: string,
    mediaName: string,
    patch: { createdAt?: string; deadline?: string; updatedAt?: string }
  ) => {
    const todayStr = new Date().toISOString().slice(0, 10);
    setJobSummaries((prev) =>
      prev.map((summary) => {
        if (summary.id !== summaryId) return summary;
        const nextMediaList = (summary.mediaList || []).map((m) =>
          m.name === mediaName
            ? {
                ...m,
                ...patch,
                updatedAt: patch.updatedAt ?? todayStr,
              }
            : m
        );
        return {
          ...summary,
          mediaList: nextMediaList,
          updatedAt: todayStr,
        };
      })
    );
    showToast(`「${mediaName}」の作成日・更新期限を更新しました。`);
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

  const handleUpdateContactPersons = (nextList: ContactPerson[]) => {
    setContactPersons(nextList);
    showToast('担当者マスタを更新しました。');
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

  const handleSaveJob = (savedJob: JobFormData) => {
    setJobs((prev) => {
      const exists = prev.some((j) => j.id === savedJob.id);
      if (exists) {
        return prev.map((j) => (j.id === savedJob.id ? savedJob : j));
      }
      return [...prev, savedJob];
    });
    showToast(`求人「${savedJob.title || '無題'}」を${savedJob.publishStatus}で保存しました。`);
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