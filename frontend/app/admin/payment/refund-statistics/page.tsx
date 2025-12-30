'use client';

import { Card, DatePicker, Button, Spin, message, Empty, Alert } from 'antd';
import { DownloadOutlined, ReloadOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { Line, Column } from '@ant-design/charts';
import * as XLSX from 'xlsx';
import styles from './refund-statistics.module.css';

export default function RefundStatisticsPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<[string, string] | null>(null);
  
  // 模拟数据
  const [lineData, setLineData] = useState([
    { date: '2024-01', value: 3500 },
    { date: '2024-02', value: 2800 },
    { date: '2024-03', value: 4200 },
  ]);

  const [columnData, setColumnData] = useState([
    { category: '商品质量', value: 38 },
    { category: '物流问题', value: 25 },
    { category: '商品损坏', value: 15 },
    { category: '其他原因', value: 22 },
  ]);

  const handleFilter = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // 模拟 API 调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 模拟数据更新
      setLineData([
        { date: '2024-01', value: Math.floor(Math.random() * 5000) },
        { date: '2024-02', value: Math.floor(Math.random() * 5000) },
        { date: '2024-03', value: Math.floor(Math.random() * 5000) },
      ]);
      
      message.success('数据已更新');
    } catch (err) {
      setError('获取数据失败，请重试');
      message.error('筛选失败');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      setLoading(true);
      const data = [
        ['日期', '退款金额'],
        ...lineData.map(item => [item.date, item.value])
      ];
      
      const worksheet = XLSX.utils.aoa_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
      
      XLSX.writeFile(workbook, 'refund-statistics.xlsx');
      message.success('导出成功');
    } catch (error) {
      console.error('Export failed:', error);
      message.error('导出失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>退款统计</h1>
        <Button
          icon={<ReloadOutlined />}
          onClick={handleFilter}
          className={styles.refreshButton}
        >
          刷新数据
        </Button>
      </div>
      
      {error && (
        <Alert
          message="错误"
          description={error}
          type="error"
          showIcon
          className={styles.alert}
          closable
          onClose={() => setError(null)}
        />
      )}

      <Card className={styles.mainCard}>
        <div className={styles.toolbar}>
          <div className={styles.filters}>
            <DatePicker.RangePicker 
              data-testid="date-picker"
              onChange={(dates) => setDateRange(dates as any)}
              className={styles.datePicker}
            />
            <Button 
              type="primary" 
              data-testid="filter-submit"
              onClick={handleFilter}
              loading={loading}
            >
              筛选
            </Button>
          </div>
          <Button 
            data-testid="export-button"
            icon={<DownloadOutlined />}
            onClick={handleExport}
            loading={loading}
          >
            导出数据
          </Button>
        </div>

        <Spin spinning={loading}>
          <div className={styles.charts}>
            <Card title="退款金额趋势" className={styles.chartCard}>
              {lineData.length > 0 ? (
                <Line
                  data={lineData}
                  xField="date"
                  yField="value"
                  point={{
                    size: 5,
                    shape: 'diamond',
                  }}
                  label={{
                    style: {
                      fill: '#aaa',
                    },
                  }}
                />
              ) : (
                <Empty description="暂无数据" />
              )}
            </Card>

            <Card title="退款原因分布" className={styles.chartCard}>
              {columnData.length > 0 ? (
                <Column
                  data={columnData}
                  xField="category"
                  yField="value"
                  label={{
                    position: 'top',
                  }}
                />
              ) : (
                <Empty description="暂无数据" />
              )}
            </Card>
          </div>
        </Spin>
      </Card>
    </div>
  );
} 