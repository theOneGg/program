'use client';

import { Modal, Form, Select, Button, message } from 'antd';
import { useState } from 'react';
import type { Category } from '../types';

interface BackupModalProps {
  visible: boolean;
  onCancel: () => void;
  categories: Category[];
  onRestore: (data: Category[]) => void;
}

export function BackupModal({ visible, onCancel, categories, onRestore }: BackupModalProps) {
  const [backups, setBackups] = useState<{date: string, data: Category[]}[]>([]);
  
  const handleBackup = () => {
    const backup = {
      date: new Date().toISOString(),
      data: categories
    };
    // 实际项目中应该保存到后端
    setBackups([backup, ...backups]);
    message.success('备份成功');
  };

  const handleRestore = (date: string) => {
    const backup = backups.find(b => b.date === date);
    if (backup) {
      Modal.confirm({
        title: '确认恢复',
        content: '恢复数据将覆盖当前所有分类数据，是否继续？',
        onOk: () => {
          onRestore(backup.data);
          message.success('恢复成功');
          onCancel();
        }
      });
    }
  };

  return (
    <Modal
      title="数据备份与恢复"
      open={visible}
      onCancel={onCancel}
      footer={[
        <Button key="backup" type="primary" onClick={handleBackup}>
          创建备份
        </Button>
      ]}
    >
      <Form layout="vertical">
        <Form.Item label="选择备份">
          <Select
            placeholder="请选择要恢复的备份"
            onChange={handleRestore}
          >
            {backups.map(backup => (
              <Select.Option key={backup.date} value={backup.date}>
                {new Date(backup.date).toLocaleString()}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
} 