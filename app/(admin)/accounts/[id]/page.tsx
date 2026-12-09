import { Suspense } from 'react';
import { AccountDetailView } from './AccountDetailView';

// URL: /accounts/[id]  アカウント詳細
export default function AccountDetailPage() {
  return (
    <Suspense fallback={<p className="text-sm text-[#7A5400]">読み込み中…</p>}>
      <AccountDetailView />
    </Suspense>
  );
}
