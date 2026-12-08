'use client';

import React, { useState } from 'react';
import { Role } from '../../_data/mockData';
import { ActionButton, FieldRow, SelectInput, TextInput } from '../ui/FormControls';

interface LoginScreenProps {
  onLogin: (email: string, role: Role) => void;
  role: Role;
  setRole: (role: Role) => void;
}

export const LoginScreen = ({ onLogin, role, setRole }: LoginScreenProps) => {
  const [email, setEmail] = useState('yamada@spoon-example.jp');
  const [password, setPassword] = useState('password123');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('メールアドレスを入力してください。');
      return;
    }
    setErrorMsg('');
    onLogin(email.trim(), role);
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#363636] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border-2 border-[#FFDB87] rounded-md shadow-md overflow-hidden">
        <div className="px-6 py-5 bg-[#2E1F00] text-white border-b-2 border-[#FFDB87] flex items-center gap-3">
          <span className="w-9 h-9 rounded bg-[#FFB413] text-white font-black text-base flex items-center justify-center">
            S!
          </span>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-white">Spooon！ 管理画面</div>
            <div className="text-xs text-white/80">採用・拠点・マスタ統合管理システム</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3 rounded bg-red-50 border-2 border-[#FFDB87] text-xs text-red-700 font-medium">
              {errorMsg}
            </div>
          )}

          <FieldRow label="メールアドレス" required>
            <TextInput
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@spoon-example.jp"
            />
          </FieldRow>

          <FieldRow label="パスワード" required>
            <TextInput
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワードを入力"
            />
          </FieldRow>

          <FieldRow label="ログインロール（プロトタイプ検証用）">
            <SelectInput
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              options={[
                { value: 'SuperAdmin', label: 'SuperAdmin（全機能・法人・会社概要）' },
                { value: 'Admin', label: 'Admin（事業所・施設・求人・マスタ）' },
                { value: 'User', label: 'User（求人・施設系中心）' },
              ]}
            />
          </FieldRow>

          <div className="pt-2">
            <ActionButton type="submit" className="w-full py-2.5">
              ログイン
            </ActionButton>
          </div>
        </form>
      </div>
    </div>
  );
};
