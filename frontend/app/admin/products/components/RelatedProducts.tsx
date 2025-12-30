'use client';

import { useState, useEffect } from 'react';
import { Card, List, Image, Typography, Space } from 'antd';
import type { Product } from '../types';

interface RelatedProductsProps {
  categoryId: number;
  currentProductId: number;
}

interface SimpleProduct {
  id: number;
  name: string;
  mainImage: string;
  price: number;
  sales: number;
}

export function RelatedProducts({ categoryId, currentProductId }: RelatedProductsProps) {
  const [relatedProducts, setRelatedProducts] = useState<SimpleProduct[]>([]);

  useEffect(() => {
    // 模拟加载相关商品
    const loadRelatedProducts = async () => {
      const mockProducts: SimpleProduct[] = Array.from({ length: 4 }, (_, i) => ({
        id: i + 1,
        name: `相关商品${i + 1}`,
        mainImage: '/images/product-placeholder.png',
        price: 999 + i * 100,
        sales: Math.floor(Math.random() * 1000)
      }));
      setRelatedProducts(mockProducts);
    };

    loadRelatedProducts();
  }, [categoryId]);

  return (
    <Card title="相关推荐" style={{ marginTop: 24 }}>
      <List
        grid={{ gutter: 16, column: 4 }}
        dataSource={relatedProducts}
        renderItem={(item: SimpleProduct) => (
          <List.Item>
            <Card
              hoverable
              cover={
                <Image
                  alt={item.name}
                  src={item.mainImage}
                  height={200}
                  style={{ objectFit: 'cover' }}
                  fallback="/images/product-placeholder.png"
                />
              }
            >
              <Card.Meta
                title={item.name}
                description={
                  <Space direction="vertical">
                    <Typography.Text type="danger">
                      ¥{item.price.toFixed(2)}
                    </Typography.Text>
                    <Typography.Text type="secondary">
                      销量: {item.sales}
                    </Typography.Text>
                  </Space>
                }
              />
            </Card>
          </List.Item>
        )}
      />
    </Card>
  );
} 