
"use client";

import Link from 'next/link';
import { ShoppingCart, Package2, User, Shield, Download } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { getDownloadURL, ref } from 'firebase/storage';
import { storage } from '@/lib/firebase';

export default function Header() {
  const { cartCount } = useCart();
  const [apkUrl, setApkUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchApkUrl = async () => {
      try {
        const apkRef = ref(storage, 'apks/app-release.apk');
        const url = await getDownloadURL(apkRef);
        setApkUrl(url);
      } catch (error) {
        // APK probably doesn't exist, so we don't show the button
        console.log("No APK found to download.");
        setApkUrl(null);
      } finally {
        setIsLoading(false);
      }
    };
    fetchApkUrl();
  }, []);


  return (
    <header className="bg-card/80 backdrop-blur-lg sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Package2 className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg text-primary font-headline">Raja Kirana Store</span>
        </Link>
        <nav className="flex items-center gap-2">
          {!isLoading && apkUrl && (
             <Button asChild>
                <Link href={apkUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4"/>
                    Download App
                </Link>
            </Button>
          )}
           <Button variant="ghost" size="icon" asChild>
            <Link href="/login">
              <User className="h-5 w-5" />
              <span className="sr-only">Login / लॉग इन करें</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin">
              <Shield className="h-5 w-5" />
              <span className="sr-only">Admin / व्यवस्थापक</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {cartCount}
                </span>
              )}
              <span className="sr-only">Shopping Cart / शॉपिंग कार्ट</span>
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
