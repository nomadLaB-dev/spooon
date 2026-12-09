'use client';

import { useParams } from 'next/navigation';
import { useAdmin } from '../../../_components/providers/AdminProvider';
import { AccountDetail } from '../../../_components/accounts/AccountViews';
import { ActionButton, SectionCard } from '../../../_components/ui/FormControls';

// useParams を使うため page.tsx 側で <Suspense> に入れている
export function AccountDetailView() {
  const { id } = useParams<{ id: string }>();
  const admin = useAdmin();
  const account = admin.accounts.find((a) => a.id === decodeURIComponent(id));

  if (!account) {
    return (
      <SectionCard title="アカウントが見つかりません">
        <p className="text-sm mb-4">ID「{decodeURIComponent(id)}」のアカウントは存在しません。</p>
        <ActionButton variant="outline" onClick={() => admin.navigateTo('accountList')}>
          アカウント一覧へ戻る
        </ActionButton>
      </SectionCard>
    );
  }

  return (
    <AccountDetail
      key={account.id}
      account={account}
      onUpdateAccount={admin.handleUpdateAccount}
      onBack={admin.handleBack}
    />
  );
}
