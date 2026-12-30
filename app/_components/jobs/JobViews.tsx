'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, Calendar, Edit, Eye, Plus, Search, Trash2, X } from 'lucide-react';
import {
  ContactPerson,
  JobFormData,
  JobSummaryItem,
  OverviewData,
  SummaryMediaItem,
  MasterItem,
} from '../../_data/mockData';
import {
  ActionButton,
  SectionCard,
  SelectInput,
  TextInput,
} from '../ui/FormControls';
import { ConfirmModal, JobBoardSelectModal } from '../ui/Modals';
import { StatusBadge } from '../ui/StatusAndToast';
import { JobFormView } from './JobFormView';

type MediaEntry = string | SummaryMediaItem;

interface NormalizedMedia {
  jobBoardId?: string;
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
    jobBoardId: entry.jobBoardId,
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
  mediaOptions?: MasterItem[];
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
  mediaOptions = [],
  onSaveJob,
  onDeleteJob,
  onBack,
  viewingJobId,
  setViewingJobId,
}: JobListProps) => {
  const [subView, setSubView] = useState<'list' | 'create' | 'edit' | 'view'>('list');
  const [activeJob, setActiveJob] = useState<JobFormData | null>(null);
  const [isRestored, setIsRestored] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<JobFormData | null>(null);

  // リロード時に前回の画面（編集・詳細・新規作成）を復元する
  useEffect(() => {
    if (isRestored) return;
    const savedView = sessionStorage.getItem('jobList_subView') as
      | 'list'
      | 'create'
      | 'edit'
      | 'view'
      | null;
    const savedJobId = sessionStorage.getItem('jobList_activeJobId');

    if (!savedView || savedView === 'list') {
      setIsRestored(true);
      return;
    }
    if (savedView === 'create') {
      setSubView('create');
      setIsRestored(true);
      return;
    }
    if (savedJobId) {
      const target = jobs.find((j) => j.id === savedJobId);
      if (target) {
        setActiveJob(target);
        setSubView(savedView);
        setIsRestored(true);
      }
    }
  }, [jobs, isRestored]);

  // 画面状態が変わるたびに sessionStorage へ保存する
  useEffect(() => {
    if (!isRestored) return;
    sessionStorage.setItem('jobList_subView', subView);
    if (activeJob?.id) {
      sessionStorage.setItem('jobList_activeJobId', activeJob.id);
    } else {
      sessionStorage.removeItem('jobList_activeJobId');
    }
  }, [subView, activeJob, isRestored]);

  useEffect(() => {
    if (!viewingJobId) return;
    const target = jobs.find((j) => j.id === viewingJobId);
    if (target) {
      setActiveJob(target);
      setSubView('view');
      setIsRestored(true);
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

  if (!isRestored) {
    return <div className="p-6 text-sm text-gray-500">読み込み中...</div>;
  }

  if (subView === 'create') {
    return (
      <JobFormView
        initialJob={null}
        isReadOnly={false}
        contactPersons={contactPersons}
        overviewData={overviewData}
        mediaOptions={mediaOptions}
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
        mediaOptions={mediaOptions}
        onSave={(saved) => {
          onSaveJob(saved);
          setActiveJob(saved);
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
        mediaOptions={mediaOptions}
        onSave={() => { }}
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
  mediaOptions?: MasterItem[];
  onToggleSummaryStatus: (id: string) => void;
  onNavigateJobList: () => void;
  onSelectJobDetail?: (row: JobSummaryItem) => void;
  onUpdateSummaryMedia?: (
    summaryId: string,
    mediaName: string,
    patch: { createdAt?: string; deadline?: string; updatedAt?: string }
  ) => void;
  onSaveSummary?: (
    summaryId: string,
    payload: {
      nextStatus?: JobSummaryItem['status'];
      selectedMediaBoardIds: string[];
      mediaDates: Record<string, { createdAt: string; deadline: string }>;
    }
  ) => void;
  onBack: () => void;
}

export const JobSummary = ({
  summaries,
  mediaOptions = [],
  onToggleSummaryStatus,
  onSelectJobDetail,
  onUpdateSummaryMedia,
  onSaveSummary,
  onBack,
}: JobSummaryProps) => {
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('すべて');
  const [editingSummaryId, setEditingSummaryId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<JobSummaryItem['status']>('停止中');
  const [draftMediaBoardIds, setDraftMediaBoardIds] = useState<string[]>([]);
  const [draftMediaDates, setDraftMediaDates] = useState<
    Record<string, { createdAt: string; deadline: string }>
  >({});
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [hoveredMedia, setHoveredMedia] = useState<{
    media: NormalizedMedia;
    statusText: string;
    x: number;
    y: number;
  } | null>(null);

  const editingSummary = useMemo(
    () => summaries.find((s) => s.id === editingSummaryId) || null,
    [summaries, editingSummaryId]
  );

  const existingMediaMap = useMemo(() => {
    const map = new Map<string, NormalizedMedia>();
    if (!editingSummary) return map;
    const rawMedia = (editingSummary.mediaList || []) as unknown as MediaEntry[];
    rawMedia.forEach((entry) => {
      const normalized = normalizeMediaEntry(
        entry,
        editingSummary.createdAt || '',
        editingSummary.updatedAt || ''
      );
      const boardId =
        normalized.jobBoardId ||
        mediaOptions.find((m) => m.name === normalized.name)?.id ||
        '';
      if (boardId) {
        map.set(boardId, normalized);
      }
    });
    return map;
  }, [editingSummary, mediaOptions]);

  const initialMediaBoardIds = useMemo(
    () => Array.from(existingMediaMap.keys()),
    [existingMediaMap]
  );

  const selectableMedia = useMemo(
    () =>
      mediaOptions.filter(
        (m) =>
          m.status === '使用中' ||
          initialMediaBoardIds.includes(m.id) ||
          draftMediaBoardIds.includes(m.id)
      ),
    [mediaOptions, initialMediaBoardIds, draftMediaBoardIds]
  );

  const openEditModal = (row: JobSummaryItem) => {
    setHoveredMedia(null);
    setIsMediaModalOpen(false);
    const rawMedia = (row.mediaList || []) as unknown as MediaEntry[];
    const initialBoardIds: string[] = [];
    const initialDrafts: Record<string, { createdAt: string; deadline: string }> = {};
    rawMedia.forEach((entry) => {
      const normalized = normalizeMediaEntry(entry, row.createdAt || '', row.updatedAt || '');
      const boardId =
        normalized.jobBoardId ||
        mediaOptions.find((m) => m.name === normalized.name)?.id ||
        '';
      if (!boardId) return;
      if (!initialBoardIds.includes(boardId)) {
        initialBoardIds.push(boardId);
      }
      initialDrafts[boardId] = {
        createdAt: normalized.createdAt,
        deadline: normalized.deadline,
      };
    });
    setDraftMediaBoardIds(initialBoardIds);
    setDraftMediaDates(initialDrafts);
    setDraftStatus(row.status);
    setEditingSummaryId(row.id);
  };

  const toggleDraftMediaBoard = (boardId: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setDraftMediaBoardIds((prev) =>
      prev.includes(boardId) ? prev.filter((id) => id !== boardId) : [...prev, boardId]
    );
    setDraftMediaDates((prev) =>
      prev[boardId] ? prev : { ...prev, [boardId]: { createdAt: today, deadline: '' } }
    );
  };

  const applyDraftMediaBoardIds = (nextIds: string[]) => {
    const today = new Date().toISOString().slice(0, 10);
    setDraftMediaBoardIds(nextIds);
    setDraftMediaDates((prev) => {
      const next = { ...prev };
      nextIds.forEach((boardId) => {
        if (!next[boardId]) {
          const existing = existingMediaMap.get(boardId);
          next[boardId] = {
            createdAt: existing?.createdAt || today,
            deadline: existing?.deadline || '',
          };
        }
      });
      return next;
    });
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSummary) return;

    if (onSaveSummary) {
      onSaveSummary(editingSummary.id, {
        nextStatus: draftStatus !== editingSummary.status ? draftStatus : undefined,
        selectedMediaBoardIds: draftMediaBoardIds,
        mediaDates: draftMediaDates,
      });
    } else {
      if (draftStatus !== editingSummary.status) {
        onToggleSummaryStatus(editingSummary.id);
      }
      draftMediaBoardIds.forEach((boardId) => {
        const existing = existingMediaMap.get(boardId);
        const draft = draftMediaDates[boardId];
        if (!existing || !draft) return;
        if (draft.createdAt !== existing.createdAt || draft.deadline !== existing.deadline) {
          onUpdateSummaryMedia?.(editingSummary.id, existing.name, {
            createdAt: draft.createdAt,
            deadline: draft.deadline,
          });
        }
      });
    }

    setEditingSummaryId(null);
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
        subtitle="求人ごとの掲載媒体一覧と公開状況を確認できます。行クリックで求人詳細、編集ボタンから公開状態や媒体の日付を設定できます。"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <div className="md:col-span-2">
            <TextInput
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="求人名・媒体名で検索..."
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
                          {sortedMedia.map((media) => {
                            const alertMeta = getDeadlineAlertMeta(media.deadline);
                            return (
                              <span
                                key={media.name}
                                onMouseEnter={(e) => {
                                  const rect = e.currentTarget.getBoundingClientRect();
                                  setHoveredMedia({
                                    media,
                                    statusText: alertMeta.statusText,
                                    x: rect.left + rect.width / 2,
                                    y: rect.top,
                                  });
                                }}
                                onMouseLeave={() => setHoveredMedia(null)}
                                className={`px-2.5 py-1 rounded border-2 text-xs ${alertMeta.badgeClass}`}
                              >
                                {media.name}
                              </span>
                            );
                          })}
                        </div>
                      </td>
                      <td
                        className="px-4 py-3 whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => openEditModal(row)}
                        >
                          <Edit size={13} className="mr-1" />
                          編集
                        </ActionButton>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {hoveredMedia && (
        <div
          style={{
            left: hoveredMedia.x,
            top: hoveredMedia.y - 8,
          }}
          className="fixed z-50 pointer-events-none -translate-x-1/2 -translate-y-full w-max px-2.5 py-1.5 rounded bg-[#2E1F00] text-white text-[11px] leading-snug shadow-lg whitespace-nowrap text-left"
        >
          作成日: {hoveredMedia.media.createdAt || '-'}
          <br />
          更新日: {hoveredMedia.media.updatedAt || '-'}
          <br />
          更新期限: {hoveredMedia.media.deadline || '未設定'}（{hoveredMedia.statusText}）
        </div>
      )}

      {editingSummary && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setEditingSummaryId(null)}
        >
          <div
            className="w-full max-w-2xl rounded-lg border-2 border-[#FFB413] bg-white shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#FFFDF7] border-b-2 border-[#FFDB87]">
              <div className="flex items-center gap-2">
                <Calendar size={17} className="text-[#C78800]" />
                <h2 className="text-base font-bold text-[#2E1F00]">
                  求人サマリ編集：{editingSummary.jobName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingSummaryId(null)}
                className="p-1 rounded text-[#7A5400] hover:bg-[#FFDB87]/30 cursor-pointer"
                title="閉じる"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="p-5 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded border-2 border-[#FFDB87] bg-[#FFFDF7]">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold text-[#2E1F00]">公開ステータス</span>
                  <StatusBadge status={draftStatus} />
                </div>
                <ActionButton
                  type="button"
                  size="sm"
                  variant={draftStatus === '公開中' ? 'danger' : 'secondary'}
                  onClick={() =>
                    setDraftStatus((prev) => (prev === '公開中' ? '停止中' : '公開中'))
                  }
                >
                  {draftStatus === '公開中' ? '停止にする' : '公開にする'}
                </ActionButton>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#2E1F00]">掲載媒体</h3>
                  <ActionButton
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setIsMediaModalOpen(true)}
                  >
                    掲載媒体を選択
                  </ActionButton>
                </div>
                {draftMediaBoardIds.length === 0 ? (
                  <p className="text-xs text-[#7A5400]">
                    掲載媒体が選択されていません。「掲載媒体を選択」から追加してください。
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {draftMediaBoardIds.map((boardId) => {
                      const existing = existingMediaMap.get(boardId);
                      const master = mediaOptions.find((m) => m.id === boardId);
                      const displayName = existing?.name || master?.name || '不明な媒体';
                      const isInactive = master ? master.status !== '使用中' : false;
                      return (
                        <span
                          key={boardId}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border-2 border-[#FFB413] bg-[#FFC547]/25 text-xs font-bold text-[#2E1F00]"
                        >
                          <span>
                            {displayName}
                            {isInactive ? '（停止中）' : ''}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleDraftMediaBoard(boardId)}
                            className="text-[#7A5400] hover:text-[#2E1F00] cursor-pointer"
                            title={`${displayName}を解除`}
                          >
                            <X size={13} />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#2E1F00]">掲載媒体の日付設定</h3>
                {draftMediaBoardIds.length === 0 ? (
                  <p className="text-xs text-[#7A5400]">
                    選択中の掲載媒体はありません。
                  </p>
                ) : (
                  draftMediaBoardIds.map((boardId) => {
                    const existing = existingMediaMap.get(boardId);
                    const master = mediaOptions.find((m) => m.id === boardId);
                    const displayName = existing?.name || master?.name || '不明な媒体';
                    const draft = draftMediaDates[boardId] || {
                      createdAt: existing?.createdAt || '',
                      deadline: existing?.deadline || '',
                    };
                    const alertMeta = getDeadlineAlertMeta(draft.deadline);

                    return (
                      <div
                        key={boardId}
                        className="p-3.5 rounded border-2 border-[#FFDB87] bg-white space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#2E1F00]">{displayName}</span>
                          <span
                            className={`px-2 py-0.5 rounded border text-[11px] ${alertMeta.badgeClass}`}
                          >
                            {alertMeta.statusText}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-[#2E1F00] mb-1">
                              作成日
                            </label>
                            <input
                              type="date"
                              value={draft.createdAt}
                              onChange={(e) =>
                                setDraftMediaDates((prev) => ({
                                  ...prev,
                                  [boardId]: {
                                    ...draft,
                                    createdAt: e.target.value,
                                  },
                                }))
                              }
                              className="w-full px-3 py-1.5 text-xs rounded border-2 border-[#FFDB87] bg-white text-[#363636]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-[#2E1F00] mb-1">
                              更新期限（D）
                            </label>
                            <input
                              type="date"
                              value={draft.deadline}
                              onChange={(e) =>
                                setDraftMediaDates((prev) => ({
                                  ...prev,
                                  [boardId]: {
                                    ...draft,
                                    deadline: e.target.value,
                                  },
                                }))
                              }
                              className="w-full px-3 py-1.5 text-xs rounded border-2 border-[#FFDB87] bg-white text-[#363636]"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#FFDB87]">
                <ActionButton
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setEditingSummaryId(null)}
                >
                  キャンセル
                </ActionButton>
                <ActionButton type="submit" size="sm">
                  保存
                </ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}
      <JobBoardSelectModal
        isOpen={isMediaModalOpen && Boolean(editingSummary)}
        mediaOptions={mediaOptions}
        selectedIds={draftMediaBoardIds}
        onConfirm={applyDraftMediaBoardIds}
        onClose={() => setIsMediaModalOpen(false)}
        zIndexClass="z-[60]"
      />
    </div>
  );
};