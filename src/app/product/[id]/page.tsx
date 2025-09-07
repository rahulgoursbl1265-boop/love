import { getProductById } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, StarHalf, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import AddToCart from '@/components/AddToCart';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }
  
  const hasOffer = product.originalPrice && product.originalPrice > product.price;

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />);
      } else if (i - 0.5 <= rating) {
        stars.push(<StarHalf key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />);
      } else {
        stars.push(<Star key={i} className="h-5 w-5 text-gray-300" />);
      }
    }
    return stars;
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
           <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((src, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-square relative bg-muted rounded-lg overflow-hidden">
                    <Image
                      src={src}
                      alt={`${product.name} - image ${index + 1}`}
                      fill
                      className="object-cover"
                      data-ai-hint={`${product.category} product`}
                    />
                     {hasOffer && (
                        <Badge variant="destructive" className="absolute top-3 right-3 text-base">Sale</Badge>
                     )}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {product.images.length > 1 && (
              <>
                <CarouselPrevious className="left-2"/>
                <CarouselNext className="right-2"/>
              </>
            )}
          </Carousel>
        </div>

        <div className="flex flex-col gap-6">
          <Badge variant="outline" className="w-fit">{product.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">{product.name}</h1>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {renderStars(product.rating)}
            </div>
            <span className="text-muted-foreground text-sm">({product.reviews.length} reviews / समीक्षा)</span>
          </div>

          <div className="flex items-baseline gap-4">
             <p className="text-3xl font-bold text-primary">₹{product.price.toFixed(2)}</p>
             {hasOffer && (
                <p className="text-xl text-muted-foreground line-through">₹{product.originalPrice?.toFixed(2)}</p>
            )}
          </div>
          
          <p className="text-foreground/80 leading-relaxed">{product.description}</p>
          
          <div className="bg-muted p-4 rounded-lg">
            <AddToCart product={product} />
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span>Secure Checkout & 30-Day Returns / सुरक्षित चेकआउट और 30-दिन की वापसी</span>
          </div>

        </div>
      </div>

      <Separator className="my-12" />

      <div>
        <h2 className="text-2xl font-bold mb-6 font-headline">Customer Reviews / ग्राहक समीक्षा</h2>
        {product.reviews.length > 0 ? (
          <div className="space-y-6">
            {product.reviews.map((review, index) => (
              <div key={index} className="border-l-4 border-primary pl-4 py-2">
                <div className="flex items-center gap-2 mb-1">
                  {renderStars(review.rating)}
                </div>
                <p className="font-semibold">{review.user}</p>
                <p className="text-muted-foreground italic">"{review.comment}"</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No reviews yet for this product. / इस उत्पाद के लिए अभी तक कोई समीक्षा नहीं है।</p>
        )}
      </div>
    </div>
  );
}
