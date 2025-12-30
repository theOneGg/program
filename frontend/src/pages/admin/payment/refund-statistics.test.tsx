import '@testing-library/jest-dom';
import { render, waitFor } from '@testing-library/react';
import { screen } from '@testing-library/dom';
import React from 'react';
import RefundStatisticsPage from './refund-statistics';
import { paymentStatsService } from '../../../services/payment/statistics';

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock 图表组件
jest.mock('@ant-design/charts', () => ({
  Pie: () => null,
  Column: () => null
}));

// Mock antd 组件
jest.mock('antd', () => {
  const actual = jest.requireActual('antd');
  return {
    ...actual,
    DatePicker: {
      RangePicker: () => <div data-testid="date-picker" />
    },
    message: {
      error: jest.fn()
    },
    Row: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
    Col: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
    Card: ({ children, title }: { children: React.ReactNode; title?: string }) => (
      <div>
        {title && <div>{title}</div>}
        {children}
      </div>
    ),
    Statistic: ({ value, title }: { value: React.ReactNode; title?: string }) => (
      <div>
        <div>{title}</div>
        <div>{value}</div>
      </div>
    )
  };
});

// Mock 权限 hook
const mockHasPermission = jest.fn();
jest.mock('../../../hooks/useAuth', () => ({
  useAuth: () => ({
    hasPermission: mockHasPermission,
    loading: false,
    user: {
      permissions: ['refund:statistics:view']
    }
  })
}));

// Mock ErrorBoundary
jest.mock('../../../components/common/ErrorBoundary', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>
}));

// Mock PermissionGuard
jest.mock('../../../components/auth/PermissionGuard', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>
}));

// Mock 服务
jest.mock('../../../services/payment/statistics');

describe('RefundStatisticsPage', () => {
  const mockStats = {
    totalAmount: 1000,
    totalCount: 10,
    successCount: 7,
    failedCount: 1,
    processingCount: 2,
    avgProcessingTime: 24
  };

  const mockReasons = [
    { reason: '质量问题', count: 5, amount: 500 },
    { reason: '多拍/错拍', count: 3, amount: 300 },
    { reason: '其他', count: 2, amount: 200 }
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    mockHasPermission.mockReturnValue(true);
    (paymentStatsService.getRefundStats as jest.Mock).mockResolvedValue(mockStats);
    (paymentStatsService.getRefundReasons as jest.Mock).mockResolvedValue(mockReasons);
  });

  it('应该正确渲染页面标题', async () => {
    render(<RefundStatisticsPage />);
    await waitFor(() => {
      expect(screen.getByText('退款统计')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('应该显示加载状态', () => {
    render(<RefundStatisticsPage />);
    expect(screen.getByText('加载中...')).toBeInTheDocument();
  });

  it('应该显示无权限提示', async () => {
    mockHasPermission.mockReturnValue(false);
    render(<RefundStatisticsPage />);
    await waitFor(() => {
      expect(screen.getByText('无权访问')).toBeInTheDocument();
    });
  });

  it('应该正确显示统计数据', async () => {
    render(<RefundStatisticsPage />);
    await waitFor(() => {
      expect(screen.getByText('1000')).toBeInTheDocument();
      expect(screen.getByText('70.0')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('应该处理加载错误', async () => {
    const error = new Error('API Error');
    (paymentStatsService.getRefundStats as jest.Mock).mockRejectedValue(error);

    render(<RefundStatisticsPage />);
    await waitFor(() => {
      expect(screen.getByText('加载失败')).toBeInTheDocument();
      expect(screen.getByText('加载数据失败，请重试')).toBeInTheDocument();
    }, { timeout: 3000 });
  });
}); 