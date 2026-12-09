'use client';

import React, { useState, useMemo } from 'react';
import { ArrowLeft, Edit, Eye, Plus, Search, Trash2 } from 'lucide-react';
import {
  ContactPerson,
  JobFormData,
  JobSummaryItem,
  OverviewData,
} from '../../_data/mockData';
import {
  ActionButton,
  SectionCard,
  SelectInput,
  TextInput,
} from '../ui/FormControls';
import { ConfirmModal } from '../ui/Modals';
import { StatusBadge } from '../ui/StatusAndToast';
import { JobFormView } from './JobFormView';

export interface SummaryMediaInfo {
  name: string;
  createdAt: string;
  updatedAt: string;
}

type MediaEntry = string | SummaryMediaInfo;

const normalizeMediaEntry = (
  entry: MediaEntry,
  fallbackCreatedAt: string,
  fallbackUpdatedAt: string
): SummaryMediaInfo => {
  if (typeof entry === 'string') {
    return {
      name: entry,
      createdAt: fallbackCreatedAt,
      updatedAt: fallbackUpdatedAt,
    };
  }
  return {
    name: entry.name,
    createdAt: entry.createdAt || fallbackCreatedAt,
    updatedAt: entry.updatedAt || fallbackUpdatedAt,
  };
};

interface JobListProps {
  jobs: JobFormData[];
  contactPersons: ContactPerson[];
  overviewData: OverviewData;
  onSaveJob: (saved: JobFormData) => void;
  onDeleteJob: (id: string) => void;
  onBack: () => void;
}

export const JobList = ({
  jobs,
  contactPersons,
  overviewData,
  onSaveJob,
  onDeleteJob,
  onBack,
}: JobListProps) => {
  const [subView, setSubView] = useState<'list' | 'create' | 'edit' | 'view'>('list');
  const [activeJob, setActiveJob] = useState<JobFormData | null>(null);
  const [keyword, setKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<JobFormData | null>(null);

  const filteredJobs = useMemo(() => {
    const q = appliedKeyword.trim().toLowerCase();
    if (!q) return jobs;
    return jobs.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.salaryType.toLowerCase().includes(q) ||
        (j.jobDescription && j.jobDescription.toLowerCase().includes(q))
    );
  }, [jobs, appliedKeyword]);

  if (subView === 'create') {
    return (
      <JobFormView
        initialJob={null}
        isReadOnly={false}
        contactPersons={contactPersons}
        overviewData={overviewData}
        onSave={(saved) => {
          onSaveJob(saved);
          setSubView('list');
        }}
        onBack={() => setSubView('list')}
      />
    );
  }

  if (subView === 'edit') {
    return (
      <JobFormView
        initialJob={activeJob}
        isReadOnly={false}
        contactPersons={contactPersons}
        overviewData={overviewData}
        onSave={(saved) => {
          onSaveJob(saved);
          setSubView('list');
        }}
        onBack={() => setSubView('list')}
      />
    );
  }

  if (subView === 'view') {
    return (
      <JobFormView
        initialJob={activeJob}
        isReadOnly={true}
        contactPersons={contactPersons}
        overviewData={overviewData}
        onSave={() => {}}
        onBack={() => setSubView('list')}
        onSwitchToEdit={() => setSubView('edit')}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">求人一覧</h1>
        <div className="flex items-center gap-2">
          <ActionButton variant="outline" onClick={onBack}>
            <ArrowLeft size={15} className="mr-1.5" />
            戻る
          </ActionButton>
          <ActionButton
            onClick={() => {
              setActiveJob(null);
              setSubView('create');
            }}
          >
            <Plus size={16} className="mr-1.5" />
            新規作成
          </ActionButton>
        </div>
      </div>

      <SectionCard>
        <div className="flex flex-wrap items-center gap-2 mb-4 max-w-lg">
          <TextInput
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setAppliedKeyword(keyword);
            }}
            placeholder="求人タイトル・給与形態・仕事内容で検索..."
          />
          <ActionButton onClick={() => setAppliedKeyword(keyword)}>
            <Search size={15} className="mr-1.5" />
            検索
          </ActionButton>
          {appliedKeyword && (
            <ActionButton
              variant="outline"
              onClick={() => {
                setKeyword('');
                setAppliedKeyword('');
              }}
            >
              クリア
            </ActionButton>
          )}
        </div>

        <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
          <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
            <thead className="bg-white">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">公開状態</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  求人タイトル
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  給与形態・基本給
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">作成日</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">更新日</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  アクション
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
              {filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#7A5400]">
                    該当する求人はありません。
                  </td>
                </tr>
              ) : (
                filteredJobs.map((job) => (
                  <tr key={job.id || job.title} className="hover:bg-[#FFC547]/15">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusBadge status={job.publishStatus} />
                    </td>
                    <td className="px-4 py-3 font-medium text-[#363636]">{job.title}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">
                      {job.salaryType}：
                      {job.baseSalaryMin
                        ? `${Number(job.baseSalaryMin).toLocaleString()}円`
                        : '-'}{' '}
                      〜{' '}
                      {job.baseSalaryMax
                        ? `${Number(job.baseSalaryMax).toLocaleString()}円`
                        : '-'}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">{job.createdAt}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">{job.updatedAt}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setActiveJob(job);
                            setSubView('edit');
                          }}
                        >
                          <Edit size={13} className="mr-1" />
                          編集
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setActiveJob(job);
                            setSubView('view');
                          }}
                        >
                          <Eye size={13} className="mr-1" />
                          閲覧
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant="danger"
                          onClick={() => setDeleteTarget(job)}
                        >
                          <Trash2 size={13} className="mr-1" />
                          削除
                        </ActionButton>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="求人の削除"
        message={`求人「${deleteTarget?.title || ''}」を削除します。よろしいですか？`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget?.id) onDeleteJob(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};

