import type { Role } from '../_data/mockData';

// 画面ID（旧 activePage の値）と URL の対応表
export const PAGE_PATHS: Record<string, string> = {
  dashboard: '/',
  jobList: '/jobs',
  jobSummary: '/jobs/summary',
  accountList: '/accounts',
  accountCreate: '/accounts/new',
  master: '/master',
  masterCorporate: '/master/corporate',
  masterDepartment: '/master/department',
  masterFacility: '/master/facility',
  basicCorporate: '/master/corporate',
  basicDepartment: '/master/department',
  basicFacility: '/master/facility',
  overviewCompany: '/master/corporate',
  overviewDivision: '/master/department',
  overviewFacility: '/master/facility',
};

export const accountDetailPath = (id: string) => `/accounts/${encodeURIComponent(id)}`;

// 画面ID から URL を求める
export const pathFor = (page: string): string => PAGE_PATHS[page] ?? '/';

// URL から画面ID を求める（権限チェックやヘッダー表示に使用）
export const pageIdFromPath = (pathname: string): string => {
  const path = pathname.replace(/\/+$/, '') || '/';
  const exact = Object.entries(PAGE_PATHS).find(([, p]) => p === path);
  if (exact) return exact[0];
  if (path.startsWith('/accounts/')) return 'accountDetail';
  return path;
};

export const PAGE_LABELS: Record<string, string> = {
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

export const getPageLabel = (page: string) => PAGE_LABELS[page] || page;

export const isPageAllowedForRole = (page: string, role: Role) => {
  if (page === 'dashboard') return true;
  const accountPages = ['accountList', 'accountCreate', 'accountDetail'];
  if (role === 'SuperAdmin') {
    return true;
  }
  if (role === 'Admin') {
    return (
      page !== 'basicCorporate' && page !== 'overviewCompany' && page !== 'masterCorporate'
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
