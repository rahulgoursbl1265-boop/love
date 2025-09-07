
'use client';

import { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '@/lib/products';
import type { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Image from 'next/image';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'


export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const handleDelete = (productId: string) => {
    const success = deleteProduct(productId);
    if (success) {
      setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
      toast({
        title: 'Product Deleted / उत्पाद हटा दिया गया',
        description: 'The product has been successfully removed from the inventory. / उत्पाद को इन्वेंट्री से सफलतापूर्वक हटा दिया गया है।',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error / त्रुटि',
        description: 'Failed to delete the product. / उत्पाद को हटाने में विफल।',
      });
    }
  };

  const renderProductTable = (productList: Product[]) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="hidden w-[100px] sm:table-cell">
            <span className="sr-only">Image / छवि</span>
          </TableHead>
          <TableHead>Name / नाम</TableHead>
          <TableHead>Category / श्रेणी</TableHead>
          <TableHead>Stock / स्टॉक</TableHead>
          <TableHead className="hidden md:table-cell">Price / कीमत</TableHead>
          <TableHead>
            <span className="sr-only">Actions / क्रियाएँ</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {productList.map((product) => (
          <TableRow key={product.id}>
            <TableCell className="hidden sm:table-cell">
              <Image
                alt={product.name}
                className="aspect-square rounded-md object-cover"
                height="64"
                src={product.images[0]}
                width="64"
              />
            </TableCell>
            <TableCell className="font-medium">{product.name}</TableCell>
            <TableCell>
              <Badge variant="outline">{product.category}</Badge>
            </TableCell>
            <TableCell>
              <Badge variant={product.quantity > 0 ? 'secondary' : 'destructive'}>
                {product.quantity > 0 ? `${product.quantity} in stock` : 'Out of Stock'}
              </Badge>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              ₹{product.price.toFixed(2)}
            </TableCell>
            <TableCell>
              <AlertDialog>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions / क्रियाएँ</DropdownMenuLabel>
                    <DropdownMenuItem asChild>
                      <Link href={`/admin/inventory/edit/${product.id}`}>Edit / संपादित करें</Link>
                    </DropdownMenuItem>
                    <AlertDialogTrigger asChild>
                       <DropdownMenuItem className="text-destructive" onSelect={(e) => e.preventDefault()}>
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete / हटाएं
                      </DropdownMenuItem>
                    </AlertDialogTrigger>
                  </DropdownMenuContent>
                </DropdownMenu>
                 <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure? / क्या आप पूरी तरह निश्चित हैं?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the product from your inventory. / यह क्रिया पूर्ववत नहीं की जा सकती। यह उत्पाद को आपकी इन्वेंट्री से स्थायी रूप से हटा देगा।
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel / रद्द करें</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(product.id)}>Continue / जारी रखें</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
              </AlertDialog>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  const inStockProducts = products.filter(p => p.quantity > 0);
  const outOfStockProducts = products.filter(p => p.quantity === 0);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Inventory / इन्वेंटरी</CardTitle>
        <Button asChild>
          <Link href="/admin/inventory/add">Add Product / उत्पाद जोड़ें</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All ({products.length})</TabsTrigger>
            <TabsTrigger value="in-stock">In Stock ({inStockProducts.length})</TabsTrigger>
            <TabsTrigger value="out-of-stock">Out of Stock ({outOfStockProducts.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            {renderProductTable(products)}
          </TabsContent>
          <TabsContent value="in-stock">
            {renderProductTable(inStockProducts)}
          </TabsContent>
          <TabsContent value="out-of-stock">
            {renderProductTable(outOfStockProducts)}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
