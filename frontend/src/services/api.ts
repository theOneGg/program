import axios from 'axios';
import type { LoginDTO, RegisterDTO } from 'shared/types/auth';
import type { UpdateUserDTO, ProductQueryDTO, CreateOrderDTO, OrderQueryDTO } from 'shared/types/api';

// 添加类型定义
interface ApiEndpoints {
  auth: {
    login: string;
    register: string;
    logout: string;
  };
  user: {
    profile: string;
    update: string;
  };
  product: {
    list: string;
    detail: (id: string) => string;
    search: string;
  };
  order: {
    create: string;
    list: string;
    detail: (id: string) => string;
  };
}

// API 端点配置
export const API_ENDPOINTS: ApiEndpoints = {
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    logout: '/api/auth/logout'
  },
  user: {
    profile: '/api/user/profile',
    update: '/api/user/update'
  },
  product: {
    list: '/api/products',
    detail: (id: string) => `/api/products/${id}`,
    search: '/api/products/search'
  },
  order: {
    create: '/api/orders',
    list: '/api/orders',
    detail: (id: string) => `/api/orders/${id}`
  }
};

// 创建请求实例
const request = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 添加请求拦截器
request.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API 方法
export const api = {
  auth: {
    login: (data: LoginDTO) => request.post(API_ENDPOINTS.auth.login, data),
    register: (data: RegisterDTO) => request.post(API_ENDPOINTS.auth.register, data),
    logout: () => request.post(API_ENDPOINTS.auth.logout)
  },
  user: {
    getProfile: () => request.get(API_ENDPOINTS.user.profile),
    updateProfile: (data: UpdateUserDTO) => request.put(API_ENDPOINTS.user.update, data)
  },
  product: {
    getList: (params?: ProductQueryDTO) => request.get(API_ENDPOINTS.product.list, { params }),
    getDetail: (id: string) => request.get(API_ENDPOINTS.product.detail(id)),
    search: (keyword: string) => request.get(API_ENDPOINTS.product.search, { params: { keyword } })
  },
  order: {
    create: (data: CreateOrderDTO) => request.post(API_ENDPOINTS.order.create, data),
    getList: (params?: OrderQueryDTO) => request.get(API_ENDPOINTS.order.list, { params }),
    getDetail: (id: string) => request.get(API_ENDPOINTS.order.detail(id))
  }
};

export { request };  // 导出 axios 实例

