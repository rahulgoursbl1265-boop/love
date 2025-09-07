import { getProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import ProductFilters from '@/components/ProductFilters';
import Recommendations from '@/components/Recommendations';

export default function Home() {
  const products = getProducts();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl font-headline">
          Welcome to Raja Kirana Store
        </h1>
        <p className="mt-4 text-lg text-foreground/80">
          Discover your next favorite thing. / अपनी अगली पसंदीदा चीज़ खोजें।
        </p>
      </header>
      
      <Recommendations />

      <section className="mt-12">
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <h2 className="text-3xl font-bold tracking-tight font-headline">Explore All Products / सभी उत्पाद देखें</h2>
          <ProductFilters />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
