import { request } from '../api';

export interface RefundParams {
  orderId: string;
  amount: number;
  reason: string;
  refundNo?: string;
  operatorId?: string;
}

export interface RefundResult {
  refundId: string;
  status: 'processing' | 'success' | 'failed';
  refundNo: string;
  refundTime: string;
  amount: number;
}

export const refundService = {
  // 申请退款
  create: async (params: RefundParams): Promise<RefundResult> => {
    const response = await request.post('/payments/refund', params);
    return response.data;
  },

  // 查询退款状态
  getStatus: async (refundId: string): Promise<RefundResult> => {
    const response = await request.get(`/payments/refund/${refundId}/status`);
    return response.data;
  },

  // 获取退款记录
  getList: async (orderId: string): Promise<RefundResult[]> => {
    const response = await request.get(`/payments/refund/list`, {
      params: { orderId }
    });
    return response.data;
  }
}; 