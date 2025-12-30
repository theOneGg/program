import React, { useEffect } from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import OrderItem from '@/components/business/OrderItem';
import { fetchOrders } from '@/store/modules/order';
import styles from './index.module.scss';

const OrderListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  
  useEffect(() => {
    dispatch(fetchOrders({ page: 1, pageSize: 10 }));
  }, [dispatch]);

  // 模拟订单数据
  const orders = [
    {
      id: '1',
      orderNo: 'ORD20240101001',
      products: [
        {
          id: '1',
          name: '商品1',
          price: 999,
          quantity: 1,
          image: '/images/product-1.jpg'
        }
      ],
      totalAmount: 999,
      status: 'pending' as const,
      createTime: '2024-01-01 12:00:00'
    },
    {
      id: '2',
      orderNo: 'ORD20240101002',
      products: [
        {
          id: '2',
          name: '商品2',
          price: 499,
          quantity: 2,
          image: '/images/product-2.jpg'
        }
      ],
      totalAmount: 998,
      status: 'paid' as const,
      createTime: '2024-01-01 13:00:00'
    }
  ];

  const handleCancel = (orderId: string) => {
    console.log('取消订单:', orderId);
  };

  const handlePay = (orderId: string) => {
    console.log('支付订单:', orderId);
  };

  return (
    <div className={styles.container}>
      <h1>我的订单</h1>
      
      <div className={styles.filters}>
        <span className={styles.filterItem}>全部</span>
        <span className={styles.filterItem}>待付款</span>
        <span className={styles.filterItem}>待发货</span>
        <span className={styles.filterItem}>待收货</span>
        <span className={styles.filterItem}>已完成</span>
      </div>

      <div className={styles.orderList}>
        {orders.map(order => (
          <OrderItem
            key={order.id}
            {...order}
            onCancel={() => handleCancel(order.id)}
            onPay={() => handlePay(order.id)}
          />
        ))}
      </div>

      {orders.length === 0 && (
        <div className={styles.empty}>
          <p>暂无订单</p>
        </div>
      )}
    </div>
  );
};

export default OrderListPage; 