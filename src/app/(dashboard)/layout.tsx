import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-background overflow-hidden relative">
      <Sidebar />
      <div className="flex flex-col flex-1 h-screen overflow-hidden min-w-0">
        <Header />
        <main className="flex-1 flex flex-col p-4 md:p-6 lg:p-8 overflow-y-auto custom-scrollbar bg-background">
          <div className="mx-auto w-full max-w-7xl animate-in fade-in duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
