
'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Skeleton } from './ui/skeleton';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasOffer = product.originalPrice && product.originalPrice > product.price;
  const { addToCart } = useCart();
  const isPlaceholder = product.id.startsWith('placeholder-');

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if(isPlaceholder) return;
    addToCart(product, 1);
  };
  
  if (isPlaceholder) {
    return (
        <Card className="flex flex-col h-full overflow-hidden">
            <CardHeader className="p-0 relative">
                <div className="aspect-square relative overflow-hidden">
                   <Skeleton className="w-full h-full" />
                </div>
            </CardHeader>
             <CardContent className="p-2 flex-grow">
                 <Skeleton className="h-4 w-4/5 mb-1" />
                 <Skeleton className="h-4 w-3/5" />
            </CardContent>
            <CardFooter className="p-2 pt-0 flex flex-col items-start gap-2">
                 <Skeleton className="h-6 w-1/2 mb-2" />
                 <Skeleton className="h-8 w-full" />
            </CardFooter>
        </Card>
    )
  }

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
      <CardHeader className="p-0 relative">
        <Link href={`/product/${product.id}`} className="block">
          <div className="aspect-square relative overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={`${product.category} product`}
            />
          </div>
        </Link>
        {hasOffer && (
          <Badge variant="destructive" className="absolute top-1 right-1 text-xs px-1.5 py-0.5">Sale</Badge>
        )}
      </CardHeader>
      <CardContent className="p-2 flex-grow">
        <Link href={`/product/${product.id}`} className="block">
          <CardTitle className="text-sm font-medium leading-tight hover:text-primary transition-colors line-clamp-2">{product.name}</CardTitle>
        </Link>
      </CardContent>
      <CardFooter className="p-2 pt-0 flex flex-col items-start gap-2">
        <div className="flex justify-between items-baseline w-full">
            <div className="flex items-baseline gap-1">
                <p className="text-base font-bold text-primary">₹{product.price.toFixed(2)}</p>
                {hasOffer && (
                    <p className="text-xs text-muted-foreground line-through">₹{product.originalPrice?.toFixed(2)}</p>
                )}
            </div>
        </div>
        <Button size="sm" className="w-full h-8 text-xs" onClick={handleAddToCart}>
            <ShoppingBag className="mr-1.5 h-3.5 w-3.5" /> Buy / खरीदें
        </Button>
      </CardFooter>
    </Card>
  );
}
