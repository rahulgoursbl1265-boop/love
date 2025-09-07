
'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasOffer = product.originalPrice && product.originalPrice > product.price;
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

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
          <Badge variant="destructive" className="absolute top-2 right-2">Sale</Badge>
        )}
      </CardHeader>
      <CardContent className="p-3 flex-grow">
        <Link href={`/product/${product.id}`} className="block">
          <CardTitle className="text-base font-medium leading-tight hover:text-primary transition-colors line-clamp-2">{product.name}</CardTitle>
        </Link>
      </CardContent>
      <CardFooter className="p-3 pt-0 flex flex-col items-start gap-2">
        <div className="flex justify-between items-baseline w-full">
            <div className="flex items-baseline gap-2">
                <p className="text-lg font-bold text-primary">₹{product.price.toFixed(2)}</p>
                {hasOffer && (
                    <p className="text-sm text-muted-foreground line-through">₹{product.originalPrice?.toFixed(2)}</p>
                )}
            </div>
            <Badge variant="secondary" className="text-xs truncate">{product.category}</Badge>
        </div>
        <Button size="sm" className="w-full" onClick={handleAddToCart}>
            <ShoppingBag className="mr-2 h-4 w-4" /> Buy / खरीदें
        </Button>
      </CardFooter>
    </Card>
  );
}
