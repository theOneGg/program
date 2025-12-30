'use client';

import { Table, Card, Tag, Switch, message } from 'antd';
import { useState } from 'react';
import { PERMISSIONS, ROLE_PERMISSIONS, RolePermissions, Permission, Role } from 'shared';
import styles from './permissions.module.css';

export default function PermissionsPage() {
  const [rolePermissions, setRolePermissions] = useState<RolePermissions[]>(ROLE_PERMISSIONS);

  const handlePermissionChange = (role: Role, permission: string, checked: boolean) => {
    setRolePermissions(prev => 
      prev.map((rp: RolePermissions) => {
        if (rp.role === role) {
          return {
            ...rp,
            permissions: checked 
              ? [...rp.permissions, permission]
              : rp.permissions.filter((p: string) => p !== permission)
          };
        }
        return rp;
      })
    );
    message.success('权限已更新');
  };

  const columns = [
    { 
      title: '权限名称',
      dataIndex: 'name',
      width: 150
    },
    { 
      title: '权限代码',
      dataIndex: 'code',
      width: 150,
      render: (code: string) => <Tag>{code}</Tag>
    },
    { title: '描述', dataIndex: 'description' },
    {
      title: '管理员',
      width: 100,
      render: (_: unknown, record: Permission) => (
        <Switch
          checked={rolePermissions.find((rp: RolePermissions) => rp.role === 'admin')?.permissions.includes(record.code)}
          disabled
        />
      )
    },
    {
      title: '经理',
      width: 100,
      render: (_: unknown, record: Permission) => (
        <Switch
          checked={rolePermissions.find((rp: RolePermissions) => rp.role === 'manager')?.permissions.includes(record.code)}
          onChange={(checked) => handlePermissionChange('manager', record.code, checked)}
        />
      )
    },
    {
      title: '操作员',
      width: 100,
      render: (_: unknown, record: Permission) => (
        <Switch
          checked={rolePermissions.find((rp: RolePermissions) => rp.role === 'operator')?.permissions.includes(record.code)}
          onChange={(checked) => handlePermissionChange('operator', record.code, checked)}
        />
      )
    }
  ];

  return (
    <div className={styles.container}>
      <h1>权限管理</h1>
      <Card className={styles.card}>
        <Table
          columns={columns}
          dataSource={PERMISSIONS}
          rowKey="code"
          pagination={false}
        />
      </Card>
    </div>
  );
} 