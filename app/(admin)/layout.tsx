import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { createClient } from '../_lib/supabase/server';
import { AdminProvider } from '../_components/providers/AdminProvider';
import { AdminShell } from '../_components/layout/AdminShell';

export const instant = false;

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await connection();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <AdminProvider>
      <AdminShell>{children}</AdminShell>
    </AdminProvider>
  );
}