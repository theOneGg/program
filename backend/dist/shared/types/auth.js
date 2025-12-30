"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ROLE_PERMISSIONS = exports.PERMISSIONS = void 0;
exports.PERMISSIONS = [
    { code: 'user:view', name: '查看用户', description: '查看用户列表' },
    { code: 'user:add', name: '添加用户', description: '添加新用户' },
    { code: 'user:edit', name: '编辑用户', description: '编辑用户信息' },
    { code: 'user:delete', name: '删除用户', description: '删除用户' },
    { code: 'stats:view', name: '查看统计', description: '查看统计数据' },
    { code: 'stats:export', name: '导出数据', description: '导出统计数据' },
];
exports.ROLE_PERMISSIONS = [
    {
        role: 'admin',
        permissions: exports.PERMISSIONS.map(p => p.code)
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
