
import ProductCard from '@/components/ProductCard';
import ProductFilters from '@/components/ProductFilters';
import Recommendations from '@/components/Recommendations';
import { Button } from '@/components/ui/button';
import { getProducts } from '@/lib/products';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const allProducts = getProducts();

  // Filter out products that are part of a special deal or beauty fest
  const regularProducts = allProducts.filter(p => 
      !p.name.toLowerCase().includes('sonic') && 
      !p.category.toLowerCase().includes('beauty')
  );
  
  const dealProducts = allProducts.filter(p => p.name.toLowerCase().includes('sonic'));


  return (
    <div className="flex flex-col">
       <section className="bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="py-20 lg:py-32">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-primary font-headline">
              Quality You Can Trust.
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl text-muted-foreground">
              Your one-stop shop for everything you need. Discover products that make your life easier and more enjoyable.
            </p>
            <div className="mt-8 flex gap-4">
              <Button size="lg" asChild>
                <Link href="#">Shop Now</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="hidden lg:block h-[500px] relative">
            <Image 
              src="https://picsum.photos/800/1000" 
              alt="Hero image" 
              fill 
              className="object-cover rounded-lg"
              data-ai-hint="lifestyle product"
            />
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Recommendations />

        <div className="flex justify-between items-center mb-6 mt-12">
            <h2 className="text-3xl font-bold tracking-tight font-headline">Super Sonic Deals</h2>
             <Link href="/deals" className="text-sm font-semibold text-primary hover:underline">View all</Link>
        </div>
         <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div className="col-span-2 md:col-span-1 lg:row-span-2 rounded-lg overflow-hidden relative aspect-square md:aspect-auto">
                 <Image src="https://picsum.photos/600/1224" alt="Super Sonic Deal" fill className="object-cover" data-ai-hint="vertical banner"/>
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/>
                 <div className="absolute bottom-0 p-6">
                    <h3 className="text-white text-2xl font-bold">Unbeatable Prices</h3>
                    <p className="text-white/80 mt-1">On your favorite gadgets</p>
                 </div>
            </div>
            {dealProducts.slice(0,4).map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>

        <div className="flex justify-between items-center mb-6 mt-12">
            <h2 className="text-3xl font-bold tracking-tight font-headline">For You</h2>
            <ProductFilters />
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {regularProducts.slice(0, 20).map((product) => (
            <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </main>
    </div>
  );
}
