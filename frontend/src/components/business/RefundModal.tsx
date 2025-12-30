import React, { useState } from 'react';
import { Modal, Form, Input, InputNumber, Button, message } from 'antd';
import { refundService } from '@/services/payment/refund';

interface RefundModalProps {
  visible: boolean;
  orderId: string;
  maxAmount: number;
  onSuccess: () => void;
  onCancel: () => void;
}

const RefundModal: React.FC<RefundModalProps> = ({
  visible,
  orderId,
  maxAmount,
  onSuccess,
  onCancel
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const result = await refundService.create({
        orderId,
        amount: values.amount,
        reason: values.reason
      });

      if (result.status === 'success') {
        message.success('退款申请成功');
        form.resetFields();
        onSuccess();
      } else {
        message.warning('退款申请已提交，请稍后查看结果');
      }
    } catch (error) {
      console.error('Refund failed:', error);
      message.error('退款申请失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="申请退款"
      open={visible}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          取消
        </Button>,
        <Button
          key="submit"
          type="primary"
          loading={loading}
          onClick={handleSubmit}
        >
          确认退款
        </Button>
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ amount: maxAmount }}
      >
        <Form.Item
          name="amount"
          label="退款金额"
          rules={[
            { required: true, message: '请输入退款金额' },
            {
              type: 'number',
              max: maxAmount,
              message: `退款金额不能超过 ${maxAmount} 元`
            }
          ]}
        >
          <InputNumber
            style={{ width: '100%' }}
            precision={2}
            min={0.01}
            max={maxAmount}
            prefix="¥"
          />
        </Form.Item>

        <Form.Item
          name="reason"
          label="退款原因"
          rules={[
            { required: true, message: '请输入退款原因' },
            { max: 200, message: '退款原因不能超过200字' }
          ]}
        >
          <Input.TextArea rows={4} maxLength={200} showCount />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default RefundModal; 