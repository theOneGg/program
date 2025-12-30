'use client';

import { Layout, Menu, Typography } from 'antd';
import { useRouter } from 'next/navigation';

const { Header, Content } = Layout;
const { Text } = Typography;

export default function AdminPage() {
  const router = useRouter();

  return (
    <Layout>
      <Header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ color: 'white', fontSize: '20px' }}>管理后台</div>
        <div className="user-info">
          <Text className="user-name" style={{ color: 'white', marginRight: '20px' }}>
            admin
          </Text>
        </div>
      </Header>
      <Content style={{ padding: '24px' }}>
        <h1>欢迎来到管理后台</h1>
      </Content>
    </Layout>
  );
} 