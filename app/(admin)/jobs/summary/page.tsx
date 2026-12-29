'use client';

import { useAdmin } from '../../../_components/providers/AdminProvider';
import { JobSummary } from '../../../_components/jobs/JobViews';

// URL: /jobs/summary  求人サマリ
export default function JobSummaryPage() {
  const admin = useAdmin();
  return (
    <JobSummary
      summaries={admin.jobSummaries}
      onToggleSummaryStatus={admin.handleToggleSummaryStatus}
      onUpdateSummaryMedia={admin.handleUpdateSummaryMedia}
      mediaOptions={admin.masterItems.media}
      onSaveSummary={admin.handleSaveSummary}
      onNavigateJobList={() => admin.navigateTo('jobList')}
      onSelectJobDetail={admin.handleOpenJobDetailBySummary}
      onBack={admin.handleBack}
    />
  );
}