interface JobSummaryProps {
  summaries: JobSummaryItem[];
  onToggleSummaryStatus: (id: string) => void;
  onNavigateJobList: () => void;
  onSelectJobDetail?: (row: JobSummaryItem) => void;
  onBack: () => void;
}

export const JobSummary = ({
  summaries,
  onToggleSummaryStatus,
  onNavigateJobList,
  onSelectJobDetail,
  onBack,
}: JobSummaryProps) => {
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('すべて');

  const filteredRows = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return summaries.filter((s) => {
      const mediaEntries = (s.mediaList || []) as unknown as MediaEntry[];
      const matchesKeyword =
        !q ||
        s.id.toLowerCase().includes(q) ||
        s.jobName.toLowerCase().includes(q) ||
        mediaEntries.some((m) =>
          (typeof m === 'string' ? m : m.name).toLowerCase().includes(q)
        );
      const matchesStatus = statusFilter === 'すべて' || s.status === statusFilter;
      return matchesKeyword && matchesStatus;
    });
  }, [summaries, keyword, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">求人サマリ</h1>
        <ActionButton variant="outline" onClick={onBack}>
          <ArrowLeft size={15} className="mr-1.5" />
          戻る
        </ActionButton>
      </div>

      <SectionCard
        title="求人媒体掲載状況"
        subtitle="求人ごとの掲載媒体一覧と公開状況を確認できます。"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <div className="md:col-span-2">
            <TextInput
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="ID・求人名・媒体名で検索..."
            />
          </div>
          <SelectInput
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={['すべて', '公開中', '停止中']}
          />
        </div>

        <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
          <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
            <thead className="bg-white">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">状態</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">求人名</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">掲載媒体</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  アクション
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-[#7A5400]">
                    該当する求人サマリはありません。
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => {
                  const rawMedia = (row.mediaList || []) as unknown as MediaEntry[];
                  const sortedMedia = rawMedia
                    .map((item) =>
                      normalizeMediaEntry(item, row.createdAt || '-', row.updatedAt || '-')
                    )
                    .sort((a, b) => {
                      const timeA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
                      const timeB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
                      return (Number.isNaN(timeB) ? 0 : timeB) - (Number.isNaN(timeA) ? 0 : timeA);
                    });

                  return (
                    <tr
                      key={row.id}
                      onClick={() => onSelectJobDetail?.(row)}
                      className="hover:bg-[#FFC547]/15 cursor-pointer"
                    >
                      <td className="px-4 py-3 whitespace-nowrap">
                        <StatusBadge status={row.status} />
                      </td>
                      <td className="px-4 py-3 font-medium text-[#363636]">{row.jobName}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          {sortedMedia.map((media) => (
                            <span
                              key={media.name}
                              title={`作成日: ${media.createdAt} / 更新日: ${media.updatedAt}`}
                              className="relative group px-2 py-0.5 rounded bg-white border-2 border-[#FFDB87] text-xs font-medium text-[#363636] cursor-default"
                            >
                              {media.name}
                              <span className="pointer-events-none hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-max px-2.5 py-1.5 rounded bg-[#2E1F00] text-white text-[11px] leading-snug shadow-md z-30 whitespace-nowrap">
                                作成日: {media.createdAt}
                                <br />
                                更新日: {media.updatedAt}
                              </span>
                            </span>
                          ))}
                        </div>
                      </td>
                      <td
                        className="px-4 py-3 whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center gap-2">
                          <ActionButton size="sm" variant="outline" onClick={onNavigateJobList}>
                            <Edit size={13} className="mr-1" />
                            編集
                          </ActionButton>
                          <ActionButton
                            size="sm"
                            variant={row.status === '公開中' ? 'danger' : 'secondary'}
                            onClick={() => onToggleSummaryStatus(row.id)}
                          >
                            {row.status === '公開中' ? '停止' : '公開'}
                          </ActionButton>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
};