'use client';

import { Modal, Form, Select, InputNumber, message } from 'antd';
import type { Category } from '../types';

interface BatchActionModalProps {
  visible: boolean;
  onCancel: () => void;
  categories: Category[];
  selectedCategories: Category[];
  onBatchMove: (parentId: number) => void;
  onBatchSort: (startSort: number) => void;
}

export function BatchActionModal({
  visible,
  onCancel,
  categories,
  selectedCategories,
  onBatchMove,
  onBatchSort
}: BatchActionModalProps) {
  const [form] = Form.useForm();

  const handleOk = () => {
    form.validateFields().then(values => {
      if (values.parentId) {
        onBatchMove(values.parentId);
      }
      if (values.startSort) {
        onBatchSort(values.startSort);
      }
      onCancel();
    });
  };

  return (
    <Modal
      title="批量操作"
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="移动到父分类"
          name="parentId"
        >
          <Select
            allowClear
            placeholder="请选择父分类"
          >
            {categories
              .filter(cat => cat.level === 1)
              .map(cat => (
                <Select.Option 
                  key={cat.id} 
                  value={cat.id}
                  disabled={selectedCategories.some(s => s.id === cat.id)}
                >
                  {cat.name}
                </Select.Option>
              ))
            }
          </Select>
        </Form.Item>
        <Form.Item
          label="设置起始排序号"
          name="startSort"
          tooltip="选中的分类将从此序号开始，依次递增"
        >
          <InputNumber min={1} />
        </Form.Item>
      </Form>
    </Modal>
  );
} 