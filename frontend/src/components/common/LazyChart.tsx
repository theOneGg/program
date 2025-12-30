import React, { Suspense } from 'react';
import { Spin } from 'antd';

interface LazyChartProps {
  children: React.ReactNode;
}

const LazyChart: React.FC<LazyChartProps> = ({ children }) => {
  return (
    <Suspense
      fallback={
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <Spin />
        </div>
      }
    >
      {children}
    </Suspense>
  );
};

export default LazyChart; 