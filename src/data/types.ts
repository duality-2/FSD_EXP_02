// src/data/types.ts

export interface Rating {
  stars: number;
  count: number;
}

export interface Product {
  id: string;
  name: string;
  priceCents: number;
  image: string;
  rating: Rating;
  keywords: string[];
  type?: string;
  sizeChartLink?: string;
}

export interface CartItem {
  id: string;
  name: string;
  priceCents: number;
  image: string;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  orders: Order[];
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  orderDate: string;
}
