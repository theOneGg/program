export const performanceMonitor = {
  // 页面加载性能
  pageLoadTime: () => {
    if (typeof window === 'undefined') return;
    
    const timing = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    return {
      DNS查询: timing.domainLookupEnd - timing.domainLookupStart,
      TCP连接: timing.connectEnd - timing.connectStart,
      请求时间: timing.responseEnd - timing.requestStart,
      页面渲染: timing.loadEventStart - timing.responseEnd,
      总加载时间: timing.loadEventEnd - timing.startTime
    };
  },

  // 组件渲染性能
  componentRenderTime: (componentName: string) => {
    const start = performance.now();
    return () => {
      const duration = performance.now() - start;
      console.log(`${componentName} 渲染耗时: ${duration}ms`);
      // 可以发送到监控系统
    };
  },

  // API请求性能
  apiCallTime: (url: string) => {
    const start = performance.now();
    return {
      end: () => {
        const duration = performance.now() - start;
        console.log(`API ${url} 请求耗时: ${duration}ms`);
        // 可以发送到监控系统
      }
    };
  }
};


