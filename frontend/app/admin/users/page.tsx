'use client';

import { Table, Button, Modal, Form, Input, Select, message, Tag, Space } from 'antd';
import type { TableProps } from 'antd';
import { useState } from 'react';
import styles from './users.module.css';
import { Role } from 'shared';
import PermissionGuard from '@/components/auth/PermissionGuard';

interface User {
  id: number;
  username: string;
  role: Role;
  status: 'active' | 'inactive';
  lastLogin: string;
}

interface UserFilter {
  username?: string;
  role?: Role;
  status?: 'active' | 'inactive';
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      username: 'admin',
      role: 'admin',
      status: 'active',
      lastLogin: '2024-03-20 10:00:00'
    },
    {
      id: 2,
      username: 'manager1',
      role: 'manager',
      status: 'active',
      lastLogin: '2024-03-19 15:30:00'
    },
    {
      id: 3,
      username: 'manager2',
      role: 'manager',
      status: 'inactive',
      lastLogin: '2024-03-18 09:20:00'
    },
    {
      id: 4,
      username: 'operator1',
      role: 'operator',
      status: 'active',
      lastLogin: '2024-03-20 08:45:00'
    },
    {
      id: 5,
      username: 'operator2',
      role: 'operator',
      status: 'inactive',
      lastLogin: '2024-03-17 14:15:00'
    },
    {
      id: 6,
      username: 'operator3',
      role: 'operator',
      status: 'active',
      lastLogin: '2024-03-20 11:30:00'
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<UserFilter>({});
  const [selectedRows, setSelectedRows] = useState<User[]>([]);
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleTableChange: TableProps<User>['onChange'] = (
    pagination,
    filters,
    sorter
  ) => {
    setLoading(true);
    setTimeout(() => {
      let filteredData = [...users];
      
      if (filters.username) {
        filteredData = filteredData.filter(user => 
          user.username.toLowerCase().includes((filters.username as string[])[0].toLowerCase())
        );
      }
      if (filters.role && (filters.role as string[])[0]) {
        filteredData = filteredData.filter(user => 
          user.role === (filters.role as string[])[0]
        );
      }
      if (filters.status && (filters.status as string[])[0]) {
        filteredData = filteredData.filter(user => 
          user.status === (filters.status as string[])[0]
        );
      }
      
      if (sorter && 'field' in sorter) {
        const { field, order } = sorter;
        filteredData.sort((a, b) => {
          if (order === 'ascend') {
            return a[field as keyof User] > b[field as keyof User] ? 1 : -1;
          }
          return a[field as keyof User] < b[field as keyof User] ? 1 : -1;
        });
      }
      
      setUsers(filteredData);
      setLoading(false);
    }, 500);
  };

  const handleBatchAction = (action: 'enable' | 'disable' | 'delete') => {
    if (!selectedRows.length) {
      message.warning('请选择要操作的用户');
      return;
    }

    const actionMap = {
      enable: '启用',
      disable: '禁用',
      delete: '删除'
    };

    Modal.confirm({
      title: `确认${actionMap[action]}选中的用户？`,
      content: `将${actionMap[action]} ${selectedRows.length} 个用户`,
      onOk: () => {
        setLoading(true);
        setTimeout(() => {
          let newUsers = [...users];
          if (action === 'delete') {
            newUsers = newUsers.filter(user => 
              !selectedRows.find(row => row.id === user.id)
            );
          } else {
            newUsers = newUsers.map(user => {
              if (selectedRows.find(row => row.id === user.id)) {
                return {
                  ...user,
                  status: action === 'enable' ? 'active' : 'inactive'
                };
              }
              return user;
            });
          }
          setUsers(newUsers);
          setSelectedRows([]);
          setLoading(false);
          message.success(`${actionMap[action]}成功`);
        }, 500);
      }
    });
  };

  const columns = [
    {
      title: '用户名',
      dataIndex: 'username',
      sorter: true,
      filterMode: 'menu' as const,
      filterSearch: true,
      filters: users.map(user => ({
        text: user.username,
        value: user.username
      }))
    },
    {
      title: '角色',
      dataIndex: 'role',
      filters: [
        { text: '管理员', value: 'admin' },
        { text: '经理', value: 'manager' },
        { text: '操作员', value: 'operator' }
      ],
      render: (role: string) => (
        <Tag color={role === 'admin' ? 'red' : role === 'manager' ? 'blue' : 'green'}>
          {role.toUpperCase()}
        </Tag>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'default'}>
          {status === 'active' ? '启用' : '禁用'}
        </Tag>
      )
    },
    { title: '最后登录', dataIndex: 'lastLogin' },
    {
      title: '操作',
      render: (_: any, record: User) => (
        <Space>
          <Button 
            type="link" 
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button 
            type="link" 
            danger 
            onClick={() => handleToggleStatus(record)}
          >
            {record.status === 'active' ? '禁用' : '启用'}
          </Button>
        </Space>
      )
    }
  ];

  const handleAdd = async (values: any) => {
    try {
      const newUser = {
        id: users.length + 1,
        ...values,
        lastLogin: '-'
      };
      setUsers([...users, newUser]);
      message.success('添加成功');
      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      message.error('添加失败');
    }
  };

  const handleEdit = (user: User) => {
    form.setFieldsValue(user);
    setIsModalVisible(true);
  };

  const handleToggleStatus = (user: User) => {
    const newUsers = users.map(u => {
      if (u.id === user.id) {
        return {
          ...u,
          status: u.status === 'active' ? 'inactive' as const : 'active' as const
        };
      }
      return u;
    });
    setUsers(newUsers);
    message.success('状态已更新');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Space>
          <Button 
            type="primary" 
            onClick={() => handleBatchAction('enable')}
            disabled={!selectedRows.length}
          >
            批量启用
          </Button>
          <Button 
            onClick={() => handleBatchAction('disable')}
            disabled={!selectedRows.length}
          >
            批量禁用
          </Button>
          <Button 
            danger 
            onClick={() => handleBatchAction('delete')}
            disabled={!selectedRows.length}
          >
            批量删除
          </Button>
        </Space>
        <PermissionGuard permission="user:add">
          <Button 
            type="primary"
            onClick={() => {
              form.resetFields();
              setIsModalVisible(true);
            }}
          >
            添加用户
          </Button>
        </PermissionGuard>
      </div>

      <Table
        columns={columns}
        dataSource={users}
        rowKey="id"
        loading={loading}
        onChange={handleTableChange}
        rowSelection={{
          selectedRowKeys: selectedRows.map(row => row.id),
          onChange: (_, rows) => setSelectedRows(rows)
        }}
        pagination={{
          total: users.length,
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条`
        }}
      />

      <Modal
        title={form.getFieldValue('id') ? '编辑用户' : '添加用户'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          onFinish={handleAdd}
          layout="vertical"
        >
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="role"
            label="角色"
            rules={[{ required: true }]}
          >
            <Select>
              <Select.Option value="admin">管理员</Select.Option>
              <Select.Option value="manager">经理</Select.Option>
              <Select.Option value="operator">操作员</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="status"
            label="状态"
            initialValue="active"
          >
            <Select>
              <Select.Option value="active">启用</Select.Option>
              <Select.Option value="inactive">禁用</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              提交
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
} 