'use client';

import { useState, useRef, ChangeEvent, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, UploadCloud, Wand2, Camera, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { generateProductDetails } from '@/ai/flows/product-generator';
import { Skeleton } from '@/components/ui/skeleton';
import { getProductById, updateProduct } from '@/lib/products';
import LiveCamera from '@/components/admin/LiveCamera';
import type { Product } from '@/types';

export const maxDuration = 60; // 1 minute

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().min(1, 'Description is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.preprocess(
    (a) => parseFloat(z.string().parse(a)),
    z.number().positive('Price must be a positive number')
  ),
  originalPrice: z.preprocess(
    (a) => (a === '' || a === undefined || a === null ? undefined : parseFloat(z.string().parse(a))),
    z.number().positive('Original price must be a positive number').optional().nullable()
  ),
  quantity: z.preprocess(
    (a) => parseInt(z.string().parse(a), 10),
    z.number().int().min(0, 'Quantity must be 0 or more')
  ),
  imageDataUri: z.string().optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const productId = params.id as string;

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
  });

  useEffect(() => {
    if (productId) {
      const existingProduct = getProductById(productId);
      if (existingProduct) {
        setProduct(existingProduct);
        form.reset({
          name: existingProduct.name,
          description: existingProduct.description,
          category: existingProduct.category,
          price: existingProduct.price,
          originalPrice: existingProduct.originalPrice,
          quantity: existingProduct.quantity,
          imageDataUri: existingProduct.images[0],
        });
        setImagePreview(existingProduct.images[0]);
      } else {
        toast({
          variant: 'destructive',
          title: 'Product not found',
        });
        router.push('/admin/inventory');
      }
    }
  }, [productId, router, toast, form]);


  const processImage = async (dataUri: string) => {
    setImagePreview(dataUri);
    setIsGenerating(true);
    form.reset({ name: '', description: '', category: '' });

    try {
      const result = await generateProductDetails({ photoDataUri: dataUri });
      form.setValue('name', result.name);
      form.setValue('description', result.description);
      form.setValue('category', result.category);
      form.setValue('imageDataUri', result.imageDataUri);
      setImagePreview(result.imageDataUri);
      toast({ title: 'AI Details Generated! / एआई विवरण तैयार!', description: 'Product details have been filled in. / उत्पाद विवरण भर दिए गए हैं।' });
    } catch (error) {
      console.error('AI generation failed', error);
      toast({
        variant: 'destructive',
        title: 'AI Generation Failed / एआई जनरेशन विफल',
        description: 'Could not generate product details. Please try again. / उत्पाद विवरण उत्पन्न नहीं हो सका। कृपया पुनः प्रयास करें।',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUri = e.target?.result as string;
      processImage(dataUri);
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoTaken = (dataUri: string) => {
    setIsCameraOpen(false);
    processImage(dataUri);
  }

  const onSubmit = (data: ProductFormValues) => {
    if (!product) return;

    const updatedProductData: Product = {
      ...product,
      ...data,
      originalPrice: data.originalPrice || undefined,
      images: data.imageDataUri ? [data.imageDataUri] : product.images,
    };
    
    updateProduct(updatedProductData);

    toast({
      title: 'Product Updated! / उत्पाद अपडेट किया गया!',
      description: `${data.name} has been updated. / ${data.name} को अपडेट कर दिया गया है।`,
    });
    router.push('/admin/inventory');
  };
  
  if (isCameraOpen) {
    return <LiveCamera onPhotoTaken={handlePhotoTaken} onBack={() => setIsCameraOpen(false)} />;
  }

  if (!product) {
    return <div className="flex justify-center items-center h-full"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
           <div className="flex items-center gap-4">
              <Button type="button" variant="outline" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <CardTitle>Edit Product / उत्पाद संपादित करें</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div
              className="relative aspect-square w-full border-2 border-dashed border-muted-foreground/50 rounded-lg flex flex-col justify-center items-center text-center cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
              {imagePreview ? (
                <>
                  <Image src={imagePreview} alt="Product preview" fill className="object-contain rounded-lg p-2" />
                  {isGenerating && (
                    <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center rounded-lg">
                      <Loader2 className="h-10 w-10 text-primary-foreground animate-spin" />
                      <p className="text-primary-foreground mt-2">AI is generating details... / AI विवरण बना रहा है...</p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <UploadCloud className="h-12 w-12 text-muted-foreground" />
                  <p className="mt-2 text-muted-foreground">Click or drag to upload an image / छवि अपलोड करने के लिए क्लिक करें या खींचें</p>
                  <p className="text-xs text-muted-foreground/80">Let AI do the heavy lifting for you! / AI को आपके लिए भारी उठाने दें!</p>
                </>
              )}
            </div>
            
            <Button type="button" variant="outline" className="w-full" onClick={() => setIsCameraOpen(true)}>
                <Camera className="mr-2 h-4 w-4" /> Use Camera / कैमरे का उपयोग करें
            </Button>

          </div>
          <div className="space-y-4">
            {isGenerating ? (
               <div className="space-y-4">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                   <div className="space-y-2">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-24 w-full" />
                  </div>
                   <div className="space-y-2">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-10 w-1/2" />
                  </div>
               </div>
            ) : (
              <>
                <div>
                  <Label htmlFor="name">Product Name / उत्पाद का नाम</Label>
                  <Input id="name" {...form.register('name')} />
                  {form.formState.errors.name && <p className="text-destructive text-sm mt-1">{form.formState.errors.name.message}</p>}
                </div>
                <div>
                  <Label htmlFor="description">Description / विवरण</Label>
                  <Textarea id="description" {...form.register('description')} rows={5} />
                  {form.formState.errors.description && <p className="text-destructive text-sm mt-1">{form.formState.errors.description.message}</p>}
                </div>
                <div>
                  <Label htmlFor="category">Category / श्रेणी</Label>
                  <Input id="category" {...form.register('category')} />
                  {form.formState.errors.category && <p className="text-destructive text-sm mt-1">{form.formState.errors.category.message}</p>}
                </div>
                 <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price">Sale Price / बिक्री मूल्य</Label>
                    <Input id="price" type="number" step="0.01" {...form.register('price')} />
                    {form.formState.errors.price && <p className="text-destructive text-sm mt-1">{form.formState.errors.price.message}</p>}
                  </div>
                   <div>
                    <Label htmlFor="originalPrice">Original Price (Optional) / मूल मूल्य (वैकल्पिक)</Label>
                    <Input id="originalPrice" type="number" step="0.01" {...form.register('originalPrice')} />
                    {form.formState.errors.originalPrice && <p className="text-destructive text-sm mt-1">{form.formState.errors.originalPrice.message}</p>}
                  </div>
                </div>
                <div>
                  <Label htmlFor="quantity">Quantity / मात्रा</Label>
                  <Input id="quantity" type="number" {...form.register('quantity')} />
                  {form.formState.errors.quantity && <p className="text-destructive text-sm mt-1">{form.formState.errors.quantity.message}</p>}
                </div>
              </>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isGenerating}>
            {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Save Changes / परिवर्तन सहेजें
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
