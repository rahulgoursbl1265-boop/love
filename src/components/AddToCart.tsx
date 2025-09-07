"use client";

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Minus, ShoppingBag } from 'lucide-react';

export default function AddToCart({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setQuantity(q => Math.max(1, q - 1))}
          className="h-10 w-10 rounded-r-none"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <Input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          className="h-10 w-16 text-center rounded-none border-l-0 border-r-0 focus-visible:ring-0"
        />
        <Button
          variant="outline"
          size="icon"
          onClick={() => setQuantity(q => q + 1)}
          className="h-10 w-10 rounded-l-none"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <Button size="lg" onClick={handleAddToCart} className="flex-1">
        <ShoppingBag className="mr-2 h-5 w-5" /> Add to Cart / कार्ट में डालें
      </Button>
    </div>
  );
}
