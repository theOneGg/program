import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Button } from '@/components/common';
import styles from './payment.module.scss';
import { paymentService } from '@/services/payment';
import { wechatPayService } from '@/services/payment/wechat';
import { wechatPay } from 'shared';
import { alipayService } from '@/services/payment/alipay';
import { paymentLogger } from '@/middleware/payment-logger';

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
}

interface OrderInfo {
  orderNo: string;
  totalAmount: number;
  products: Array<{
    name: string;
    price: number;
    quantity: number;
  }>;
}

const PAYMENT_TIMEOUT = 5 * 60 * 1000; // 5分钟超时

const PaymentPage: React.FC = () => {
  const router = useRouter();
  const { orderId } = router.query;
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [orderInfo, setOrderInfo] = useState<OrderInfo>({
    orderNo: '',
    totalAmount: 0,
    products: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout>();

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'alipay',
      name: '支付宝',
      icon: '/icons/alipay.png'
    },
    {
      id: 'wechat',
      name: '微信支付',
      icon: '/icons/wechat.png'
    }
  ];

  useEffect(() => {
    if (orderId) {
      // TODO: 获取订单信息
      setOrderInfo({
        orderNo: 'ORD20240101001',
        totalAmount: 999,
        products: [
          {
            name: '示例商品',
            price: 999,
            quantity: 1
          }
        ]
      });
    }
  }, [orderId]);

  const handleAlipayPay = async () => {
    let paymentLogId: string | null = null;

    try {
      setLoading(true);
      setError('');

      // 记录支付开始
      const logResult = await paymentLogger.logPaymentStart({
        orderId: String(orderId),
        method: 'alipay',
        amount: orderInfo.totalAmount,
        requestData: {
          orderId,
          totalAmount: orderInfo.totalAmount,
          subject: `订单${orderInfo.orderNo}`
        }
      });
      
      paymentLogId = logResult?.id || null;

      // 判断当前环境
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );

      let payResult;
      if (isMobile) {
        // 手机网站支付
        payResult = await alipayService.wapPay({
          orderId: String(orderId),
          totalAmount: orderInfo.totalAmount,
          subject: `订单${orderInfo.orderNo}`,
          returnUrl: `${(typeof window !== 'undefined' ? window.location.origin : '')}/payment/success?orderId=${orderId}`
        });
        
        // 跳转到支付宝（确保返回结果存在）
        if (payResult?.mwebUrl) {
          window.location.href = payResult.mwebUrl;
        } else {
          throw new Error('支付返回数据缺失 mwebUrl');
        }
      } else {
        // 电脑网站支付
        payResult = await alipayService.webPay({
          orderId: String(orderId),
          totalAmount: orderInfo.totalAmount,
          subject: `订单${orderInfo.orderNo}`,
          returnUrl: `${(typeof window !== 'undefined' ? window.location.origin : '')}/payment/success?orderId=${orderId}`
        });
        
        // 创建临时表单并提交
        const div = document.createElement('div');
        if (payResult?.formHtml) {
          div.innerHTML = payResult.formHtml;
          document.body.appendChild(div);
          (div.children[0] as HTMLFormElement).submit();
          document.body.removeChild(div);
        } else {
          throw new Error('支付返回数据缺失 formHtml');
        }
      }

      // 记录支付成功
      if (paymentLogId) {
        await paymentLogger.logPaymentResult(paymentLogId, {
          status: 'success',
          responseData: payResult
        });
      }
    } catch (err) {
      const error = err as Error;
      console.error('支付宝支付失败:', error);
      
      // 记录支付失败
      if (paymentLogId) {
        await paymentLogger.logPaymentResult(paymentLogId, {
          status: 'failed',
          responseData: null,
          errorCode: 'PAYMENT_FAILED',
          errorMessage: error.message
        });
      }

      setError(error.message || '支付失败，请重试');
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    if (!selectedMethod || !orderId) return;

    try {
      if (selectedMethod === 'alipay') {
        await handleAlipayPay();
      } else if (selectedMethod === 'wechat') {
        await handleWechatPay();
      }
    } catch (err) {
      const error = err as Error;
      setError(error.message || '支付失败，请重试');
      setLoading(false);
    }
  };

  const handleWechatPay = async () => {
    try {
      let payResult;
      
      if (wechatPay.isWechatBrowser()) {
        // 微信内支付，使用JSAPI支付
        payResult = await wechatPayService.jsapiPay({
          orderId: String(orderId),
          totalAmount: orderInfo.totalAmount,
          description: `订单${orderInfo.orderNo}`,
          openId: 'user_open_id' // 需要从用户信息中获取
        });
        
        // 调起微信支付
        const success = await wechatPay.callPay(payResult);
        if (!success) {
          throw new Error('支付已取消');
        }
      } else {
        // 非微信环境，使用H5支付
        payResult = await wechatPayService.h5Pay({
          orderId: String(orderId),
          totalAmount: orderInfo.totalAmount,
          description: `订单${orderInfo.orderNo}`
        });
        
        // 跳转到微信支付页面
        window.location.href = payResult.mwebUrl;
      }
    } catch (err) {
      const error = err as Error;
      console.error('微信支付失败:', error);
      setError(error.message || '支付失败，请重试');
      setLoading(false);
    }
  };

  // 清理超时定时器
  useEffect(() => {
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [timeoutId]);

  return (
    <div className={styles.container}>
      <div className={styles.paymentBox}>
        <h2>订单支付</h2>
        
        <div className={styles.orderInfo}>
          <p>订单号：{orderInfo.orderNo}</p>
          <p className={styles.amount}>支付金额：<span>¥{orderInfo.totalAmount}</span></p>
        </div>

        <div className={styles.methods}>
          <h3>选择支付方式</h3>
          {paymentMethods.map(method => (
            <div
              key={method.id}
              className={`${styles.methodItem} ${selectedMethod === method.id ? styles.selected : ''}`}
              onClick={() => setSelectedMethod(method.id)}
            >
              <img src={method.icon} alt={method?.name ?? ''} />
              <span>{method?.name ?? ''}</span>
            </div>
          ))}
        </div>

        {error && <div className={styles.error}>{error}</div>}
        
        <Button 
          type="primary" 
          onClick={handlePayment}
          disabled={!selectedMethod || loading}
          loading={loading}
        >
          {loading ? '处理中...' : '确认支付'}
        </Button>
      </div>
    </div>
  );
};

export default PaymentPage; 