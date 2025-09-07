'use client';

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
import { addCreditAccount, isUserRegistered } from '@/lib/products';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

const registerSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters.'),
    mobile: z.string().regex(/^\d{10}$/, 'Please enter a valid 10-digit mobile number.'),
    pin: z.string().regex(/^\d{6}$/, 'PIN must be 6 digits.'),
    confirmPin: z.string().regex(/^\d{6}$/, 'PIN must be 6 digits.'),
  })
  .refine((data) => data.pin === data.confirmPin, {
    message: "PINs don't match",
    path: ['confirmPin'],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      mobile: '',
      pin: '',
      confirmPin: '',
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    setIsLoading(true);

    if (isUserRegistered(data.mobile)) {
        toast({
            variant: 'destructive',
            title: 'User Already Exists / उपयोगकर्ता पहले से मौजूद है',
            description: 'This mobile number is already registered. Please log in. / यह मोबाइल नंबर पहले से पंजीकृत है। कृपया लॉग इन करें।',
        });
        setIsLoading(false);
        return;
    }

    addCreditAccount({
      name: data.name,
      mobile: data.mobile,
      pin: data.pin,
    });

    toast({
      title: 'Registration Successful! / पंजीकरण सफल!',
      description: 'Your account has been created. Please log in. / आपका खाता बन गया है। कृपया लॉग इन करें।',
    });

    router.push('/login');
    setIsLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="text-2xl">Register / रजिस्टर करें</CardTitle>
              <CardDescription>Create your account to get started. / आरंभ करने के लिए अपना खाता बनाएं।</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name / नाम</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
              <FormField
                control={form.control}
                name="confirmPin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm PIN / पिन की पुष्टि करें</FormLabel>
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
                Register / रजिस्टर करें
              </Button>
              <div className="text-center text-sm">
                Already have an account? / पहले से ही एक खाता है?{' '}
                <Link href="/login" className="underline">
                  Login / लॉग इन करें
                </Link>
              </div>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
