"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingCart, Package, Users, DollarSign, Settings, PanelLeftClose, PanelRightClose } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/ui-store';

const navItems = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Orders', href: '/orders', icon: ShoppingCart },
  { name: 'Inventory', href: '/inventory', icon: Package },
  { name: 'HR & Team', href: '/hr', icon: Users },
  { name: 'Finance', href: '/finance', icon: DollarSign },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isSidebarOpen, toggleSidebar } = useUIStore();

  return (
    <aside
      className={cn(
        "relative flex flex-col border-r bg-card transition-all duration-300 ease-in-out h-screen shrink-0 hidden md:flex",
        isSidebarOpen ? "w-64" : "w-[72px]"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b">
        <Link href="/" className="flex items-center gap-3 overflow-hidden">
          <div className="flex bg-primary text-primary-foreground p-1.5 rounded-lg shadow-sm shrink-0">
            <Package className="h-5 w-5" />
          </div>
          {isSidebarOpen && (
            <span className="text-lg font-bold tracking-tight whitespace-nowrap">
              Catering ERP
            </span>
          )}
        </Link>
        {isSidebarOpen && (
          <button onClick={toggleSidebar} className="text-muted-foreground hover:text-foreground transition-colors hidden lg:block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md p-1">
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden py-4 custom-scrollbar">
        <nav className="flex flex-col gap-1 px-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "bg-primary/10 text-primary font-semibold" 
                    : "text-muted-foreground hover:text-foreground hover:bg-accent",
                  !isSidebarOpen && "justify-center px-0"
                )}
                title={!isSidebarOpen ? item.name : undefined}
              >
                <item.icon className={cn("h-4 w-4 shrink-0 transition-colors", isActive ? "text-primary" : "text-muted-foreground")} />
                {isSidebarOpen && <span className="truncate">{item.name}</span>}
              </Link>
            )
          })}
        </nav>
      </div>

      {!isSidebarOpen && (
        <div className="p-4 border-t flex justify-center mt-auto">
          <button onClick={toggleSidebar} className="text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md p-1">
            <PanelRightClose className="h-4 w-4" />
          </button>
        </div>
      )}
    </aside>
  );
}
