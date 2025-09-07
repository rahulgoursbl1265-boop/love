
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
import type { UpiTransaction } from '@/types';
import { getUpiTransactions, updateUpiTransactionStatus } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';


export default function PaymentsPage() {
  const { toast } = useToast();
  const [upiTransactions, setUpiTransactions] = useState<UpiTransaction[]>([]);

  const fetchAllData = () => {
    setUpiTransactions(getUpiTransactions());
  };

  useEffect(() => {
    fetchAllData();
    const refetchUpi = () => setUpiTransactions(getUpiTransactions());
    
    window.addEventListener('upi-transaction-made', refetchUpi);
    
    return () => {
      window.removeEventListener('upi-transaction-made', refetchUpi);
    };
  }, []);
  
  const pendingUpiTransactions = upiTransactions.filter(t => t.status === 'pending');
  const completedUpiTransactions = upiTransactions.filter(t => t.status !== 'pending');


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
    <div className="space-y-6">
        <h1 className="text-3xl font-bold">UPI Payments / UPI भुगतान</h1>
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
  );
}
