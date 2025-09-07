import type { Product, CreditAccount } from '@/types';

// In-memory data store. In a real application, this would be a database.
let products: Product[] = [
  {
    id: 'prod_001',
    name: 'Elegant Ceramic Vase',
    description: 'A beautifully handcrafted ceramic vase, perfect for adding a touch of elegance to any room. Its minimalist design complements both modern and traditional decor.',
    price: 45.0,
    originalPrice: 60.0,
    images: ['https://picsum.photos/seed/prod_001/600/600'],
    category: 'Home Decor',
    rating: 4.5,
    reviews: [
      { user: 'Priya', comment: 'Absolutely stunning! Looks even better in person.', rating: 5 },
      { user: 'Rohan', comment: 'Great quality and well-packed.', rating: 4 },
    ],
    quantity: 15,
  },
  {
    id: 'prod_002',
    name: 'Smart LED Desk Lamp',
    description: 'Illuminate your workspace with this smart LED desk lamp. Features adjustable brightness, color temperature, and a built-in USB charging port.',
    price: 75.5,
    images: ['https://picsum.photos/seed/prod_002/600/600'],
    category: 'Electronics',
    rating: 4.8,
    reviews: [{ user: 'Amit', comment: 'The best desk lamp I\'ve ever owned.', rating: 5 }],
    quantity: 30,
  },
  {
    id: 'prod_003',
    name: 'Ergonomic Office Chair',
    description: 'Stay comfortable during long work hours with this ergonomic office chair. Features adjustable lumbar support, armrests, and a breathable mesh back.',
    price: 250.0,
    images: ['https://picsum.photos/seed/prod_003/600/600'],
    category: 'Office',
    rating: 4.6,
    reviews: [],
    quantity: 10,
  },
  {
    id: 'prod_004',
    name: 'Wireless Bluetooth Speaker',
    description: 'Enjoy rich, powerful sound on the go. This portable Bluetooth speaker offers 12 hours of playtime and is water-resistant, making it perfect for any adventure.',
    price: 99.99,
    originalPrice: 129.99,
    images: ['https://picsum.photos/seed/prod_004/600/600'],
    category: 'Gadgets',
    rating: 4.7,
    reviews: [
      { user: 'Sneha', comment: 'Incredible sound quality for its size!', rating: 5 },
      { user: 'Vikram', comment: 'Easy to connect and very durable.', rating: 5 },
    ],
    quantity: 25,
  },
  {
    id: 'prod_005',
    name: 'Gourmet Coffee Beans',
    description: 'A rich blend of premium Arabica coffee beans from around the world. Perfect for a morning pick-me-up or an afternoon treat.',
    price: 22.50,
    images: ['https://picsum.photos/seed/prod_005/600/600'],
    category: 'Groceries',
    rating: 4.9,
    reviews: [],
    quantity: 50,
  },
   {
    id: 'prod_006',
    name: 'Artisanal Scented Candle',
    description: 'Hand-poured soy wax candle with a soothing lavender and chamomile scent. Perfect for creating a relaxing ambiance.',
    price: 25.00,
    images: ['https://picsum.photos/seed/prod_006/600/600'],
    category: 'Home Decor',
    rating: 4.7,
    reviews: [],
    quantity: 40,
  },
  {
    id: 'prod_007',
    name: 'Portable Power Bank',
    description: 'A compact 10,000mAh power bank to keep your devices charged on the go. Features fast charging and dual output ports.',
    price: 35.00,
    images: ['https://picsum.photos/seed/prod_007/600/600'],
    category: 'Gadgets',
    rating: 4.4,
    reviews: [],
    quantity: 0,
  },
  {
    id: 'prod_008',
    name: 'Yoga Mat',
    description: 'A comfortable and non-slip yoga mat, perfect for your daily practice.',
    price: 30.00,
    originalPrice: 40.00,
    images: ['https://picsum.photos/seed/prod_008/600/600'],
    category: 'Sports',
    rating: 4.5,
    reviews: [],
    quantity: 20
  }
];


let creditAccounts: CreditAccount[] = [
    { id: 'user_1', name: 'Alice', balance: 1500.00, limit: 5000.00, mobile: '9876543210', pin: '123456' },
    { id: 'user_2', name: 'Bob', balance: 320.50, limit: 2000.00, mobile: '8765432109', pin: '654321' },
    { id: 'user_3', name: 'Charlie', balance: 4800.75, limit: 10000.00, mobile: '7654321098', pin: '112233' },
];

// Product Functions
export function getProducts() {
  return products;
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function addProduct(newProductData: Omit<Product, 'id' | 'rating' | 'reviews'>) {
  const newProduct: Product = {
    id: `prod_${String(new Date().getTime()).slice(-6)}`, // More unique ID
    ...newProductData,
    rating: 0, 
    reviews: [],
  };
  products.unshift(newProduct);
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

// Credit Account (User) Functions
export function getCreditAccounts() {
    return creditAccounts;
}

export function isUserRegistered(mobile: string): boolean {
    return creditAccounts.some(acc => acc.mobile === mobile);
}

export function findUserByCredentials(mobile: string, pin: string): CreditAccount | undefined {
    return creditAccounts.find(acc => acc.mobile === mobile && acc.pin === pin);
}


export function addCreditAccount(accountData: Omit<CreditAccount, 'id' | 'balance' | 'limit'>) {
    const newAccount: CreditAccount = {
        id: `user_${String(new Date().getTime()).slice(-6)}`,
        balance: 0,
        limit: 1000, // Default credit limit
        ...accountData,
    };
    creditAccounts.push(newAccount);
    return newAccount;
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
        // Check if the purchase exceeds the credit limit
        if (account.balance + amount > account.limit) {
            console.warn(`Purchase for user ${userId} exceeds credit limit.`);
            return false; // Or handle this case as needed
        }
        account.balance += amount; // We should be increasing the balance (debt)
        console.log(`Updated balance for ${account.name}: ${account.balance}`);
        return true;
    }
    return false;
}
