
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { findUserByCredentials, getCreditAccounts, addCreditAccount } from '@/lib/products';

const loginSchema = z.object({
  mobile: z.string().regex(/^\d{10}$/, 'Please enter a valid 10-digit mobile number.'),
  pin: z.string().regex(/^\d{6}$/, 'PIN must be 6 digits.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const ADMIN_MOBILE = '8223801265';
const ADMIN_PIN = '126580';

export default function AdminLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Ensure admin user exists in the database
    const accounts = getCreditAccounts();
    const adminUser = accounts.find(acc => acc.mobile === ADMIN_MOBILE);
    if (!adminUser) {
        addCreditAccount({
            name: 'Admin',
            mobile: ADMIN_MOBILE,
            pin: ADMIN_PIN,
        });
    }
  }, []);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      mobile: '',
      pin: '',
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    setIsLoading(true);

    if (data.mobile === ADMIN_MOBILE && data.pin === ADMIN_PIN) {
       sessionStorage.setItem('isAdminLoggedIn', 'true');
       toast({
        title: 'Admin Login Successful / व्यवस्थापक लॉगिन सफल',
        description: 'Welcome to the admin panel. / व्यवस्थापक पैनल में आपका स्वागत है।',
      });
      router.push('/admin');
    } else {
      const user = findUserByCredentials(data.mobile, data.pin);
      if (user) {
         toast({
            variant: 'destructive',
            title: 'Access Denied / प्रवेश वर्जित',
            description: 'This is a regular user account. Please use admin credentials. / यह एक नियमित उपयोगकर्ता खाता है। कृपया व्यवस्थापक क्रेडेंशियल का उपयोग करें।',
        });
      } else {
        toast({
            variant: 'destructive',
            title: 'Login Failed / लॉगिन विफल',
            description: 'Invalid mobile number or PIN. Please try again. / अमान्य मोबाइल नंबर या पिन। कृपया पुनः प्रयास करें।',
        });
      }
    }
    setIsLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="text-2xl">Admin Login / व्यवस्थापक लॉग इन करें</CardTitle>
              <CardDescription>
                Enter your credentials to access the admin panel. / व्यवस्थापक पैनल तक पहुंचने के लिए अपनी क्रेडेंशियल दर्ज करें।
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <FormField
                control={form.control}
                name="mobile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mobile Number / मोबाइल नंबर</FormLabel>
                    <FormControl>
                      <Input placeholder="9876543210" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="pin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>6-Digit PIN / 6-अंकीय पिन</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="******" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Login / लॉग इन करें
              </Button>
               <div className="text-center text-sm">
                Not an admin? / व्यवस्थापक नहीं हैं?{' '}
                <Link href="/login" className="underline">
                  Customer Login / ग्राहक लॉगिन
                </Link>
              </div>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}

