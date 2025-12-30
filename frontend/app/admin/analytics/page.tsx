'use client';

import { Card, Row, Col, Statistic, DatePicker, Spin } from 'antd';
import { useState } from 'react';
import { Area, Pie, Column } from '@ant-design/charts';
import { 
  ShoppingOutlined, 
  DollarOutlined, 
  UserOutlined, 
  RetweetOutlined 
} from '@ant-design/icons';
import styles from './analytics.module.css';

interface AnalyticsData {
  totalSales: number;
  totalOrders: number;
  totalUsers: number;
  refundRate: number;
  salesTrend: { date: string; value: number }[];
  categoryDistribution: { category: string; value: number }[];
  userGrowth: { date: string; value: number }[];
}

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AnalyticsData>({
    totalSales: 128900,
    totalOrders: 1289,
    totalUsers: 892,
    refundRate: 2.5,
    salesTrend: [
      { date: '2024-01', value: 35000 },
      { date: '2024-02', value: 42000 },
      { date: '2024-03', value: 51900 },
    ],
    categoryDistribution: [
      { category: '电子产品', value: 45 },
      { category: '服装', value: 25 },
      { category: '食品', value: 20 },
      { category: '其他', value: 10 },
    ],
    userGrowth: [
      { date: '2024-01', value: 250 },
      { date: '2024-02', value: 320 },
      { date: '2024-03', value: 322 },
    ],
  });

  const handleDateChange = async (dates: any) => {
    if (!dates) return;
    
    setLoading(true);
    try {
      // 模拟 API 调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 模拟数据更新
      setData(prev => ({
        ...prev,
        totalSales: Math.floor(Math.random() * 200000),
        totalOrders: Math.floor(Math.random() * 2000),
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1>数据分析</h1>
      
      <div className={styles.dateFilter}>
        <DatePicker.RangePicker onChange={handleDateChange} />
      </div>

      <Spin spinning={loading}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="总销售额"
                value={data.totalSales}
                prefix={<DollarOutlined />}
                precision={2}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="总订单数"
                value={data.totalOrders}
                prefix={<ShoppingOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="用户数量"
                value={data.totalUsers}
                prefix={<UserOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="退款率"
                value={data.refundRate}
                prefix={<RetweetOutlined />}
                suffix="%"
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className={styles.charts}>
          <Col xs={24} lg={16}>
            <Card title="销售趋势">
              <Area
                data={data.salesTrend}
                xField="date"
                yField="value"
                style={{ fill: 'l(270) 0:#ffffff 0.5:#7ec2f3 1:#1890ff' }}
              />
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="品类分布">
              <Pie
                data={data.categoryDistribution}
                angleField="value"
                colorField="category"
                radius={0.8}
                label={{ type: 'outer' }}
              />
            </Card>
          </Col>
          <Col xs={24}>
            <Card title="用户增长">
              <Column
                data={data.userGrowth}
                xField="date"
                yField="value"
                label={{ position: 'top' }}
              />
            </Card>
          </Col>
        </Row>
      </Spin>
    </div>
  );
} 