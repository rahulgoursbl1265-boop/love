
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
import { getCreditAccounts, deleteCreditAccount } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Search, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import ManageCreditDialog from '@/components/admin/ManageCreditDialog';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';


export default function PaymentsPage() {
  const upiTransactions: any[] = [];

  const { toast } = useToast();
  const [accounts, setAccounts] = useState<CreditAccount[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<CreditAccount | null>(null);
  const [accountToDelete, setAccountToDelete] = useState<CreditAccount | null>(null);
  const [isManageDialogOpen, setIsManageDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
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

  const handleDeleteClick = (account: CreditAccount) => {
    setAccountToDelete(account);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!accountToDelete) return;
    const success = deleteCreditAccount(accountToDelete.id);
    if(success) {
        toast({
            title: 'User Deleted / उपयोगकर्ता हटा दिया गया',
            description: `${accountToDelete.name} has been permanently deleted. / ${accountToDelete.name} को स्थायी रूप से हटा दिया गया है।`
        });
        fetchAccounts();
        window.dispatchEvent(new Event('credit-update'));
    } else {
        toast({
            variant: 'destructive',
            title: 'Deletion Failed / विलोपन विफल',
            description: `Could not delete ${accountToDelete.name}. Please try again. / ${accountToDelete.name} को हटाया नहीं जा सका। कृपया पुन: प्रयास करें।`
        });
    }
    setIsDeleteDialogOpen(false);
    setAccountToDelete(null);
  };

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
              {upiTransactions.length > 0 ? (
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
              ) : (
                <p className="text-muted-foreground">No UPI transactions yet. / अभी तक कोई UPI लेनदेन नहीं हुआ है।</p>
              )}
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
                             <DropdownMenuSeparator />
                             <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteClick(acc)}>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete / हटाएं
                            </DropdownMenuItem>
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
       <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure? / क्या आप पूरी तरह निश्चित हैं?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the user account for <span className="font-semibold">{accountToDelete?.name}</span> and all associated data. / यह क्रिया पूर्ववत नहीं की जा सकती। यह <span className="font-semibold">{accountToDelete?.name}</span> के लिए उपयोगकर्ता खाते और सभी संबद्ध डेटा को स्थायी रूप से हटा देगा।
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel / रद्द करें</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Continue / जारी रखें</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
