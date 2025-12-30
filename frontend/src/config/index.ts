// 基础配置
export const config = {
    API_BASE_URL: process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080',
    APP_ENV: process.env.NEXT_PUBLIC_APP_ENV || 'development',
    API_TIMEOUT: 10000,
  };
  
  // API 端点配置
  export const apiEndpoints = {
    auth: {
      login: '/api/auth/login',
      register: '/api/auth/register',
      logout: '/api/auth/logout'
    },
    user: {
      profile: '/api/user/profile',
      update: '/api/user/update'
    },
    products: {
      list: '/api/products',
      detail: (id: string) => `/api/products/${id}`,
      search: '/api/products/search'
    }
  };