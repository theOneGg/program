'use client';

import { useState, useEffect } from 'react';
import { Card, Descriptions, Image, Tabs, Table, Rate, Tag, Space, Statistic, Row, Col, Button } from 'antd';
import { Line } from '@ant-design/plots';
import type { Product } from '../types';
import { useRouter } from 'next/navigation';
import { EditOutlined, RollbackOutlined } from '@ant-design/icons';
import { RelatedProducts } from '../components/RelatedProducts';

interface ProductDetail extends Product {
  comments: {
    id: number;
    user: string;
    content: string;
    rating: number;
    createTime: string;
    images?: string[];
  }[];
  salesData: {
    date: string;
    sales: number;
    amount: number;
  }[];
  specs?: {
    color?: string[];
    size?: string[];
  };
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // 模拟加载商品详情
    const loadProduct = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 模拟数据
        setProduct({
          id: 1,
          name: '测试商品',
          categoryId: 1,
          categoryName: '手机数码',
          description: '商品描述',
          price: 999,
          originalPrice: 1299,
          stock: 100,
          status: 'on',
          images: ['/images/product1.jpg'],
          mainImage: '/images/product1.jpg',
          sales: 500,
          createTime: '2024-03-20',
          updateTime: '2024-03-20',
          comments: Array.from({ length: 10 }, (_, i) => ({
            id: i + 1,
            user: `用户${i + 1}`,
            content: '很好的商品，下次还会购买',
            rating: 4 + Math.random(),
            createTime: new Date().toISOString(),
            images: Math.random() > 0.5 ? ['/images/comment1.jpg'] : undefined
          })),
          salesData: Array.from({ length: 30 }, (_, i) => ({
            date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toLocaleDateString(),
            sales: Math.floor(Math.random() * 100),
            amount: Math.floor(Math.random() * 100000)
          }))
        });
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [params.id]);

  if (!product) {
    return null;
  }

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 16, textAlign: 'right' }}>
        <Space>
          <Button 
            type="primary" 
            icon={<EditOutlined />}
            onClick={() => router.push(`/admin/products/${params.id}/edit`)}
          >
            编辑商品
          </Button>
          <Button
            icon={<RollbackOutlined />}
            onClick={() => router.back()}
          >
            返回列表
          </Button>
        </Space>
      </div>
      <Card loading={loading}>
        <Row gutter={24}>
          <Col span={8}>
            <Image
              src={product.mainImage}
              alt={product.name}
              width="100%"
              fallback="/images/product-placeholder.png"
            />
            <div style={{ marginTop: 16 }}>
              <Space size={8}>
                {product.images.map((image, index) => (
                  <Image
                    key={index}
                    src={image}
                    width={80}
                    height={80}
                    style={{ objectFit: 'cover' }}
                    fallback="/images/product-placeholder.png"
                  />
                ))}
              </Space>
            </div>
          </Col>
          <Col span={16}>
            <Descriptions title={product.name} column={2}>
              <Descriptions.Item label="商品分类">{product.categoryName}</Descriptions.Item>
              <Descriptions.Item label="商品状态">
                <Tag color={product.status === 'on' ? 'success' : 'default'}>
                  {product.status === 'on' ? '已上架' : '已下架'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="销售价">¥{product.price.toFixed(2)}</Descriptions.Item>
              <Descriptions.Item label="原价">¥{product.originalPrice.toFixed(2)}</Descriptions.Item>
              <Descriptions.Item label="库存">{product.stock}</Descriptions.Item>
              <Descriptions.Item label="销量">{product.sales}</Descriptions.Item>
              <Descriptions.Item label="创建时间">{product.createTime}</Descriptions.Item>
              <Descriptions.Item label="更新时间">{product.updateTime}</Descriptions.Item>
            </Descriptions>

            <div style={{ marginTop: 24 }}>
              <h3>商品描述</h3>
              <p>{product.description}</p>
            </div>
          </Col>
        </Row>

        <Tabs
          style={{ marginTop: 24 }}
          items={[
            {
              key: 'sales',
              label: '销售统计',
              children: (
                <>
                  <Row gutter={16} style={{ marginBottom: 24 }}>
                    <Col span={8}>
                      <Card>
                        <Statistic
                          title="总销量"
                          value={product.salesData.reduce((sum, item) => sum + item.sales, 0)}
                          suffix="件"
                        />
                      </Card>
                    </Col>
                    <Col span={8}>
                      <Card>
                        <Statistic
                          title="总销售额"
                          value={product.salesData.reduce((sum, item) => sum + item.amount, 0)}
                          precision={2}
                          prefix="¥"
                        />
                      </Card>
                    </Col>
                    <Col span={8}>
                      <Card>
                        <Statistic
                          title="平均评分"
                          value={product.comments.reduce((sum, item) => sum + item.rating, 0) / product.comments.length}
                          precision={1}
                          suffix="/5"
                        />
                      </Card>
                    </Col>
                  </Row>
                  <Line
                    data={product.salesData}
                    xField="date"
                    yField="amount"
                    smooth
                    point={{
                      size: 2,
                      shape: 'diamond'
                    }}
                  />
                </>
              )
            },
            {
              key: 'comments',
              label: '商品评价',
              children: (
                <Table
                  dataSource={product.comments}
                  rowKey="id"
                  pagination={{
                    pageSize: 5
                  }}
                  columns={[
                    {
                      title: '用户',
                      dataIndex: 'user',
                      width: 120
                    },
                    {
                      title: '评分',
                      dataIndex: 'rating',
                      width: 120,
                      render: (rating: number) => <Rate disabled defaultValue={rating} />
                    },
                    {
                      title: '评价内容',
                      dataIndex: 'content'
                    },
                    {
                      title: '评价图片',
                      dataIndex: 'images',
                      width: 200,
                      render: (images?: string[]) => images && (
                        <Space>
                          {images.map((image, index) => (
                            <Image
                              key={index}
                              src={image}
                              width={50}
                              height={50}
                              style={{ objectFit: 'cover' }}
                            />
                          ))}
                        </Space>
                      )
                    },
                    {
                      title: '评价时间',
                      dataIndex: 'createTime',
                      width: 180,
                      render: (time: string) => new Date(time).toLocaleString()
                    }
                  ]}
                />
              )
            },
            {
              key: 'specs',
              label: '规格管理',
              children: (
                <Card>
                  <Row gutter={[16, 16]}>
                    <Col span={12}>
                      <Card type="inner" title="颜色">
                        <Space wrap>
                          {product.specs?.color?.map((color, index) => (
                            <Tag key={index} color="blue">{color}</Tag>
                          ))}
                        </Space>
                      </Card>
                    </Col>
                    <Col span={12}>
                      <Card type="inner" title="尺码">
                        <Space wrap>
                          {product.specs?.size?.map((size, index) => (
                            <Tag key={index}>{size}</Tag>
                          ))}
                        </Space>
                      </Card>
                    </Col>
                  </Row>
                </Card>
              )
            }
          ]}
        />
        <RelatedProducts 
          categoryId={product.categoryId} 
          currentProductId={product.id} 
        />
      </Card>
    </div>
  );
} 