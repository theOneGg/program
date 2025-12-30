'use client';

import { Table, Button, Modal, Form, Input, message } from 'antd';
import { useState } from 'react';

export default function RefundsPage() {
  const [refunds] = useState([
    { 
      id: 1, 
      orderNo: 'ORD001', 
      amount: '299.99',
      reason: '',
      status: '待处理'
    }
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleRefund = async (values: any) => {
    message.success('退款已处理');
    setIsModalVisible(false);
  };

  return (
    <div className="refunds-page">
      <Table
        columns={[
          { title: '订单号', dataIndex: 'orderNo' },
          { title: '退款金额', dataIndex: 'amount' },
          { title: '状态', dataIndex: 'status' },
          {
            title: '操作',
            render: (_, record) => (
              <Button 
                type="primary"
                data-testid="approve-refund"
                onClick={() => setIsModalVisible(true)}
              >
                处理退款
              </Button>
            )
          }
        ]}
        dataSource={refunds}
        rowKey="id"
      />

      <Modal
        title="处理退款"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form form={form} onFinish={handleRefund}>
          <Form.Item
            name="reason"
            label="退款原因"
            rules={[{ required: true }]}
          >
            <Input.TextArea data-testid="refund-reason" />
          </Form.Item>
          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit"
              data-testid="confirm-refund"
            >
              确认退款
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
} 