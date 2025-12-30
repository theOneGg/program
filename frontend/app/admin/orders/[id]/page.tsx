'use client';

import { useState, useEffect } from 'react';
import { Card, Descriptions, Table, Tag, Space, Steps } from 'antd';
import type { Order } from '../types';

const statusMap = {
  pending: { text: '待付款', color: 'warning' },
  paid: { text: '已付款', color: 'processing' },
  shipped: { text: '已发货', color: 'processing' },
  completed: { text: '已完成', color: 'success' },
  cancelled: { text: '已取消', color: 'default' },
  refunded: { text: '已退款', color: 'error' }
};

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 加载订单详情
    loadOrder();
  }, [params.id]);

  const loadOrder = async () => {
    // 模拟加载数据
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      // 模拟订单数据
      setOrder({
        id: 1,
        orderNo: 'ORD001',
        userId: 1,
        userName: '测试用户',
        status: 'paid',
        totalAmount: 299.99,
        paymentMethod: 'alipay',
        paymentStatus: 'paid',
        shippingAddress: '北京市朝阳区xxx街道',
        createTime: '2024-03-20',
        updateTime: '2024-03-20',
        products: [
          {
            id: 1,
            name: '测试商品',
            price: 299.99,
            quantity: 1,
            specs: {
              color: '红色',
              size: 'L'
            }
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  if (!order) return null;

  return (
    <Card loading={loading}>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Descriptions title="订单信息" bordered>
          <Descriptions.Item label="订单号">{order.orderNo}</Descriptions.Item>
          <Descriptions.Item label="下单用户">{order.userName}</Descriptions.Item>
          <Descriptions.Item label="订单状态">
            <Tag color={statusMap[order.status].color}>
              {statusMap[order.status].text}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="收货地址">{order.shippingAddress}</Descriptions.Item>
          <Descriptions.Item label="创建时间">{order.createTime}</Descriptions.Item>
          <Descriptions.Item label="更新时间">{order.updateTime}</Descriptions.Item>
        </Descriptions>

        <Card title="商品信息">
          <Table
            dataSource={order.products}
            pagination={false}
            columns={[
              {
                title: '商品名称',
                dataIndex: 'name'
              },
              {
                title: '规格',
                dataIndex: 'specs',
                render: (specs) => (
                  <Space>
                    {specs?.color && <Tag>颜色：{specs.color}</Tag>}
                    {specs?.size && <Tag>尺码：{specs.size}</Tag>}
                  </Space>
                )
              },
              {
                title: '单价',
                dataIndex: 'price',
                render: (price) => `¥${price.toFixed(2)}`
              },
              {
                title: '数量',
                dataIndex: 'quantity'
              },
              {
                title: '小计',
                render: (_, record) => `¥${(record.price * record.quantity).toFixed(2)}`
              }
            ]}
            summary={() => (
              <Table.Summary.Row>
                <Table.Summary.Cell index={0} colSpan={4}>总计</Table.Summary.Cell>
                <Table.Summary.Cell index={1}>
                  ¥{order.totalAmount.toFixed(2)}
                </Table.Summary.Cell>
              </Table.Summary.Row>
            )}
          />
        </Card>

        <Card title="支付信息">
          <Descriptions bordered>
            <Descriptions.Item label="支付方式">
              {{
                alipay: '支付宝',
                wechat: '微信支付',
                card: '银行卡'
              }[order.paymentMethod]}
            </Descriptions.Item>
            <Descriptions.Item label="支付状态">
              <Tag color={order.paymentStatus === 'paid' ? 'success' : 'warning'}>
                {{
                  unpaid: '待支付',
                  paid: '已支付',
                  refunded: '已退款'
                }[order.paymentStatus]}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="支付金额">
              ¥{order.totalAmount.toFixed(2)}
            </Descriptions.Item>
          </Descriptions>
        </Card>
      </Space>
    </Card>
  );
} 