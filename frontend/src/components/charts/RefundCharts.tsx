import { Card, Row, Col } from 'antd';
import { Pie, Line, Column, Area } from '@ant-design/charts';

interface RefundChartsProps {
  data: {
    reasons: any[];
    trends: any[];
  };
}

const RefundCharts: React.FC<RefundChartsProps> = ({ data }) => {
  return (
    <Row gutter={[16, 16]}>
      <Col span={12}>
        <Card title="退款原因分布">
          <Pie
            data={data.reasons}
            angleField="amount"
            colorField="reason"
            radius={0.8}
            label={{ type: 'outer' }}
          />
        </Card>
      </Col>
      <Col span={12}>
        <Card title="退款金额趋势">
          <Line
            data={data}
            xField="date"
            yField="amount"
            smooth
            animation={false}
            tooltip={{
              formatter: (datum: { date: string; amount: number }) => {
                return { name: datum.date, value: datum.amount };
              }
            }}
          />
        </Card>
      </Col>
      <Col span={12}>
        <Card title="退款数量统计">
          <Column
            data={data.reasons}
            xField="reason"
            yField="count"
            label={{ position: 'top' }}
          />
        </Card>
      </Col>
      <Col span={12}>
        <Card title="累计退款金额">
          <Area
            data={data.trends}
            xField="date"
            yField="amount"
            line={{ smooth: true }}
          />
        </Card>
      </Col>
    </Row>
  );
};

export default RefundCharts; 