export type Role = 'admin' | 'manager' | 'operator';

export interface Permission {
  code: string;
  name: string;
  description: string;
}

export interface RolePermissions {
  role: Role;
  permissions: string[];
}

export const PERMISSIONS: Permission[] = [
  { code: 'user:view', name: '查看用户', description: '查看用户列表' },
  { code: 'user:add', name: '添加用户', description: '添加新用户' },
  { code: 'user:edit', name: '编辑用户', description: '编辑用户信息' },
  { code: 'user:delete', name: '删除用户', description: '删除用户' },
  { code: 'stats:view', name: '查看统计', description: '查看统计数据' },
  { code: 'stats:export', name: '导出数据', description: '导出统计数据' },
];

export const ROLE_PERMISSIONS: RolePermissions[] = [
  {
    role: 'admin',
    permissions: PERMISSIONS.map(p => p.code)
  },
  {
    role: 'manager',
    permissions: ['user:view', 'stats:view', 'stats:export']
  },
  {
    role: 'operator',
    permissions: ['stats:view']
  }
];


// Re-export any declaration-only types from auth.d.ts (LoginDTO, RegisterDTO)
export * from './auth.d';

