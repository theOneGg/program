import React from 'react';
import styles from './index.module.scss';
import { Button } from '../../../components/common';

interface OrderItemProps {
  id: string;
  orderNo: string;
  products: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }>;
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  createTime: string;
  onCancel?: () => void;
  onPay?: () => void;
}

const OrderItem: React.FC<OrderItemProps> = ({
  orderNo,
  products,
  totalAmount,
  status,
  createTime,
  onCancel,
  onPay
}) => {
  const renderStatus = () => {
    const statusMap = {
      pending: '待付款',
      paid: '已付款',
      shipped: '已发货',
      completed: '已完成',
      cancelled: '已取消'
    };
    return statusMap[status];
  };

  return (
    <div className={styles.orderItem}>
      <div className={styles.header}>
        <span>订单号：{orderNo}</span>
        <span className={styles.status}>{renderStatus()}</span>
      </div>
      <div className={styles.products}>
        {products.map(product => (
          <div key={product.id} className={styles.product}>
            <img src={product.image} alt={product?.name ?? ''} className={styles.productImage} />
            <div className={styles.productInfo}>
              <h4>{product?.name ?? ''}</h4>
              <div className={styles.productMeta}>
                <span>¥{product.price}</span>
                <span>x{product.quantity}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.footer}>
        <div className={styles.meta}>
          <span>下单时间：{createTime}</span>
          <span className={styles.total}>总计：¥{totalAmount}</span>
        </div>
        <div className={styles.actions}>
          {status === 'pending' && (
            <>
              <Button type="default" onClick={onCancel}>取消订单</Button>
              <Button type="primary" onClick={onPay}>立即付款</Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderItem; 