import type { Product, CreditAccount } from '@/types';

// In-memory data store. In a real application, this would be a database.
let products: Product[] = [
  // Sample products can be added here if needed for a clean slate,
  // or this can be left empty to start with no products.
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
