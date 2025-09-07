import ProductCard from '@/components/ProductCard';
import ProductFilters from '@/components/ProductFilters';
import Recommendations from '@/components/Recommendations';
import { getProducts } from '@/lib/products';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const allProducts = getProducts();

  // Filter out products that are part of a special deal or beauty fest
  const regularProducts = allProducts.filter(p => 
      !p.name.toLowerCase().includes('sonic') && 
      !p.category.toLowerCase().includes('beauty')
  );
  
  const dealProducts = allProducts.filter(p => p.name.toLowerCase().includes('sonic'));
  const beautyProducts = allProducts.filter(p => p.category.toLowerCase().includes('beauty'));


  return (
    <div className="flex flex-col">
       <header className="relative bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
           <div className="relative aspect-[2/1] md:aspect-[3/1] lg:aspect-[4/1] w-full rounded-lg overflow-hidden my-4">
               <Image 
                 src="https://picsum.photos/1200/400" 
                 alt="Promotional Banner"
                 fill
                 className="object-cover"
                 data-ai-hint="hero banner"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"/>
                <div className="absolute bottom-0 left-0 p-8">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white shadow-2xl font-headline">End of Season Sale</h1>
                    <p className="mt-2 text-lg md:text-xl text-white/90 max-w-lg">Get up to 60% off on selected items. Don't miss out!</p>
                </div>
           </div>
        </div>
      </header>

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
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {regularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </main>
    </div>
  );
}
