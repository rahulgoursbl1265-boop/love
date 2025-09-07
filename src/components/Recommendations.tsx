'use client';

import { useState, useEffect } from 'react';
import { getProductById, getProducts } from '@/lib/products';
import ProductCard from './ProductCard';
import { getProductRecommendations } from '@/ai/flows/product-recommendations';
import type { Product } from '@/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Skeleton } from './ui/skeleton';

export default function Recommendations() {
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      setIsLoading(true);
      try {
        // In a real app, this would come from user session data
        const mockHistory = {
          browsingHistory: ['prod_001', 'prod_004'], 
          purchaseHistory: ['prod_002']
        };
        
        const recommendations = await getProductRecommendations(mockHistory);
        
        let products: Product[] = [];
        if (recommendations && recommendations.recommendedProducts) {
          products = recommendations.recommendedProducts
            .map(id => getProductById(id))
            .filter((p): p is Product => p !== undefined);
        }

        // If AI returns too few, fill with some other products
        if (products.length < 4) {
          const allProducts = getProducts();
          const existingIds = new Set(products.map(p => p.id).concat(mockHistory.browsingHistory, mockHistory.purchaseHistory ?? []));
          const fallbackProducts = allProducts.filter(p => !existingIds.has(p.id)).slice(0, 4 - products.length);
          products = [...products, ...fallbackProducts];
        }

        setRecommendedProducts(products);

      } catch (error) {
        console.error("AI recommendations failed, showing fallback. Error:", error);
        // Fallback to a slice of all products on error
        const allProducts = getProducts().slice(0, 4);
        setRecommendedProducts(allProducts);
      } finally {
        setIsLoading(false);
      }
    }

    fetchRecommendations();
  }, []);

  if (isLoading) {
    return (
      <section className="mt-16 mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-6 font-headline">Recommended For You / आपके लिए अनुशंसित</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => (
             <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[250px] w-full rounded-lg" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-1/4" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (recommendedProducts.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      <h2 className="text-3xl font-bold tracking-tight mb-6 font-headline">Recommended For You / आपके लिए अनुशंसित</h2>
      <Carousel opts={{ align: "start", loop: true }}>
        <CarouselContent className="-ml-4">
          {recommendedProducts.map((product) => (
            <CarouselItem key={product.id} className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
}
