'use client';

import React from 'react';
import { useAdmin } from '../providers/AdminProvider';
import { TopDashboard } from './TopDashboard';

export const DashboardClient = () => {
  const {
    currentRole,
    userEmail,
    jobs,
    jobSummaries,
    accounts,
    corpRecords,
    deptRecords,
    facilityRecords,
    masterItems,
    contactPersons,
    navigateTo,
  } = useAdmin();

  return (
    <TopDashboard
      currentRole={currentRole}
      userEmail={userEmail}
      jobs={jobs}
      jobSummaries={jobSummaries}
      accounts={accounts}
      corpRecords={corpRecords}
      deptRecords={deptRecords}
      facilityRecords={facilityRecords}
      masterItems={masterItems}
      contactPersons={contactPersons}
      onNavigate={(page) => navigateTo(page)}
    />
  );
};