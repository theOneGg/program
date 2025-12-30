import { request } from './api';

export interface Permission {
  code: string;
  name: string;
  description?: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

export const authService = {
  // 获取当前用户权限
  getCurrentPermissions: async (): Promise<Permission[]> => {
    const response = await request.get('/auth/permissions');
    return response.data;
  },

  // 检查是否有权限
  hasPermission: (permissions: Permission[], code: string): boolean => {
    return permissions.some(p => p.code === code);
  }
}; 