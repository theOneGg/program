import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Button, message } from 'antd';
import styles from './detail.module.scss';
import RefundModal from '@/components/business/RefundModal';
import { request } from '@/services/api';
import { PaymentLog, paymentLogService } from '@/services/payment/log';
import RefundRecords from '@/components/business/RefundRecords';

interface OrderDetail {
  id: string;
  orderNo: string;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  createTime: string;
  payTime?: string;
  shipTime?: string;
  completeTime?: string;
  products: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }>;
  totalAmount: number;
  address: {
    name: string;
    phone: string;
    province: string;
    city: string;
    district: string;
    detail: string;
  };
}

const OrderDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [refundVisible, setRefundVisible] = useState(false);
  const [refundRecords, setRefundRecords] = useState<PaymentLog[]>([]);

  const loadOrderDetail = async () => {
    if (id) {
      try {
        const response = await request.get(`/orders/${id}`);
        setOrder(response.data);
      } catch (error) {
        console.error('Failed to load order:', error);
        message.error('加载订单详情失败');
      }
    }
  };

  const loadRefundRecords = async () => {
    if (id) {
      try {
        const records = await paymentLogService.getRefundLogs(String(id));
        setRefundRecords(records);
      } catch (error) {
        console.error('Failed to load refund records:', error);
        message.error('加载退款记录失败');
      }
    }
  };

  useEffect(() => {
    if (id) {
      // TODO: 从API获取订单详情
      setOrder({
        id: String(id),
        orderNo: 'ORD20240101001',
        status: 'pending',
        createTime: '2024-01-01 12:00:00',
        products: [
          {
            id: '1',
            name: '示例商品1',
            price: 999,
            quantity: 1,
            image: '/images/product-1.jpg'
          }
        ],
        totalAmount: 999,
        address: {
          name: '张三',
          phone: '13800138000',
          province: '广东省',
          city: '深圳市',
          district: '南山区',
          detail: '科技园路123号'
        }
      });
    }
  }, [id]);

  useEffect(() => {
    loadRefundRecords();
  }, [id]);

  if (!order) return <div>加载中...</div>;

  const renderStatus = () => {
    const statusMap = {
      pending: '待付款',
      paid: '已付款',
      shipped: '已发货',
      completed: '已完成',
      cancelled: '已取消'
    };
    return statusMap[order.status];
  };

  const renderTimeline = () => {
    const timeline = [
      {
        time: order.createTime,
        text: '订单创建'
      },
      order.payTime && {
        time: order.payTime,
        text: '支付完成'
      },
      order.shipTime && {
        time: order.shipTime,
        text: '商品发货'
      },
      order.completeTime && {
        time: order.completeTime,
        text: '订单完成'
      }
    ].filter(Boolean);

    return (
      <div className={styles.timeline}>
        {timeline.map((item, index) => item && (
          <div key={index} className={styles.timelineItem}>
            <div className={styles.timelineTime}>{item.time}</div>
            <div className={styles.timelineText}>{item.text}</div>
          </div>
        ))}
      </div>
    );
  };

  const handleRefundSuccess = () => {
    setRefundVisible(false);
    loadOrderDetail();
    loadRefundRecords();
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>订单详情</h1>
        <div className={styles.status}>{renderStatus()}</div>
      </div>

      <div className={styles.section}>
        <h3>订单信息</h3>
        <div className={styles.info}>
          <p>订单编号：{order.orderNo}</p>
          <p>创建时间：{order.createTime}</p>
        </div>
      </div>

      <div className={styles.section}>
        <h3>收货信息</h3>
        <div className={styles.info}>
          <p>收货人：{order.address?.name ?? '-'}</p>
          <p>联系电话：{order.address?.phone ?? '-'}</p>
          <p>收货地址：{order.address?.province ?? ''}{order.address?.city ?? ''}{order.address?.district ?? ''}{order.address?.detail ?? ''}</p>
        </div>
      </div>

      <div className={styles.section}>
        <h3>商品信息</h3>
        <div className={styles.products}>
          {order.products.map(product => (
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
        <div className={styles.total}>
          总计：<span>¥{order.totalAmount}</span>
        </div>
      </div>

      {renderTimeline()}

      {order.status === 'pending' && (
        <div className={styles.actions}>
          <Button type="default" onClick={() => console.log('取消订单')}>取消订单</Button>
          <Button type="primary" onClick={() => console.log('立即支付')}>立即支付</Button>
        </div>
      )}

      {order.status === 'paid' && (
        <Button 
          type="primary" 
          danger
          onClick={() => setRefundVisible(true)}
        >
          申请退款
        </Button>
      )}

      <RefundModal
        visible={refundVisible}
        orderId={order.id}
        maxAmount={order.totalAmount}
        onSuccess={handleRefundSuccess}
        onCancel={() => setRefundVisible(false)}
      />

      {refundRecords.length > 0 && (
        <RefundRecords records={refundRecords} />
      )}
    </div>
  );
};

export default OrderDetailPage; 