'use client';

import React, { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { ActionButton } from '../ui/FormControls';
import { useAdmin } from '../providers/AdminProvider';
import { getPageLabel, pageIdFromPath } from '../../_lib/routes';

// 現在のページ名（URL を読むので Suspense 内で描画する末端部品）
const CurrentPageLabel = () => <>{getPageLabel(pageIdFromPath(usePathname()))}</>;

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const Header = ({ sidebarOpen, setSidebarOpen }: HeaderProps) => {
  const { currentRole, userEmail, handleLogout } = useAdmin();

  return (
    <header className="h-14 bg-[#ffffff] border-b-2 border-[#FFDB87] px-4 md:px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-xs text-[#363636] whitespace-nowrap truncate">
          Spooon！（現在:{' '}
          <strong className="text-[#363636]">
            <Suspense fallback={null}>
              <CurrentPageLabel />
            </Suspense>
          </strong>
          ）
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-white border-2 border-[#FFDB87] text-xs font-semibold text-[#2E1F00] whitespace-nowrap">
          ログイン中: {userEmail}（{currentRole}）
        </span>
        <ActionButton size="sm" variant="outline" onClick={handleLogout}>
          ログイン画面へ
        </ActionButton>
      </div>
    </header>
  );
};