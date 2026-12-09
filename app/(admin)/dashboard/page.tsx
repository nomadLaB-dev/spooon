import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { DashboardClient } from '../../_components/dashboard/DashboardClient';

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('session_token')?.value;

  // URL直打ち（/dashboard）で未ログインアクセスされた場合の保護
  if (!sessionToken) {
    redirect('/login');
  }

  return <DashboardClient />;
}