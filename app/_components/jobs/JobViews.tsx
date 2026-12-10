'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, Calendar, Edit, Eye, Plus, Search, Trash2, X } from 'lucide-react';
import {
  ContactPerson,
  JobFormData,
  JobSummaryItem,
  OverviewData,
  SummaryMediaItem,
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

type MediaEntry = string | SummaryMediaItem;

interface NormalizedMedia {
  name: string;
  createdAt: string;
  updatedAt: string;
  deadline: string;
}

const normalizeMediaEntry = (
  entry: MediaEntry,
  fallbackCreatedAt: string,
  fallbackUpdatedAt: string
): NormalizedMedia => {
  if (typeof entry === 'string') {
    return {
      name: entry,
      createdAt: fallbackCreatedAt,
      updatedAt: fallbackUpdatedAt,
      deadline: '',
    };
  }
  return {
    name: entry.name,
    createdAt: entry.createdAt || fallbackCreatedAt,
    updatedAt: entry.updatedAt || fallbackUpdatedAt,
    deadline: entry.deadline || '',
  };
};

// 更新期限 D に対して残り日数（D - 基準日）を算出し、D - 5 以下は赤、D - 15 以下は黄で判定
const getDeadlineAlertMeta = (deadline?: string) => {
  if (!deadline) {
    return {
      badgeClass: 'bg-white border-[#FFDB87] text-[#363636]',
      statusText: '期限未設定',
    };
  }
  const target = new Date(`${deadline}T00:00:00`);
  if (Number.isNaN(target.getTime())) {
    return {
      badgeClass: 'bg-white border-[#FFDB87] text-[#363636]',
      statusText: '期限未設定',
    };
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays <= 5) {
    return {
      badgeClass:
        diffDays < 0
          ? 'bg-red-200 border-red-600 text-red-950 font-bold'
          : 'bg-red-100 border-red-500 text-red-900 font-bold',
      statusText:
        diffDays < 0 ? `期限超過（${Math.abs(diffDays)}日経過）` : `残り${diffDays}日（期限間近）`,
    };
  }

  if (diffDays <= 15) {
    return {
      badgeClass: 'bg-amber-100 border-amber-400 text-amber-950 font-semibold',
      statusText: `残り${diffDays}日（注意）`,
    };
  }

  return {
    badgeClass: 'bg-white border-[#FFDB87] text-[#363636]',
    statusText: `残り${diffDays}日`,
  };
};

interface JobListProps {
  jobs: JobFormData[];
  contactPersons: ContactPerson[];
  overviewData: OverviewData;
  onSaveJob: (saved: JobFormData) => void;
  onDeleteJob: (id: string) => void;
  onBack: () => void;
  viewingJobId?: string | null;
  setViewingJobId?: (id: string | null) => void;
}

export const JobList = ({
  jobs,
  contactPersons,
  overviewData,
  onSaveJob,
  onDeleteJob,
  onBack,
  viewingJobId,
  setViewingJobId,
}: JobListProps) => {
  const [subView, setSubView] = useState<'list' | 'create' | 'edit' | 'view'>('list');
  const [activeJob, setActiveJob] = useState<JobFormData | null>(null);
  const [keyword, setKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<JobFormData | null>(null);

  useEffect(() => {
    if (!viewingJobId) return;
    const target = jobs.find((j) => j.id === viewingJobId);
    if (target) {
      setActiveJob(target);
      setSubView('view');
    }
    setViewingJobId?.(null);
  }, [viewingJobId, jobs, setViewingJobId]);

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
  onUpdateSummaryMedia?: (
    summaryId: string,
    mediaName: string,
    patch: { createdAt?: string; deadline?: string; updatedAt?: string }
  ) => void;
  onBack: () => void;
}

export const JobSummary = ({
  summaries,
  onToggleSummaryStatus,
  onNavigateJobList,
  onSelectJobDetail,
  onUpdateSummaryMedia,
  onBack,
}: JobSummaryProps) => {
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('すべて');
  const [editingTarget, setEditingTarget] = useState<{
    summaryId: string;
    jobName: string;
    media: NormalizedMedia;
  } | null>(null);
  const [draftCreatedAt, setDraftCreatedAt] = useState('');
  const [draftDeadline, setDraftDeadline] = useState('');

  const openMediaEditor = (summaryId: string, jobName: string, media: NormalizedMedia) => {
    setEditingTarget({ summaryId, jobName, media });
    setDraftCreatedAt(media.createdAt || '');
    setDraftDeadline(media.deadline || '');
  };

  const handleSaveMediaDates = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTarget) return;
    onUpdateSummaryMedia?.(editingTarget.summaryId, editingTarget.media.name, {
      createdAt: draftCreatedAt,
      deadline: draftDeadline,
    });
    setEditingTarget(null);
  };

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
        subtitle="求人ごとの掲載媒体一覧と公開状況を確認できます。媒体をクリックすると作成日・更新期限を入力できます。"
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

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#363636] mb-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-3.5 h-3.5 rounded bg-amber-100 border border-amber-400" />
            更新期限まで15日以内（黄アラート）
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-3.5 h-3.5 rounded bg-red-200 border border-red-600" />
            更新期限まで5日以内・期限超過（赤アラート）
          </span>
        </div>

        {editingTarget && (
          <form
            onSubmit={handleSaveMediaDates}
            className="mb-4 p-4 rounded-md border-2 border-[#FFB413] bg-[#FFFDF7] space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-[#2E1F00]">
                <Calendar size={16} className="text-[#C78800]" />
                <span>
                  掲載媒体の日付設定：{editingTarget.jobName} ／{' '}
                  <span className="underline">{editingTarget.media.name}</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setEditingTarget(null)}
                className="p-1 rounded text-[#7A5400] hover:bg-[#FFDB87]/30 cursor-pointer"
                title="閉じる"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              <div>
                <label className="block text-xs font-bold text-[#2E1F00] mb-1">作成日</label>
                <input
                  type="date"
                  value={draftCreatedAt}
                  onChange={(e) => setDraftCreatedAt(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded border-2 border-[#FFDB87] bg-white text-[#363636]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2E1F00] mb-1">
                  更新期限（D）
                </label>
                <input
                  type="date"
                  value={draftDeadline}
                  onChange={(e) => setDraftDeadline(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded border-2 border-[#FFDB87] bg-white text-[#363636]"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ActionButton type="submit" size="sm">
                保存
              </ActionButton>
              <ActionButton
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setEditingTarget(null)}
              >
                キャンセル
              </ActionButton>
            </div>
          </form>
        )}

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
                      <td
                        className="px-4 py-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex flex-wrap gap-1.5">
                          {sortedMedia.map((media) => {
                            const alertMeta = getDeadlineAlertMeta(media.deadline);
                            return (
                              <button
                                key={media.name}
                                type="button"
                                onClick={() => openMediaEditor(row.id, row.jobName, media)}
                                title={`作成日: ${media.createdAt || '-'} / 更新日: ${
                                  media.updatedAt || '-'
                                } / 更新期限: ${media.deadline || '未設定'}（${alertMeta.statusText}）`}
                                className={`relative group px-2.5 py-1 rounded border-2 text-xs transition-colors cursor-pointer ${alertMeta.badgeClass}`}
                              >
                                <span>{media.name}</span>
                                <span className="pointer-events-none hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-max px-2.5 py-1.5 rounded bg-[#2E1F00] text-white text-[11px] leading-snug shadow-md z-30 whitespace-nowrap text-left">
                                  作成日: {media.createdAt || '-'}
                                  <br />
                                  更新日: {media.updatedAt || '-'}
                                  <br />
                                  更新期限: {media.deadline || '未設定'}（{alertMeta.statusText}）
                                </span>
                              </button>
                            );
                          })}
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