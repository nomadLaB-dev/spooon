'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PanelLeftOpen } from 'lucide-react';
import { Role } from '../../_data/mockData';
import { ActionButton, SelectInput } from '../ui/FormControls';
import { useAdmin } from '../providers/AdminProvider';
import { getPageLabel, pageIdFromPath } from '../../_lib/routes';

// 現在のページ名（URL を読むので Suspense 内で描画する末端部品）
const CurrentPageLabel = () => <>{getPageLabel(pageIdFromPath(usePathname()))}</>;

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const Header = ({ sidebarOpen, setSidebarOpen }: HeaderProps) => {
  const { currentRole, handleRoleSwitch, handleLogout } = useAdmin();

  return (
    <header className="h-14 bg-[#ffffff] border-b-2 border-[#FFDB87] px-4 md:px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
      <div className="flex items-center gap-2 min-w-0">
        <Link
          href="/"
          title="トップページへ移動"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border-2 border-[#FFDB87] text-xs font-bold text-[#363636] hover:bg-[#FFC547]/25 transition-colors shrink-0"
        >
          <Home size={15} className="text-[#363636]" />
          <span className="hidden md:inline">トップ</span>
        </Link>
        {!sidebarOpen && (
          <ActionButton size="sm" variant="outline" onClick={() => setSidebarOpen(true)}>
            <PanelLeftOpen size={15} className="mr-1.5" />
            メニューを表示
          </ActionButton>
        )}
        <span className="text-xs text-[#363636] whitespace-nowrap truncate">
          Spooon！ プロトタイプ画面（ロール:{' '}
          <strong className="text-[#363636]">{currentRole}</strong> / 現在:{' '}
          <strong className="text-[#363636]">
            <Suspense fallback={null}>
              <CurrentPageLabel />
            </Suspense>
          </strong>
          ）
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
  );
};
