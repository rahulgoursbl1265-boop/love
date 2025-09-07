'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { CreditAccount } from '@/types';
import { getCreditAccounts } from '@/lib/products';

export default function PaymentsPage() {
  // Mock data for demonstration
  const upiTransactions = [
    { id: 'txn_1', amount: 299.99, status: 'Success', date: '2023-10-26' },
    { id: 'txn_2', amount: 49.99, status: 'Success', date: '2023-10-25' },
    { id: 'txn_3', amount: 79.00, status: 'Failed', date: '2023-10-25' },
  ];

  const [accounts, setAccounts] = useState<CreditAccount[]>([]);

  useEffect(() => {
    // In a real app, this would be a fetch call.
    // For now, we'll re-fetch from our mock data source to see updates.
    const fetchAccounts = () => {
        setAccounts(getCreditAccounts());
    };
    
    fetchAccounts();

    // Listen for custom event to refetch data
    const refetchData = () => fetchAccounts();
    window.addEventListener('credit-update', refetchData);

    return () => {
        window.removeEventListener('credit-update', refetchData);
    };
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Payments</h1>
      <Tabs defaultValue="credit">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upi">UPI Transactions</TabsTrigger>
          <TabsTrigger value="credit">Credit Accounts</TabsTrigger>
        </TabsList>
        <TabsContent value="upi">
          <Card>
            <CardHeader>
              <CardTitle>Recent UPI Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upiTransactions.map((txn) => (
                    <TableRow key={txn.id}>
                      <TableCell className="font-mono">{txn.id}</TableCell>
                      <TableCell>${txn.amount.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge variant={txn.status === 'Success' ? 'secondary' : 'destructive'}>
                          {txn.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{txn.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="credit">
          <Card>
            <CardHeader>
              <CardTitle>Credit Account Balances</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Balance</TableHead>
                    <TableHead>Limit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {accounts.map((acc) => (
                    <TableRow key={acc.id}>
                      <TableCell>{acc.name}</TableCell>
                      <TableCell>${acc.balance.toFixed(2)}</TableCell>
                      <TableCell>${acc.limit.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
