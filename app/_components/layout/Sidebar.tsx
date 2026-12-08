'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Briefcase,
  ChevronDown,
  ChevronRight,
  Home,
  LogOut,
  PanelLeftClose,
  Settings,
  User,
} from 'lucide-react';
import { useAdmin } from '../providers/AdminProvider';
import { isPageAllowedForRole, pageIdFromPath, pathFor } from '../../_lib/routes';

interface NavChild {
  id: string;
  label: string;
  matchPages?: string[];
}

interface NavGroup {
  key: 'job' | 'settings';
  label: string;
  icon: React.ReactNode;
  children: NavChild[];
}

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

// プリレンダリング中に表示する、サイドバーと同じ幅の枠（レイアウトずれ防止）
export const SidebarFallback = ({ sidebarOpen }: { sidebarOpen: boolean }) => (
  <aside
    className={`${
      sidebarOpen ? 'w-64' : 'w-16'
    } sticky top-0 h-screen shrink-0 bg-[#2E1F00] border-r-2 border-[#FFDB87]`}
  />
);

// usePathname を使うため、呼び出し側で <Suspense> に入れること
export const Sidebar = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const activePage = pageIdFromPath(usePathname());
  const { currentRole, userEmail, handleLogout } = useAdmin();
  const [openGroups, setOpenGroups] = useState<{ job: boolean; settings: boolean }>({
    job: true,
    settings: true,
  });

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
    if (child.matchPages) return child.matchPages.includes(activePage);
    return activePage === child.id;
  };

  const toggleGroup = (groupKey: 'job' | 'settings') => {
    if (!sidebarOpen) {
      setSidebarOpen(true);
      setOpenGroups((prev) => ({ ...prev, [groupKey]: true }));
      return;
    }
    setOpenGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }));
  };

  const renderGroup = (group: NavGroup, compact: boolean) => {
    const isExpanded = sidebarOpen && Boolean(openGroups[group.key]);
    return (
      <div key={group.key} className="rounded bg-[#7A5400]/25 border-2 border-[#FFDB87]">
        <button
          type="button"
          onClick={() => toggleGroup(group.key)}
          className={`w-full flex items-center ${
            sidebarOpen
              ? `justify-between px-3 ${compact ? 'py-2' : 'py-2.5'}`
              : `justify-center ${compact ? 'py-2' : 'py-2.5'}`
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
                  <Link
                    href={pathFor(child.id)}
                    className={`block w-full text-left pl-9 pr-3 ${
                      compact ? 'py-1.5' : 'py-2'
                    } text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#FFB413] text-white font-bold'
                        : 'text-white/90 hover:bg-[#7A5400]/45 hover:text-white'
                    }`}
                  >
                    {child.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  };

  return (
    <aside
      className={`${
        sidebarOpen ? 'w-64' : 'w-16'
      } sticky top-0 h-screen shrink-0 bg-[#2E1F00] text-white flex flex-col transition-all duration-150 border-r-2 border-[#FFDB87]`}
    >
      <div className="h-14 px-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between shrink-0">
        {sidebarOpen ? (
          <Link
            href="/"
            title="トップページへ移動"
            className="flex items-center gap-2 min-w-0 text-left hover:opacity-90 transition-opacity"
          >
            <span className="w-7 h-7 rounded bg-[#FFB413] text-white font-black text-sm flex items-center justify-center shrink-0">
              S!
            </span>
            <span className="text-lg font-extrabold tracking-tight text-white whitespace-nowrap truncate">
              Spooon！
            </span>
          </Link>
        ) : (
          <Link
            href="/"
            title="トップページへ移動"
            className="w-8 h-8 rounded bg-[#FFB413] text-white font-black text-sm flex items-center justify-center mx-auto hover:bg-[#FFC547] transition-colors"
          >
            S!
          </Link>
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
          <Link
            href="/"
            title="トップページ"
            className={`w-full flex items-center ${
              sidebarOpen ? 'gap-2 px-3 py-2.5' : 'justify-center py-2.5'
            } rounded text-xs font-bold transition-colors ${
              activePage === 'dashboard'
                ? 'bg-[#FFB413] text-white shadow-xs'
                : 'bg-[#7A5400]/35 text-white hover:bg-[#7A5400]/55'
            }`}
          >
            <Home size={15} className="shrink-0 text-white" />
            {sidebarOpen && <span className="text-white">トップページ</span>}
          </Link>
        </div>

        {menuGroups.map((group) => renderGroup(group, false))}
      </nav>

      <div className="p-2.5 border-t-2 border-[#FFDB87] bg-[#2E1F00] shrink-0 space-y-2.5">
        {settingsGroup && renderGroup(settingsGroup, true)}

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
  );
};
