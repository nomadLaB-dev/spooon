import { AdminProvider } from '../_components/providers/AdminProvider';
import { AdminShell } from '../_components/layout/AdminShell';

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AdminProvider>
      <AdminShell>{children}</AdminShell>
    </AdminProvider>
  );
}