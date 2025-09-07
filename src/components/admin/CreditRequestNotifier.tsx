'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { CreditCard } from 'lucide-react';
import { updateCreditAccountBalance } from '@/lib/products';

interface CreditRequest {
  id: number;
  userId: string;
  userName: string;
  amount: number;
}

export default function CreditRequestNotifier() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [currentRequest, setCurrentRequest] = useState<CreditRequest | null>(null);

  const handleStorageChange = () => {
    const requests: CreditRequest[] = JSON.parse(localStorage.getItem('newCreditRequests') || '[]');
    if (requests.length > 0) {
      // Show one request at a time
      const lastRequestId = sessionStorage.getItem('lastCreditRequestId');
      const nextRequest = requests.find(r => String(r.id) !== lastRequestId);

      if (nextRequest && !open) {
        setCurrentRequest(nextRequest);
        setOpen(true);
      }
    }
  };

  useEffect(() => {
    window.addEventListener('storage', handleStorageChange);
    handleStorageChange(); // Check on initial mount

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleResponse = (accepted: boolean) => {
    if (!currentRequest) return;

    if (accepted) {
      // Update credit balance
      const success = updateCreditAccountBalance(currentRequest.userId, currentRequest.amount);
      
      if (success) {
        toast({
          title: 'Credit Approved',
          description: `Credited $${currentRequest.amount.toFixed(2)} to ${currentRequest.userName}'s account.`,
        });
        // Dispatch event to notify other components (like payments page)
        window.dispatchEvent(new Event('credit-update'));
      } else {
         toast({
          variant: 'destructive',
          title: 'Approval Failed',
          description: `Could not find credit account for ${currentRequest.userName}.`,
        });
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Credit Rejected',
        description: `Credit request for ${currentRequest.userName} was rejected.`,
      });
    }

    // Mark this request as handled
    const requests: CreditRequest[] = JSON.parse(localStorage.getItem('newCreditRequests') || '[]');
    const remainingRequests = requests.filter(r => r.id !== currentRequest.id);
    localStorage.setItem('newCreditRequests', JSON.stringify(remainingRequests));
    sessionStorage.setItem('lastCreditRequestId', String(currentRequest.id));
    
    setOpen(false);
    setCurrentRequest(null);
  };

  return (
    <>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>New Credit Request</AlertDialogTitle>
            <AlertDialogDescription>
              User{' '}
              <span className="font-semibold text-primary">{currentRequest?.userName}</span>
              {' '}is requesting a credit purchase of{' '}
              <span className="font-semibold text-primary">${currentRequest?.amount.toFixed(2)}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => handleResponse(false)}>Reject</AlertDialogCancel>
            <AlertDialogAction onClick={() => handleResponse(true)}>Accept</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      <div className="relative">
         <CreditCard className="h-5 w-5 text-muted-foreground" />
      </div>
    </>
  );
}
