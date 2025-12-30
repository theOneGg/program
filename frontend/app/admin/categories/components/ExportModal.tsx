'use client';

import { Modal, Form, Radio, Checkbox, Button, Input } from 'antd';
import type { Category } from '../types';

interface ExportModalProps {
  visible: boolean;
  onCancel: () => void;
  onExport: (format: string, fields: string[]) => void;
  categories: Category[];
}

export function ExportModal({ visible, onCancel, onExport, categories }: ExportModalProps) {
  const [form] = Form.useForm();

  const handleExport = () => {
    const { format, fields } = form.getFieldsValue();
    onExport(format, fields);
    onCancel();
  };

  return (
    <Modal
      title="导出设置"
      open={visible}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          取消
        </Button>,
        <Button key="export" type="primary" onClick={handleExport}>
          导出
        </Button>
      ]}
    >
      <Form form={form} layout="vertical" initialValues={{ format: 'xlsx', fields: ['name', 'description'] }}>
        <Form.Item label="导出格式" name="format">
          <Radio.Group>
            <Radio value="xlsx">Excel (XLSX)</Radio>
            <Radio value="csv">CSV</Radio>
            <Radio value="json">JSON</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item label="导出字段" name="fields">
          <Checkbox.Group>
            <Checkbox value="name">分类名称</Checkbox>
            <Checkbox value="description">描述</Checkbox>
            <Checkbox value="status">状态</Checkbox>
            <Checkbox value="createTime">创建时间</Checkbox>
            <Checkbox value="productCount">商品数量</Checkbox>
            <Checkbox value="salesAmount">销售额</Checkbox>
          </Checkbox.Group>
        </Form.Item>
        <Form.Item label="自定义格式" name="customFormat">
          <Input.TextArea
            placeholder="每行一个字段，支持以下变量：
            {name} - 分类名称
            {description} - 描述
            {status} - 状态
            {createTime} - 创建时间
            {productCount} - 商品数量
            {salesAmount} - 销售额"
            rows={4}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
} 