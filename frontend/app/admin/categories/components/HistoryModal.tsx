'use client';

import { Modal, Table, Tag } from 'antd';
import { useState, useEffect } from 'react';
import type { CategoryHistory, HistoryModalProps } from '../types';

export function HistoryModal({ visible, onCancel, categoryId }: HistoryModalProps) {
  const [history, setHistory] = useState<CategoryHistory[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (visible && categoryId) {
      loadHistory();
    }
  }, [visible, categoryId]);

  const loadHistory = async () => {
    setLoading(true);
    try {
      // 模拟加载历史数据
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockHistory: CategoryHistory[] = [
        {
          id: 1,
          categoryId,
          categoryName: '测试分类',
          changeType: 'create',
          operator: 'Admin',
          createTime: new Date().toISOString()
        },
        {
          id: 2,
          categoryId,
          categoryName: '测试分类',
          changeType: 'update',
          oldValue: '{"name":"旧名称"}',
          newValue: '{"name":"新名称"}',
          operator: 'Admin',
          createTime: new Date().toISOString()
        }
      ];
      setHistory(mockHistory);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: '操作时间',
      dataIndex: 'createTime',
      render: (text: string) => new Date(text).toLocaleString()
    },
    {
      title: '操作类型',
      dataIndex: 'changeType',
      render: (type: CategoryHistory['changeType']) => {
        const typeMap = {
          create: { text: '创建', color: 'success' },
          update: { text: '更新', color: 'processing' },
          delete: { text: '删除', color: 'error' },
          move: { text: '移动', color: 'warning' },
          status: { text: '状态变更', color: 'default' }
        };
        const { text, color } = typeMap[type];
        return <Tag color={color}>{text}</Tag>;
      }
    },
    {
      title: '操作人',
      dataIndex: 'operator'
    },
    {
      title: '变更详情',
      render: (record: CategoryHistory) => {
        if (!record.oldValue || !record.newValue) return '-';
        const old = JSON.parse(record.oldValue);
        const new_ = JSON.parse(record.newValue);
        const changes = Object.keys(new_).map(key => {
          if (old[key] !== new_[key]) {
            return `${key}: ${old[key]} → ${new_[key]}`;
          }
          return null;
        }).filter(Boolean);
        return changes.join(', ');
      }
    }
  ];

  return (
    <Modal
      title="变更历史"
      open={visible}
      onCancel={onCancel}
      width={800}
      footer={null}
    >
      <Table
        columns={columns}
        dataSource={history}
        rowKey="id"
        loading={loading}
        pagination={false}
        scroll={{ y: 400 }}
      />
    </Modal>
  );
} 