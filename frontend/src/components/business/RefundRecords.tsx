import React from 'react';
import { Table } from 'antd';
import type { PaymentLog } from '@/services/payment/log';
import styles from './RefundRecords.module.scss';

interface RefundRecordsProps {
  records: PaymentLog[];
}

const RefundRecords: React.FC<RefundRecordsProps> = ({ records }) => {
  const columns = [
    {
      title: '退款编号',
      dataIndex: 'refundId',
      key: 'refundId'
    },
    {
      title: '退款金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number) => `¥${amount.toFixed(2)}`
    },
    {
      title: '退款原因',
      dataIndex: 'refundReason',
      key: 'refundReason'
    },
    {
      title: '退款状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, string> = {
          created: '待处理',
          processing: '处理中',
          success: '已完成',
          failed: '已失败'
        };
        return statusMap[status] || status;
      }
    },
    {
      title: '退款时间',
      dataIndex: 'refundTime',
      key: 'refundTime'
    }
  ];

  return (
    <div className={styles.container}>
      <h3>退款记录</h3>
      <Table
        columns={columns}
        dataSource={records}
        rowKey="id"
        pagination={false}
      />
    </div>
  );
};

export default RefundRecords; 