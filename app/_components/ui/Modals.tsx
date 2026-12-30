'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, X } from 'lucide-react';
import {
  BasicEntityRecord,
  ContactPerson,
  MasterItem,
  OverviewItem,
} from '../../_data/mockData';
import {
  ActionButton,
  FieldRow,
  SelectInput,
  TextArea,
} from './FormControls';

interface ConfirmModalProps {
  isOpen: boolean;
  title?: string;
  message?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmModal = ({
  isOpen,
  title,
  message,
  onCancel,
  onConfirm,
}: ConfirmModalProps) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4">
      <div className="bg-white border-2 border-[#FFDB87] rounded-md shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between bg-white">
          <h3 className="text-base font-bold text-[#2E1F00]">{title || '削除の確認'}</h3>
          <button
            type="button"
            onClick={onCancel}
            className="text-[#363636] hover:opacity-75 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5 text-sm text-[#363636] leading-relaxed">
          {message || '選択したデータを削除します。よろしいですか？'}
        </div>
        <div className="px-5 py-3.5 bg-white border-t-2 border-[#FFDB87] flex justify-end gap-2">
          <ActionButton variant="outline" onClick={onCancel}>
            キャンセル
          </ActionButton>
          <ActionButton variant="danger" onClick={onConfirm}>
            削除する
          </ActionButton>
        </div>
      </div>
    </div>
  );
};

