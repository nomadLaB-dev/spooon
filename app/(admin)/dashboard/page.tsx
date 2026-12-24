import { redirect } from 'next/navigation';
import { createClient } from '../../_lib/supabase/server';
import { DashboardClient } from '../../_components/dashboard/DashboardClient';

export const instant = false;

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // URL直打ち（/dashboard）で未ログインアクセスされた場合の保護
  if (!user) {
    redirect('/login');
  }

  return <DashboardClient />;
}