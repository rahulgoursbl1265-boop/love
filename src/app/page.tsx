import ProductCard from '@/components/ProductCard';
import ProductFilters from '@/components/ProductFilters';
import Recommendations from '@/components/Recommendations';
import { getProducts } from '@/lib/products';

export default function Home() {
  const products = getProducts();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-background/80 rounded-xl my-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">Explore All Products / सभी उत्पाद देखें</h1>
        <ProductFilters />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Recommendations />
    </div>
  );
}
