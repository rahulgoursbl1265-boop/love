
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  rating: number;
  reviews: {
    user: string;
    comment: string;
    rating: number;
  }[];
  quantity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CreditAccount {
  id: string;
  name: string;
  balance: number;
  limit: number;
  mobile: string;
  pin: string;
}

export interface UpiTransaction {
  id: string;
  userId: string;
  userName: string;
  userMobile: string;
  amount: number;
  timestamp: string;
  status: 'pending' | 'received' | 'not_received';
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  paymentMethod: 'cod' | 'upi' | 'credit';
  items: CartItem[];
  timestamp: string;
}
