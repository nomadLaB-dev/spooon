'use client';

import React from 'react';

interface SectionCardProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const SectionCard = ({
  title,
  subtitle,
  actions,
  children,
  className = '',
}: SectionCardProps) => (
  <section className={`bg-white border-2 border-[#FFDB87] rounded-md shadow-xs ${className}`}>
    {(title || actions) && (
      <div className="px-5 py-3.5 border-b-2 border-[#FFDB87] flex flex-wrap items-center justify-between gap-4 bg-white">
        <div>
          {title && <h2 className="text-lg font-bold text-[#2E1F00]">{title}</h2>}
          {subtitle && <p className="text-xs text-[#7A5400] mt-0.5">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    )}
    <div className="p-5">{children}</div>
  </section>
);

interface FieldRowProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  hint?: string;
}

export const FieldRow = ({ label, required = false, children, hint }: FieldRowProps) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-bold text-[#363636] flex items-center gap-1">
      <span>{label}</span>
      {required && <span className="text-red-600">*</span>}
    </label>
    {children}
    {hint && <span className="text-[11px] text-[#7A5400]">{hint}</span>}
  </div>
);

export const TextInput = ({
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={`w-full border-2 border-[#FFDB87] rounded px-3 py-2 text-sm text-[#363636] bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FFDB87] focus:border-[#FFDB87] disabled:bg-[#FFC547]/15 disabled:text-[#363636] ${className}`}
    {...props}
  />
);

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  rows?: number;
}

export const TextArea = ({ rows = 3, className = '', ...props }: TextAreaProps) => (
  <textarea
    rows={rows}
    className={`w-full border-2 border-[#FFDB87] rounded px-3 py-2 text-sm text-[#363636] bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FFDB87] focus:border-[#FFDB87] disabled:bg-[#FFC547]/15 disabled:text-[#363636] ${className}`}
    {...props}
  />
);

type SelectOption = string | { value: string; label: string };

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  placeholder?: string;
}

export const SelectInput = ({
  options,
  placeholder,
  className = '',
  ...props
}: SelectInputProps) => (
  <select
    className={`w-full border-2 border-[#FFDB87] rounded px-3 py-2 text-sm text-[#363636] bg-white focus:outline-none focus:ring-2 focus:ring-[#FFDB87] focus:border-[#FFDB87] disabled:bg-[#FFC547]/15 ${className}`}
    {...props}
  >
    {placeholder && <option value="">{placeholder}</option>}
    {options.map((opt) => {
      const value = typeof opt === 'string' ? opt : opt.value;
      const label = typeof opt === 'string' ? opt : opt.label;
      return (
        <option key={value} value={value}>
          {label}
        </option>
      );
    })}
  </select>
);

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md';

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const ActionButton = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: ActionButtonProps) => {
  const base =
    'inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 cursor-pointer';
  const sizes: Record<ButtonSize, string> = {
    sm: 'px-2.5 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
  };
  const variants: Record<ButtonVariant, string> = {
    primary:
      'bg-[#FFB413] text-[#363636] font-bold hover:bg-[#FFC547] focus:ring-[#FFDB87] border-2 border-[#FFDB87]',
    secondary:
      'bg-[#7A5400] text-white hover:bg-[#5E4000] focus:ring-[#FFDB87] border-2 border-[#FFDB87]',
    danger:
      'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 border-2 border-[#FFDB87]',
    outline:
      'bg-white text-[#363636] border-2 border-[#FFDB87] hover:bg-[#FFC547]/20 focus:ring-[#FFDB87]',
    ghost:
      'bg-transparent text-[#363636] border-2 border-transparent hover:border-[#FFDB87] hover:bg-[#FFC547]/20 focus:ring-[#FFDB87]',
  };
  return (
    <button
      type={type}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
