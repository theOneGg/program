'use client';

import { Modal, Tabs, Table, Card, Row, Col } from 'antd';
import { Line, Column } from '@ant-design/plots';
import type { Category } from '../types';

interface StatsModalProps {
  visible: boolean;
  onCancel: () => void;
  category?: Category | null;
}

export function StatsModal({ visible, onCancel, category }: StatsModalProps) {
  // 模拟统计数据
  const salesData = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toLocaleDateString(),
    sales: Math.floor(Math.random() * 10000),
    orders: Math.floor(Math.random() * 100)
  }));

  const productData = Array.from({ length: 10 }, (_, i) => ({
    name: `商品${i + 1}`,
    sales: Math.floor(Math.random() * 1000),
    amount: Math.floor(Math.random() * 10000)
  }));

  return (
    <Modal
      title={`${category?.name ?? '分类'} - 数据统计`}
      open={visible}
      onCancel={onCancel}
      width={1000}
      footer={null}
    >
      <Tabs
        items={[
          {
            key: 'overview',
            label: '概览',
            children: (
              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Card title="销售趋势">
                    <Line
                      data={salesData}
                      xField="date"
                      yField="sales"
                      smooth
                      point={{
                        size: 2,
                        shape: 'diamond'
                      }}
                    />
                  </Card>
                </Col>
                <Col span={12}>
                  <Card title="订单趋势">
                    <Column
                      data={salesData}
                      xField="date"
                      yField="orders"
                      label={{
                        position: 'middle'
                      }}
                    />
                  </Card>
                </Col>
              </Row>
            )
          },
          {
            key: 'products',
            label: '商品分析',
            children: (
              <Table
                dataSource={productData}
                columns={[
                  {
                    title: '商品名称',
                    dataIndex: 'name'
                  },
                  {
                    title: '销量',
                    dataIndex: 'sales',
                    sorter: (a, b) => a.sales - b.sales
                  },
                  {
                    title: '销售额',
                    dataIndex: 'amount',
                    sorter: (a, b) => a.amount - b.amount,
                    render: (val) => `¥${val.toFixed(2)}`
                  }
                ]}
              />
            )
          }
        ]}
      />
    </Modal>
  );
} 