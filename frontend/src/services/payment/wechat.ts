import { request } from '../api';

interface WechatPayParams {
  orderId: string;
  totalAmount: number;
  description: string;
  openId?: string;  // JSAPI支付需要
}

interface WechatPayResult {
  appId: string;
  timeStamp: string;
  nonceStr: string;
  package: string;
  signType: 'MD5' | 'HMAC-SHA256';
  paySign: string;
}

export const wechatPayService = {
  // 创建支付订单
  createOrder: async (params: WechatPayParams) => {
    const response = await request.post('/api/payments/wechat/create', params);
    return response.data;
  },

  // JSAPI支付
  jsapiPay: async (params: WechatPayParams): Promise<WechatPayResult> => {
    if (!params.openId) {
      throw new Error('OpenID is required for JSAPI payment');
    }
    const response = await request.post('/api/payments/wechat/jsapi', params);
    return response.data;
  },

  // H5支付
  h5Pay: async (params: WechatPayParams) => {
    const response = await request.post('/api/payments/wechat/h5', params);
    return response.data;
  },

  // 扫码支付
  nativePay: async (params: WechatPayParams) => {
    const response = await request.post('/api/payments/wechat/native', params);
    return response.data;
  },

  // 查询订单
  queryOrder: async (orderId: string) => {
    const response = await request.get(`/api/payments/wechat/query/${orderId}`);
    return response.data;
  },

  // 关闭订单
  closeOrder: async (orderId: string) => {
    const response = await request.post(`/api/payments/wechat/close/${orderId}`);
    return response.data;
  },

  // 申请退款
  refund: async (orderId: string, amount: number, reason: string) => {
    const response = await request.post(`/api/payments/wechat/refund`, {
      orderId,
      amount,
      reason
    });
    return response.data;
  }
}; 