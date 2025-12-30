import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { DatePicker, Card, Table, Row, Col, Statistic, Result, Spin, Button, message } from 'antd';
import { Pie, Column } from '@ant-design/charts';
import { PaymentStats, paymentStatsService } from '@/services/payment/statistics';
import styles from './refund-statistics.module.scss';
import ExportButton from '@/components/business/ExportButton';
import { useAuth } from '../../../hooks/useAuth';
import PermissionGuard from '../../../components/auth/PermissionGuard';
import LazyChart from '../../../components/common/LazyChart';
import ErrorBoundary from '../../../components/common/ErrorBoundary';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { performanceMonitor } from '../../../utils/performance';
import { errorLogger } from '../../../utils/errorLogger';

const { RangePicker } = DatePicker;

const RefundStatisticsPage: React.FC = () => {
  const { t } = useTranslation('common');
  const { hasPermission } = useAuth();
  const [dateRange, setDateRange] = useState<[string, string]>([
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    new Date().toISOString().split('T')[0]
  ]);
  const [loading, setLoading] = useState(false);  // 添加 loading 状态
  const [error, setError] = useState<string | null>(null);
  const [payMethod, setPayMethod] = useState<'alipay' | 'wechat' | undefined>();
  const [stats, setStats] = useState<PaymentStats['refundStats'] | null>(null);
  const [reasons, setReasons] = useState<PaymentStats['refundReasons']>([]);

  useEffect(() => {
    // 监控页面加载性能
    const loadTime = performanceMonitor.pageLoadTime();
    console.log('页面加载性能:', loadTime);
  }, []);

  const loadStats = async () => {
    const perfMonitor = performanceMonitor.apiCallTime('/api/refund-stats');
    try {
      setLoading(true);
      setError(null);
      
      const [statsData, reasonsData] = await Promise.all([
        paymentStatsService.getRefundStats({
          startDate: dateRange[0],
          endDate: dateRange[1],
          payMethod
        }),
        paymentStatsService.getRefundReasons({
          startDate: dateRange[0],
          endDate: dateRange[1]
        })
      ]);

      setStats(statsData);
      setReasons(reasonsData);
      perfMonitor.end();
    } catch (error) {
      errorLogger.logApiError(error as Error, '/api/refund-stats');
      setError('加载数据失败，请重试');
      message.error('加载数据失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, [dateRange]);

  const renderContent = () => {
    if (loading) {
      return <div>加载中...</div>;
    }

    if (!hasPermission('refund:statistics:view')) {
      return (
        <Result
          status="403"
          title={t('refund.error.noPermission')}
          subTitle={t('refund.error.noPermissionDesc')}
        />
      );
    }

    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>{t('refund.title')}</h1>
          <div className={styles.actions}>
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
          </div>
        </div>

        <Row gutter={[16, 16]}>
          <Col span={6}>
            <Card>
              <Statistic
                title={t('refund.stats.totalAmount')}
                value={stats?.totalAmount}
                precision={2}
                prefix="¥"
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title={t('refund.stats.successRate')}
                value={stats ? ((stats.successCount / stats.totalCount) * 100).toFixed(1) : '0.0'}
                suffix="%"
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title={t('refund.stats.avgProcessingTime')}
                value={stats?.avgProcessingTime}
                suffix="小时"
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title={t('refund.stats.processingCount')}
                value={stats?.processingCount}
                suffix="笔"
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className={styles.charts}>
          <Col span={12}>
            <Card title={t('refund.chart.reasonTitle')}>
              <LazyChart>
                <Pie
                  data={reasons}
                  angleField="amount"
                  colorField="reason"
                  radius={0.8}
                  label={{
                    type: 'outer',
                    content: '{name} {percentage}%'
                  }}
                />
              </LazyChart>
            </Card>
          </Col>
        </Row>

        <Card title={t('refund.table.title')} className={styles.table}>
          <Table
            dataSource={reasons}
            columns={[
              {
                title: t('refund.table.reason'),
                dataIndex: 'reason',
                key: 'reason'
              },
              {
                title: t('refund.table.count'),
                dataIndex: 'count',
                key: 'count'
              },
              {
                title: t('refund.table.amount'),
                dataIndex: 'amount',
                key: 'amount',
                render: (amount: number) => `¥${amount.toFixed(2)}`
              }
            ]}
            pagination={false}
          />
        </Card>
      </div>
    );
  };

  return renderContent();
};

// 添加 getStaticProps 支持国际化
export const getStaticProps = async ({ locale }: { locale: string }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
};

export default RefundStatisticsPage;