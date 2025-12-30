import React, { useState, useEffect } from 'react';
import { DatePicker, Select, Card, Statistic, Row, Col } from 'antd';
import { Line, Pie } from '@ant-design/charts';
import { paymentStatsService } from '@/services/payment/statistics';
import styles from './statistics.module.scss';
import { PaymentStats, PaymentTrend } from '@/services/payment/statistics';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

const PaymentStatisticsPage: React.FC = () => {
  const [dateRange, setDateRange] = useState<[string, string]>([
    // 默认显示最近30天
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    new Date().toISOString().split('T')[0]
  ]);
  const [payMethod, setPayMethod] = useState<'alipay' | 'wechat' | undefined>();
  const [stats, setStats] = useState<PaymentStats | null>(null);
  const [trends, setTrends] = useState<PaymentTrend[]>([]);
  const [distribution, setDistribution] = useState<any[]>([]);

  // 加载统计数据
  const loadStats = async () => {
    try {
      const [statsData, trendsData, distributionData] = await Promise.all([
        paymentStatsService.getStats({
          startDate: dateRange[0],
          endDate: dateRange[1],
          payMethod
        }),
        paymentStatsService.getTrends({
          startDate: dateRange[0],
          endDate: dateRange[1],
          payMethod
        }),
        paymentStatsService.getMethodDistribution({
          startDate: dateRange[0],
          endDate: dateRange[1]
        })
      ]);

      setStats(statsData);
      setTrends(trendsData);
      setDistribution(distributionData);
    } catch (error) {
      console.error('Failed to load payment statistics:', error);
    }
  };

  useEffect(() => {
    loadStats();
  }, [dateRange, payMethod]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>支付统计</h1>
        <div className={styles.filters}>
          <RangePicker
            value={[dayjs(dateRange[0]), dayjs(dateRange[1])]}
            onChange={(dates) => {
              if (dates) {
                setDateRange([
                  dates[0]!.format('YYYY-MM-DD'),
                  dates[1]!.format('YYYY-MM-DD')
                ]);
              }
            }}
          />
          <Select
            placeholder="支付方式"
            allowClear
            value={payMethod}
            onChange={setPayMethod}
            options={[
              { label: '支付宝', value: 'alipay' },
              { label: '微信支付', value: 'wechat' }
            ]}
          />
        </div>
      </div>

      <Row gutter={[16, 16]}>
        <Col span={6}>
          <Card>
            <Statistic
              title="支付总金额"
              value={stats?.totalAmount}
              precision={2}
              prefix="¥"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="支付成功率"
              value={stats ? (stats.successCount / stats.totalCount) * 100 : 0}
              precision={2}
              suffix="%"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="退款金额"
              value={stats?.refundAmount}
              precision={2}
              prefix="¥"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="退款笔数"
              value={stats?.refundCount}
            />
          </Card>
        </Col>
      </Row>

      <Card title="支付趋势" className={styles.chart}>
        <Line
          data={trends}
          xField="date"
          yField="amount"
          seriesField="type"
          point={{
            size: 4,
            shape: 'diamond'
          }}
        />
      </Card>

      <Card title="支付方式分布" className={styles.chart}>
        <Pie
          data={distribution}
          angleField="value"
          colorField="type"
          radius={0.8}
          label={{
            type: 'outer',
            content: '{name} {percentage}'
          }}
        />
      </Card>
    </div>
  );
};

export default PaymentStatisticsPage; 