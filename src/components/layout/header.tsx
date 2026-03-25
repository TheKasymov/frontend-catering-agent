"use client";

import { useUIStore } from '@/store/ui-store';
import { Menu, Search, Bell, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const { toggleSidebar } = useUIStore();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 px-4 md:px-6 shadow-sm shrink-0">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={toggleSidebar} className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="hidden sm:flex relative w-64 lg:w-96 group">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            type="search"
            placeholder="Search orders, inventory..."
            className="w-full bg-accent/50 group-hover:bg-accent focus:bg-background pl-8 h-9 rounded-md border-transparent focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary transition-all shadow-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Tenant Selector Mock */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md border bg-card text-sm font-medium hover:bg-accent cursor-pointer transition-colors shadow-sm">
          Tenant: <span className="text-primary font-bold">HQ Branch</span>
        </div>

        <ThemeToggle />

        <Button variant="ghost" size="icon" className="relative hover:bg-accent">
          <Bell className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
          <span className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-destructive ring-1 ring-background"></span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex h-8 w-8 items-center justify-center rounded-full border bg-background shadow-xs hover:ring-2 ring-primary/20 transition-all focus:outline-none ml-1">
            <User className="h-4 w-4 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 mt-1 shadow-md border-border">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">Admin User</p>
                <p className="text-xs leading-none text-muted-foreground">admin@catering-os.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">Profile</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">Billing</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">Team Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:bg-destructive focus:text-destructive-foreground cursor-pointer">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
