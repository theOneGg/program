import { request } from '../api';

export interface PaymentLog {
  id: string;
  orderId: string;
  paymentNo: string;
  method: 'alipay' | 'wechat';
  type: 'payment' | 'refund';
  amount: number;
  status: 'created' | 'processing' | 'success' | 'failed';
  errorCode?: string;
  errorMessage?: string;
  requestData: any;
  responseData: any;
  createTime: string;
  updateTime: string;
  refundId?: string;
  refundTime?: string;
  refundReason?: string;
}

export const paymentLogService = {
  // 创建支付日志
  create: async (data: Omit<PaymentLog, 'id' | 'createTime' | 'updateTime'>) => {
    const response = await request.post('/payment-logs', data);
    return response.data;
  },

  // 更新支付日志
  update: async (id: string, data: Partial<PaymentLog>) => {
    const response = await request.patch(`/payment-logs/${id}`, data);
    return response.data;
  },

  // 获取支付日志列表
  getList: async (params: { orderId?: string; startTime?: string; endTime?: string }) => {
    const response = await request.get('/payment-logs', { params });
    return response.data;
  },

  // 获取支付日志详情
  getDetail: async (id: string) => {
    const response = await request.get(`/payment-logs/${id}`);
    return response.data;
  },

  // 获取退款日志
  getRefundLogs: async (orderId: string): Promise<PaymentLog[]> => {
    const response = await request.get('/payment-logs', {
      params: { orderId, type: 'refund' }
    });
    return response.data;
  }
}; 