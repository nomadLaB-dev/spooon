'use client';

import React from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Role } from '../../_data/mockData';
import { ActionButton, SectionCard } from '../ui/FormControls';

interface RestrictedAccessScreenProps {
  currentRole: Role;
  pageLabel: string;
  onGoTop: () => void;
  onBack: () => void;
}

export const RestrictedAccessScreen = ({
  currentRole,
  pageLabel,
  onGoTop,
  onBack,
}: RestrictedAccessScreenProps) => (
  <SectionCard title="アクセス制限">
    <div className="py-8 text-center space-y-4 max-w-md mx-auto">
      <div className="w-12 h-12 rounded-full bg-[#FFC547]/35 border-2 border-[#FFDB87] text-[#2E1F00] flex items-center justify-center mx-auto">
        <ShieldAlert size={24} />
      </div>
      <div className="space-y-1">
        <h3 className="text-base font-bold text-[#2E1F00]">
          「{pageLabel}」へのアクセス権限がありません
        </h3>
        <p className="text-xs text-[#363636] leading-relaxed">
          現在のロール（<strong className="text-[#2E1F00]">{currentRole}</strong>
          ）ではこの画面を表示できません。右上の「ロール切替」から権限を変更するか、許可された画面へ戻ってください。
        </p>
      </div>
      <div className="flex items-center justify-center gap-2 pt-2">
        <ActionButton variant="outline" onClick={onBack}>
          <ArrowLeft size={15} className="mr-1.5" />
          前の画面へ戻る
        </ActionButton>
        <ActionButton onClick={onGoTop}>トップ画面へ戻る</ActionButton>
      </div>
    </div>
  </SectionCard>
);
