
import type { Product, CreditAccount } from '@/types';

let products: Product[] = [];

let creditAccounts: CreditAccount[] = [];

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
