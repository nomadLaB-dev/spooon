'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Plus, Trash2 } from 'lucide-react';
import {
  BasicEntityRecord,
  ContactPerson,
  EntityType,
  INITIAL_CORP_DATA,
  INITIAL_DEPT_DATA,
  INITIAL_FACILITY_DATA,
  INITIAL_OVERVIEW_DATA,
  MasterCategory,
  MasterItem,
  OverviewCategory,
  OverviewData,
  OverviewItem,
  Role,
} from '../../_data/mockData';
import { ActionButton, SectionCard, TextInput } from '../ui/FormControls';
import { ContactPersonCreateModal } from '../ui/Modals';
import { StatusBadge } from '../ui/StatusAndToast';
import { EntityMasterBundle } from './EntityMasterBundle';

type MasterTabKey =
  | 'corporateBundle'
  | 'departmentBundle'
  | 'facilityBundle'
  | MasterCategory
  | 'contacts';

const MASTER_TABS: { key: MasterTabKey; label: string; prefix: string }[] = [
  { key: 'corporateBundle', label: '法人（法人基本情報・会社概要統合）', prefix: 'CORP' },
  { key: 'departmentBundle', label: '事業（基本情報・概要）', prefix: 'DEPT' },
  { key: 'facilityBundle', label: '施設（基本情報・概要）', prefix: 'FAC' },
  { key: 'employment', label: '雇用形態', prefix: 'EMP' },
  { key: 'jobType', label: '職種', prefix: 'JOBT' },
  { key: 'media', label: '求人媒体', prefix: 'MED' },
  { key: 'contacts', label: '担当者情報', prefix: 'PIC' },
];

const BUNDLE_TYPE_BY_TAB: Partial<Record<MasterTabKey, EntityType>> = {
  corporateBundle: 'corporate',
  departmentBundle: 'department',
  facilityBundle: 'facility',
};

const BUNDLE_OVERVIEW_KEY_BY_TYPE: Record<EntityType, OverviewCategory> = {
  corporate: 'company',
  department: 'division',
  facility: 'facility',
};

interface MasterManagementProps {
  masterItems: Record<MasterCategory, MasterItem[]>;
  onUpdateMasterItems: (category: MasterCategory, updatedList: MasterItem[]) => void;
  contactPersons: ContactPerson[];
  onUpdateContactPersons: (nextList: ContactPerson[]) => void;
  corpRecords?: BasicEntityRecord[];
  deptRecords?: BasicEntityRecord[];
  facilityRecords?: BasicEntityRecord[];
  overviewData?: OverviewData;
  onSaveBasicRecord: (type: EntityType, record: BasicEntityRecord) => void;
  onDeleteBasicRecord: (type: EntityType, id: string) => void;
  onSaveOverviewItem: (category: OverviewCategory, item: OverviewItem) => void;
  onDeleteOverviewItem: (category: OverviewCategory, id: string) => void;
  currentRole?: Role;
  initialTab?: string;
  onBack: () => void;
}

