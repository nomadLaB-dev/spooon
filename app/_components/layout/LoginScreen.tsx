'use client';

import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void | Promise<void>;
  externalError?: string;
}

export const LoginScreen = ({ onLogin, externalError = '' }: LoginScreenProps) => {
  const [email, setEmail] = useState('yamada@spoon-example.jp');
  const [password, setPassword] = useState('password123');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setErrorMsg('メールアドレスとパスワードを入力してください。');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await onLogin(email.trim(), password);
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayError = errorMsg || externalError;

  return (
    <main className="min-h-screen bg-[#ffffff] text-[#363636] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border-2 border-[#FFDB87] rounded-md shadow-md overflow-hidden">
        <div className="px-6 py-5 bg-[#2E1F00] text-white border-b-2 border-[#FFDB87] flex items-center gap-3">
          <span className="w-9 h-9 rounded bg-[#FFB413] text-white font-black text-base flex items-center justify-center shrink-0">
            S!
          </span>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-white">
              Spooon！ 管理画面
            </div>
            <div className="text-xs text-white/80">
              採用・拠点・マスタ統合管理システム
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {displayError && (
            <div className="p-3 rounded bg-red-50 border-2 border-[#FFDB87] text-xs text-red-700 font-medium">
              {displayError}
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-bold text-[#2E1F00]"
            >
              メールアドレス <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@spoon-example.jp"
              className="w-full rounded border-2 border-[#FFDB87] bg-white px-3 py-2 text-sm text-[#363636] focus:outline-none focus:border-[#FFB413]"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-bold text-[#2E1F00]"
            >
              パスワード <span className="text-red-500">*</span>
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワードを入力"
              className="w-full rounded border-2 border-[#FFDB87] bg-white px-3 py-2 text-sm text-[#363636] focus:outline-none focus:border-[#FFB413]"
              required
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded bg-[#FFB413] hover:bg-[#FFC547] disabled:opacity-60 border-2 border-[#FFDB87] px-4 py-2.5 text-sm font-bold text-[#2E1F00] transition-colors cursor-pointer"
            >
              {isSubmitting ? 'ログイン中...' : 'ログイン'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};