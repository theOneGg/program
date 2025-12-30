'use client';

import { useState } from 'react';
import { Table, Card, Space, Button, Input, Select, Tag, DatePicker, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { Order } from './types';
import { useRouter } from 'next/navigation';

const { RangePicker } = DatePicker;

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const router = useRouter();

  const statusMap = {
    pending: { text: '待付款', color: 'warning' },
    paid: { text: '已付款', color: 'processing' },
    shipped: { text: '已发货', color: 'processing' },
    completed: { text: '已完成', color: 'success' },
    cancelled: { text: '已取消', color: 'default' },
    refunded: { text: '已退款', color: 'error' }
  };

  const handleStatusChange = async (order: Order, newStatus: Order['status']) => {
    try {
      setLoading(true);
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newOrders = orders.map(o => {
        if (o.id === order.id) {
          return {
            ...o,
            status: newStatus,
            updateTime: new Date().toISOString()
          };
        }
        return o;
      });
      
      setOrders(newOrders);
      message.success('状态更新成功');
    } catch (error) {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: '订单号',
      dataIndex: 'orderNo',
      width: '15%',
      render: (orderNo: string) => (
        <a onClick={() => router.push(`/admin/orders/${orderNo}`)}>{orderNo}</a>
      )
    },
    {
      title: '用户',
      dataIndex: 'userName',
      width: '10%'
    },
    {
      title: '金额',
      dataIndex: 'totalAmount',
      width: '10%',
      render: (amount: number) => `¥${amount.toFixed(2)}`
    },
    {
      title: '支付方式',
      dataIndex: 'paymentMethod',
      width: '10%',
      render: (method: string) => ({
        alipay: '支付宝',
        wechat: '微信支付',
        card: '银行卡'
      }[method])
    },
    {
      title: '订单状态',
      dataIndex: 'status',
      width: '10%',
      render: (status: keyof typeof statusMap) => (
        <Tag color={statusMap[status].color}>
          {statusMap[status].text}
        </Tag>
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: '15%',
      render: (time: string) => new Date(time).toLocaleString()
    },
    {
      title: '操作',
      width: '20%',
      render: (_: any, record: Order) => (
        <Space>
          <Button
            type="link"
            onClick={() => router.push(`/admin/orders/${record.orderNo}`)}
          >
            查看
          </Button>
          {record.status === 'paid' && (
            <Button
              type="link"
              onClick={() => handleStatusChange(record, 'shipped')}
            >
              发货
            </Button>
          )}
          {record.status === 'pending' && (
            <Button
              type="link"
              danger
              onClick={() => handleStatusChange(record, 'cancelled')}
            >
              取消
            </Button>
          )}
        </Space>
      )
    }
  ];

  const getFilteredOrders = () => {
    return orders.filter(order => {
      const orderNoMatch = order.orderNo.toLowerCase().includes(searchText.toLowerCase());
      const statusMatch = statusFilter === 'all' ? true : order.status === statusFilter;
      return orderNoMatch && statusMatch;
    });
  };

  return (
    <Card>
      <Space direction="vertical" style={{ width: '100%' }} size="large">
        <Space wrap>
          <Input
            placeholder="搜索订单号"
            allowClear
            prefix={<SearchOutlined />}
            style={{ width: 200 }}
            onChange={e => setSearchText(e.target.value)}
          />
          <Select
            value={statusFilter}
            onChange={value => setStatusFilter(value)}
            style={{ width: 120 }}
          >
            <Select.Option value="all">全部状态</Select.Option>
            {Object.entries(statusMap).map(([key, { text }]) => (
              <Select.Option key={key} value={key}>
                {text}
              </Select.Option>
            ))}
          </Select>
          <RangePicker />
        </Space>

        <Table
          columns={columns}
          dataSource={getFilteredOrders()}
          rowKey="id"
          loading={loading}
          pagination={{
            total: orders.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: total => `共 ${total} 条`
          }}
        />
      </Space>
    </Card>
  );
} 