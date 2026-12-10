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

  const handleSaveBasicRecord = (type: EntityType, record: BasicEntityRecord) => {
    basicSetterFor(type)((prev) => {
      const exists = prev.some((item) => item.id === record.id);
      if (exists) {
        return prev.map((item) => (item.id === record.id ? record : item));
      }
      return [...prev, record];
    });
    showToast(`${BASIC_META[type].label}基本情報「${record.name}」を保存しました。`);
  };

  const handleDeleteBasicRecord = (type: EntityType, id: string) => {
    basicSetterFor(type)((prev) => prev.filter((item) => item.id !== id));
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