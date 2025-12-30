// 微信支付工具函数
interface WechatPayResult {
  appId: string;
  timeStamp: string;
  nonceStr: string;
  package: string;
  signType: 'MD5' | 'HMAC-SHA256';
  paySign: string;
}

export const wechatPay = {
  // 检查是否在微信浏览器中
  isWechatBrowser(): boolean {
    if (typeof window === 'undefined') return false;
    const ua = window.navigator.userAgent.toLowerCase();
    return ua.indexOf('micromessenger') !== -1;
  },

  // 调起微信支付
  callPay(payParams: WechatPayResult): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (typeof window.WeixinJSBridge === 'undefined') {
        reject(new Error('WeixinJSBridge not found'));
        return;
      }

      window.WeixinJSBridge.invoke(
        'getBrandWCPayRequest',
        {
          ...payParams,
          timestamp: payParams.timeStamp // 注意这里的大小写
        },
        (res: any) => {
          if (res.err_msg === 'get_brand_wcpay_request:ok') {
            resolve(true);
          } else if (res.err_msg === 'get_brand_wcpay_request:cancel') {
            resolve(false);
          } else {
            reject(new Error(res.err_msg));
          }
        }
      );
    });
  }
};

// 声明全局类型
declare global {
  interface Window {
    WeixinJSBridge?: {
      invoke: (
        method: string,
        params: any,
        callback: (res: any) => void
      ) => void;
    };
  }
}


