import React, { useEffect, useState } from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import ProductCard from '@/components/business/ProductCard';
import { fetchProducts } from '@/store/modules/product';
import styles from './index.module.scss';

const ProductListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useState({
    page: 1,
    pageSize: 12,
    category: '',
    keyword: ''
  });

  useEffect(() => {
    dispatch(fetchProducts(searchParams));
  }, [dispatch, searchParams]);

  const handleSearch = (keyword: string) => {
    setSearchParams(prev => ({
      ...prev,
      keyword,
      page: 1
    }));
  };

  const handleCategoryChange = (category: string) => {
    setSearchParams(prev => ({
      ...prev,
      category,
      page: 1
    }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.filters}>
        <input 
          type="text" 
          placeholder="搜索商品"
          onChange={(e) => handleSearch(e.target.value)}
          className={styles.searchInput}
        />
        <div className={styles.categories}>
          <span 
            className={`${styles.category} ${searchParams.category === '' ? styles.active : ''}`}
            onClick={() => handleCategoryChange('')}
          >
            全部
          </span>
          <span 
            className={`${styles.category} ${searchParams.category === 'phone' ? styles.active : ''}`}
            onClick={() => handleCategoryChange('phone')}
          >
            手机
          </span>
          <span 
            className={`${styles.category} ${searchParams.category === 'laptop' ? styles.active : ''}`}
            onClick={() => handleCategoryChange('laptop')}
          >
            笔记本
          </span>
        </div>
      </div>

      <div className={styles.productGrid}>
        {/* 这里需要从 Redux store 获取商品列表数据 */}
        {[1, 2, 3, 4].map(id => (
          <ProductCard
            key={id}
            id={String(id)}
            name="示例商品"
            price={999}
            image="/images/product-placeholder.jpg"
            description="这是一个示例商品描述"
            onAddToCart={() => console.log('添加到购物车', id)}
            onClick={() => { if (typeof window !== 'undefined') window.location.href = `/products/${id}`; }}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductListPage; 