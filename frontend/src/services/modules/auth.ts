import { request } from '../request';
import { API_ENDPOINTS } from '../api';

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    username: string;
    email: string;
  };
}

export const authApi = {
  login: (params: LoginParams): Promise<LoginResponse> => {
    return request.post<LoginResponse>(API_ENDPOINTS.auth.login, params);
  },

  register: (params: LoginParams & { email: string }): Promise<LoginResponse> => {
    return request.post<LoginResponse>(API_ENDPOINTS.auth.register, params);
  },

  logout: () => {
    return request.post(API_ENDPOINTS.auth.logout);
  }
};