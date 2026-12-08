'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Edit, Eye, Plus, Save, Trash2 } from 'lucide-react';
import {
  BasicEntityRecord,
  EntityType,
  OverviewCategory,
  OverviewItem,
  Role,
} from '../../_data/mockData';
import {
  ActionButton,
  FieldRow,
  SectionCard,
  TextArea,
  TextInput,
} from '../ui/FormControls';
import { ConfirmModal } from '../ui/Modals';

export const BASIC_META: Record<
  EntityType,
  {
    label: string;
    prefix: string;
    nameLabel: string;
    kanaLabel: string;
    repTitlePlaceholder: string;
  }
> = {
  corporate: {
    label: '法人',
    prefix: 'CORP',
    nameLabel: '法人名',
    kanaLabel: '法人名（カナ）',
    repTitlePlaceholder: '例: 代表取締役',
  },
  department: {
    label: '事業部',
    prefix: 'DEPT',
    nameLabel: '事業部名',
    kanaLabel: '事業部名（カナ）',
    repTitlePlaceholder: '例: 事業部長',
  },
  facility: {
    label: '施設',
    prefix: 'FAC',
    nameLabel: '施設名',
    kanaLabel: '施設名（カナ）',
    repTitlePlaceholder: '例: 施設長',
  },
};

export const createEmptyBasicRecord = (type: EntityType): BasicEntityRecord => ({
  id: '',
  name: '',
  kana: '',
  postalCode: '',
  address: '',
  phone: '',
  fax: '',
  email: '',
  representativeName: '',
  representativeKana: '',
  representativeTitle: BASIC_META[type].repTitlePlaceholder.replace('例: ', ''),
  establishedDate: '2026-04-01',
  corporateNumber: '',
  invoiceNumber: '',
  websiteUrl: '',
  overviewTitle: '',
  overviewBody: '',
  remarks: '',
  createdAt: '2026-12-02',
  updatedAt: '2026-12-02',
});

export const OVERVIEW_CONFIG: Record<OverviewCategory, { key: OverviewCategory; label: string }> = {
  company: { key: 'company', label: '会社概要' },
  division: { key: 'division', label: '事業概要' },
  facility: { key: 'facility', label: '施設概要' },
};

const BUNDLE_OVERVIEW_KEY_BY_TYPE: Record<EntityType, OverviewCategory> = {
  corporate: 'company',
  department: 'division',
  facility: 'facility',
};

interface EntityMasterBundleProps {
  type: EntityType;
  records: BasicEntityRecord[];
  overviewItems: OverviewItem[];
  onSaveRecord: (type: EntityType, record: BasicEntityRecord) => void;
  onDeleteRecord: (type: EntityType, id: string) => void;
  onSaveOverviewItem: (category: OverviewCategory, item: OverviewItem) => void;
  onDeleteOverviewItem: (category: OverviewCategory, id: string) => void;
  currentRole: Role;
}

