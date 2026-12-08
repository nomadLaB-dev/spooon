'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, string> = {
    有効: 'bg-emerald-100 text-emerald-800 border-2 border-[#FFDB87]',
    使用中: 'bg-emerald-100 text-emerald-800 border-2 border-[#FFDB87]',
    公開: 'bg-[#FFC547]/45 text-[#2E1F00] border-2 border-[#FFDB87]',
    公開中: 'bg-[#FFC547]/45 text-[#2E1F00] border-2 border-[#FFDB87]',
    停止中: 'bg-rose-100 text-rose-800 border-2 border-[#FFDB87]',
    未公開: 'bg-[#FFB413]/30 text-[#7A5400] border-2 border-[#FFDB87]',
  };
  const style = map[status] || 'bg-white text-[#363636] border-2 border-[#FFDB87]';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${style}`}
    >
      {status}
    </span>
  );
};

export const ToastBanner = ({ message }: { message: string }) => {
  if (!message) return null;
  return (
    <div className="mb-4 px-4 py-3 rounded-md bg-emerald-50 border-2 border-[#FFDB87] text-emerald-800 text-sm font-medium flex items-center gap-2 shadow-xs">
      <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
      <span>{message}</span>
    </div>
  );
};
