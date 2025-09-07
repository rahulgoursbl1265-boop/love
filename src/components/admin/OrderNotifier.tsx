'use client';

import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { BellRing } from 'lucide-react';

export default function OrderNotifier() {
  const { toast } = useToast();

  useEffect(() => {
    const handleStorageChange = () => {
      const alerts = JSON.parse(localStorage.getItem('newOrderAlerts') || '[]');
      if (alerts.length > 0) {
        const lastOrder = alerts[alerts.length - 1];

        // Check if we've already shown this notification
        const lastNotifiedId = sessionStorage.getItem('lastNotifiedOrderId');
        if (String(lastOrder.id) !== lastNotifiedId) {
          toast({
            title: 'New Order Received! / नया आदेश प्राप्त हुआ!',
            description: lastOrder.message,
          });
          // Store the ID of the last notified order in session storage
          // to prevent re-notifying on page reload.
          sessionStorage.setItem('lastNotifiedOrderId', String(lastOrder.id));
        }
      }
    };

    // Listen for changes from other tabs
    window.addEventListener('storage', handleStorageChange);
    
    // Also check on initial mount
    handleStorageChange();

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [toast]);

  // This component doesn't render anything itself, it just shows toasts.
  // We can return a small icon or nothing.
  return (
    <div className="relative">
      <BellRing className="h-5 w-5 text-muted-foreground" />
    </div>
  );
}
