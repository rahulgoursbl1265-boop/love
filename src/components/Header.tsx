
"use client";

import Link from 'next/link';
import { ShoppingCart, Package2, Download, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { getDownloadURL, ref } from 'firebase/storage';
import { storage }from '@/lib/firebase';

export default function Header() {
  const { cartCount } = useCart();
  const [apkDownloadUrl, setApkDownloadUrl] = useState<string | null>(null);

  useEffect(() => {
    const apkRef = ref(storage, 'apks/app-release.apk');
    getDownloadURL(apkRef)
      .then(url => setApkDownloadUrl(url))
      .catch(error => {
        // It's okay if the file doesn't exist, we just won't show the button
        if (error.code !== 'storage/object-not-found') {
          console.error("Error fetching APK download URL:", error);
        }
      });
  }, []);

  return (
    <header className="bg-card/80 backdrop-blur-lg sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Package2 className="h-8 w-8 text-primary" />
          <span className="font-bold text-xl text-primary font-headline">Raja Kirana</span>
        </Link>

        <nav className="flex items-center gap-4">
           {apkDownloadUrl && (
             <Button asChild>
                <Link href={apkDownloadUrl}>
                    <Download className="mr-2 h-4 w-4" />
                    Download App
                </Link>
            </Button>
          )}
           <Button variant="ghost" asChild>
            <Link href="/login">
              <User className="h-5 w-5 mr-1" />
              <span className="hidden sm:inline">Login / Register</span>
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              <span className="ml-2 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs font-bold">
                {cartCount}
              </span>
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
