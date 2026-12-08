'use client';

import { useAdmin } from './_components/providers/AdminProvider';
import { TopDashboard } from './_components/dashboard/TopDashboard';

// URL: /  トップページ（ダッシュボード）
export default function DashboardPage() {
  const admin = useAdmin();
  return (
    <TopDashboard
      currentRole={admin.currentRole}
      userEmail={admin.userEmail}
      jobs={admin.jobs}
      jobSummaries={admin.jobSummaries}
      accounts={admin.accounts}
      corpRecords={admin.corpRecords}
      deptRecords={admin.deptRecords}
      facilityRecords={admin.facilityRecords}
      masterItems={admin.masterItems}
      contactPersons={admin.contactPersons}
      onNavigate={(page) => admin.navigateTo(page)}
    />
  );
}
