'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Edit, Eye, Plus, Save } from 'lucide-react';
import {
  Account,
  AccountStatus,
  OFFICES_WITH_FACILITIES,
  Role,
} from '../../_data/mockData';
import {
  ActionButton,
  FieldRow,
  SectionCard,
  SelectInput,
  TextInput,
} from '../ui/FormControls';
import { StatusBadge } from '../ui/StatusAndToast';

interface AccountListProps {
  accounts: Account[];
  onToggleStatus: (id: string) => void;
  onSelectDetail: (id: string) => void;
  onNavigateCreate: () => void;
  onBack: () => void;
}

export const AccountList = ({
  accounts,
  onToggleStatus,
  onSelectDetail,
  onNavigateCreate,
  onBack,
}: AccountListProps) => {
  const [keyword, setKeyword] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredAccounts = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return accounts.filter((acc) => {
      const matchKeyword =
        !q ||
        acc.name.toLowerCase().includes(q) ||
        acc.email.toLowerCase().includes(q) ||
        acc.office.toLowerCase().includes(q) ||
        acc.facility.toLowerCase().includes(q) ||
        acc.id.toLowerCase().includes(q);
      const matchRole = !roleFilter || acc.role === roleFilter;
      const matchStatus = !statusFilter || acc.status === statusFilter;
      return matchKeyword && matchRole && matchStatus;
    });
  }, [accounts, keyword, roleFilter, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">アカウント管理</h1>
        <div className="flex items-center gap-2">
          <ActionButton variant="outline" onClick={onBack}>
            <ArrowLeft size={15} className="mr-1.5" />
            戻る
          </ActionButton>
          <ActionButton onClick={onNavigateCreate}>
            <Plus size={16} className="mr-1.5" />
            アカウント作成
          </ActionButton>
        </div>
      </div>

      <SectionCard title="アカウント一覧">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
          <div className="md:col-span-2">
            <TextInput
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="氏名・メールアドレス・事業所・施設で検索..."
            />
          </div>
          <SelectInput
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            placeholder="すべてのロール"
            options={['SuperAdmin', 'Admin', 'User']}
          />
          <SelectInput
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            placeholder="すべてのステータス"
            options={['有効', '停止中']}
          />
        </div>

        <div className="overflow-x-auto border-2 border-[#FFDB87] rounded">
          <table className="min-w-full divide-y-2 divide-[#FFDB87] text-sm">
            <thead className="bg-white">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">ID</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">状態</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">氏名</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  メールアドレス
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">ロール</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  所属事業所 / 施設
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-[#2E1F00]">
                  アクション
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#FFDB87] bg-white">
              {filteredAccounts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-[#7A5400]">
                    該当するアカウントはありません。
                  </td>
                </tr>
              ) : (
                filteredAccounts.map((acc) => (
                  <tr key={acc.id} className="hover:bg-[#FFC547]/15">
                    <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-[#363636]">
                      {acc.id}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusBadge status={acc.status} />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-medium text-[#363636]">
                      {acc.name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">{acc.email}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-white border-2 border-[#FFDB87] text-xs font-semibold text-[#363636]">
                        {acc.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#363636]">
                      {acc.office} / {acc.facility}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <ActionButton
                          size="sm"
                          variant="outline"
                          onClick={() => onSelectDetail(acc.id)}
                        >
                          <Eye size={13} className="mr-1" />
                          詳細
                        </ActionButton>
                        <ActionButton
                          size="sm"
                          variant={acc.status === '有効' ? 'danger' : 'secondary'}
                          onClick={() => onToggleStatus(acc.id)}
                        >
                          {acc.status === '有効' ? '停止' : '有効化'}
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
    </div>
  );
};

interface AccountCreateProps {
  onCreateAccount: (newAcc: Omit<Account, 'id'>) => void;
  onBack: () => void;
}

export const AccountCreate = ({ onCreateAccount, onBack }: AccountCreateProps) => {
  const officeNames = Object.keys(OFFICES_WITH_FACILITIES);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('User');
  const [status, setStatus] = useState<AccountStatus>('有効');
  const [office, setOffice] = useState(officeNames[0] || '本社');
  const [facility, setFacility] = useState(
    OFFICES_WITH_FACILITIES[officeNames[0]]?.[0] || ''
  );
  const [errorMsg, setErrorMsg] = useState('');

  const availableFacilities = OFFICES_WITH_FACILITIES[office] || [];

  const handleOfficeChange = (nextOffice: string) => {
    setOffice(nextOffice);
    const nextFacilities = OFFICES_WITH_FACILITIES[nextOffice] || [];
    setFacility(nextFacilities[0] || '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMsg('氏名とメールアドレスは必須です。');
      return;
    }
    setErrorMsg('');
    onCreateAccount({
      name: name.trim(),
      email: email.trim(),
      role,
      status,
      office,
      facility,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">アカウント作成</h1>
        <ActionButton variant="outline" onClick={onBack}>
          <ArrowLeft size={15} className="mr-1.5" />
          一覧へ戻る
        </ActionButton>
      </div>

      <SectionCard title="新規アカウント情報">
        <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl">
          {errorMsg && (
            <div className="p-3 rounded bg-red-50 border-2 border-[#FFDB87] text-xs text-red-700 font-medium">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldRow label="氏名" required>
              <TextInput
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例: 田中 花子"
              />
            </FieldRow>

            <FieldRow label="メールアドレス" required>
              <TextInput
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="例: tanaka@spoon-example.jp"
              />
            </FieldRow>

            <FieldRow label="ロール">
              <SelectInput
                value={role}
                onChange={(e) => setRole(e.target.value as Role)}
                options={['SuperAdmin', 'Admin', 'User']}
              />
            </FieldRow>

            <FieldRow label="ステータス">
              <SelectInput
                value={status}
                onChange={(e) => setStatus(e.target.value as AccountStatus)}
                options={['有効', '停止中']}
              />
            </FieldRow>

            <FieldRow label="所属事業所">
              <SelectInput
                value={office}
                onChange={(e) => handleOfficeChange(e.target.value)}
                options={officeNames}
              />
            </FieldRow>

            <FieldRow label="所属施設">
              <SelectInput
                value={facility}
                onChange={(e) => setFacility(e.target.value)}
                options={availableFacilities}
              />
            </FieldRow>
          </div>

          <div className="pt-2 flex items-center gap-2">
            <ActionButton type="submit">
              <Save size={15} className="mr-1.5" />
              作成して一覧へ戻る
            </ActionButton>
            <ActionButton variant="outline" onClick={onBack}>
              キャンセル
            </ActionButton>
          </div>
        </form>
      </SectionCard>
    </div>
  );
};

interface AccountDetailProps {
  account?: Account;
  onUpdateAccount: (updated: Account) => void;
  onBack: () => void;
}

export const AccountDetail = ({ account, onUpdateAccount, onBack }: AccountDetailProps) => {
  const officeNames = Object.keys(OFFICES_WITH_FACILITIES);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<Account | undefined>(account);

  useEffect(() => {
    setDraft(account);
    setIsEditing(false);
  }, [account]);

  if (!account || !draft) return null;

  const availableFacilities = OFFICES_WITH_FACILITIES[draft.office] || [];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAccount(draft);
    setIsEditing(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">アカウント詳細（{account.id}）</h1>
        <div className="flex items-center gap-2">
          <ActionButton variant="outline" onClick={onBack}>
            <ArrowLeft size={15} className="mr-1.5" />
            戻る
          </ActionButton>
          {!isEditing ? (
            <ActionButton onClick={() => setIsEditing(true)}>
              <Edit size={15} className="mr-1.5" />
              編集する
            </ActionButton>
          ) : (
            <ActionButton
              variant="outline"
              onClick={() => {
                setDraft(account);
                setIsEditing(false);
              }}
            >
              編集キャンセル
            </ActionButton>
          )}
        </div>
      </div>

      <SectionCard title="アカウント情報" actions={<StatusBadge status={draft.status} />}>
        <form onSubmit={handleSave} className="space-y-4 max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldRow label="アカウントID">
              <TextInput value={draft.id} disabled />
            </FieldRow>

            <FieldRow label="ステータス">
              <SelectInput
                value={draft.status}
                disabled={!isEditing}
                onChange={(e) =>
                  setDraft({ ...draft, status: e.target.value as AccountStatus })
                }
                options={['有効', '停止中']}
              />
            </FieldRow>

            <FieldRow label="氏名" required>
              <TextInput
                value={draft.name}
                disabled={!isEditing}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </FieldRow>

            <FieldRow label="メールアドレス" required>
              <TextInput
                type="email"
                value={draft.email}
                disabled={!isEditing}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              />
            </FieldRow>

            <FieldRow label="ロール">
              <SelectInput
                value={draft.role}
                disabled={!isEditing}
                onChange={(e) => setDraft({ ...draft, role: e.target.value as Role })}
                options={['SuperAdmin', 'Admin', 'User']}
              />
            </FieldRow>

            <FieldRow label="所属事業所">
              <SelectInput
                value={draft.office}
                disabled={!isEditing}
                onChange={(e) => {
                  const nextOffice = e.target.value;
                  const nextFac = OFFICES_WITH_FACILITIES[nextOffice]?.[0] || '';
                  setDraft({ ...draft, office: nextOffice, facility: nextFac });
                }}
                options={officeNames}
              />
            </FieldRow>

            <FieldRow label="所属施設">
              <SelectInput
                value={draft.facility}
                disabled={!isEditing}
                onChange={(e) => setDraft({ ...draft, facility: e.target.value })}
                options={availableFacilities}
              />
            </FieldRow>
          </div>

          {isEditing && (
            <div className="pt-2 flex items-center gap-2">
              <ActionButton type="submit">
                <Save size={15} className="mr-1.5" />
                変更を保存
              </ActionButton>
              <ActionButton
                variant="outline"
                onClick={() => {
                  setDraft(account);
                  setIsEditing(false);
                }}
              >
                キャンセル
              </ActionButton>
            </div>
          )}
        </form>
      </SectionCard>
    </div>
  );
};
