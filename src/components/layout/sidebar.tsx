import Link from 'next/link';
import { Home, Package, Users, ShoppingCart } from 'lucide-react';

export function Sidebar() {
  return (
    <div className="hidden border-r bg-muted/40 lg:block min-h-screen">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <Package className="h-6 w-6 text-primary" />
            <span className="text-lg">AI Resto OS</span>
          </Link>
        </div>
        <div className="flex-1 overflow-auto py-2">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4 mt-4 gap-1.5">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground transition-all hover:text-foreground hover:bg-muted hover:shadow-sm"
            >
              <Home className="h-4 w-4" />
              Dashboard
            </Link>
            <Link
              href="/inventory"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground transition-all hover:text-foreground hover:bg-muted hover:shadow-sm"
            >
              <Package className="h-4 w-4" />
              Inventory
            </Link>
            <Link
              href="/orders"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground transition-all hover:text-foreground hover:bg-muted hover:shadow-sm"
            >
              <ShoppingCart className="h-4 w-4" />
              Orders
            </Link>
            <Link
              href="/hr"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground transition-all hover:text-foreground hover:bg-muted hover:shadow-sm"
            >
              <Users className="h-4 w-4" />
              HR & Team
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
