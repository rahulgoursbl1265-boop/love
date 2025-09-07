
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
import { DollarSign, Users, CreditCard, ShoppingBag } from 'lucide-react';
import { getCreditAccounts, getProducts, getOrders } from '@/lib/products';
import type { CreditAccount, Product, Order } from '@/types';

export default function AdminDashboard() {
  const [accounts, setAccounts] = useState<CreditAccount[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Fetch data on the client side since it relies on localStorage
    setAccounts(getCreditAccounts());
    setProducts(getProducts());
    setOrders(getOrders());
  }, []);

  const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);
  const totalUsers = accounts.length;
  const totalProductsInStock = products.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard / डैशबोर्ड</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue / कुल राजस्व</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">{orders.length} completed sales / {orders.length} बिक्री पूरी हुई</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users / सक्रिय उपयोगकर्ता</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
            <p className="text-xs text-muted-foreground">{totalUsers} users registered</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Credit Accounts / क्रेडिट खाते</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
             <p className="text-xs text-muted-foreground">{totalUsers} credit accounts</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Products in Stock / स्टॉक में उत्पाद</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProductsInStock}</div>
            <p className="text-xs text-muted-foreground">{products.length} unique products</p>
          </CardContent>
        </Card>
      </div>
       <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Registered Users / पंजीकृत उपयोगकर्ता</CardTitle>
          </CardHeader>
          <CardContent>
            {accounts.length > 0 ? (
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Name / नाम</TableHead>
                        <TableHead>Mobile / मोबाइल</TableHead>
                        <TableHead>Credit Balance / क्रेडिट शेष</TableHead>
                        <TableHead>Credit Limit / क्रेडिट सीमा</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {accounts.map((account) => (
                        <TableRow key={account.id}>
                            <TableCell className="font-medium">{account.name}</TableCell>
                            <TableCell>{account.mobile}</TableCell>
                            <TableCell>₹{account.balance.toFixed(2)}</TableCell>
                            <TableCell>₹{account.limit.toFixed(2)}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            ) : (
                 <p className="text-muted-foreground">No registered users yet. / अभी तक कोई पंजीकृत उपयोगकर्ता नहीं है।</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
