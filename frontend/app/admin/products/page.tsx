'use client';

import { useState } from 'react';
import { Table, Card, Button, Input, Select, Space, Tag, Image, message, Modal } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import type { Product } from './types';
import { ProductForm } from './components/ProductForm';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'on' | 'off'>('all');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // 处理商品状态变更
  const handleStatusChange = async (product: Product) => {
    try {
      setLoading(true);
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newProducts = products.map(p => {
        if (p.id === product.id) {
          return {
            ...p,
            status: (p.status === 'on' ? 'off' : 'on') as 'on' | 'off'
          };
        }
        return p;
      });
      
      setProducts(newProducts);
      message.success(`商品已${product.status === 'on' ? '下架' : '上架'}`);
    } catch (error) {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      setLoading(true);
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 500));

      if (editingProduct) {
        // 编辑商品
        const newProducts = products.map(p => {
          if (p.id === editingProduct.id) {
            return {
              ...p,
              ...values,
              updateTime: new Date().toISOString()
            };
          }
          return p;
        });
        setProducts(newProducts);
        message.success('编辑成功');
      } else {
        // 添加商品
        const newProduct = {
          id: products.length + 1,
          ...values,
          status: 'off' as const,
          sales: 0,
          createTime: new Date().toISOString(),
          updateTime: new Date().toISOString()
        };
        setProducts([...products, newProduct]);
        message.success('添加成功');
      }

      setIsModalVisible(false);
      setEditingProduct(null);
    } catch (error) {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: '商品图片',
      dataIndex: 'mainImage',
      width: 100,
      render: (image: string) => (
        <Image
          src={image}
          alt="商品图片"
          width={80}
          height={80}
          style={{ objectFit: 'cover' }}
          fallback="/images/product-placeholder.png"
        />
      )
    },
    {
      title: '商品名称',
      dataIndex: 'name',
      width: '20%',
      render: (name: string, record: Product) => (
        <Space direction="vertical" size={2}>
          <span>{name}</span>
          <Tag>{record.categoryName}</Tag>
        </Space>
      )
    },
    {
      title: '价格',
      dataIndex: 'price',
      width: '10%',
      render: (price: number, record: Product) => (
        <Space direction="vertical" size={2}>
          <span>¥{price.toFixed(2)}</span>
          {record.originalPrice > price && (
            <span style={{ textDecoration: 'line-through', color: '#999' }}>
              ¥{record.originalPrice.toFixed(2)}
            </span>
          )}
        </Space>
      )
    },
    {
      title: '库存',
      dataIndex: 'stock',
      width: '10%',
      render: (stock: number) => (
        <span style={{ color: stock < 10 ? '#ff4d4f' : 'inherit' }}>
          {stock}
        </span>
      )
    },
    {
      title: '销量',
      dataIndex: 'sales',
      width: '10%'
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: '10%',
      render: (status: 'on' | 'off') => (
        <Tag color={status === 'on' ? 'success' : 'default'}>
          {status === 'on' ? '已上架' : '已下架'}
        </Tag>
      )
    },
    {
      title: '操作',
      width: '15%',
      render: (_: any, record: Product) => (
        <Space>
          <Button
            type="link"
            onClick={() => handleStatusChange(record)}
          >
            {record.status === 'on' ? '下架' : '上架'}
          </Button>
          <Button type="link">编辑</Button>
          <Button type="link" danger>删除</Button>
        </Space>
      )
    }
  ];

  const getFilteredProducts = () => {
    return products.filter(product => {
      const nameMatch = product.name.toLowerCase().includes(searchText.toLowerCase());
      const statusMatch = statusFilter === 'all' ? true : product.status === statusFilter;
      return nameMatch && statusMatch;
    });
  };

  return (
    <Card>
      <Space direction="vertical" style={{ width: '100%' }} size="large">
        <Space>
          <Input
            placeholder="搜索商品名称"
            allowClear
            prefix={<SearchOutlined />}
            style={{ width: 200 }}
            onChange={e => setSearchText(e.target.value)}
          />
          <Select
            value={statusFilter}
            onChange={value => setStatusFilter(value)}
            style={{ width: 120 }}
          >
            <Select.Option value="all">全部状态</Select.Option>
            <Select.Option value="on">已上架</Select.Option>
            <Select.Option value="off">已下架</Select.Option>
          </Select>
          <Button type="primary" icon={<PlusOutlined />}>
            添加商品
          </Button>
        </Space>

        <Table
          columns={columns}
          dataSource={getFilteredProducts()}
          rowKey="id"
          loading={loading}
          pagination={{
            total: products.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: total => `共 ${total} 条`
          }}
        />

        <Modal
          title={editingProduct ? '编辑商品' : '添加商品'}
          open={isModalVisible}
          onCancel={() => {
            setIsModalVisible(false);
            setEditingProduct(null);
          }}
          footer={null}
          width={800}
        >
          <ProductForm
            initialValues={editingProduct}
            onSubmit={handleSubmit}
            onCancel={() => {
              setIsModalVisible(false);
              setEditingProduct(null);
            }}
            categories={[
              { id: 1, name: '手机数码' },
              { id: 2, name: '家用电器' }
            ]}
          />
        </Modal>
      </Space>
    </Card>
  );
} 