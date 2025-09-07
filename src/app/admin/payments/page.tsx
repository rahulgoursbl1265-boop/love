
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
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Search } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import ManageCreditDialog from '@/components/admin/ManageCreditDialog';
import { Input } from '@/components/ui/input';


export default function PaymentsPage() {
  const upiTransactions = [
    { id: 'txn_1', amount: 299.99, status: 'Success', date: '2023-10-26' },
    { id: 'txn_2', amount: 49.99, status: 'Success', date: '2023-10-25' },
    { id: 'txn_3', amount: 79.00, status: 'Failed', date: '2023-10-25' },
  ];

  const [accounts, setAccounts] = useState<CreditAccount[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<CreditAccount | null>(null);
  const [isManageDialogOpen, setIsManageDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchAccounts = () => {
    setAccounts(getCreditAccounts());
  };

  useEffect(() => {
    fetchAccounts();
    const refetchData = () => fetchAccounts();
    window.addEventListener('credit-update', refetchData);
    return () => {
      window.removeEventListener('credit-update', refetchData);
    };
  }, []);
  
  const filteredAccounts = accounts.filter(account =>
    account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.mobile.includes(searchTerm)
  );

  const openWhatsApp = (mobile: string) => {
    // Assuming mobile number is 10 digits and country code is +91
    const whatsappUrl = `https://wa.me/91${mobile}?text=${encodeURIComponent('Gentle reminder: Your credit payment is due. / विनम्र अनुस्मारक: आपका क्रेडिट भुगतान देय है।')}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleManageClick = (account: CreditAccount) => {
    setSelectedAccount(account);
    setIsManageDialogOpen(true);
  };
  
  const handleAccountUpdate = () => {
    fetchAccounts();
    window.dispatchEvent(new Event('credit-update'));
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Payments / भुगतान</h1>
      <Tabs defaultValue="credit">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upi">UPI Transactions</TabsTrigger>
          <TabsTrigger value="credit">Credit Accounts / क्रेडिट खाते</TabsTrigger>
        </TabsList>
        <TabsContent value="upi">
          <Card>
            <CardHeader>
              <CardTitle>Recent UPI Transactions / हाल के UPI लेनदेन</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID / लेनदेन आईडी</TableHead>
                    <TableHead>Amount / राशि</TableHead>
                    <TableHead>Status / स्थिति</TableHead>
                    <TableHead>Date / दिनांक</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upiTransactions.map((txn) => (
                    <TableRow key={txn.id}>
                      <TableCell className="font-mono">{txn.id}</TableCell>
                      <TableCell>₹{txn.amount.toFixed(2)}</TableCell>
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
                <div className="flex justify-between items-center">
                    <CardTitle>Credit Account Balances / क्रेडिट खाता शेष</CardTitle>
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                        type="search"
                        placeholder="Search by name or mobile... / नाम या मोबाइल से खोजें..."
                        className="w-full pl-8"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User / उपयोगकर्ता</TableHead>
                    <TableHead>Balance / शेष</TableHead>
                    <TableHead>Limit / सीमा</TableHead>
                    <TableHead>Mobile / मोबाइल</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions / क्रियाएँ</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAccounts.map((acc) => (
                    <TableRow key={acc.id}>
                      <TableCell>{acc.name}</TableCell>
                      <TableCell>₹{acc.balance.toFixed(2)}</TableCell>
                      <TableCell>₹{acc.limit.toFixed(2)}</TableCell>
                      <TableCell>{acc.mobile}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Toggle menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions / क्रियाएँ</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleManageClick(acc)}>Manage / प्रबंधित करें</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openWhatsApp(acc.mobile)}>WhatsApp</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      {selectedAccount && (
        <ManageCreditDialog 
            isOpen={isManageDialogOpen} 
            onOpenChange={setIsManageDialogOpen} 
            account={selectedAccount}
            onAccountUpdate={handleAccountUpdate}
        />
      )}
    </div>
  );
}
