import { User } from 'lucide-react';

export function Topbar() {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6 justify-between sticky top-0 z-10 backdrop-blur-md">
      <div className="w-full flex-1">
        {/* Placeholder for global search or Tenant Selector */}
        <div className="font-semibold text-sm text-muted-foreground hidden md:block">
          SaaS Catering Enterprise
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs font-medium border rounded-full px-4 py-1.5 bg-background shadow-sm hover:bg-accent cursor-pointer transition-colors">
          Tenant: <span className="text-primary">Default HQ</span>
        </div>
        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shadow-sm cursor-pointer hover:bg-primary/20 transition-all">
          <User className="h-4 w-4 text-primary" />
        </div>
      </div>
    </header>
  );
}
