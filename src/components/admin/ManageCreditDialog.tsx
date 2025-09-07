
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
import { updateCreditAccount } from '@/lib/products';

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

  useEffect(() => {
    setBalance(account.balance);
    setLimit(account.limit);
  }, [account]);

  const handleSave = () => {
    const updatedAccount = {
      ...account,
      balance: Number(balance),
      limit: Number(limit),
    };
    
    const success = updateCreditAccount(updatedAccount);

    if (success) {
      toast({
        title: 'Account Updated',
        description: `${account.name}'s credit account has been updated successfully.`,
      });
      onAccountUpdate();
      onOpenChange(false);
    } else {
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Could not update the credit account.',
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Manage Credit for {account.name}</DialogTitle>
          <DialogDescription>
            Adjust the credit balance and limit for this user.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="balance" className="text-right">
              Balance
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
              Limit
            </Label>
            <Input
              id="limit"
              type="number"
              value={limit}
              onChange={(e) => setLimit(parseFloat(e.target.value))}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
