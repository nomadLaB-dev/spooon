'use client';

import React, { Suspense, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAdmin } from '../providers/AdminProvider';
import { ToastBanner } from '../ui/StatusAndToast';
import { LoginScreen } from './LoginScreen';
import { RestrictedAccessScreen } from './RestrictedAccessScreen';
import { Sidebar, SidebarFallback } from './Sidebar';
import { Header } from './Header';
import { getPageLabel, isPageAllowedForRole, pageIdFromPath } from '../../_lib/routes';

// 現在の URL がロールで閲覧可能かを判定し、不可ならアクセス制限画面を出す
const RoleGate = ({ children }: { children: React.ReactNode }) => {
  const activePage = pageIdFromPath(usePathname());
  const { currentRole, goToTopPage, handleBack } = useAdmin();

  if (isPageAllowedForRole(activePage, currentRole)) return <>{children}</>;

  return (
    <RestrictedAccessScreen
      currentRole={currentRole}
      pageLabel={getPageLabel(activePage)}
      onGoTop={goToTopPage}
      onBack={handleBack}
    />
  );
};

// 全ページ共通の枠（ログイン判定・サイドバー・ヘッダー・権限チェック・通知）
// URL を読む部品（Sidebar / RoleGate など）は Cache Components の要件により Suspense で囲む
export const AdminShell = ({ children }: { children: React.ReactNode }) => {
  const { isLoggedIn, currentRole, setCurrentRole, toastMessage, handleLogin } = useAdmin();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} role={currentRole} setRole={setCurrentRole} />;
  }

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#363636] flex">
      <Suspense fallback={<SidebarFallback sidebarOpen={sidebarOpen} />}>
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      </Suspense>

      <div className="flex-1 flex flex-col min-w-0 bg-[#ffffff]">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="flex-1 bg-[#ffffff] p-4 md:p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <ToastBanner message={toastMessage} />
            <Suspense fallback={<p className="text-sm text-[#7A5400]">読み込み中…</p>}>
              <RoleGate>{children}</RoleGate>
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  );
};
