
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
import type { CreditAccount, UpiTransaction } from '@/types';
import { getCreditAccounts, deleteCreditAccount, getUpiTransactions, updateUpiTransactionStatus } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Search, Trash2, CheckCircle, XCircle } from 'lucide-react';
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
import { format } from 'date-fns';


export default function PaymentsPage() {
  const { toast } = useToast();
  const [accounts, setAccounts] = useState<CreditAccount[]>([]);
  const [upiTransactions, setUpiTransactions] = useState<UpiTransaction[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<CreditAccount | null>(null);
  const [accountToDelete, setAccountToDelete] = useState<CreditAccount | null>(null);
  const [isManageDialogOpen, setIsManageDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchAllData = () => {
    setAccounts(getCreditAccounts());
    setUpiTransactions(getUpiTransactions());
  };

  useEffect(() => {
    fetchAllData();
    const refetchCredit = () => setAccounts(getCreditAccounts());
    const refetchUpi = () => setUpiTransactions(getUpiTransactions());
    
    window.addEventListener('credit-update', refetchCredit);
    window.addEventListener('upi-transaction-made', refetchUpi);
    
    return () => {
      window.removeEventListener('credit-update', refetchCredit);
      window.removeEventListener('upi-transaction-made', refetchUpi);
    };
  }, []);
  
  const filteredAccounts = accounts.filter(account =>
    account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.mobile.includes(searchTerm)
  );
  
  const pendingUpiTransactions = upiTransactions.filter(t => t.status === 'pending');
  const completedUpiTransactions = upiTransactions.filter(t => t.status !== 'pending');


  const openWhatsApp = (mobile: string) => {
    const whatsappUrl = `https://wa.me/91${mobile}?text=${encodeURIComponent('Gentle reminder: Your credit payment is due. / विनम्र अनुस्मारक: आपका क्रेडिट भुगतान देय है।')}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleManageClick = (account: CreditAccount) => {
    setSelectedAccount(account);
    setIsManageDialogOpen(true);
  };
  
  const handleAccountUpdate = () => {
    fetchAllData();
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
        fetchAllData();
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

  const handleUpiConfirmation = (transactionId: string, status: 'received' | 'not_received') => {
    const success = updateUpiTransactionStatus(transactionId, status);
    if (success) {
        toast({
            title: `Payment ${status === 'received' ? 'Confirmed' : 'Rejected'}`,
            description: `The transaction has been updated.`
        });
        fetchAllData();
    } else {
         toast({
            variant: 'destructive',
            title: 'Update Failed',
            description: `Could not update the transaction.`
        });
    }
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
          <div className="space-y-6">
            <Card>
                <CardHeader>
                <CardTitle>Pending UPI Payments / लंबित UPI भुगतान</CardTitle>
                </CardHeader>
                <CardContent>
                {pendingUpiTransactions.length > 0 ? (
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>User / उपयोगकर्ता</TableHead>
                        <TableHead>Mobile / मोबाइल</TableHead>
                        <TableHead>Amount / राशि</TableHead>
                        <TableHead>Date / दिनांक</TableHead>
                        <TableHead className="text-right">Actions / क्रियाएँ</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pendingUpiTransactions.map((txn) => (
                        <TableRow key={txn.id}>
                            <TableCell>{txn.userName}</TableCell>
                            <TableCell>{txn.userMobile}</TableCell>
                            <TableCell>₹{txn.amount.toFixed(2)}</TableCell>
                            <TableCell>{format(new Date(txn.timestamp), 'PPpp')}</TableCell>
                            <TableCell className="text-right space-x-2">
                                <Button size="sm" onClick={() => handleUpiConfirmation(txn.id, 'received')}>
                                    <CheckCircle className="mr-2 h-4 w-4" /> Confirm
                                </Button>
                                <Button size="sm" variant="destructive" onClick={() => handleUpiConfirmation(txn.id, 'not_received')}>
                                    <XCircle className="mr-2 h-4 w-4" /> Reject
                                </Button>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                ) : (
                    <p className="text-muted-foreground">No pending UPI transactions. / कोई लंबित UPI लेनदेन नहीं है।</p>
                )}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                <CardTitle>Completed UPI Transactions / पूर्ण UPI लेनदेन</CardTitle>
                </CardHeader>
                <CardContent>
                {completedUpiTransactions.length > 0 ? (
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>User / उपयोगकर्ता</TableHead>
                        <TableHead>Amount / राशि</TableHead>
                        <TableHead>Status / स्थिति</TableHead>
                        <TableHead>Date / दिनांक</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {completedUpiTransactions.map((txn) => (
                        <TableRow key={txn.id}>
                            <TableCell>{txn.userName}</TableCell>
                            <TableCell>₹{txn.amount.toFixed(2)}</TableCell>
                            <TableCell>
                                <Badge variant={txn.status === 'received' ? 'secondary' : 'destructive'}>
                                {txn.status}
                                </Badge>
                            </TableCell>
                            <TableCell>{format(new Date(txn.timestamp), 'PPpp')}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                ) : (
                    <p className="text-muted-foreground">No completed UPI transactions yet. / अभी तक कोई पूर्ण UPI लेनदेन नहीं हुआ है।</p>
                )}
                </CardContent>
            </Card>
          </div>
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
