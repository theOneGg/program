"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wechatPay = void 0;
exports.wechatPay = {
    // 检查是否在微信浏览器中
    isWechatBrowser() {
        if (typeof window === 'undefined')
            return false;
        const ua = window.navigator.userAgent.toLowerCase();
        return ua.indexOf('micromessenger') !== -1;
    },
    // 调起微信支付
    callPay(payParams) {
        return new Promise((resolve, reject) => {
            if (typeof window.WeixinJSBridge === 'undefined') {
                reject(new Error('WeixinJSBridge not found'));
                return;
            }
            window.WeixinJSBridge.invoke('getBrandWCPayRequest', {
                ...payParams,
                timestamp: payParams.timeStamp // 注意这里的大小写
            }, (res) => {
                if (res.err_msg === 'get_brand_wcpay_request:ok') {
                    resolve(true);
                }
                else if (res.err_msg === 'get_brand_wcpay_request:cancel') {
                    resolve(false);
                }
                else {
                    reject(new Error(res.err_msg));
                }
            });
        });
    }
};
