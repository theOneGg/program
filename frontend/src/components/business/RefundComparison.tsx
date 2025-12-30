import { Card, Tabs, Statistic, Row, Col } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

interface ComparisonData {
  current: {
    amount: number;
    count: number;
  };
  previous: {
    amount: number;
    count: number;
  };
  type: 'mom' | 'yoy'; // month-over-month 或 year-over-year
}

const RefundComparison: React.FC<ComparisonData> = ({ current, previous, type }) => {
  const calculateChange = (current: number, previous: number) => {
    const change = ((current - previous) / previous) * 100;
    return change.toFixed(2);
  };

  return (
    <Card>
      <Tabs
        items={[
          {
            key: 'amount',
            label: '退款金额对比',
            children: (
              <Row gutter={16}>
                <Col span={8}>
                  <Statistic
                    title="当前金额"
                    value={current.amount}
                    precision={2}
                    prefix="¥"
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title={type === 'mom' ? '环比' : '同比'}
                    value={calculateChange(current.amount, previous.amount)}
                    precision={2}
                    prefix={parseFloat(calculateChange(current.amount, previous.amount)) > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                    suffix="%"
                    valueStyle={{ color: parseFloat(calculateChange(current.amount, previous.amount)) > 0 ? '#cf1322' : '#3f8600' }}
                  />
                </Col>
              </Row>
            ),
          },
          {
            key: 'count',
            label: '退款笔数对比',
            children: (
              <Row gutter={16}>
                <Col span={8}>
                  <Statistic
                    title="当前笔数"
                    value={current.count}
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title={type === 'mom' ? '环比' : '同比'}
                    value={calculateChange(current.count, previous.count)}
                    precision={2}
                    prefix={parseFloat(calculateChange(current.count, previous.count)) > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                    suffix="%"
                    valueStyle={{ color: parseFloat(calculateChange(current.count, previous.count)) > 0 ? '#cf1322' : '#3f8600' }}
                  />
                </Col>
              </Row>
            ),
          },
        ]}
      />
    </Card>
  );
};

export default RefundComparison; 