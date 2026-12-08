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
} from './data/mockData';
import { ActionButton, SelectInput } from './components/ui/FormControls';
import { ToastBanner } from './components/ui/StatusAndToast';
import { LoginScreen } from './components/layout/LoginScreen';
import { RestrictedAccessScreen } from './components/layout/RestrictedAccessScreen';
import { TopDashboard } from './components/dashboard/TopDashboard';
import { AccountCreate, AccountDetail, AccountList } from './components/accounts/AccountViews';
import { BASIC_META, OVERVIEW_CONFIG } from './components/master/EntityMasterBundle';
import { MasterManagement } from './components/master/MasterManagement';
import { JobList, JobSummary } from './components/jobs/JobViews';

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
