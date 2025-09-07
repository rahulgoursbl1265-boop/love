
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { CreditAccount } from '@/types';
import { updateCreditAccount, getOrders } from '@/lib/products';
import { Separator } from '../ui/separator';
import { stringify } from 'csv-stringify/sync';
import { Download } from 'lucide-react';

interface ManageCreditDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  account: CreditAccount;
  onAccountUpdate: () => void;
}

export default function ManageCreditDialog({
  isOpen,
  onOpenChange,
  account,
  onAccountUpdate,
}: ManageCreditDialogProps) {
  const { toast } = useToast();
  const [balance, setBalance] = useState(account.balance);
  const [limit, setLimit] = useState(account.limit);
  const [currentAccount, setCurrentAccount] = useState(account);

  useEffect(() => {
    setBalance(account.balance);
    setLimit(account.limit);
    setCurrentAccount(account);
  }, [account]);

  const handleSave = () => {
    const updatedAccount = {
      ...currentAccount,
      balance: Number(balance),
      limit: Number(limit),
    };
    
    const success = updateCreditAccount(updatedAccount);

    if (success) {
      toast({
        title: 'Account Updated / खाता अपडेट किया गया',
        description: `${account.name}'s credit account has been updated successfully. / ${account.name} का क्रेडिट खाता सफलतापूर्वक अपडेट कर दिया गया है।`,
      });
      onAccountUpdate();
      onOpenChange(false);
    } else {
      toast({
        variant: 'destructive',
        title: 'Update Failed / अपडेट विफल',
        description: 'Could not update the credit account. / क्रेडिट खाता अपडेट नहीं हो सका।',
      });
    }
  };

  const handleResetPin = () => {
    const newPin = Math.floor(100000 + Math.random() * 900000).toString();
    const updatedAccount = {
        ...currentAccount,
        pin: newPin,
    };
    const success = updateCreditAccount(updatedAccount);
    if(success) {
        setCurrentAccount(updatedAccount);
        toast({
            title: 'PIN Reset Successfully! / पिन सफलतापूर्वक रीसेट हो गया!',
            description: `New PIN for ${account.name} is ${newPin}. / ${account.name} के लिए नया पिन ${newPin} है।`,
            duration: 10000,
        });
        onAccountUpdate();
    } else {
         toast({
            variant: 'destructive',
            title: 'PIN Reset Failed / पिन रीसेट विफल',
            description: 'Could not reset the PIN for the account. / खाते के लिए पिन रीसेट नहीं किया जा सका।',
        });
    }
  };
  
  const handleDownloadReport = () => {
    const orders = getOrders();
    const userCreditOrders = orders.filter(order => order.userId === account.id && order.paymentMethod === 'credit');

    const reportData = [
      ['User Name', account.name],
      ['Mobile', account.mobile],
      ['Current Balance', `₹${account.balance.toFixed(2)}`],
      ['Credit Limit', `₹${account.limit.toFixed(2)}`],
      [],
      ['Credit Transaction History'],
      ['Date', 'Order ID', 'Amount']
    ];

    userCreditOrders.forEach(order => {
        reportData.push([
            new Date(order.timestamp).toLocaleString(),
            order.id,
            `₹${order.amount.toFixed(2)}`
        ]);
    });

    const csvContent = stringify(reportData);
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${account.name.replace(/\s+/g, '_')}_Credit_Report.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
        title: 'Report Downloaded',
        description: `Credit report for ${account.name} has been downloaded.`
    });
  };


  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Manage Credit for {account.name} / {account.name} के लिए क्रेडिट प्रबंधित करें</DialogTitle>
          <DialogDescription>
            Adjust the credit balance and limit for this user. / इस उपयोगकर्ता के लिए क्रेडिट शेष और सीमा समायोजित करें।
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="balance" className="text-right">
              Balance / शेष
            </Label>
            <Input
              id="balance"
              type="number"
              value={balance}
              onChange={(e) => setBalance(parseFloat(e.target.value))}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="limit" className="text-right">
              Limit / सीमा
            </Label>
            <Input
              id="limit"
              type="number"
              value={limit}
              onChange={(e) => setLimit(parseFloat(e.target.value))}
              className="col-span-3"
            />
          </div>
           <Separator className="my-2" />
             <div>
                 <Label>Reporting / रिपोर्टिंग</Label>
                 <div className='flex justify-between items-center mt-2'>
                    <p className='text-sm text-muted-foreground'>Download the user's credit history. / उपयोगकर्ता का क्रेडिट इतिहास डाउनलोड करें।</p>
                    <Button variant="secondary" onClick={handleDownloadReport}>
                        <Download className="mr-2 h-4 w-4" /> Download Report / रिपोर्ट डाउनलोड करें
                    </Button>
                 </div>
            </div>
           <Separator className="my-2" />
            <div>
                 <Label>Security / सुरक्षा</Label>
                 <div className='flex justify-between items-center mt-2'>
                    <p className='text-sm text-muted-foreground'>Reset the user's 6-digit login PIN. / उपयोगकर्ता का 6-अंकीय लॉगिन पिन रीसेट करें।</p>
                    <Button variant="destructive" onClick={handleResetPin}>Reset PIN / पिन रीसेट करें</Button>
                 </div>
            </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel / रद्द करें
          </Button>
          <Button onClick={handleSave}>Save Changes / परिवर्तन सहेजें</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
