import { request } from '../api';

export interface PaymentStats {
  totalAmount: number;
  totalCount: number;
  successAmount: number;
  successCount: number;
  failedCount: number;
  refundAmount: number;
  refundCount: number;
  refundStats: {
    totalAmount: number;
    totalCount: number;
    processingCount: number;
    successCount: number;
    failedCount: number;
    avgProcessingTime: number;  // 平均处理时间（小时）
  };
  refundReasons: Array<{
    reason: string;
    count: number;
    amount: number;
  }>;
}

export interface PaymentTrend {
  date: string;
  amount: number;
  count: number;
}

export const paymentStatsService = {
  // 获取支付统计数据
  getStats: async (params: {
    startDate: string;
    endDate: string;
    payMethod?: 'alipay' | 'wechat';
  }): Promise<PaymentStats> => {
    const response = await request.get('/api/payments/statistics', { params });
    return response.data;
  },

  // 获取支付趋势数据
  getTrends: async (params: {
    startDate: string;
    endDate: string;
    payMethod?: 'alipay' | 'wechat';
  }): Promise<PaymentTrend[]> => {
    const response = await request.get('/api/payments/trends', { params });
    return response.data;
  },

  // 获取支付方式分布
  getMethodDistribution: async (params: {
    startDate: string;
    endDate: string;
  }) => {
    const response = await request.get('/api/payments/method-distribution', { params });
    return response.data;
  },

  // 获取退款统计
  getRefundStats: async (params: {
    startDate: string;
    endDate: string;
    payMethod?: 'alipay' | 'wechat';
  }): Promise<PaymentStats['refundStats']> => {
    const response = await request.get('/api/payments/refund-statistics', { params });
    return response.data;
  },

  // 获取退款原因分布
  getRefundReasons: async (params: {
    startDate: string;
    endDate: string;
  }): Promise<PaymentStats['refundReasons']> => {
    const response = await request.get('/api/payments/refund-reasons', { params });
    return response.data;
  }
}; 