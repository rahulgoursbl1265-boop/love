
import type { Product, CreditAccount } from '@/types';

let products: Product[] = [
  {
    id: 'prod_001',
    name: 'Classic Leather Wallet',
    description:
      'A timeless leather wallet with a modern touch. Handcrafted from premium full-grain leather, it features multiple card slots, a spacious bill compartment, and a sleek design that fits comfortably in your pocket.',
    price: 49.99,
    originalPrice: 75.0,
    images: [
      'https://picsum.photos/seed/p1-1/600/600',
      'https://picsum.photos/seed/p1-2/600/600',
      'https://picsum.photos/seed/p1-3/600/600',
    ],
    category: 'Accessories',
    rating: 4.5,
    reviews: [
      { user: 'Amit', comment: 'Great quality and looks amazing!', rating: 5 },
      { user: 'Priya', comment: 'Very stylish and functional.', rating: 4 },
    ],
    quantity: 25,
  },
  {
    id: 'prod_002',
    name: 'Smart Home Hub',
    description:
      'The central nervous system of your smart home. Control your lights, thermostat, security cameras, and more, all from a single, intuitive interface. Voice-controlled and compatible with all major smart device ecosystems.',
    price: 129.99,
    images: [
      'https://picsum.photos/seed/p2-1/600/600',
      'https://picsum.photos/seed/p2-2/600/600',
    ],
    category: 'Electronics',
    rating: 4.8,
    reviews: [
      { user: 'Sanjay', comment: 'Made my life so much easier!', rating: 5 },
      { user: 'Meera', comment: 'Setup was a breeze.', rating: 5 },
    ],
    quantity: 10,
  },
  {
    id: 'prod_003',
    name: 'Gourmet Coffee Blend',
    description:
      'A rich and aromatic blend of hand-picked Arabica beans from the finest coffee-growing regions. Expertly roasted to bring out notes of chocolate, caramel, and a hint of citrus. Perfect for a morning boost or an afternoon treat.',
    price: 18.5,
    images: ['https://picsum.photos/seed/p3-1/600/600'],
    category: 'Groceries',
    rating: 4.7,
    reviews: [
      { user: 'Rahul', comment: 'The best coffee I have ever had!', rating: 5 },
    ],
    quantity: 50,
  },
  {
    id: 'prod_004',
    name: 'Wireless Noise-Cancelling Headphones',
    description:
      'Immerse yourself in pure sound. These headphones feature state-of-the-art noise-cancellation technology, plush earcups for all-day comfort, and a 30-hour battery life. Crystal-clear audio for music and calls.',
    price: 199.99,
    originalPrice: 249.99,
    images: [
      'https://picsum.photos/seed/p4-1/600/600',
      'https://picsum.photos/seed/p4-2/600/600',
    ],
    category: 'Electronics',
    rating: 4.9,
    reviews: [
      { user: 'Anjali', comment: 'Incredible sound quality!', rating: 5 },
      { user: 'Vikram', comment: 'Worth every penny.', rating: 5 },
    ],
    quantity: 15,
  },
   {
    id: 'prod_005',
    name: 'Organic Green Tea',
    description: 'A refreshing and healthy green tea, packed with antioxidants. Sourced from organic tea gardens, this tea has a delicate flavor and a smooth finish. Enjoy a moment of calm and wellness with every cup.',
    price: 12.99,
    images: ['https://picsum.photos/seed/p5-1/600/600'],
    category: 'Groceries',
    rating: 4.6,
    reviews: [
      { user: 'Sunita', comment: 'Very refreshing and light.', rating: 5 },
      { user: 'Rajesh', comment: 'My new favorite green tea.', rating: 4 },
    ],
    quantity: 40,
  },
];


let creditAccounts: CreditAccount[] = [
    { id: 'user_1', name: 'Alice', balance: 1500.00, limit: 5000.00, mobile: '9876543210', pin: '123456' },
    { id: 'user_2', name: 'Bob', balance: 320.50, limit: 2000.00, mobile: '8765432109', pin: '654321' },
    { id: 'user_3', name: 'Charlie', balance: 4800.75, limit: 10000.00, mobile: '7654321098', pin: '112233' },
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
        account.balance -= amount;
        console.log(`Updated balance for ${account.name}: ${account.balance}`);
        return true;
    }
    return false;
}
