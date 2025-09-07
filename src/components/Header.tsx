
"use client";

import Link from 'next/link';
import { ShoppingCart, Package2, User, Search, ChevronDown } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className="bg-card/80 backdrop-blur-lg sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between gap-4">
        <Link href="/" className="items-center gap-2 hidden md:flex">
          <Package2 className="h-8 w-8 text-primary" />
        </Link>

        <div className='flex items-center gap-2'>
           <Button variant="ghost" className="hidden sm:flex">
              Select Location
              <ChevronDown className="h-4 w-4 ml-1" />
           </Button>
        </div>

        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder='Search for "apple juice"' className="pl-10"/>
        </div>

        <nav className="flex items-center gap-2">
           <Button variant="ghost" asChild className="flex flex-col h-auto p-1">
            <Link href="/login">
              <User className="h-5 w-5" />
              <span className="text-xs">Login</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild className="flex flex-col h-auto p-1 relative">
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
               {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {cartCount}
                </span>
              )}
              <span className="text-xs">Cart</span>
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
