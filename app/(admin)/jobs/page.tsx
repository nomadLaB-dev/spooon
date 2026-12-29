'use client';

import { useAdmin } from '../../_components/providers/AdminProvider';
import { JobList } from '../../_components/jobs/JobViews';

// URL: /jobs  求人一覧
export default function JobListPage() {
  const admin = useAdmin();
  return (
    <JobList
      jobs={admin.jobs}
      contactPersons={admin.contactPersons}
      overviewData={admin.overviewData}
      mediaOptions={admin.masterItems.media}
      onSaveJob={admin.handleSaveJob}
      onDeleteJob={admin.handleDeleteJob}
      onBack={admin.handleBack}
      viewingJobId={admin.viewingJobId}
      setViewingJobId={admin.setViewingJobId}
    />
  );
}