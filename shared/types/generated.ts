// Auto-generated DTOs from shared/openapi.yaml (initial draft)
// Keep in sync with shared/openapi.yaml

export interface LoginParams {
  username: string;
  password: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface UpdateUserDTO {
  username?: string;
  email?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  images?: string[];
}

export interface CreateOrderProduct {
  id: string;
  quantity: number;
}

export interface CreateOrderDTO {
  userId: string;
  products: CreateOrderProduct[];
}

export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'completed';

export interface Order {
  id: string;
  userId: string;
  products: CreateOrderProduct[];
  totalAmount: number;
  status: OrderStatus;
}

export type PaymentMethod = 'alipay' | 'wechat';

export interface CreatePaymentDTO {
  orderId: string;
  method: PaymentMethod;
}

export interface PaymentResult {
  paymentUrl: string;
  paymentNo: string;
}

export type PaymentState = 'pending' | 'success' | 'failed';

export interface PaymentStatus {
  status: PaymentState;
  message?: string;
}


