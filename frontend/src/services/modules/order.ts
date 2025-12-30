import { request } from '../request';
import { API_ENDPOINTS } from '../api';

export interface Order {
  id: string;
  userId: string;
  products: Array<{
    id: string;
    quantity: number;
  }>;
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'completed';
}

export const orderApi = {
  create: (data: Omit<Order, 'id'>) => {
    return request.post<Order>(API_ENDPOINTS.order.create, data);
  },

  getList: (params: { page: number; pageSize: number }) => {
    return request.get<Order[]>(API_ENDPOINTS.order.list, { params });
  },

  getDetail: (id: string) => {
    return request.get<Order>(API_ENDPOINTS.order.detail(id));
  }
};