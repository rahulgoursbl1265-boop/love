
'use client';

import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import type { CreditAccount } from '@/types';
import UpiQrCode from '@/components/UpiQrCode';
import { addUpiTransaction, addOrder } from '@/lib/products';

const checkoutSchema = z.object({
  paymentMethod: z.enum(['cod', 'upi', 'credit'], {
    required_error: 'You need to select a payment method.',
  }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<CreditAccount | null>(null);

  useEffect(() => {
    const user = sessionStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = (data: CheckoutFormValues) => {
    const orderId = `order_${new Date().getTime()}`;

    if (data.paymentMethod === 'credit' || data.paymentMethod === 'upi') {
      if (!currentUser) {
        toast({
          variant: 'destructive',
          title: 'Not Logged In / लॉग इन नहीं है',
          description: 'You must be logged in to use this payment method. / इस भुगतान विधि का उपयोग करने के लिए आपको लॉग इन होना चाहिए।',
        });
        router.push('/login');
        return;
      }
    }

    if (data.paymentMethod === 'credit') {
      const creditRequest = {
        id: Date.now(),
        userId: currentUser!.id,
        userName: currentUser!.name,
        amount: cartTotal,
        timestamp: new Date().toISOString(),
      };
      const existingRequests = JSON.parse(localStorage.getItem('newCreditRequests') || '[]');
      localStorage.setItem('newCreditRequests', JSON.stringify([...existingRequests, creditRequest]));
      window.dispatchEvent(new CustomEvent('credit-request-made'));
      toast({
        title: 'Credit Request Submitted / क्रेडिट अनुरोध सबमिट किया गया',
        description: 'Your request is pending admin approval. / आपका अनुरोध व्यवस्थापक अनुमोदन के लिए लंबित है।',
      });
    } else if (data.paymentMethod === 'upi') {
        addUpiTransaction({
            id: orderId,
            userId: currentUser!.id,
            userName: currentUser!.name,
            userMobile: currentUser!.mobile,
            amount: cartTotal,
            timestamp: new Date().toISOString(),
        });
        window.dispatchEvent(new Event('upi-transaction-made'));
         toast({
            title: 'Order Pending Confirmation',
            description: 'Your order is placed. Please complete the payment. The admin will confirm it shortly.',
        });
    } else { // COD
      addOrder({
        id: orderId,
        userId: currentUser?.id || 'guest',
        userName: currentUser?.name || 'Guest',
        amount: cartTotal,
        paymentMethod: 'cod',
        timestamp: new Date().toISOString(),
      });

      const newOrder = {
        id: orderId,
        message: `New order received for ₹${cartTotal.toFixed(2)} / ₹${cartTotal.toFixed(2)} के लिए नया ऑर्डर प्राप्त हुआ`,
        timestamp: new Date().toISOString(),
        items: cartItems.map((item) => ({ name: item.product.name, quantity: item.quantity })),
      };
      const existingOrders = JSON.parse(localStorage.getItem('newOrderAlerts') || '[]');
      localStorage.setItem('newOrderAlerts', JSON.stringify([...existingOrders, newOrder]));
      window.dispatchEvent(new Event('storage'));
      toast({
        title: 'Order Placed! / आदेश दिया!',
        description: 'Thank you for your purchase. / आपकी खरीद के लिए धन्यवाद।',
      });
    }

    clearCart();
    router.push('/');
  };

  const paymentMethod = form.watch('paymentMethod');

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Your cart is empty. / आपकी कार्ट खाली है।</h1>
        <p className="mt-2 text-muted-foreground">Add items to your cart to proceed to checkout. / चेकआउट के लिए आगे बढ़ने के लिए अपनी कार्ट में आइटम जोड़ें।</p>
        <Button asChild className="mt-6">
          <Link href="/">Return to Shopping / खरीदारी पर लौटें</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 font-headline">Checkout / चेकआउट</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Payment Method / भुगतान विधि</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="paymentMethod"
                  render={({ field }) => (
                    <FormItem className="space-y-4">
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-2"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                              <RadioGroupItem value="cod" />
                            </FormControl>
                            <FormLabel className="font-normal">Cash on Delivery / डिलवरी पर नकदी</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                              <RadioGroupItem value="upi" />
                            </FormControl>
                            <FormLabel className="font-normal">UPI</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                              <RadioGroupItem value="credit" />
                            </FormControl>
                            <FormLabel className="font-normal">Credit Account / क्रेडिट खाता</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {paymentMethod === 'upi' && (
                  <div className="mt-6">
                    <UpiQrCode
                      upiId="Q851938713@ybl"
                      amount={cartTotal}
                      payeeName="Raja Kirana Store"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary / ऑर्डर सारांश</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-start text-sm">
                    <span className="font-medium pr-2">
                      {item.product.name} x {item.quantity}
                    </span>
                    <span className="text-right">₹{(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total / कुल</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" size="lg" className="w-full">
                  Place Order / ऑर्डर दें
                </Button>
              </CardFooter>
            </Card>
          </div>
        </form>
      </Form>
    </div>
  );
}
