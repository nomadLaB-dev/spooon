'use client';

import { useAdmin } from '../providers/AdminProvider';
import { MasterManagement } from './MasterManagement';

// /master 配下の各ページから共通で使うマスタ管理画面
export const MasterPage = ({ initialTab }: { initialTab?: string }) => {
  const admin = useAdmin();
  const tab =
    initialTab ?? (admin.currentRole === 'SuperAdmin' ? 'corporateBundle' : 'facilityBundle');

  return (
    <MasterManagement
      masterItems={admin.masterItems}
      onUpdateMasterItems={admin.handleUpdateMasterItems}
      contactPersons={admin.contactPersons}
      onUpdateContactPersons={admin.handleUpdateContactPersons}
      corpRecords={admin.corpRecords}
      deptRecords={admin.deptRecords}
      facilityRecords={admin.facilityRecords}
      overviewData={admin.overviewData}
      onSaveBasicRecord={admin.handleSaveBasicRecord}
      onDeleteBasicRecord={admin.handleDeleteBasicRecord}
      onSaveOverviewItem={admin.handleSaveOverviewItem}
      onDeleteOverviewItem={admin.handleDeleteOverviewItem}
      currentRole={admin.currentRole}
      initialTab={tab}
      onBack={admin.handleBack}
    />
  );
};
