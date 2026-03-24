import { Sidebar } from '@/components/layout/sidebar';
import { Topbar } from '@/components/layout/topbar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[256px_1fr]">
      <Sidebar />
      <div className="flex flex-col flex-1 bg-background max-w-[calc(100vw-256px)]">
        <Topbar />
        <main className="flex-1 flex flex-col gap-4 p-4 lg:gap-8 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
