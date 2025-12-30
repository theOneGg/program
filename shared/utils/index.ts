export * from './storage';
export * from './validator';
export * from './format';
export * from './payment';
export * from './performance';
export * from './wechat';
export * from './errorLogger';

// 其他通用工具函数
export const utils = {
  /**
   * 深拷贝
   */
  deepClone<T>(obj: T): T {
    if (obj === null || typeof obj !== 'object') {
      return obj;
    }

    if (obj instanceof Date) {
      return new Date(obj.getTime()) as any;
    }

    if (obj instanceof Array) {
      return obj.reduce((arr, item, i) => {
        arr[i] = this.deepClone(item);
        return arr;
      }, [] as any[]) as any;
    }

    if (obj instanceof Object) {
      return Object.keys(obj).reduce((newObj, key) => {
        newObj[key] = this.deepClone((obj as any)[key]);
        return newObj;
      }, {} as any);
    }

    return obj;
  },

  /**
   * 防抖函数
   */
  debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return function (...args: Parameters<T>) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  },

  /**
   * 节流函数
   */
  throttle<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let previous = 0;
    return function (...args: Parameters<T>) {
      const now = Date.now();
      if (now - previous > wait) {
        func(...args);
        previous = now;
      }
    };
  }
};


