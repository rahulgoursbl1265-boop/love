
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
  timestamp: string;
}

export default function CreditRequestNotifier() {
  const { toast } = useToast();
  const [requests, setRequests] = useState<CreditRequest[]>([]);
  const [currentRequest, setCurrentRequest] = useState<CreditRequest | null>(null);

  const processRequests = () => {
    const storedRequests: CreditRequest[] = JSON.parse(localStorage.getItem('newCreditRequests') || '[]');
    setRequests(storedRequests);

    if (storedRequests.length > 0 && !currentRequest) {
      setCurrentRequest(storedRequests[0]);
    }
  };

  useEffect(() => {
    // Initial check
    processRequests();

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'newCreditRequests') {
        processRequests();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    // Also add a listener for the custom event from the checkout page
    window.addEventListener('credit-request-made', processRequests);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('credit-request-made', processRequests);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRequest]);


  const handleResponse = (accepted: boolean) => {
    if (!currentRequest) return;

    if (accepted) {
      const success = updateCreditAccountBalance(currentRequest.userId, currentRequest.amount);
      
      if (success) {
        toast({
          title: 'Credit Approved / क्रेडिट स्वीकृत',
          description: `Credited ₹${currentRequest.amount.toFixed(2)} to ${currentRequest.userName}'s account. / ${currentRequest.userName} के खाते में ₹${currentRequest.amount.toFixed(2)} जमा किए गए।`,
        });
        window.dispatchEvent(new Event('credit-update'));
      } else {
         toast({
          variant: 'destructive',
          title: 'Approval Failed / अनुमोदन विफल',
          description: `Could not find credit account for ${currentRequest.userName}. / ${currentRequest.userName} के लिए क्रेडिट खाता नहीं मिल सका।`,
        });
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Credit Rejected / क्रेडिट अस्वीकृत',
        description: `Credit request for ${currentRequest.userName} was rejected. / ${currentRequest.userName} के लिए क्रेडिट अनुरोध अस्वीकार कर दिया गया था।`,
      });
    }

    const remainingRequests = requests.filter(r => r.id !== currentRequest.id);
    localStorage.setItem('newCreditRequests', JSON.stringify(remainingRequests));
    
    // Immediately move to the next request if there is one
    if (remainingRequests.length > 0) {
      setRequests(remainingRequests);
      setCurrentRequest(remainingRequests[0]);
    } else {
      setRequests([]);
      setCurrentRequest(null);
    }
  };
  
  const hasPendingRequests = requests.length > 0;

  return (
    <>
      <AlertDialog open={!!currentRequest} onOpenChange={(isOpen) => {
        if (!isOpen && currentRequest) {
            // This case handles closing the dialog without action, treat as reject.
            handleResponse(false);
        }
      }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>New Credit Request / नया क्रेडिट अनुरोध</AlertDialogTitle>
            <AlertDialogDescription>
              User{' '}
              <span className="font-semibold text-primary">{currentRequest?.userName}</span>
              {' '}is requesting a credit purchase of{' '}
              <span className="font-semibold text-primary">₹{currentRequest?.amount.toFixed(2)}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button variant="outline" onClick={() => handleResponse(false)}>Reject / अस्वीकार</Button>
            <Button onClick={() => handleResponse(true)}>Accept / स्वीकार</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      <div className="relative">
         <CreditCard className="h-5 w-5 text-muted-foreground" />
         {hasPendingRequests && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">
                {requests.length}
            </span>
         )}
      </div>
    </>
  );
}
