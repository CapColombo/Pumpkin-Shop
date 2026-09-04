import { User } from "../types";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name?: string;
  phone?: string;
}

export interface UpdateUserRequest {
  name?: string;
  phone?: string;
  address?: string;
  avatar?: string;
}

export interface ProductCreateRequest {
  name: string;
  categoryId: number;
  description?: string;
  price: number;
  oldPrice?: number | null;
  images: string[];
  inStock?: boolean;
  quantity?: number;
  novelty?: boolean;
  popular?: boolean;
}

export interface OrderCreateRequest {
  items: OrderItemCreateRequest[];
  total: number;
  contact: OrderContactRequest;
  payMethod: string;
}

export interface OrderItemCreateRequest {
  productId: number;
  quantity: number;
  price: number;
}

export interface OrderContactRequest {
  name: string;
  phone: string;
  email?: string;
  address: string;
}

export interface FavoriteResponse {
  isFavorite: boolean;
  message: string;
}

export interface PaymentInitResponse {
  orderId: number;
  paymentId: string;
  paymentUrl: string;
  status: string;
}

export interface UploadImageResponse {
  url: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
