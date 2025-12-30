export const errorLogger = {
  logApiError: (error: Error, url: string) => {
    console.error(`API Error (${url}):`, error);
    // 这里可以添加错误上报逻辑
  }
};


