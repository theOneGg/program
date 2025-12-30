import { request } from '../request';
import { API_ENDPOINTS } from '../api';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
}

export interface ProductListParams {
  page: number;
  pageSize: number;
  category?: string;
}

export const productApi = {
  getList: (params: ProductListParams) => {
    return request.get<Product[]>(API_ENDPOINTS.product.list, { params });
  },

  getDetail: (id: string) => {
    return request.get<Product>(API_ENDPOINTS.product.detail(id));
  },

  search: (keyword: string) => {
    return request.get<Product[]>(API_ENDPOINTS.product.search, {
      params: { keyword }
    });
  }
};