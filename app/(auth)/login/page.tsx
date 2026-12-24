'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoginScreen } from '../../_components/layout/LoginScreen';
import { createClient } from '../../_lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (email: string, password: string) => {
    setErrorMsg('');

    if (!email.trim() || !password) {
      setErrorMsg('メールアドレスとパスワードを入力してください。');
      return;
    }

    // Supabase Auth でメール・パスワード認証を実行
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    // 認証に失敗したらエラーを表示して止める
    if (error) {
      setErrorMsg('メールアドレスまたはパスワードが正しくありません。');
      return;
    }

    // 成功したらダッシュボードへ移動
    router.push('/dashboard');
    router.refresh();
  };

  return <LoginScreen onLogin={handleLogin} externalError={errorMsg} />;
}