import { request } from './api';

export interface ExportParams {
  startDate: string;
  endDate: string;
  type: 'payment' | 'refund';
  format: 'xlsx' | 'csv';
  payMethod?: 'alipay' | 'wechat';
}

export const exportService = {
  // 导出支付数据
  exportPaymentData: async (params: ExportParams) => {
    const response = await request.get('/export/payments', {
      params,
      responseType: 'blob'
    });
    return response.data;
  },

  // 导出退款数据
  exportRefundData: async (params: ExportParams) => {
    const response = await request.get('/export/refunds', {
      params,
      responseType: 'blob'
    });
    return response.data;
  }
}; 