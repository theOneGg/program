import { Card, Form, Select, DatePicker, Space, Button } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';

const { RangePicker } = DatePicker;

interface RefundFilterProps {
  onFilter: (values: any) => void;
  onReset: () => void;
}

const RefundFilter: React.FC<RefundFilterProps> = ({ onFilter, onReset }) => {
  const [form] = Form.useForm();

  return (
    <Card className="mb-4">
      <Form
        form={form}
        layout="inline"
        onFinish={onFilter}
      >
        <Form.Item name="dateRange" label="时间范围">
          <RangePicker />
        </Form.Item>
        <Form.Item name="payMethod" label="支付方式">
          <Select style={{ width: 120 }}>
            <Select.Option value="all">全部</Select.Option>
            <Select.Option value="alipay">支付宝</Select.Option>
            <Select.Option value="wechat">微信</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="status" label="退款状态">
          <Select style={{ width: 120 }}>
            <Select.Option value="all">全部</Select.Option>
            <Select.Option value="pending">处理中</Select.Option>
            <Select.Option value="success">成功</Select.Option>
            <Select.Option value="failed">失败</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
              查询
            </Button>
            <Button onClick={onReset} icon={<ReloadOutlined />}>
              重置
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default RefundFilter; 