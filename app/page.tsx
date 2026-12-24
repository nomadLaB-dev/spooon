import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const instant = false;

export default async function HomePage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token")?.value;

  // 認証状態がない場合は一番最初にログイン画面へ遷移
  if (!sessionToken) {
    redirect("/login");
  }

  // ログイン済みならダッシュボードへ遷移
  redirect("/dashboard");
}