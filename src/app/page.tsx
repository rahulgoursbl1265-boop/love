import CategoryNav from '@/components/CategoryNav';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <CategoryNav />
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/deals/electronics">
          <Card className="overflow-hidden bg-black text-white group">
            <CardContent className="p-0 relative aspect-[2/1]">
              <Image
                src="https://picsum.photos/800/400"
                alt="Super Sonic Deals"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint="electronics sale"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent p-6 flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                  Co-Powered by PHILIPS, boAt, PORTRONICS
                </p>
                <h2 className="text-4xl font-bold mt-2">Super Sonic</h2>
                <h3 className="text-3xl font-semibold">DEALS</h3>
                <p className="mt-1 text-lg">UP TO 90% OFF</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/deals/beauty">
          <Card className="overflow-hidden bg-pink-50 text-pink-900 group">
            <CardContent className="p-0 relative aspect-[2/1]">
              <Image
                src="https://picsum.photos/800/400"
                alt="Beauty Fest"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint="cosmetics beauty"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-white/50 to-transparent p-6 flex flex-col justify-center items-end text-right">
                <p className="text-xs font-semibold uppercase tracking-wider">
                  Powered By LAKME
                </p>
                <h2 className="text-4xl font-bold mt-2">
                  Beauty <span className="font-light">LIT</span>
                </h2>
                <h3 className="text-3xl font-semibold">FEST</h3>
                <p className="mt-1 text-lg">UP TO 60% OFF</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
