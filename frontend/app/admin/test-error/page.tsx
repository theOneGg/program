'use client';

import { Button, Space } from 'antd';
import { AuthError, ValidationError, NetworkError, PermissionError, NotFoundError } from '../../utils/errors';

export default function TestErrorPage() {
  const throwError = (type: string) => {
    switch (type) {
      case 'auth':
        throw new AuthError('测试认证错误');
      case 'validation':
        throw new ValidationError('测试验证错误');
      case 'network':
        throw new NetworkError('测试网络错误');
      case 'permission':
        throw new PermissionError('测试权限错误');
      case 'notfound':
        throw new NotFoundError('测试404错误');
      default:
        throw new Error('测试未知错误');
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>错误测试页面</h1>
      <Space direction="vertical" style={{ width: '100%' }}>
        <Button onClick={() => throwError('auth')}>测试认证错误</Button>
        <Button onClick={() => throwError('validation')}>测试验证错误</Button>
        <Button onClick={() => throwError('network')}>测试网络错误</Button>
        <Button onClick={() => throwError('permission')}>测试权限错误</Button>
        <Button onClick={() => throwError('notfound')}>测试404错误</Button>
        <Button onClick={() => throwError('unknown')}>测试未知错误</Button>
      </Space>
    </div>
  );
} 