'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoginScreen } from '../../_components/layout/LoginScreen';

export default function LoginPage() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (email: string, password: string) => {
    setErrorMsg('');

    if (!email.trim() || !password) {
      setErrorMsg('メールアドレスとパスワードを入力してください。');
      return;
    }

    // 開発・仮実装用のCookie設定（本番環境ではHttpOnly Cookieをサーバー側で発行してください）
    document.cookie = 'session_token=logged_in; path=/; max-age=86400; SameSite=Lax';

    router.push('/dashboard');
    router.refresh();
  };

  return <LoginScreen onLogin={handleLogin} externalError={errorMsg} />;
}