export const EntityMasterBundle = ({
  type,
  records,
  overviewItems,
  onSaveRecord,
  onDeleteRecord,
  onSaveOverviewItem,
  onDeleteOverviewItem,
  currentRole,
}: EntityMasterBundleProps) => {
  const meta = BASIC_META[type];
  const isCorporateIntegrated = type === 'corporate';
  const overviewKey = BUNDLE_OVERVIEW_KEY_BY_TYPE[type];
  const overviewLabel = isCorporateIntegrated
    ? '会社概要'
    : OVERVIEW_CONFIG[overviewKey]?.label || `${meta.label}概要`;

  const [subSection, setSubSection] = useState<'basic' | 'overview'>('basic');
  const [mode, setMode] = useState<'list' | 'create' | 'edit' | 'view'>('list');
  const [form, setForm] = useState<BasicEntityRecord>(createEmptyBasicRecord(type));
  const [keyword, setKeyword] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<BasicEntityRecord | null>(null);

  const [overviewMode, setOverviewMode] = useState<'list' | 'input' | 'view'>('list');
  const [editingOverviewId, setEditingOverviewId] = useState<string | null>(null);
  const [overviewTitle, setOverviewTitle] = useState('');
  const [overviewBody, setOverviewBody] = useState('');
  const [overviewKeyword, setOverviewKeyword] = useState('');
  const [deleteOverviewTarget, setDeleteOverviewTarget] = useState<OverviewItem | null>(null);

  useEffect(() => {
    setSubSection('basic');
    setMode('list');
    setKeyword('');
    setOverviewMode('list');
    setEditingOverviewId(null);
    setOverviewTitle('');
    setOverviewBody('');
    setOverviewKeyword('');
  }, [type]);

  const isBasicRestricted =
    (type === 'corporate' && currentRole !== 'SuperAdmin') ||
    (type === 'department' && currentRole === 'User');

  const isOverviewRestricted =
    (overviewKey === 'company' && currentRole !== 'SuperAdmin') ||
    (overviewKey === 'division' && currentRole === 'User');

  const filteredRecords = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    if (!q) return records;
    return records.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        (r.address && r.address.toLowerCase().includes(q)) ||
        (r.representativeName && r.representativeName.toLowerCase().includes(q)) ||
        (r.overviewTitle && r.overviewTitle.toLowerCase().includes(q)) ||
        (r.overviewBody && r.overviewBody.toLowerCase().includes(q)) ||
        r.id.toLowerCase().includes(q)
    );
  }, [records, keyword]);

  const filteredOverviewItems = useMemo(() => {
    const q = overviewKeyword.trim().toLowerCase();
    if (!q) return overviewItems;
    return overviewItems.filter(
      (ov) =>
        ov.title.toLowerCase().includes(q) ||
        (ov.body && ov.body.toLowerCase().includes(q)) ||
        ov.id.toLowerCase().includes(q)
    );
  }, [overviewItems, overviewKeyword]);

  const isReadOnly = mode === 'view';

  const getLinkedCompanyOverview = (rec: BasicEntityRecord) => {
    if (rec.overviewTitle || rec.overviewBody) {
      return {
        title: rec.overviewTitle || `会社概要（${rec.name}）`,
        body: rec.overviewBody || '',
      };
    }
    return (
      overviewItems.find((ov) => ov.title.includes(rec.name)) ||
      overviewItems[0] || { title: '', body: '' }
    );
  };

  const openCreate = () => {
    setForm(createEmptyBasicRecord(type));
    setMode('create');
  };

  const openEdit = (rec: BasicEntityRecord) => {
    const linkedOv = isCorporateIntegrated ? getLinkedCompanyOverview(rec) : null;
    setForm({
      ...createEmptyBasicRecord(type),
      ...rec,
      overviewTitle: rec.overviewTitle ?? linkedOv?.title ?? '',
      overviewBody: rec.overviewBody ?? linkedOv?.body ?? '',
    });
    setMode('edit');
  };

  const openView = (rec: BasicEntityRecord) => {
    const linkedOv = isCorporateIntegrated ? getLinkedCompanyOverview(rec) : null;
    setForm({
      ...createEmptyBasicRecord(type),
      ...rec,
      overviewTitle: rec.overviewTitle ?? linkedOv?.title ?? '',
      overviewBody: rec.overviewBody ?? linkedOv?.body ?? '',
    });
    setMode('view');
  };

  const handleSaveBasic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const recordId =
      form.id || `${meta.prefix}-${String(records.length + 1).padStart(3, '0')}`;
    const saved: BasicEntityRecord = {
      ...form,
      id: recordId,
      updatedAt: '2026-12-02',
      createdAt: form.createdAt || '2026-12-02',
    };
    onSaveRecord(type, saved);

    if (isCorporateIntegrated && (form.overviewTitle?.trim() || form.overviewBody?.trim())) {
      onSaveOverviewItem('company', {
        id: `OV-COMP-${recordId}`,
        title: form.overviewTitle?.trim() || `会社概要（${form.name.trim()}）`,
        body: form.overviewBody || '',
        updatedAt: '2026-12-02',
      });
    }

    setMode('list');
  };

  const openNewOverviewInput = () => {
    setEditingOverviewId(null);
    setOverviewTitle('');
    setOverviewBody('');
    setOverviewMode('input');
  };

  const openEditOverviewInput = (item: OverviewItem) => {
    setEditingOverviewId(item.id);
    setOverviewTitle(item.title);
    setOverviewBody(item.body);
    setOverviewMode('input');
  };

  const openViewOverview = (item: OverviewItem) => {
    setEditingOverviewId(item.id);
    setOverviewTitle(item.title);
    setOverviewBody(item.body);
    setOverviewMode('view');
  };

  const handleCancelOverviewInput = () => {
    setEditingOverviewId(null);
    setOverviewTitle('');
    setOverviewBody('');
    setOverviewMode('list');
  };

  const handleSaveOverview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!overviewTitle.trim()) return;
    onSaveOverviewItem(overviewKey, {
      id: editingOverviewId || `OV-${overviewKey.toUpperCase()}-${Date.now()}`,
      title: overviewTitle.trim(),
      body: overviewBody,
      updatedAt: '2026-12-02',
    });
    setOverviewMode('list');
  };

  const renderBasicFormCard = () => (
    <SectionCard
      title={
        isCorporateIntegrated
          ? mode === 'create'
            ? '法人基本情報・会社概要（新規作成）'
            : mode === 'edit'
              ? '法人基本情報・会社概要（編集）'
              : '法人基本情報・会社概要（詳細閲覧）'
          : mode === 'create'
            ? `${meta.label}基本情報（新規作成）`
            : mode === 'edit'
              ? `${meta.label}基本情報（編集）`
              : `${meta.label}基本情報（詳細閲覧）`
      }
      actions={
        <div className="flex items-center gap-2">
          {mode === 'view' && (
            <ActionButton size="sm" variant="outline" onClick={() => setMode('edit')}>
              <Edit size={13} className="mr-1" />
              編集へ切替
            </ActionButton>
          )}
          <ActionButton size="sm" variant="outline" onClick={() => setMode('list')}>
            一覧へ戻る
          </ActionButton>
        </div>
      }
    >
      <form onSubmit={handleSaveBasic} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldRow label={meta.nameLabel} required>
            <TextInput
              value={form.name}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={`${meta.nameLabel}を入力`}
              required
            />
          </FieldRow>

          <FieldRow label={meta.kanaLabel}>
            <TextInput
              value={form.kana}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, kana: e.target.value })}
              placeholder={`${meta.kanaLabel}を入力`}
            />
          </FieldRow>

          <FieldRow label="郵便番号">
            <TextInput
              value={form.postalCode}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
              placeholder="例: 100-0005"
            />
          </FieldRow>

          <FieldRow label="設立・開設日">
            <TextInput
              type="date"
              value={form.establishedDate}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, establishedDate: e.target.value })}
            />
          </FieldRow>

          <div className="md:col-span-2">
            <FieldRow label="所在地">
              <TextInput
                value={form.address}
                disabled={isReadOnly}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="住所を入力"
              />
            </FieldRow>
          </div>

          <FieldRow label="電話番号">
            <TextInput
              value={form.phone}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="例: 03-5555-0100"
            />
          </FieldRow>

          <FieldRow label="FAX番号">
            <TextInput
              value={form.fax}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, fax: e.target.value })}
              placeholder="例: 03-5555-0101"
            />
          </FieldRow>

          <FieldRow label="メールアドレス">
            <TextInput
              type="email"
              value={form.email}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="info@example.jp"
            />
          </FieldRow>

          <FieldRow label="代表者・責任者役職">
            <TextInput
              value={form.representativeTitle}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, representativeTitle: e.target.value })}
              placeholder={meta.repTitlePlaceholder}
            />
          </FieldRow>

          <FieldRow label="代表者・責任者氏名">
            <TextInput
              value={form.representativeName}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, representativeName: e.target.value })}
              placeholder="氏名を入力"
            />
          </FieldRow>

          <FieldRow label="代表者・責任者（カナ）">
            <TextInput
              value={form.representativeKana}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, representativeKana: e.target.value })}
              placeholder="カナを入力"
            />
          </FieldRow>

          {type === 'corporate' && (
            <>
              <FieldRow label="法人番号">
                <TextInput
                  value={form.corporateNumber}
                  disabled={isReadOnly}
                  onChange={(e) => setForm({ ...form, corporateNumber: e.target.value })}
                  placeholder="13桁の法人番号"
                />
              </FieldRow>

              <FieldRow label="適格請求書発行事業者番号">
                <TextInput
                  value={form.invoiceNumber}
                  disabled={isReadOnly}
                  onChange={(e) => setForm({ ...form, invoiceNumber: e.target.value })}
                  placeholder="T + 13桁"
                />
              </FieldRow>
            </>
          )}

          <FieldRow label="WebサイトURL">
            <TextInput
              value={form.websiteUrl}
              disabled={isReadOnly}
              onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
              placeholder="https://..."
            />
          </FieldRow>

          <div className="md:col-span-2">
            <FieldRow label="備考">
              <TextArea
                rows={2}
                value={form.remarks}
                disabled={isReadOnly}
                onChange={(e) => setForm({ ...form, remarks: e.target.value })}
                placeholder="補足事項を入力"
              />
            </FieldRow>
          </div>
        </div>

        {isCorporateIntegrated && (
          <div className="pt-4 border-t-2 border-[#FFDB87] space-y-4">
            <div className="text-sm font-bold text-[#2E1F00]">
              会社概要（法人基本情報と統合管理）
            </div>
            <div className="grid grid-cols-1 gap-4">
              <FieldRow label="会社概要タイトル">
                <TextInput
                  value={form.overviewTitle}
                  disabled={isReadOnly}
                  onChange={(e) => setForm({ ...form, overviewTitle: e.target.value })}
                  placeholder={
                    form.name ? `会社概要（${form.name}）` : '会社概要のタイトルを入力'
                  }
                />
              </FieldRow>
              <FieldRow label="会社概要本文">
                <TextArea
                  rows={4}
                  value={form.overviewBody}
                  disabled={isReadOnly}
                  onChange={(e) => setForm({ ...form, overviewBody: e.target.value })}
                  placeholder="会社概要の本文を入力"
                />
              </FieldRow>
            </div>
          </div>
        )}

        {!isReadOnly && (
          <div className="pt-2 flex items-center gap-2">
            <ActionButton type="submit">
              <Save size={15} className="mr-1.5" />
              保存する
            </ActionButton>
            <ActionButton variant="outline" onClick={() => setMode('list')}>
              キャンセル
            </ActionButton>
          </div>
        )}
      </form>
    </SectionCard>
  );

  const renderOverviewSection = () => {
    if (isOverviewRestricted) {
      return (
        <SectionCard title={`${overviewLabel}（アクセス制限）`}>
          <div className="py-6 text-center space-y-2">
            <p className="text-sm font-bold text-[#2E1F00]">
              現在のロール（{currentRole}）では{overviewLabel}を操作できません。
            </p>
            <p className="text-xs text-[#7A5400]">上位ロールに切り替えると操作できます。</p>
          </div>
        </SectionCard>
      );
    }

    if (overviewMode === 'input' || overviewMode === 'view') {
      const ovReadOnly = overviewMode === 'view';
      return (
        <SectionCard
          title={
            ovReadOnly
              ? `${overviewLabel}（詳細閲覧）`
              : editingOverviewId
                ? `${overviewLabel}（編集）`
                : `${overviewLabel}（新規作成）`
          }
          actions={
            <div className="flex items-center gap-2">
              {ovReadOnly && (
                <ActionButton size="sm" variant="outline" onClick={() => setOverviewMode('input')}>
                  <Edit size={13} className="mr-1" />
                  編集へ切替
                </ActionButton>
              )}
              <ActionButton size="sm" variant="outline" onClick={handleCancelOverviewInput}>
                一覧へ戻る
              </ActionButton>
            </div>
          }
        >
          <form onSubmit={handleSaveOverview} className="space-y-4 max-w-3xl">
            <FieldRow label="タイトル" required>
              <TextInput
                value={overviewTitle}
                disabled={ovReadOnly}
                onChange={(e) => setOverviewTitle(e.target.value)}
                placeholder={`例: ${overviewLabel}（○○）`}
                required
              />
            </FieldRow>

            <FieldRow label="概要本文" required>
              <TextArea
                rows={5}
                value={overviewBody}
                disabled={ovReadOnly}
                onChange={(e) => setOverviewBody(e.target.value)}
                placeholder={`${overviewLabel}の詳細本文を入力してください`}
                required
              />
            </FieldRow>

            {!ovReadOnly && (
              <div className="pt-2 flex items-center gap-2">
                <ActionButton type="submit">
                  <Save size={15} className="mr-1.5" />
                  保存する
                </ActionButton>
                <ActionButton variant="outline" onClick={handleCancelOverviewInput}>
                  キャンセル
                </ActionButton>
              </div>
            )}
          </form>
        </SectionCard>
      );
    }

    return (
      <SectionCard
        title={`${overviewLabel}一覧`}
        subtitle={`求人に紐づける${overviewLabel}テンプレートを管理します。`}
        actions={
          <ActionButton size="sm" onClick={openNewOverviewInput}>
            <Plus size={14} className="mr-1" />
            新規登録
          </ActionButton>
        }
      >
        <div className="flex items-center gap-2 mb-4 max-w-md">
          <TextInput
            value={overviewKeyword}
            onChange={(e) => setOverviewKeyword(e.target.value)}
            placeholder="タイトル・本文・IDで検索..."
          />
          {overviewKeyword && (
            <ActionButton variant="outline" onClick={() => setOverviewKeyword('')}>
              クリア
            </ActionButton>
          )}
        </div>

        <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
          <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
            <thead className="bg-white">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">ID</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  タイトル
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  本文抜粋
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  更新日
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  アクション
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
              {filteredOverviewItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#7A5400]">
                    登録された{overviewLabel}はありません。
                  </td>
                </tr>
              ) : (
                filteredOverviewItems.map((ov) => (
                  <tr key={ov.id} className="hover:bg-[#FFC547]/15">
                    <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-[#363636]">
                      {ov.id}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#363636]">{ov.title}</td>
                    <td className="px-4 py-3 text-xs text-[#363636] max-w-md">
                      <div className="line-clamp-2">{ov.body}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">{ov.updatedAt}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => openEditOverviewInput(ov)}
                        >
                          <Edit size={13} className="mr-1" />
                          編集
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => openViewOverview(ov)}
                        >
                          <Eye size={13} className="mr-1" />
                          閲覧
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant="danger"
                          onClick={() => setDeleteOverviewTarget(ov)}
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

        <ConfirmModal
          isOpen={Boolean(deleteOverviewTarget)}
          title={`${overviewLabel}の削除`}
          message={`「${deleteOverviewTarget?.title || ''}」を削除します。よろしいですか？`}
          onCancel={() => setDeleteOverviewTarget(null)}
          onConfirm={() => {
            if (deleteOverviewTarget) {
              onDeleteOverviewItem(overviewKey, deleteOverviewTarget.id);
            }
            setDeleteOverviewTarget(null);
          }}
        />
      </SectionCard>
    );
  };

  return (
    <div className="space-y-4">
      {!isCorporateIntegrated && (
        <div className="bg-white border-2 border-[#FFDB87] rounded-md p-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSubSection('basic');
                setOverviewMode('list');
              }}
              className={`px-3.5 py-1.5 rounded border-2 text-xs font-bold transition-colors cursor-pointer ${
                subSection === 'basic'
                  ? 'bg-[#FFB413] border-[#FFDB87] text-[#363636]'
                  : 'bg-white border-[#FFDB87] text-[#363636] hover:bg-[#FFC547]/20'
              }`}
            >
              {meta.label}基本情報（{records.length}件）
            </button>
            <button
              type="button"
              onClick={() => {
                setSubSection('overview');
                setMode('list');
              }}
              className={`px-3.5 py-1.5 rounded border-2 text-xs font-bold transition-colors cursor-pointer ${
                subSection === 'overview'
                  ? 'bg-[#FFB413] border-[#FFDB87] text-[#363636]'
                  : 'bg-white border-[#FFDB87] text-[#363636] hover:bg-[#FFC547]/20'
              }`}
            >
              {overviewLabel}（{overviewItems.length}件）
            </button>
          </div>

          <span className="text-xs text-[#7A5400]">
            {meta.label}の基本情報と概要をまとめて管理
          </span>
        </div>
      )}

      {isCorporateIntegrated || subSection === 'basic' ? (
        isBasicRestricted ? (
          <SectionCard title={`${meta.label}基本情報（アクセス制限）`}>
            <div className="py-6 text-center space-y-2">
              <p className="text-sm font-bold text-[#2E1F00]">
                現在のロール（{currentRole}）では{meta.label}基本情報を操作できません。
              </p>
              <p className="text-xs text-[#7A5400]">上位ロールに切り替えると操作できます。</p>
            </div>
          </SectionCard>
        ) : mode === 'create' || mode === 'edit' || mode === 'view' ? (
          renderBasicFormCard()
        ) : (
          <SectionCard
            title={
              isCorporateIntegrated
                ? '法人一覧（法人基本情報・会社概要統合）'
                : `${meta.label}基本情報一覧`
            }
            subtitle={
              isCorporateIntegrated
                ? '法人基本情報と会社概要を同一画面・同一データで管理します。'
                : undefined
            }
            actions={
              <ActionButton size="sm" onClick={openCreate}>
                <Plus size={14} className="mr-1" />
                新規登録
              </ActionButton>
            }
          >
            <div className="flex items-center gap-2 mb-4 max-w-md">
              <TextInput
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder={`${meta.nameLabel}・住所・代表者・概要で検索...`}
              />
              {keyword && (
                <ActionButton variant="outline" onClick={() => setKeyword('')}>
                  クリア
                </ActionButton>
              )}
            </div>

            <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
              <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
                <thead className="bg-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">ID</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      {meta.nameLabel}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      {isCorporateIntegrated ? '会社概要' : '所在地'}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      代表者・責任者
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      更新日
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      アクション
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-[#7A5400]">
                        該当する{meta.label}情報はありません。
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map((rec) => {
                      const linkedOv = isCorporateIntegrated
                        ? getLinkedCompanyOverview(rec)
                        : null;
                      return (
                        <tr key={rec.id} className="hover:bg-[#FFC547]/15">
                          <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-[#363636]">
                            {rec.id}
                          </td>
                          <td className="px-4 py-3 font-medium text-[#363636]">{rec.name}</td>
                          <td className="px-4 py-3 text-[#363636]">
                            {isCorporateIntegrated ? (
                              <div className="space-y-0.5 max-w-md">
                                <div className="text-xs font-bold text-[#2E1F00]">
                                  {linkedOv?.title || '-'}
                                </div>
                                <div className="text-xs text-[#363636] line-clamp-2">
                                  {linkedOv?.body || '-'}
                                </div>
                              </div>
                            ) : (
                              rec.address || '-'
                            )}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-[#363636]">
                            {rec.representativeTitle ? `${rec.representativeTitle} ` : ''}
                            {rec.representativeName || '-'}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-[#363636]">
                            {rec.updatedAt}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <ActionButton
                                size="sm"
                                variant="outline"
                                onClick={() => openEdit(rec)}
                              >
                                <Edit size={13} className="mr-1" />
                                編集
                              </ActionButton>
                              <ActionButton
                                size="sm"
                                variant="outline"
                                onClick={() => openView(rec)}
                              >
                                <Eye size={13} className="mr-1" />
                                閲覧
                              </ActionButton>
                              <ActionButton
                                size="sm"
                                variant="danger"
                                onClick={() => setDeleteTarget(rec)}
                              >
                                <Trash2 size={13} className="mr-1" />
                                削除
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

            <ConfirmModal
              isOpen={Boolean(deleteTarget)}
              title={`${meta.label}基本情報の削除`}
              message={`「${deleteTarget?.name || ''}」を削除します。よろしいですか？`}
              onCancel={() => setDeleteTarget(null)}
              onConfirm={() => {
                if (deleteTarget) onDeleteRecord(type, deleteTarget.id);
                setDeleteTarget(null);
              }}
            />
          </SectionCard>
        )
      ) : (
        renderOverviewSection()
      )}
    </div>
  );
};
