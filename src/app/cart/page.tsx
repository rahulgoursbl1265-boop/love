"use client";

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <ShoppingBag className="mx-auto h-24 w-24 text-muted-foreground" />
        <h1 className="mt-4 text-3xl font-bold tracking-tight">Your cart is empty / आपकी कार्ट खाली है</h1>
        <p className="mt-2 text-muted-foreground">Looks like you haven't added anything to your cart yet. / लगता है आपने अभी तक अपनी कार्ट में कुछ भी नहीं जोड़ा है।</p>
        <Button asChild className="mt-6">
          <Link href="/">Start Shopping / खरीदारी शुरू करें</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 font-headline">Shopping Cart / शॉपिंग कार्ट</h1>
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map(({ product, quantity }) => (
            <Card key={product.id} className="flex items-center p-4">
              <div className="relative h-24 w-24 rounded-md overflow-hidden flex-shrink-0">
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
              </div>
              <div className="ml-4 flex-1">
                <Link href={`/product/${product.id}`} className="font-semibold hover:text-primary">{product.name}</Link>
                <p className="text-muted-foreground text-sm">₹{product.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-4 ml-4">
                <div className="flex items-center">
                  <Button variant="outline" size="icon" onClick={() => updateQuantity(product.id, quantity - 1)} className="h-8 w-8 rounded-r-none">
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input readOnly value={quantity} className="h-8 w-12 text-center rounded-none border-l-0 border-r-0 focus-visible:ring-0" />
                  <Button variant="outline" size="icon" onClick={() => updateQuantity(product.id, quantity + 1)} className="h-8 w-8 rounded-l-none">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <p className="w-20 text-right font-semibold">₹{(product.price * quantity).toFixed(2)}</p>
                <Button variant="ghost" size="icon" onClick={() => removeFromCart(product.id)}>
                  <Trash2 className="h-5 w-5 text-muted-foreground hover:text-destructive" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary / ऑर्डर सारांश</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal ({cartCount} items) / उप-योग ({cartCount} आइटम)</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping / शिपिंग</span>
                <span>FREE / मुफ़्त</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total / कुल</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild size="lg" className="w-full">
                <Link href="/checkout">Proceed to Checkout / चेकआउट के लिए आगे बढ़ें</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
