
'use client';
import {
  Home,
  Coffee,
  ToyBrick,
  Leaf,
  Plug,
  Smartphone,
  Sparkles,
  Shirt,
} from 'lucide-react';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';

const mainCategories = [
  { name: 'All', icon: Home },
  { name: 'Cafe', icon: Coffee },
  { name: 'Home & Toys', icon: ToyBrick },
  { name: 'Fresh', icon: Leaf },
  { name: 'Electronics', icon: Plug },
  { name: 'Mobiles', icon: Smartphone },
  { name: 'Beauty', icon: Sparkles },
  { name: 'Fashion', icon: Shirt },
];

const productCategories = [
  { name: 'Fruits & Vegetables', image: 'https://picsum.photos/200/200?random=1', dataAiHint: 'vegetables fruits' },
  { name: 'Atta, Rice, Oil & Dals', image: 'https://picsum.photos/200/200?random=2', dataAiHint: 'grains oil' },
  { name: 'Masala & Dry Fruits', image: 'https://picsum.photos/200/200?random=3', dataAiHint: 'spices nuts' },
  { name: 'Zepto Cafe', image: 'https://picsum.photos/200/200?random=4', dataAiHint: 'cafe coffee' },
  { name: 'Sweet Cravings', image: 'https://picsum.photos/200/200?random=5', dataAiHint: 'sweets candy' },
  { name: 'Toys & Sports', image: 'https://picsum.photos/200/200?random=6', dataAiHint: 'toys sports' },
  { name: 'Apparel & Lifestyle', image: 'https://picsum.photos/200/200?random=7', dataAiHint: 'apparel fashion' },
  { name: 'Jewellery & Accessories', image: 'https://picsum.photos/200/200?random=8', dataAiHint: 'jewellery accessories' },
  { name: 'Frozen Food', image: 'https://picsum.photos/200/200?random=9', dataAiHint: 'frozen food' },
  { name: 'Ice Creams & More', image: 'https://picsum.photos/200/200?random=10', dataAiHint: 'ice cream' },
  { name: 'Packaged Food', image: 'https://picsum.photos/200/200?random=11', dataAiHint: 'packaged food' },
];

export default function CategoryNav() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center space-x-6 md:space-x-8 overflow-x-auto pb-2 -mx-4 px-4">
        {mainCategories.map((category) => (
          <Link
            href="#"
            key={category.name}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors flex-shrink-0"
          >
            <category.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{category.name}</span>
          </Link>
        ))}
      </div>
      <div>
        <Carousel opts={{ align: 'start', skipSnaps: true }}>
          <CarouselContent className="-ml-2 md:-ml-4">
            {productCategories.map((category) => (
              <CarouselItem
                key={category.name}
                className="pl-2 md:pl-4 basis-1/4 sm:basis-1/5 md:basis-1/6 lg:basis-1/8 xl:basis-1/10"
              >
                <Link
                  href="#"
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className="w-full aspect-square rounded-lg overflow-hidden relative bg-muted group-hover:shadow-md transition-shadow">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover"
                      data-ai-hint={category.dataAiHint}
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-center font-medium text-foreground line-clamp-2">
                    {category.name}
                  </p>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </div>
  );
}