export const MasterManagement = ({
  masterItems,
  onUpdateMasterItems,
  contactPersons,
  onUpdateContactPersons,
  corpRecords = INITIAL_CORP_DATA,
  deptRecords = INITIAL_DEPT_DATA,
  facilityRecords = INITIAL_FACILITY_DATA,
  overviewData = INITIAL_OVERVIEW_DATA,
  onSaveBasicRecord,
  onDeleteBasicRecord,
  onSaveOverviewItem,
  onDeleteOverviewItem,
  currentRole = 'SuperAdmin',
  initialTab = 'corporateBundle',
  onBack,
}: MasterManagementProps) => {
  const [activeTab, setActiveTab] = useState<MasterTabKey>(
    (initialTab as MasterTabKey) || 'corporateBundle'
  );
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<ContactPerson | null>(null);
  const [isTabReady, setIsTabReady] = useState(false);

  useEffect(() => {
    const savedTab = sessionStorage.getItem('master_active_tab') as MasterTabKey | null;
    if (savedTab && MASTER_TABS.some((t) => t.key === savedTab)) {
      setActiveTab(savedTab);
    } else if (initialTab) {
      setActiveTab(initialTab as MasterTabKey);
    }
    setIsTabReady(true);
  }, [initialTab]);

  const currentTabMeta = MASTER_TABS.find((t) => t.key === activeTab);
  const isItemMasterCategory =
    activeTab === 'employment' || activeTab === 'jobType' || activeTab === 'media';
  const currentList: MasterItem[] = isItemMasterCategory ? masterItems[activeTab] || [] : [];
  const bundleType = BUNDLE_TYPE_BY_TAB[activeTab];

  const handleAddMasterItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !isItemMasterCategory || !currentTabMeta) return;
    const nextItem: MasterItem = {
      id: `${currentTabMeta.prefix}-${Date.now()}`,
      name: newName.trim(),
      status: '使用中',
      order: currentList.length + 1,
    };
    onUpdateMasterItems(activeTab, [...currentList, nextItem]);
    setNewName('');
  };

  const handleSaveEditItem = (id: string) => {
    if (!editingName.trim() || !isItemMasterCategory) return;
    onUpdateMasterItems(
      activeTab,
      currentList.map((item) =>
        item.id === id ? { ...item, name: editingName.trim() } : item
      )
    );
    setEditingId(null);
    setEditingName('');
  };

  const handleToggleMasterStatus = (id: string) => {
    if (!isItemMasterCategory) return;
    onUpdateMasterItems(
      activeTab,
      currentList.map((item) =>
        item.id === id
          ? { ...item, status: item.status === '使用中' ? '停止中' : '使用中' }
          : item
      )
    );
  };

  const handleDeleteMasterItem = (id: string) => {
    if (!isItemMasterCategory) return;
    onUpdateMasterItems(
      activeTab,
      currentList.filter((item) => item.id !== id)
    );
  };

  const handleAddContactPerson = (saved: ContactPerson) => {
    if (editingContact) {
      onUpdateContactPersons(
        contactPersons.map((cp) => (cp.id === saved.id ? saved : cp))
      );
    } else {
      onUpdateContactPersons([...contactPersons, saved]);
    }
  };

  const handleDeleteContactPerson = (id: string) => {
    onUpdateContactPersons(contactPersons.filter((cp) => cp.id !== id));
  };

  if (!isTabReady) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">マスタ管理</h1>
        <ActionButton variant="outline" onClick={onBack}>
          <ArrowLeft size={15} className="mr-1.5" />
          戻る
        </ActionButton>
      </div>

      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-md border-2 border-[#FFDB87]">
        {MASTER_TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key);
                sessionStorage.setItem('master_active_tab', tab.key);
                setEditingId(null);
              }}
              className={`px-3.5 py-2 rounded border-2 text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#FFB413] border-[#FFDB87] text-[#363636] shadow-2xs'
                  : 'bg-white border-[#FFDB87] text-[#363636] hover:bg-[#FFC547]/20'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'contacts' ? (
        <div className="space-y-4">
          <SectionCard
            title="担当者情報一覧"
            subtitle="「追加」ボタンから法人・事業部・施設名と担当者情報を登録できます。"
            actions={
              <ActionButton
                onClick={() => {
                  setEditingContact(null);
                  setIsContactModalOpen(true);
                }}
              >
                <Plus size={15} className="mr-1.5" />
                追加
              </ActionButton>
            }
          >
            <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
              <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
                <thead className="bg-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      コード
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      法人 / 事業部 / 施設名
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      担当者情報
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                      アクション
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
                  {contactPersons.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-[#7A5400]">
                        登録された担当者情報はありません。
                      </td>
                    </tr>
                  ) : (
                    contactPersons.map((cp) => (
                      <tr key={cp.id} className="hover:bg-[#FFC547]/15">
                        <td className="px-4 py-3 whitespace-nowrap font-mono text-xs font-bold text-[#2E1F00]">
                          {cp.code}
                        </td>
                        <td className="px-4 py-3 text-[#363636]">
                          {cp.corpName} / {cp.deptName} / {cp.facilityName}
                        </td>
                        <td className="px-4 py-3 text-xs text-[#363636] space-y-0.5">
                          {(cp.contactInfoLines || []).map((line, i) => (
                            <div key={i}>{line}</div>
                          ))}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <ActionButton
                              size="sm"
                              onClick={() => {
                                setEditingContact(cp);
                                setIsContactModalOpen(true);
                              }}
                            >
                              編集
                            </ActionButton>
                            <ActionButton
                              size="sm"
                              variant="danger"
                              onClick={() => handleDeleteContactPerson(cp.id)}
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

          <ContactPersonCreateModal
            isOpen={isContactModalOpen}
            editingContact={editingContact}
            corpRecords={corpRecords}
            deptRecords={deptRecords}
            facilityRecords={facilityRecords}
            existingCount={contactPersons.length}
            onAddContactPerson={handleAddContactPerson}
            onClose={() => {
              setIsContactModalOpen(false);
              setEditingContact(null);
            }}
          />
        </div>
      ) : bundleType ? (
        <EntityMasterBundle
          type={bundleType}
          records={
            bundleType === 'corporate'
              ? corpRecords
              : bundleType === 'department'
                ? deptRecords
                : facilityRecords
          }
          overviewItems={overviewData[BUNDLE_OVERVIEW_KEY_BY_TYPE[bundleType]] || []}
          onSaveRecord={onSaveBasicRecord}
          onDeleteRecord={onDeleteBasicRecord}
          onSaveOverviewItem={onSaveOverviewItem}
          onDeleteOverviewItem={onDeleteOverviewItem}
          currentRole={currentRole}
        />
      ) : (
        <SectionCard title={`${currentTabMeta?.label}一覧`}>
          <form
            onSubmit={handleAddMasterItem}
            className="flex flex-wrap items-center gap-2 mb-4 max-w-lg"
          >
            <TextInput
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder={`新しい${currentTabMeta?.label}名を入力...`}
            />
            <ActionButton type="submit">
              <Plus size={15} className="mr-1.5" />
              追加
            </ActionButton>
          </form>

          <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
            <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
              <thead className="bg-white">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">ID</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">状態</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">項目名</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                    アクション
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
                {currentList.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-[#7A5400]">
                      マスタ項目が登録されていません。
                    </td>
                  </tr>
                ) : (
                  currentList.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FFC547]/15">
                      <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-[#363636]">
                        {item.id}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-4 py-3 text-[#363636] font-medium">
                        {editingId === item.id ? (
                          <div className="flex items-center gap-2 max-w-sm">
                            <TextInput
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                            />
                            <ActionButton size="sm" onClick={() => handleSaveEditItem(item.id)}>
                              保存
                            </ActionButton>
                            <ActionButton
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingId(null)}
                            >
                              取消
                            </ActionButton>
                          </div>
                        ) : (
                          item.name
                        )}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <ActionButton
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingId(item.id);
                              setEditingName(item.name);
                            }}
                          >
                            <Edit size={13} className="mr-1" />
                            編集
                          </ActionButton>
                          <ActionButton
                            size="sm"
                            variant={item.status === '使用中' ? 'secondary' : 'primary'}
                            onClick={() => handleToggleMasterStatus(item.id)}
                          >
                            {item.status === '使用中' ? '停止' : '使用'}
                          </ActionButton>
                          <ActionButton
                            size="sm"
                            variant="danger"
                            onClick={() => handleDeleteMasterItem(item.id)}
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
      )}
    </div>
  );
};
