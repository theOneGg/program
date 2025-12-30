'use client';

import { Component, ReactNode } from 'react';
import { Button, Result } from 'antd';
import { APIError } from '../utils/errors';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
  errorInfo: any;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { error: null, errorInfo: null };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    this.logError(error, errorInfo);
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  logError = async (error: Error, errorInfo: any) => {
    // 记录到控制台
    console.error('Error:', error);
    console.error('Error Info:', errorInfo);

    // 发送到我们自己的日志服务
    try {
      const apiUrl = (process.env.NEXT_PUBLIC_API_URL || '') + '/api/logs';
      await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: {
            name: error.name,
            message: error.message,
            stack: error.stack,
          },
          errorInfo,
          timestamp: new Date().toISOString(),
          url: (typeof window !== 'undefined') ? window.location.href : '',
        }),
      });
    } catch (e) {
      console.error('Failed to log error:', e);
    }
  };

  render() {
    if (this.state.error) {
      const isAPIError = this.state.error instanceof APIError;
      const errorCode = isAPIError ? (this.state.error as APIError).code : 'UNKNOWN_ERROR';
      
      return (
        <Result
          status={isAPIError ? 'error' : '500'}
          title={isAPIError ? '请求失败' : '系统错误'}
          subTitle={this.state.error.message}
          extra={[
            <Button 
              type="primary" 
              key="refresh"
              onClick={() => { if (typeof window !== 'undefined') window.location.reload(); }}
            >
              刷新页面
            </Button>
          ]}
        />
      );
    }

    return this.props.children;
  }
} 