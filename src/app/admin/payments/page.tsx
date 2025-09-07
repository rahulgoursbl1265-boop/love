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

export default function PaymentsPage() {
  // Mock data for demonstration
  const upiTransactions = [
    { id: 'txn_1', amount: 299.99, status: 'Success', date: '2023-10-26' },
    { id: 'txn_2', amount: 49.99, status: 'Success', date: '2023-10-25' },
    { id: 'txn_3', amount: 79.00, status: 'Failed', date: '2023-10-25' },
  ];

  const creditAccounts = [
    { id: 'user_1', name: 'Alice', balance: 500.0, limit: 1000.0 },
    { id: 'user_2', name: 'Bob', balance: 250.5, limit: 500.0 },
    { id: 'user_3', name: 'Charlie', balance: 0.0, limit: 2000.0 },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Payments</h1>
      <Tabs defaultValue="upi">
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
                  {creditAccounts.map((acc) => (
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
