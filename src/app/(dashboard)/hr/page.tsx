"use client";

import { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, UserPlus } from 'lucide-react';
import api from '@/api/client';

export default function HRPage() {
  const [employees, setEmployees] = useState<any[]>([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await api.get('/hr/employees');
        setEmployees(res.data || []);
      } catch (err) {
        console.error('Failed to load employees', err);
      }
    };
    fetchEmployees();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">HR & Team</h1>
          <p className="text-muted-foreground">Manage your employees, roles, and shifts.</p>
        </div>
        <Button className="gap-2 shadow-sm">
          <UserPlus className="h-4 w-4" />
          Add Employee
        </Button>
      </div>

      <Card className="shadow-sm border">
        <CardHeader>
          <CardTitle>Staff Directory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Locations</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                      No employees found.
                    </TableCell>
                  </TableRow>
                ) : (
                  employees.map((emp) => (
                    <TableRow key={emp.ID} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{emp.FullName}</TableCell>
                      <TableCell className="capitalize">{emp.Role}</TableCell>
                      <TableCell className="text-muted-foreground text-xs">
                        {emp.LocationIDs?.length || 0} location(s)
                      </TableCell>
                      <TableCell>
                        <Badge variant={emp.Status === 'active' ? 'default' : 'secondary'}>
                          {emp.Status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Manage</Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
