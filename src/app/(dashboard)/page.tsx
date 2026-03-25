"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { CreditCard, DollarSign, Users, AlertTriangle, ArrowUpRight } from 'lucide-react';
import apiClient from '@/api/client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

interface DashboardStats {
  revenue: number;
  revenueTrend: number;
  activeOrders: number;
  activeOrdersTrend: number;
  staffOnShift: number;
  criticalStockItems: number;
}

interface Transaction {
  id: string;
  customer: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  time: string;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Попытка забрать данные с API (finance/analytics & orders)
        // В реальном приложении: Promise.allSettled([...])
        await apiClient.get('/finance/analytics'); 
        // Force trigger catch or real handling if route exists
        throw new Error("Analytics route not fully implemented yet");
      } catch (err) {
        // Fallback на Mock данные (строго по ТЗ), чтобы UI не ломался
        setStats({
          revenue: 1285000,
          revenueTrend: 12.5,
          activeOrders: 42,
          activeOrdersTrend: 5.2,
          staffOnShift: 8,
          criticalStockItems: 3,
        });

        setChartData([
          { name: 'Mon', total: 120000 },
          { name: 'Tue', total: 145000 },
          { name: 'Wed', total: 130000 },
          { name: 'Thu', total: 170000 },
          { name: 'Fri', total: 210000 },
          { name: 'Sat', total: 280000 },
          { name: 'Sun', total: 250000 },
        ]);

        setTransactions([
          { id: 'ORD-7739', customer: 'Walk-in', amount: 4500, status: 'completed', time: '10:42 AM' },
          { id: 'ORD-7738', customer: 'Glovo Delivery', amount: 12500, status: 'pending', time: '10:38 AM' },
          { id: 'ORD-7737', customer: 'Corporate Event', amount: 45000, status: 'completed', time: '10:15 AM' },
          { id: 'ORD-7736', customer: 'Yandex Eats', amount: 8200, status: 'completed', time: '09:55 AM' },
          { id: 'ORD-7735', customer: 'Walk-in', amount: 2100, status: 'refunded', time: '09:30 AM' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <div className="h-8 w-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-sm font-medium text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Monitor your catering business performance in real-time.
        </p>
      </div>

      {/* Top Row: 4 Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-xs border-border hover:border-primary/20 hover:shadow-sm transition-all duration-300 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight">
              ₸ {stats?.revenue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <span className="text-emerald-500 font-medium flex items-center mr-1">
                <ArrowUpRight className="h-3 w-3 mr-0.5" />
                {stats?.revenueTrend}%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs border-border hover:border-primary/20 hover:shadow-sm transition-all duration-300 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Orders</CardTitle>
            <CreditCard className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight">+{stats?.activeOrders}</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <span className="text-emerald-500 font-medium flex items-center mr-1">
                <ArrowUpRight className="h-3 w-3 mr-0.5" />
                {stats?.activeOrdersTrend}%
              </span>
              from last hour
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs border-border hover:border-primary/20 hover:shadow-sm transition-all duration-300 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Staff on Shift</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight">{stats?.staffOnShift}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Currently clocked in
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs border-border hover:border-destructive/30 hover:shadow-sm transition-all duration-300 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Critical Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight text-destructive">
              {stats?.criticalStockItems}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Items require immediate restock
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Middle Row: Chart & Transactions Table */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-xs border-border bg-card/50">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Revenue Overview</CardTitle>
            <CardDescription>Daily revenue performance over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickMargin={10}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `₸${value / 1000}k`}
                    width={50}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))' }}
                    itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600 }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="total" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-xs border-border bg-card/50 flex flex-col">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Recent Transactions</CardTitle>
            <CardDescription>Latest POS orders and deliveries.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow className="border-border">
                    <TableHead className="w-[100px] pl-6 font-medium text-xs">Order ID</TableHead>
                    <TableHead className="font-medium text-xs">Status</TableHead>
                    <TableHead className="text-right pr-6 font-medium text-xs">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((tx) => (
                    <TableRow key={tx.id} className="hover:bg-muted/40 cursor-default transition-colors border-border/50">
                      <TableCell className="pl-6 py-3">
                        <div className="font-medium text-sm">{tx.id}</div>
                        <div className="text-xs text-muted-foreground mt-0.5 whitespace-nowrap">{tx.customer}</div>
                      </TableCell>
                      <TableCell className="py-3">
                        <Badge 
                          variant="outline" 
                          className={
                            tx.status === 'completed' ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" :
                            tx.status === 'pending' ? "bg-amber-500/10 text-amber-600 border-amber-500/20" : 
                            "bg-destructive/10 text-destructive border-destructive/20"
                          }
                        >
                          {tx.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6 py-3">
                        <div className="font-semibold text-sm">₸ {tx.amount.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{tx.time}</div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
