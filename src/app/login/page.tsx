'use client';

import { useState } from 'react';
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
import { findUserByCredentials } from '@/lib/products';
import { Loader2 } from 'lucide-react';

const loginSchema = z.object({
  mobile: z.string().regex(/^\d{10}$/, 'Please enter a valid 10-digit mobile number.'),
  pin: z.string().regex(/^\d{6}$/, 'PIN must be 6 digits.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      mobile: '',
      pin: '',
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    setIsLoading(true);
    const user = findUserByCredentials(data.mobile, data.pin);

    if (user) {
      sessionStorage.setItem('currentUser', JSON.stringify(user));
      toast({
        title: 'Login Successful / लॉगिन सफल',
        description: `Welcome back, ${user.name}! / वापस स्वागत है, ${user.name}!`,
      });
      // In a real app, you would set a session cookie here
      router.push('/');
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Failed / लॉगिन विफल',
        description: 'Invalid mobile number or PIN. Please try again. / अमान्य मोबाइल नंबर या पिन। कृपया पुनः प्रयास करें।',
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="text-2xl">Login / लॉग इन करें</CardTitle>
              <CardDescription>
                Enter your mobile number and PIN to access your account. / अपने खाते तक पहुंचने के लिए अपना मोबाइल नंबर और पिन दर्ज करें।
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
               <div className="text-center text-sm text-muted-foreground">
                <Link href="/admin/login" className="underline">
                  Admin Login / व्यवस्थापक लॉग इन करें
                </Link>
              </div>
              <div className="text-center text-sm">
                Don't have an account? / खाता नहीं है?{' '}
                <Link href="/register" className="underline">
                  Register / रजिस्टर करें
                </Link>
              </div>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
