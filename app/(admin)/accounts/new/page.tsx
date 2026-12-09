'use client';

import { useAdmin } from '../../../_components/providers/AdminProvider';
import { AccountCreate } from '../../../_components/accounts/AccountViews';

// URL: /accounts/new  アカウント作成
export default function AccountCreatePage() {
  const admin = useAdmin();
  return <AccountCreate onCreateAccount={admin.handleCreateAccount} onBack={admin.handleBack} />;
}
