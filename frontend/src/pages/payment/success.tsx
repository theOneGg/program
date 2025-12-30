import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Button } from '@/components/common';
import styles from './success.module.scss';

interface PaymentResult {
  orderNo: string;
  totalAmount: number;
  payTime: string;
  payMethod: string;
}

const PaymentSuccessPage: React.FC = () => {
  const router = useRouter();
  const { orderId } = router.query;
  const [paymentInfo, setPaymentInfo] = useState<PaymentResult | null>(null);

  useEffect(() => {
    if (orderId) {
      // TODO: 获取支付结果详情
      setPaymentInfo({
        orderNo: 'ORD20240101001',
        totalAmount: 999,
        payTime: '2024-01-01 12:00:00',
        payMethod: '支付宝'
      });
    }
  }, [orderId]);

  if (!paymentInfo) return <div>加载中...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.successBox}>
        <div className={styles.icon}>
          <svg viewBox="0 0 24 24" width="48" height="48">
            <path
              fill="currentColor"
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
            />
          </svg>
        </div>
        <h1>支付成功</h1>
        
        <div className={styles.info}>
          <div className={styles.item}>
            <span className={styles.label}>订单编号：</span>
            <span>{paymentInfo.orderNo}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>支付金额：</span>
            <span className={styles.amount}>¥{paymentInfo.totalAmount}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>支付方式：</span>
            <span>{paymentInfo.payMethod}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>支付时间：</span>
            <span>{paymentInfo.payTime}</span>
          </div>
        </div>

        <div className={styles.actions}>
          <Button type="default" onClick={() => router.push('/orders')}>
            查看订单
          </Button>
          <Button type="primary" onClick={() => router.push('/')}>
            继续购物
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessPage; 