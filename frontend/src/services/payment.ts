import { request } from './api';

export interface CreatePaymentDTO {
  orderId: string;
  method: 'alipay' | 'wechat';
}

export interface PaymentResult {
  paymentUrl: string;  // 支付跳转链接
  paymentNo: string;   // 支付单号
}

export interface PaymentStatus {
  status: 'pending' | 'success' | 'failed';
  message?: string;
}

export const paymentService = {
  // 创建支付订单
  create: async (data: CreatePaymentDTO): Promise<PaymentResult> => {
    const response = await request.post('/api/payments', data);
    return response.data;
  },

  // 查询支付状态
  getStatus: async (paymentNo: string): Promise<PaymentStatus> => {
    const response = await request.get(`/api/payments/${paymentNo}/status`);
    return response.data;
  }
}; 