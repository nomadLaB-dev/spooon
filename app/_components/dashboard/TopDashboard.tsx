'use client';

import React from 'react';
import {
  Account,
  BasicEntityRecord,
  ContactPerson,
  JobFormData,
  JobSummaryItem,
  MasterCategory,
  MasterItem,
  Role,
} from '../../_data/mockData';
import { ActionButton, SectionCard } from '../ui/FormControls';

interface TopDashboardProps {
  currentRole: Role;
  userEmail: string;
  jobs: JobFormData[];
  jobSummaries: JobSummaryItem[];
  accounts: Account[];
  corpRecords: BasicEntityRecord[];
  deptRecords: BasicEntityRecord[];
  facilityRecords: BasicEntityRecord[];
  masterItems: Record<MasterCategory, MasterItem[]>;
  contactPersons: ContactPerson[];
  onNavigate: (page: string, masterTab?: string) => void;
}

export const TopDashboard = ({
  currentRole,
  userEmail,
  jobs,
  jobSummaries,
  accounts,
  corpRecords,
  deptRecords,
  facilityRecords,
  masterItems,
  contactPersons,
  onNavigate,
}: TopDashboardProps) => {
  const publishedJobsCount = jobs.filter((j) => j.publishStatus === '公開').length;
  const activeSummariesCount = jobSummaries.filter((s) => s.status === '公開中').length;
  const activeAccountsCount = accounts.filter((a) => a.status === '有効').length;
  const masterCountSum =
    (masterItems.employment?.length || 0) +
    (masterItems.jobType?.length || 0) +
    (masterItems.media?.length || 0) +
    (contactPersons?.length || 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2E1F00]">トップページ</h1>
          <p className="text-xs text-[#7A5400] mt-0.5">
            Spooon！ 管理システムの全体状況と主要メニューへのショートカットです。
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white border-2 border-[#FFDB87] text-xs font-semibold text-[#2E1F00]">
            ログイン中: {userEmail}（{currentRole}）
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-[#FFDB87] rounded-md p-4 shadow-xs">
          <div className="text-xs font-bold text-[#7A5400]">登録求人数</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-[#2E1F00]">{jobs.length}件</span>
            <span className="text-xs font-bold text-[#C78800]">
              公開中: {publishedJobsCount}件
            </span>
          </div>
        </div>

        <div className="bg-white border-2 border-[#FFDB87] rounded-md p-4 shadow-xs">
          <div className="text-xs font-bold text-[#7A5400]">求人サマリ</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-[#2E1F00]">
              {jobSummaries.length}件
            </span>
            <span className="text-xs font-bold text-[#C78800]">
              公開中: {activeSummariesCount}件
            </span>
          </div>
        </div>

        <div className="bg-white border-2 border-[#FFDB87] rounded-md p-4 shadow-xs">
          <div className="text-xs font-bold text-[#7A5400]">法人・事業・施設</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-[#2E1F00]">
              {corpRecords.length + deptRecords.length + facilityRecords.length}件
            </span>
            <span className="text-xs text-[#7A5400]">
              法{corpRecords.length} / 事{deptRecords.length} / 施{facilityRecords.length}
            </span>
          </div>
        </div>

        <div className="bg-white border-2 border-[#FFDB87] rounded-md p-4 shadow-xs">
          <div className="text-xs font-bold text-[#7A5400]">マスタ・アカウント</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-[#2E1F00]">{masterCountSum}項目</span>
            <span className="text-xs font-semibold text-[#7A5400]">
              有効アカウント: {activeAccountsCount}名
            </span>
          </div>
        </div>
      </div>

      <SectionCard
        title="主要機能クイックアクセス"
        subtitle="各業務画面へすぐに移動できます。"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border-2 border-[#FFDB87] rounded-md p-4 bg-white flex flex-col justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-[#2E1F00]">求人管理</div>
              <p className="text-xs text-[#363636] mt-1">
                求人の新規作成・編集・公開設定や、求人媒体掲載サマリの確認を行います。
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ActionButton size="sm" onClick={() => onNavigate('jobList')}>
                求人一覧へ
              </ActionButton>
              <ActionButton size="sm" variant="outline" onClick={() => onNavigate('jobSummary')}>
                求人サマリへ
              </ActionButton>
            </div>
          </div>

          <div className="border-2 border-[#FFDB87] rounded-md p-4 bg-white flex flex-col justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-[#2E1F00]">法人・事業・施設マスタ</div>
              <p className="text-xs text-[#363636] mt-1">
                法人基本情報・会社概要の統合管理や、事業・施設の基本情報・概要を管理します。
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ActionButton
                size="sm"
                onClick={() => onNavigate('masterCorporate', 'corporateBundle')}
              >
                法人（基本・会社概要）
              </ActionButton>
              <ActionButton
                size="sm"
                variant="outline"
                onClick={() => onNavigate('masterFacility', 'facilityBundle')}
              >
                施設マスタ
              </ActionButton>
            </div>
          </div>

          <div className="border-2 border-[#FFDB87] rounded-md p-4 bg-white flex flex-col justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-[#2E1F00]">マスタ管理・アカウント</div>
              <p className="text-xs text-[#363636] mt-1">
                雇用形態・職種・求人媒体・担当者情報や、システム利用アカウントを管理します。
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ActionButton
                size="sm"
                onClick={() => onNavigate('master', 'corporateBundle')}
              >
                マスタ管理へ
              </ActionButton>
              <ActionButton
                size="sm"
                variant="outline"
                onClick={() => onNavigate('accountList')}
              >
                アカウント管理へ
              </ActionButton>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
