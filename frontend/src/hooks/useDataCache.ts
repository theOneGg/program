import { useState, useCallback } from 'react';

interface CacheData<T> {
  data: T;
  timestamp: number;
  key: string;
}

interface CacheOptions {
  expireTime?: number; // 缓存过期时间（毫秒）
}

export function useDataCache<T>(options: CacheOptions = {}) {
  const { expireTime = 5 * 60 * 1000 } = options; // 默认5分钟
  const [cache, setCache] = useState<Record<string, CacheData<T>>>({});

  // 获取缓存数据
  const getCachedData = useCallback((key: string): T | null => {
    const cachedItem = cache[key];
    if (!cachedItem) return null;

    const now = Date.now();
    if (now - cachedItem.timestamp > expireTime) {
      // 缓存过期，删除
      const newCache = { ...cache };
      delete newCache[key];
      setCache(newCache);
      return null;
    }

    return cachedItem.data;
  }, [cache, expireTime]);

  // 设置缓存数据
  const setCachedData = useCallback((key: string, data: T) => {
    setCache(prev => ({
      ...prev,
      [key]: {
        data,
        timestamp: Date.now(),
        key
      }
    }));
  }, []);

  // 清除缓存
  const clearCache = useCallback((key?: string) => {
    if (key) {
      setCache(prev => {
        const newCache = { ...prev };
        delete newCache[key];
        return newCache;
      });
    } else {
      setCache({});
    }
  }, []);

  return {
    getCachedData,
    setCachedData,
    clearCache
  };
} 