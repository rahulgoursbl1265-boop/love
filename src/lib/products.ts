
import type { Product, CreditAccount, UpiTransaction, Order } from '@/types';

// In-memory data store. In a real application, this would be a database.
const initialProducts: Product[] = [];
const initialCreditAccounts: CreditAccount[] = [];
const initialUpiTransactions: UpiTransaction[] = [];
const initialOrders: Order[] = [];


const isServer = typeof window === 'undefined';

function getStoredData<T>(key: string, initialData: T[]): T[] {
    if (isServer) {
        return initialData;
    }
    try {
        const storedValue = localStorage.getItem(key);
        if (storedValue) {
            return JSON.parse(storedValue);
        }
        localStorage.setItem(key, JSON.stringify(initialData));
        return initialData;
    } catch (error) {
        console.error(`Error reading from localStorage key “${key}”:`, error);
        return initialData;
    }
}

function setStoredData<T>(key: string, data: T[]): void {
    if (isServer) return;
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error(`Error writing to localStorage key “${key}”:`, error);
    }
}

// Product Functions
export function getProducts(): Product[] {
  return getStoredData('products', initialProducts);
}

export function getProductById(id: string): Product | undefined {
  const products = getProducts();
  return products.find((p) => p.id === id);
}

export function addProduct(newProductData: Omit<Product, 'id' | 'rating' | 'reviews'>): Product {
  const products = getProducts();
  const newProduct: Product = {
    id: `prod_${String(new Date().getTime()).slice(-6)}`,
    ...newProductData,
    rating: 0, 
    reviews: [],
  };
  const updatedProducts = [newProduct, ...products];
  setStoredData('products', updatedProducts);
  return newProduct;
}

export function updateProduct(productData: Product): boolean {
  let products = getProducts();
  const productIndex = products.findIndex(p => p.id === productData.id);
  if (productIndex !== -1) {
    products[productIndex] = productData;
    setStoredData('products', products);
    return true;
  }
  return false;
}

export function deleteProduct(id: string): boolean {
  let products = getProducts();
  const updatedProducts = products.filter(p => p.id !== id);
  if (products.length !== updatedProducts.length) {
      setStoredData('products', updatedProducts);
      return true;
  }
  return false;
}

// Credit Account (User) Functions
export function getCreditAccounts(): CreditAccount[] {
    return getStoredData('creditAccounts', initialCreditAccounts);
}

export function isUserRegistered(mobile: string): boolean {
    const accounts = getCreditAccounts();
    return accounts.some(acc => acc.mobile === mobile);
}

export function findUserByCredentials(mobile: string, pin: string): CreditAccount | undefined {
    const accounts = getCreditAccounts();
    return accounts.find(acc => acc.mobile === mobile && acc.pin === pin);
}


export function addCreditAccount(accountData: Omit<CreditAccount, 'id' | 'balance' | 'limit'>): CreditAccount {
    const accounts = getCreditAccounts();
    const newAccount: CreditAccount = {
        id: `user_${String(new Date().getTime()).slice(-6)}`,
        balance: 0,
        limit: 1000, // Default credit limit
        ...accountData,
    };
    const updatedAccounts = [...accounts, newAccount];
    setStoredData('creditAccounts', updatedAccounts);
    return newAccount;
}

export function updateCreditAccount(accountData: CreditAccount): boolean {
    let accounts = getCreditAccounts();
    const accountIndex = accounts.findIndex(acc => acc.id === accountData.id);
    if (accountIndex !== -1) {
        accounts[accountIndex] = accountData;
        setStoredData('creditAccounts', accounts);
        return true;
    }
    return false;
}

export function deleteCreditAccount(id: string): boolean {
    let accounts = getCreditAccounts();
    const updatedAccounts = accounts.filter(acc => acc.id !== id);
    if (accounts.length !== updatedAccounts.length) {
        setStoredData('creditAccounts', updatedAccounts);
        return true;
    }
    return false;
}

export function updateCreditAccountBalance(userId: string, amount: number): boolean {
    let accounts = getCreditAccounts();
    const accountIndex = accounts.findIndex(acc => acc.id === userId);
    if (accountIndex !== -1) {
        const account = accounts[accountIndex];
        if (account.balance + amount > account.limit) {
            console.warn(`Purchase for user ${userId} exceeds credit limit.`);
            return false;
        }
        account.balance += amount;
        addOrder({
            id: `order_${new Date().getTime()}`,
            userId: account.id,
            userName: account.name,
            amount: amount,
            paymentMethod: 'credit',
            timestamp: new Date().toISOString()
        });
        setStoredData('creditAccounts', accounts);
        return true;
    }
    return false;
}

// UPI Transaction Functions
export function getUpiTransactions(): UpiTransaction[] {
    return getStoredData('upiTransactions', initialUpiTransactions);
}

export function addUpiTransaction(transactionData: Omit<UpiTransaction, 'status'>): UpiTransaction {
    const transactions = getUpiTransactions();
    const newTransaction: UpiTransaction = {
        ...transactionData,
        status: 'pending',
    };
    const updatedTransactions = [newTransaction, ...transactions];
    setStoredData('upiTransactions', updatedTransactions);
    return newTransaction;
}

export function updateUpiTransactionStatus(transactionId: string, status: 'received' | 'not_received'): boolean {
    let transactions = getUpiTransactions();
    const transactionIndex = transactions.findIndex(t => t.id === transactionId);
    if (transactionIndex !== -1) {
        transactions[transactionIndex].status = status;
        
        // If payment is received, create an order record
        if (status === 'received') {
            const txn = transactions[transactionIndex];
            addOrder({
                id: txn.id,
                userId: txn.userId,
                userName: txn.userName,
                amount: txn.amount,
                paymentMethod: 'upi',
                timestamp: txn.timestamp
            });
        }
        setStoredData('upiTransactions', transactions);
        return true;
    }
    return false;
}


// Order Functions
export function getOrders(): Order[] {
    return getStoredData('orders', initialOrders);
}

export function addOrder(orderData: Omit<Order, 'items'>): Order {
    const orders = getOrders();
    const newOrder: Order = {
        ...orderData,
        items: [] // In a real app, you'd pass cart items here
    };
    const updatedOrders = [newOrder, ...orders];
    setStoredData('orders', updatedOrders);
    return newOrder;
}
