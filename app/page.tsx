import { redirect } from "next/navigation";
import { createClient } from "./_lib/supabase/server";

export const instant = false;

export default async function HomePage() {
  // サーバー用 Supabase クライアントを作成し、ログイン中のユーザーを確認
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 未ログインならログイン画面へ遷移
  if (!user) {
    redirect("/login");
  }

  // ログイン済みならダッシュボードへ遷移
  redirect("/dashboard");
}