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
