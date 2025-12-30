import { request } from '../api';

interface AlipayParams {
  orderId: string;
  totalAmount: number;
  subject: string;
  returnUrl?: string;    // 支付完成后跳转页面
  notifyUrl?: string;    // 支付结果通知地址
}

interface AlipayResult {
  orderString?: string;  // APP支付参数
  formHtml?: string;     // 电脑网站支付表单
  qrCode?: string;       // 当面付二维码
  mwebUrl?: string;      // 手机网站支付链接
}

export const alipayService = {
  // 手机网站支付
  wapPay: async (params: AlipayParams): Promise<AlipayResult> => {
    const response = await request.post('/api/payments/alipay/wap', params);
    return response.data;
  },

  // 电脑网站支付
  webPay: async (params: AlipayParams): Promise<AlipayResult> => {
    const response = await request.post('/api/payments/alipay/web', params);
    return response.data;
  },

  // APP支付
  appPay: async (params: AlipayParams): Promise<AlipayResult> => {
    const response = await request.post('/api/payments/alipay/app', params);
    return response.data;
  },

  // 当面付
  facePay: async (params: AlipayParams): Promise<AlipayResult> => {
    const response = await request.post('/api/payments/alipay/face', params);
    return response.data;
  },

  // 查询订单
  queryOrder: async (orderId: string) => {
    const response = await request.get(`/api/payments/alipay/query/${orderId}`);
    return response.data;
  },

  // 关闭订单
  closeOrder: async (orderId: string) => {
    const response = await request.post(`/api/payments/alipay/close/${orderId}`);
    return response.data;
  },

  // 申请退款
  refund: async (orderId: string, amount: number, reason: string) => {
    const response = await request.post('/api/payments/alipay/refund', {
      orderId,
      amount,
      reason
    });
    return response.data;
  }
}; 