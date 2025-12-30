import { paymentLogService } from '@/services/payment/log';

interface PaymentLogParams {
  status: 'success' | 'failed';
  responseData: any;
  errorCode?: string;
  errorMessage?: string;
  type?: 'payment' | 'refund';
}

export const paymentLogger = {
  // 记录支付开始
  async logPaymentStart(params: {
    orderId: string;
    method: 'alipay' | 'wechat';
    amount: number;
    requestData: any;
    type?: 'payment' | 'refund';
  }) {
    try {
      return await paymentLogService.create({
        orderId: params.orderId,
        paymentNo: `PAY${Date.now()}`,
        method: params.method,
        amount: params.amount,
        status: 'created',
        type: params.type || 'payment',
        requestData: params.requestData,
        responseData: null
      });
    } catch (error) {
      console.error('Failed to create payment log:', error);
      return null;
    }
  },

  // 记录支付结果
  async logPaymentResult(logId: string, params: PaymentLogParams) {
    try {
      await paymentLogService.update(logId, {
        status: params.status,
        responseData: params.responseData,
        errorCode: params.errorCode,
        errorMessage: params.errorMessage,
        updateTime: new Date().toISOString()
      });
    } catch (error) {
      console.error('Failed to update payment log:', error);
    }
  }
}; 