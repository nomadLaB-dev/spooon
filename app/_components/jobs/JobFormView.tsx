'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Upload, X } from 'lucide-react';
import {
  ALLOWANCE_UPPER_LOWER_PAIRS,
  ContactPerson,
  EMPTY_JOB_FORM,
  JobFormData,
  MasterItem,
  OverviewData,
  PublishStatus,
} from '../../_data/mockData';
import {
  ActionButton,
  FieldRow,
  SectionCard,
  SelectInput,
  TextArea,
  TextInput,
} from '../ui/FormControls';
import { CombinedOverviewModal, ContactPersonModal, JobBoardSelectModal } from '../ui/Modals';
import { StatusBadge } from '../ui/StatusAndToast';

interface JobFormViewProps {
  initialJob?: JobFormData | null;
  isReadOnly?: boolean;
  contactPersons?: ContactPerson[];
  mediaOptions?: MasterItem[];
  overviewData?: OverviewData;
  onSave: (job: JobFormData) => void;
  onBack: () => void;
  onSwitchToEdit?: () => void;
}

export const JobFormView = ({
  initialJob,
  isReadOnly = false,
  contactPersons = [],
  mediaOptions = [],
  overviewData = { company: [], division: [], facility: [] },
  onSave,
  onBack,
  onSwitchToEdit,
}: JobFormViewProps) => {
  const [form, setForm] = useState<JobFormData>({
    ...EMPTY_JOB_FORM,
    ...(initialJob || {}),
    mediaBoardIds: initialJob?.mediaBoardIds || [],
  });
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isOverviewModalOpen, setIsOverviewModalOpen] = useState(false);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);

  useEffect(() => {
    setForm({
      ...EMPTY_JOB_FORM,
      ...(initialJob || {}),
      mediaBoardIds: initialJob?.mediaBoardIds || [],
    });
  }, [initialJob]);

  const setField = <K extends keyof JobFormData>(key: K, value: JobFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const removeMediaBoard = (boardId: string) => {
  setForm((prev) => ({
    ...prev,
    mediaBoardIds: (prev.mediaBoardIds || []).filter((id) => id !== boardId),
  }));
};

const selectedMediaIds = form.mediaBoardIds || [];
const selectedMediaItems = selectedMediaIds.map((id) => {
  const found = mediaOptions.find((m) => m.id === id);
  return {
    id,
    name: found?.name || '不明な媒体',
    isInactive: found ? found.status !== '使用中' : false,
  };
});

  const handleSubmit = (statusOverride?: PublishStatus) => {
    const payload: JobFormData = {
      ...form,
      publishStatus: statusOverride || form.publishStatus,
      updatedAt: '2026-12-02',
      createdAt: form.createdAt || '2026-12-02',
      id: form.id || `JOB-${Date.now()}`,
    };
    onSave(payload);
  };

  const selectedContact =
    contactPersons.find((cp) => cp.id === form.contactPersonId) || contactPersons[0];

  const companyOptions = overviewData.company || [];
  const divisionOptions = overviewData.division || [];
  const facilityOptions = overviewData.facility || [];

  const selectedCompanyOverview =
    companyOptions.find((item) => item.id === form.companyOverviewId) || companyOptions[0];
  const selectedDivisionOverview =
    divisionOptions.find((item) => item.id === form.divisionOverviewId) || divisionOptions[0];
  const selectedFacilityOverview =
    facilityOptions.find((item) => item.id === form.facilityOverviewId) || facilityOptions[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2E1F00]">
          {isReadOnly
            ? '求人詳細'
            : initialJob?.id
              ? '求人編集・公開設定'
              : '求人公開（新規作成）'}
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          {isReadOnly && onSwitchToEdit && (
            <ActionButton variant="outline" onClick={onSwitchToEdit}>
              <Edit size={15} className="mr-1.5" />
              編集
            </ActionButton>
          )}
          <ActionButton variant="outline" onClick={onBack}>
            <ArrowLeft size={15} className="mr-1.5" />
            戻る
          </ActionButton>
          {!isReadOnly && (
            <ActionButton onClick={() => handleSubmit()}>
              保存
            </ActionButton>
          )}
        </div>
      </div>

      <SectionCard title="基本情報・公開設定・募集背景">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldRow label="求人タイトル" required>
            <TextInput
              value={form.title}
              disabled={isReadOnly}
              onChange={(e) => setField('title', e.target.value)}
              placeholder="求人タイトルを入力"
            />
          </FieldRow>

          <FieldRow label="公開状態">
            <div className="flex items-center gap-4 h-[38px]">
              {(['公開', '未公開'] as PublishStatus[]).map((st) => (
                <label
                  key={st}
                  className="inline-flex items-center gap-1.5 text-sm cursor-pointer"
                >
                  <input
                    type="radio"
                    name="publishStatus"
                    value={st}
                    checked={form.publishStatus === st}
                    disabled={isReadOnly}
                    onChange={(e) => setField('publishStatus', e.target.value as PublishStatus)}
                    className="accent-[#C78800]"
                  />
                  <span>{st}</span>
                </label>
              ))}
              <StatusBadge status={form.publishStatus} />
            </div>
          </FieldRow>

          <div className="md:col-span-2">
            <FieldRow label="掲載媒体">
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {selectedMediaItems.length === 0 ? (
                  <span className="text-xs text-[#7A5400]">未選択</span>
                ) : (
                  selectedMediaItems.map((media) => (
                    <span
                      key={media.id}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border-2 border-[#FFB413] bg-[#FFC547]/25 text-xs font-bold text-[#2E1F00]"
                    >
                      <span>
                        {media.name}
                        {media.isInactive ? '（停止中）' : ''}
                      </span>
                      {!isReadOnly && (
                        <button
                          type="button"
                          onClick={() => removeMediaBoard(media.id)}
                          className="text-[#7A5400] hover:text-[#2E1F00] cursor-pointer"
                          title={`${media.name}を解除`}
                        >
                          <X size={13} />
                        </button>
                      )}
                    </span>
                  ))
                )}
                {!isReadOnly && (
                  <ActionButton
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setIsMediaModalOpen(true)}
                  >
                    掲載媒体を選択
                  </ActionButton>
                )}
              </div>
            </FieldRow>
          </div>

          <div className="md:col-span-2">
            <FieldRow label="求人詳細">
              <TextArea
                rows={3}
                value={form.detail}
                disabled={isReadOnly}
                onChange={(e) => setField('detail', e.target.value)}
                placeholder="求人の概要・魅力を入力"
              />
            </FieldRow>
          </div>

          <div className="md:col-span-2">
            <FieldRow label="募集背景">
              <TextArea
                rows={2}
                value={form.recruitmentBackground}
                disabled={isReadOnly}
                onChange={(e) => setField('recruitmentBackground', e.target.value)}
                placeholder="募集背景を入力"
              />
            </FieldRow>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="給与・各種手当・賞与（上限・下限）">
        <div className="mb-4 max-w-xs">
          <FieldRow label="給与形態">
            <SelectInput
              value={form.salaryType}
              disabled={isReadOnly}
              onChange={(e) => setField('salaryType', e.target.value)}
              options={['月給', '日給', '時給', '年俸']}
            />
          </FieldRow>
        </div>

        <div className="border-2 border-[#FFDB87] rounded overflow-x-auto mb-4">
          <div className="min-w-[540px]">
            <div className="grid grid-cols-12 bg-white border-b-2 border-[#FFDB87] text-xs font-bold text-[#2E1F00]">
              <div className="col-span-4 px-4 py-2.5">項目</div>
              <div className="col-span-4 px-4 py-2.5 border-l-2 border-[#FFDB87]">上限</div>
              <div className="col-span-4 px-4 py-2.5 border-l-2 border-[#FFDB87]">下限</div>
            </div>

            <div className="divide-y-2 divide-[#FFDB87] bg-white">
              {ALLOWANCE_UPPER_LOWER_PAIRS.map((pair) => (
                <div key={pair.label} className="grid grid-cols-12 items-center">
                  <div className="col-span-4 px-4 py-2.5 text-sm font-semibold text-[#363636]">
                    {pair.label}
                  </div>
                  <div className="col-span-4 px-4 py-2 border-l-2 border-[#FFDB87]">
                    <div className="flex items-center gap-2">
                      <TextInput
                        type="number"
                        value={form[pair.maxKey]}
                        disabled={isReadOnly}
                        onChange={(e) => setField(pair.maxKey, e.target.value)}
                        placeholder="上限金額"
                      />
                      <span className="text-xs text-[#363636] shrink-0">円</span>
                    </div>
                  </div>
                  <div className="col-span-4 px-4 py-2 border-l-2 border-[#FFDB87]">
                    <div className="flex items-center gap-2">
                      <TextInput
                        type="number"
                        value={form[pair.minKey]}
                        disabled={isReadOnly}
                        onChange={(e) => setField(pair.minKey, e.target.value)}
                        placeholder="下限金額"
                      />
                      <span className="text-xs text-[#363636] shrink-0">円</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <FieldRow label="給与の備考">
          <TextArea
            rows={2}
            value={form.salaryRemarks}
            disabled={isReadOnly}
            onChange={(e) => setField('salaryRemarks', e.target.value)}
            placeholder="昇給・賞与・固定残業代・交通費などの補足"
          />
        </FieldRow>
      </SectionCard>

      <SectionCard title="勤務条件・業務内容・募集要項">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldRow label="勤務形態">
            <TextInput
              value={form.workStyle}
              disabled={isReadOnly}
              onChange={(e) => setField('workStyle', e.target.value)}
              placeholder="例: シフト制 / 日勤常勤"
            />
          </FieldRow>

          <FieldRow label="試用・研修期間">
            <TextInput
              value={form.probationPeriod}
              disabled={isReadOnly}
              onChange={(e) => setField('probationPeriod', e.target.value)}
              placeholder="例: 3ヶ月"
            />
          </FieldRow>

          <FieldRow label="勤務時間">
            <TextArea
              rows={2}
              value={form.workHours}
              disabled={isReadOnly}
              onChange={(e) => setField('workHours', e.target.value)}
              placeholder="勤務時間を入力"
            />
          </FieldRow>

          <FieldRow label="休日">
            <TextArea
              rows={2}
              value={form.holidays}
              disabled={isReadOnly}
              onChange={(e) => setField('holidays', e.target.value)}
              placeholder="休日を入力"
            />
          </FieldRow>

          <FieldRow label="長期休暇・特別休暇">
            <TextArea
              rows={2}
              value={form.specialHolidays}
              disabled={isReadOnly}
              onChange={(e) => setField('specialHolidays', e.target.value)}
              placeholder="長期休暇・特別休暇を入力"
            />
          </FieldRow>

          <FieldRow label="教育体制・研修">
            <TextArea
              rows={2}
              value={form.trainingSystem}
              disabled={isReadOnly}
              onChange={(e) => setField('trainingSystem', e.target.value)}
              placeholder="教育体制・研修を入力"
            />
          </FieldRow>

          <FieldRow label="保有資格">
            <TextInput
              value={form.requiredQualifications}
              disabled={isReadOnly}
              onChange={(e) => setField('requiredQualifications', e.target.value)}
              placeholder="保有資格を入力"
            />
          </FieldRow>

          <FieldRow label="学歴">
            <TextInput
              value={form.education}
              disabled={isReadOnly}
              onChange={(e) => setField('education', e.target.value)}
              placeholder="学歴を入力"
            />
          </FieldRow>

          <FieldRow label="福利厚生（プルダウン）">
            <SelectInput
              value={form.welfareSelect}
              disabled={isReadOnly}
              onChange={(e) => setField('welfareSelect', e.target.value)}
              options={['充実制度あり', '標準制度あり', '施設規定による']}
            />
          </FieldRow>

          <FieldRow label="福利厚生">
            <TextInput
              value={form.welfareText}
              disabled={isReadOnly}
              onChange={(e) => setField('welfareText', e.target.value)}
              placeholder="福利厚生を入力"
            />
          </FieldRow>

          <FieldRow label="社会保険">
            <TextInput
              value={form.socialInsurance}
              disabled={isReadOnly}
              onChange={(e) => setField('socialInsurance', e.target.value)}
              placeholder="社会保険を入力"
            />
          </FieldRow>

          <FieldRow label="通勤方法">
            <TextInput
              value={form.commutingMethod}
              disabled={isReadOnly}
              onChange={(e) => setField('commutingMethod', e.target.value)}
              placeholder="通勤方法を入力"
            />
          </FieldRow>

          <div className="md:col-span-2">
            <FieldRow label="仕事内容">
              <TextArea
                rows={3}
                value={form.jobDescription}
                disabled={isReadOnly}
                onChange={(e) => setField('jobDescription', e.target.value)}
                placeholder="仕事内容を入力"
              />
            </FieldRow>
          </div>

          <FieldRow label="必須要件">
            <TextArea
              rows={3}
              value={form.requirements}
              disabled={isReadOnly}
              onChange={(e) => setField('requirements', e.target.value)}
              placeholder="必須要件を入力"
            />
          </FieldRow>

          <FieldRow label="歓迎要件">
            <TextArea
              rows={3}
              value={form.welcomeRequirements}
              disabled={isReadOnly}
              onChange={(e) => setField('welcomeRequirements', e.target.value)}
              placeholder="歓迎要件を入力"
            />
          </FieldRow>

          <FieldRow label="選考プロセス">
            <TextArea
              rows={2}
              value={form.selectionProcess}
              disabled={isReadOnly}
              onChange={(e) => setField('selectionProcess', e.target.value)}
              placeholder="選考プロセスを入力"
            />
          </FieldRow>

          <FieldRow label="写真">
            <div className="flex items-center gap-3">
              {!isReadOnly && (
                <label className="inline-flex items-center px-3 py-2 rounded border-2 border-[#FFDB87] bg-white text-sm text-[#363636] hover:bg-[#FFC547]/25 cursor-pointer">
                  <Upload size={15} className="mr-1.5" />
                  <span>画像を選択</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setField('photoName', file.name);
                    }}
                  />
                </label>
              )}
              <span className="text-xs text-[#363636]">
                {form.photoName || '未選択（サンプル画像表示）'}
              </span>
            </div>
          </FieldRow>
        </div>
      </SectionCard>

      <SectionCard title="年齢制限">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldRow label="年齢制限の有無">
            <SelectInput
              value={form.ageLimitEnabled}
              disabled={isReadOnly}
              onChange={(e) => setField('ageLimitEnabled', e.target.value)}
              options={['あり', 'なし']}
            />
          </FieldRow>

          <FieldRow label="年齢制限の理由">
            <TextInput
              value={form.ageLimitReason}
              disabled={isReadOnly || form.ageLimitEnabled === 'なし'}
              onChange={(e) => setField('ageLimitReason', e.target.value)}
              placeholder="例外事由などを入力"
            />
          </FieldRow>

          <FieldRow label="年齢上限">
            <div className="flex items-center gap-2">
              <TextInput
                type="number"
                value={form.ageMax}
                disabled={isReadOnly || form.ageLimitEnabled === 'なし'}
                onChange={(e) => setField('ageMax', e.target.value)}
                placeholder="上限年齢"
              />
              <span className="text-xs text-slate-500">歳</span>
            </div>
          </FieldRow>

          <FieldRow label="年齢下限">
            <div className="flex items-center gap-2">
              <TextInput
                type="number"
                value={form.ageMin}
                disabled={isReadOnly || form.ageLimitEnabled === 'なし'}
                onChange={(e) => setField('ageMin', e.target.value)}
                placeholder="下限年齢"
              />
              <span className="text-xs text-slate-500">歳</span>
            </div>
          </FieldRow>
        </div>
      </SectionCard>

      <SectionCard title="担当者">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            {selectedContact ? (
              <>
                <div className="text-sm font-bold text-[#2E1F00]">
                  {selectedContact.corpName} / {selectedContact.deptName} /{' '}
                  {selectedContact.facilityName}
                </div>
                {selectedContact.contactInfoLines?.[0] && (
                  <div className="text-xs text-slate-600">
                    {selectedContact.contactInfoLines?.[0]}
                  </div>
                )}
              </>
            ) : (
              <div className="text-sm font-bold text-[#2E1F00]">未選択</div>
            )}
          </div>
          {!isReadOnly && (
            <ActionButton variant="outline" onClick={() => setIsContactModalOpen(true)}>
              担当者を選択
            </ActionButton>
          )}
        </div>
      </SectionCard>

      <SectionCard
        title="概要"
        actions={
          !isReadOnly && (
            <ActionButton variant="outline" onClick={() => setIsOverviewModalOpen(true)}>
              概要の選択
            </ActionButton>
          )
        }
      >
        <div className="space-y-4">
          <div className="pb-4 border-b-2 border-[#FFDB87] space-y-1">
            <div className="text-xs font-bold text-[#7A5400]">会社概要</div>
            <div className="text-sm font-bold text-[#363636]">
              {selectedCompanyOverview?.title || '未選択'}
            </div>
            {selectedCompanyOverview?.body && (
              <div className="text-xs text-[#363636]">{selectedCompanyOverview.body}</div>
            )}
          </div>

          <div className="pb-4 border-b-2 border-[#FFDB87] space-y-1">
            <div className="text-xs font-bold text-[#7A5400]">事業概要</div>
            <div className="text-sm font-bold text-[#363636]">
              {selectedDivisionOverview?.title || '未選択'}
            </div>
            {selectedDivisionOverview?.body && (
              <div className="text-xs text-[#363636]">{selectedDivisionOverview.body}</div>
            )}
          </div>

          <div className="space-y-1">
            <div className="text-xs font-bold text-[#7A5400]">施設概要</div>
            <div className="text-sm font-bold text-[#363636]">
              {selectedFacilityOverview?.title || '未選択'}
            </div>
            {selectedFacilityOverview?.body && (
              <div className="text-xs text-[#363636]">{selectedFacilityOverview.body}</div>
            )}
          </div>
        </div>
      </SectionCard>

      <div className="flex flex-wrap items-center gap-2">
        <ActionButton variant="outline" onClick={onBack}>
          <ArrowLeft size={15} className="mr-1.5" />
          戻る
        </ActionButton>
        {!isReadOnly && (
          <ActionButton onClick={() => handleSubmit()}>
            保存
          </ActionButton>
        )}
      </div>

      <ContactPersonModal
        isOpen={isContactModalOpen}
        contactPersons={contactPersons}
        selectedId={form.contactPersonId}
        onSelect={(nextId) => setField('contactPersonId', nextId)}
        onClose={() => setIsContactModalOpen(false)}
      />

      <CombinedOverviewModal
        isOpen={isOverviewModalOpen}
        companyItems={companyOptions}
        divisionItems={divisionOptions}
        facilityItems={facilityOptions}
        selectedCompanyId={selectedCompanyOverview?.id}
        selectedDivisionId={selectedDivisionOverview?.id}
        selectedFacilityId={selectedFacilityOverview?.id}
        onSelectAll={({ companyOverviewId, divisionOverviewId, facilityOverviewId }) => {
          setForm((prev) => ({
            ...prev,
            companyOverviewId: companyOverviewId || prev.companyOverviewId,
            divisionOverviewId: divisionOverviewId || prev.divisionOverviewId,
            facilityOverviewId: facilityOverviewId || prev.facilityOverviewId,
          }));
        }}
        onClose={() => setIsOverviewModalOpen(false)}
      />
      <JobBoardSelectModal
        isOpen={isMediaModalOpen}
        mediaOptions={mediaOptions}
        selectedIds={selectedMediaIds}
        onConfirm={(nextIds) => setField('mediaBoardIds', nextIds)}
        onClose={() => setIsMediaModalOpen(false)}
      />
    </div>
  );
};
