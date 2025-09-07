
import type { Product, CreditAccount } from '@/types';

let products: Product[] = [
  {
    id: 'prod_001',
    name: 'Modern Ceramic Vase',
    description: 'A beautifully crafted ceramic vase with a minimalist design. Perfect for any modern home decor. Its sleek lines and matte finish provide a touch of elegance and sophistication.',
    price: 39.99,
    originalPrice: 49.99,
    images: ['https://picsum.photos/seed/vase/600/600', 'https://picsum.photos/seed/vase2/600/600', 'https://picsum.photos/seed/vase3/600/600'],
    category: 'Home Decor',
    rating: 4.8,
    reviews: [
      { user: 'Alice', comment: 'Absolutely stunning! Looks great on my mantlepiece.', rating: 5 },
      { user: 'Bob', comment: 'Good quality, but a bit smaller than I expected.', rating: 4 },
    ],
    quantity: 15,
  },
  {
    id: 'prod_002',
    name: 'Ergonomic Office Chair',
    description: 'Stay comfortable and productive with this ergonomic office chair. Features adjustable lumbar support, armrests, and a breathable mesh back to keep you cool during long work sessions.',
    price: 299.99,
    images: ['https://picsum.photos/seed/chair/600/600', 'https://picsum.photos/seed/chair2/600/600'],
    category: 'Office',
    rating: 4.6,
    reviews: [
      { user: 'Charlie', comment: 'My back pain is gone! Worth every penny.', rating: 5 },
      { user: 'Diana', comment: 'Very comfortable and easy to assemble.', rating: 5 },
    ],
    quantity: 0,
  },
  {
    id: 'prod_003',
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Immerse yourself in sound with these premium noise-cancelling headphones. Enjoy crystal-clear audio, a comfortable over-ear fit, and up to 30 hours of battery life on a single charge.',
    price: 179.50,
    originalPrice: 199.50,
    images: ['https://picsum.photos/seed/headphones/600/600', 'https://picsum.photos/seed/headphones2/600/600'],
    category: 'Electronics',
    rating: 4.9,
    reviews: [
      { user: 'Eve', comment: 'The noise cancellation is mind-blowing.', rating: 5 },
    ],
    quantity: 25,
  },
  {
    id: 'prod_004',
    name: 'Smart Water Bottle',
    description: 'Track your hydration with this smart water bottle. It glows to remind you to drink water and syncs with an app to monitor your daily intake. Made from BPA-free stainless steel.',
    price: 79.00,
    images: ['https://picsum.photos/seed/bottle/600/600'],
    category: 'Gadgets',
    rating: 4.5,
    reviews: [
        { user: 'Frank', comment: 'A cool gadget that actually helps me drink more water.', rating: 5 },
        { user: 'Grace', comment: 'The glowing reminder is very effective!', rating: 4 },
    ],
    quantity: 30,
  },
  {
    id: 'prod_005',
    name: 'Acoustic Guitar',
    description: 'A beautiful and resonant acoustic guitar, perfect for beginners and seasoned players alike. Features a solid spruce top for rich tone and a comfortable mahogany neck.',
    price: 249.00,
    images: ['https://picsum.photos/seed/guitar/600/600'],
    category: 'Musical Instruments',
    rating: 4.7,
    reviews: [],
    quantity: 0,
  },
  {
    id: 'prod_006',
    name: 'Leather Weekend Bag',
    description: 'Travel in style with this genuine leather weekend bag. Spacious enough for a short trip, with multiple pockets to keep your belongings organized. Durable and timeless design.',
    price: 180.00,
    images: ['https://picsum.photos/seed/bag/600/600'],
    category: 'Travel',
    rating: 4.8,
    reviews: [],
    quantity: 8,
  },
  {
    id: 'prod_007',
    name: 'Gourmet Coffee Bean Set',
    description: 'Explore a world of flavor with this set of four gourmet coffee beans from around the globe. Includes roasts from Ethiopia, Colombia, Brazil, and Sumatra. Whole beans for maximum freshness.',
    price: 55.00,
    images: ['https://picsum.photos/seed/coffee/600/600'],
    category: 'Food & Drink',
    rating: 4.9,
    reviews: [],
    quantity: 50,
  },
  {
    id: 'prod_008',
    name: 'Professional Chef\'s Knife',
    description: 'A high-carbon stainless steel chef\'s knife that is a must-have for any kitchen. Perfectly balanced for precision and control, it makes chopping and dicing effortless.',
    price: 120.00,
    images: ['https://picsum.photos/seed/knife/600/600'],
    category: 'Kitchen',
    rating: 4.9,
    reviews: [],
    quantity: 12,
  },
];

const creditAccounts: CreditAccount[] = [
    { id: 'user_1', name: 'Alice', balance: 500.0, limit: 1000.0, mobile: '9876543210', pin: '123456' },
    { id: 'user_2', name: 'Bob', balance: 250.5, limit: 500.0, mobile: '9876543211', pin: '654321' },
    { id: 'user_3', name: 'Charlie', balance: 0.0, limit: 2000.0, mobile: '9876543212', pin: '112233' },
];

export function getProducts() {
  return products;
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function addProduct(newProductData: Omit<Product, 'id' | 'rating' | 'reviews'>) {
  const newProduct: Product = {
    id: `prod_${String(products.length + 1 + Math.random()).padStart(3, '0')}`,
    ...newProductData,
    rating: 0, // New products start with 0 rating
    reviews: [], // New products start with no reviews
  };
  products.unshift(newProduct); // Add to the beginning of the array
  return newProduct;
}

export function updateProduct(productData: Product) {
  const productIndex = products.findIndex(p => p.id === productData.id);
  if (productIndex !== -1) {
    products[productIndex] = productData;
    return true;
  }
  return false;
}

export function deleteProduct(id: string) {
  const productIndex = products.findIndex(p => p.id === id);
  if (productIndex > -1) {
    products.splice(productIndex, 1);
    return true;
  }
  return false;
}


export function getCreditAccounts() {
    return creditAccounts;
}

export function updateCreditAccount(accountData: CreditAccount) {
    const accountIndex = creditAccounts.findIndex(acc => acc.id === accountData.id);
    if (accountIndex !== -1) {
        creditAccounts[accountIndex] = accountData;
        return true;
    }
    return false;
}

export function updateCreditAccountBalance(userId: string, amount: number) {
    const account = creditAccounts.find(acc => acc.id === userId);
    if (account) {
        account.balance += amount;
        console.log(`Updated balance for ${account.name}: ${account.balance}`);
        return true;
    }
    return false;
}