interface ContactPersonModalProps {
  isOpen: boolean;
  contactPersons?: ContactPerson[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export const ContactPersonModal = ({
  isOpen,
  contactPersons = [],
  selectedId,
  onSelect,
  onClose,
}: ContactPersonModalProps) => {
  const [tempId, setTempId] = useState(selectedId || contactPersons[0]?.id || '');

  useEffect(() => {
    if (isOpen) {
      setTempId(selectedId || contactPersons[0]?.id || '');
    }
  }, [isOpen, selectedId, contactPersons]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4">
      <div className="bg-white border-2 border-[#FFDB87] rounded-md shadow-xl w-full max-w-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between bg-white">
          <h3 className="text-base font-bold text-[#2E1F00]">担当者の選択</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#363636] hover:opacity-75 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 max-h-[65vh] overflow-y-auto space-y-2.5">
          {contactPersons.length === 0 ? (
            <p className="text-xs text-[#7A5400]">選択可能な担当者が登録されていません。</p>
          ) : (
            contactPersons.map((cp) => {
              const checked = tempId === cp.id;
              return (
                <label
                  key={cp.id}
                  className={`flex items-start gap-3 p-3.5 rounded border-2 cursor-pointer transition-colors ${checked
                      ? 'border-[#FFDB87] bg-[#FFC547]/25'
                      : 'border-[#FFDB87] bg-white hover:bg-[#FFC547]/10'
                    }`}
                >
                  <input
                    type="radio"
                    name="contactPersonRadio"
                    value={cp.id}
                    checked={checked}
                    onChange={() => setTempId(cp.id)}
                    className="mt-1 h-4 w-4 accent-[#C78800] cursor-pointer"
                  />
                  <div className="flex-1 min-w-0 text-sm space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-[#363636]">
                        {cp.corpName} / {cp.deptName} / {cp.facilityName}
                      </span>
                    </div>
                    <div className="text-xs text-[#363636] space-y-0.5">
                      {(cp.contactInfoLines || []).map((line, idx) => (
                        <div key={idx}>{line}</div>
                      ))}
                    </div>
                  </div>
                </label>
              );
            })
          )}
        </div>

        <div className="px-5 py-3.5 bg-white border-t-2 border-[#FFDB87] flex justify-end gap-2">
          <ActionButton variant="outline" onClick={onClose}>
            キャンセル
          </ActionButton>
          <ActionButton
            onClick={() => {
              if (tempId) onSelect(tempId);
              onClose();
            }}
          >
            決定
          </ActionButton>
        </div>
      </div>
    </div>
  );
};

interface ContactPersonCreateModalProps {
  isOpen: boolean;
  editingContact?: ContactPerson | null;
  corpRecords?: BasicEntityRecord[];
  deptRecords?: BasicEntityRecord[];
  facilityRecords?: BasicEntityRecord[];
  existingCount?: number;
  onAddContactPerson: (created: ContactPerson) => void;
  onClose: () => void;
}

export const ContactPersonCreateModal = ({
  isOpen,
  editingContact = null,
  corpRecords = [],
  deptRecords = [],
  facilityRecords = [],
  existingCount = 0,
  onAddContactPerson,
  onClose,
}: ContactPersonCreateModalProps) => {
  const corpOptions = useMemo(() => {
    const names = corpRecords.map((c) => c.name);
    return names.length > 0 ? names : ['株式会社スプーンホールディングス'];
  }, [corpRecords]);

  const deptOptions = useMemo(() => {
    const names = deptRecords.map((d) => d.name);
    return names.length > 0 ? names : ['首都圏介護事業部'];
  }, [deptRecords]);

  const facilityOptions = useMemo(() => {
    const names = facilityRecords.map((f) => f.name);
    return names.length > 0 ? names : ['新宿ケアセンター'];
  }, [facilityRecords]);

  const [selectedCorp, setSelectedCorp] = useState(corpOptions[0] || '');
  const [selectedDept, setSelectedDept] = useState(deptOptions[0] || '');
  const [selectedFacility, setSelectedFacility] = useState(facilityOptions[0] || '');
  const [contactInfoText, setContactInfoText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (editingContact) {
        setSelectedCorp(editingContact.corpName || corpOptions[0] || '');
        setSelectedDept(editingContact.deptName || deptOptions[0] || '');
        setSelectedFacility(editingContact.facilityName || facilityOptions[0] || '');
        setContactInfoText((editingContact.contactInfoLines || []).join('\n'));
      } else {
        setSelectedCorp(corpOptions[0] || '');
        setSelectedDept(deptOptions[0] || '');
        setSelectedFacility(facilityOptions[0] || '');
        setContactInfoText('');
      }
      setErrorMsg('');
    }
  }, [isOpen, editingContact, corpOptions, deptOptions, facilityOptions]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCorp || !selectedDept || !selectedFacility || !contactInfoText.trim()) {
      setErrorMsg('法人・事業部・施設名および担当者情報を すべて入力してください。');
      return;
    }
    const nextNumber = String(existingCount + 1).padStart(3, '0');
    const nextCode = editingContact ? editingContact.code : `PIC-${nextNumber}`;
    const lines = contactInfoText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    onAddContactPerson({
      id: editingContact ? editingContact.id : `${nextCode}-${Date.now()}`,
      code: nextCode,
      corpName: selectedCorp,
      deptName: selectedDept,
      facilityName: selectedFacility,
      contactInfoLines: lines,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white border-2 border-[#FFDB87] rounded-md shadow-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between bg-white">
          <h3 className="text-base font-bold text-[#363636]">
            {editingContact ? '担当者情報の編集' : '担当者情報の追加'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#363636] hover:opacity-75 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-[#363636]">
          {errorMsg && (
            <div className="p-3 rounded bg-red-50 border-2 border-[#FFDB87] text-xs text-red-700 font-medium">
              {errorMsg}
            </div>
          )}

          <FieldRow label="法人" required>
            <SelectInput
              value={selectedCorp}
              onChange={(e) => setSelectedCorp(e.target.value)}
              options={corpOptions}
            />
          </FieldRow>

          <FieldRow label="事業部" required>
            <SelectInput
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              options={deptOptions}
            />
          </FieldRow>

          <FieldRow label="施設名" required>
            <SelectInput
              value={selectedFacility}
              onChange={(e) => setSelectedFacility(e.target.value)}
              options={facilityOptions}
            />
          </FieldRow>

          <FieldRow
            label="担当者情報"
            required
            hint="複数行で入力すると行ごとに整理して表示されます。"
          >
            <TextArea
              rows={4}
              value={contactInfoText}
              onChange={(e) => setContactInfoText(e.target.value)}
              placeholder={
                '例:\n採用担当者: 鈴木 一郎（採用支援グループ）\n連絡先: 03-5555-9999 / pic04@spoon-example.jp\n対応時間: 平日 09:00〜18:00'
              }
            />
          </FieldRow>

          <div className="pt-2 flex justify-end gap-2 border-t-2 border-[#FFDB87]">
            <ActionButton variant="outline" onClick={onClose}>
              キャンセル
            </ActionButton>
            <ActionButton type="submit">
              <Plus size={15} className="mr-1.5" />
              追加
            </ActionButton>
          </div>
        </form>
      </div>
    </div>
  );
};

interface CombinedOverviewModalProps {
  isOpen: boolean;
  companyItems?: OverviewItem[];
  divisionItems?: OverviewItem[];
  facilityItems?: OverviewItem[];
  selectedCompanyId?: string;
  selectedDivisionId?: string;
  selectedFacilityId?: string;
  onSelectAll: (ids: {
    companyOverviewId: string;
    divisionOverviewId: string;
    facilityOverviewId: string;
  }) => void;
  onClose: () => void;
}

export const CombinedOverviewModal = ({
  isOpen,
  companyItems = [],
  divisionItems = [],
  facilityItems = [],
  selectedCompanyId,
  selectedDivisionId,
  selectedFacilityId,
  onSelectAll,
  onClose,
}: CombinedOverviewModalProps) => {
  const [tempCompanyId, setTempCompanyId] = useState(selectedCompanyId || '');
  const [tempDivisionId, setTempDivisionId] = useState(selectedDivisionId || '');
  const [tempFacilityId, setTempFacilityId] = useState(selectedFacilityId || '');

  useEffect(() => {
    if (isOpen) {
      setTempCompanyId(selectedCompanyId || companyItems[0]?.id || '');
      setTempDivisionId(selectedDivisionId || divisionItems[0]?.id || '');
      setTempFacilityId(selectedFacilityId || facilityItems[0]?.id || '');
    }
  }, [
    isOpen,
    selectedCompanyId,
    selectedDivisionId,
    selectedFacilityId,
    companyItems,
    divisionItems,
    facilityItems,
  ]);

  if (!isOpen) return null;

  const renderRadioList = (
    items: OverviewItem[],
    groupName: string,
    tempId: string,
    setTempId: (id: string) => void,
    emptyMessage: string
  ) => {
    if (items.length === 0) {
      return <p className="text-xs text-[#7A5400]">{emptyMessage}</p>;
    }
    return (
      <div className="space-y-2">
        {items.map((item) => {
          const checked = tempId === item.id;
          return (
            <label
              key={item.id}
              className={`flex items-start gap-3 p-3 rounded border-2 cursor-pointer transition-colors ${checked
                  ? 'border-[#FFDB87] bg-[#FFC547]/25'
                  : 'border-[#FFDB87] bg-white hover:bg-[#FFC547]/10'
                }`}
            >
              <input
                type="radio"
                name={groupName}
                value={item.id}
                checked={checked}
                onChange={() => setTempId(item.id)}
                className="mt-1 h-4 w-4 accent-[#C78800] cursor-pointer"
              />
              <div className="flex-1 min-w-0 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#363636]">{item.title}</span>
                  {item.updatedAt && (
                    <span className="text-[11px] text-[#7A5400] shrink-0">
                      更新日: {item.updatedAt}
                    </span>
                  )}
                </div>
                {item.body && (
                  <p className="mt-1 text-xs text-[#363636] leading-relaxed">{item.body}</p>
                )}
              </div>
            </label>
          );
        })}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4">
      <div className="bg-white border-2 border-[#FFDB87] rounded-md shadow-xl w-full max-w-3xl overflow-hidden">
        <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between bg-white">
          <h3 className="text-base font-bold text-[#2E1F00]">概要の選択</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#363636] hover:opacity-75 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 max-h-[70vh] overflow-y-auto space-y-6">
          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[#2E1F00] border-b-2 border-[#FFDB87] pb-1.5">
              会社概要
            </h4>
            {renderRadioList(
              companyItems,
              'modalCompanyOverviewRadio',
              tempCompanyId,
              setTempCompanyId,
              '選択可能な会社概要がありません。'
            )}
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[#2E1F00] border-b-2 border-[#FFDB87] pb-1.5">
              事業概要
            </h4>
            {renderRadioList(
              divisionItems,
              'modalDivisionOverviewRadio',
              tempDivisionId,
              setTempDivisionId,
              '選択可能な事業概要がありません。'
            )}
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[#2E1F00] border-b-2 border-[#FFDB87] pb-1.5">
              施設概要
            </h4>
            {renderRadioList(
              facilityItems,
              'modalFacilityOverviewRadio',
              tempFacilityId,
              setTempFacilityId,
              '選択可能な施設概要がありません。'
            )}
          </div>
        </div>

        <div className="px-5 py-3.5 bg-white border-t-2 border-[#FFDB87] flex justify-end gap-2">
          <ActionButton variant="outline" onClick={onClose}>
            キャンセル
          </ActionButton>
          <ActionButton
            onClick={() => {
              onSelectAll({
                companyOverviewId: tempCompanyId,
                divisionOverviewId: tempDivisionId,
                facilityOverviewId: tempFacilityId,
              });
              onClose();
            }}
          >
            決定
          </ActionButton>
        </div>
      </div>
    </div>
  );
};

interface JobBoardSelectModalProps {
  isOpen: boolean;
  mediaOptions: MasterItem[];
  selectedIds: string[];
  onConfirm: (nextIds: string[]) => void;
  onClose: () => void;
  zIndexClass?: string;
}

export const JobBoardSelectModal = ({
  isOpen,
  mediaOptions,
  selectedIds,
  onConfirm,
  onClose,
  zIndexClass = 'z-50',
}: JobBoardSelectModalProps) => {
  const [tempIds, setTempIds] = useState<string[]>(selectedIds);
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTempIds(selectedIds);
      setKeyword('');
    }
  }, [isOpen, selectedIds]);

  const filteredMedia = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return mediaOptions.filter((m) => {
      const visible =
        m.status === '使用中' || selectedIds.includes(m.id) || tempIds.includes(m.id);
      if (!visible) return false;
      if (!q) return true;
      return m.name.toLowerCase().includes(q);
    });
  }, [mediaOptions, selectedIds, tempIds, keyword]);

  if (!isOpen) return null;

  const toggleId = (id: string) => {
    setTempIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      className={`fixed inset-0 ${zIndexClass} bg-slate-900/45 flex items-center justify-center p-4`}
      onClick={onClose}
    >
      <div
        className="bg-white border-2 border-[#FFDB87] rounded-md shadow-xl w-full max-w-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex items-center justify-between bg-white">
          <h3 className="text-base font-bold text-[#2E1F00]">掲載媒体の選択</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#363636] hover:opacity-75 cursor-pointer"
            title="閉じる"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7A5400] pointer-events-none"
              />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="媒体名で検索..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded border-2 border-[#FFDB87] bg-white text-[#363636] focus:outline-none focus:border-[#FFB413]"
              />
            </div>
            {keyword && (
              <ActionButton type="button" size="sm" variant="outline" onClick={() => setKeyword('')}>
                クリア
              </ActionButton>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-[#7A5400]">
            <span>選択中: {tempIds.length}件</span>
            {tempIds.length > 0 && (
              <button
                type="button"
                onClick={() => setTempIds([])}
                className="font-bold underline hover:opacity-75 cursor-pointer"
              >
                すべて解除
              </button>
            )}
          </div>

          <div className="max-h-[45vh] overflow-y-auto space-y-2 pr-1">
            {filteredMedia.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#7A5400]">
                {mediaOptions.length === 0
                  ? '選択可能な求人媒体がありません。マスタ管理から求人媒体を追加してください。'
                  : '条件に一致する求人媒体がありません。'}
              </p>
            ) : (
              filteredMedia.map((media) => {
                const checked = tempIds.includes(media.id);
                return (
                  <label
                    key={media.id}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded border-2 cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#FFB413] bg-[#FFC547]/25'
                        : 'border-[#FFDB87] bg-white hover:bg-[#FFC547]/10'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleId(media.id)}
                      className="h-4 w-4 accent-[#C78800] cursor-pointer"
                    />
                    <span className="text-sm font-bold text-[#363636]">
                      {media.name}
                      {media.status !== '使用中' ? '（停止中）' : ''}
                    </span>
                  </label>
                );
              })
            )}
          </div>
        </div>

        <div className="px-5 py-3.5 bg-white border-t-2 border-[#FFDB87] flex justify-end gap-2">
          <ActionButton type="button" variant="outline" onClick={onClose}>
            キャンセル
          </ActionButton>
          <ActionButton
            type="button"
            onClick={() => {
              onConfirm(tempIds);
              onClose();
            }}
          >
            決定
          </ActionButton>
        </div>
      </div>
    </div>
  );
};