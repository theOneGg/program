import { useState, useEffect, useCallback } from 'react';

interface AutoRefreshOptions {
  interval?: number; // 刷新间隔（毫秒）
  enabled?: boolean; // 是否启用自动刷新
}

export function useAutoRefresh(callback: () => void, options: AutoRefreshOptions = {}) {
  const { interval = 30000, enabled = true } = options;
  const [isRefreshing, setIsRefreshing] = useState(enabled);

  const toggleRefresh = useCallback(() => {
    setIsRefreshing(prev => !prev);
  }, []);

  useEffect(() => {
    if (!isRefreshing) return;

    const timer = setInterval(callback, interval);
    return () => clearInterval(timer);
  }, [callback, interval, isRefreshing]);

  return {
    isRefreshing,
    toggleRefresh
  };
} 