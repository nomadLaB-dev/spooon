'use client';

import { useRouter } from 'next/navigation';
import { useAdmin } from '../../_components/providers/AdminProvider';
import { AccountList } from '../../_components/accounts/AccountViews';
import { accountDetailPath } from '../../_lib/routes';

// URL: /accounts  アカウント一覧
export default function AccountListPage() {
  const router = useRouter();
  const admin = useAdmin();
  return (
    <AccountList
      accounts={admin.accounts}
      onToggleStatus={admin.handleToggleAccountStatus}
      onSelectDetail={(id) => router.push(accountDetailPath(id))}
      onNavigateCreate={() => admin.navigateTo('accountCreate')}
      onBack={admin.handleBack}
    />
  );
}
