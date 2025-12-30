import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Button, Modal } from '@/components/common';
import styles from './detail.module.scss';

interface ProductDetail {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  specs: {
    [key: string]: string;
  };
  stock: number;
}

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (id) {
      // TODO: 从API获取商品详情
      setProduct({
        id: String(id),
        name: '示例商品',
        price: 999,
        description: '这是一个详细的商品描述...',
        images: ['/images/product-1.jpg', '/images/product-2.jpg'],
        specs: {
          颜色: '黑色',
          尺寸: '标准',
          重量: '200g'
        },
        stock: 100
      });
    }
  }, [id]);

  if (!product) return <div>加载中...</div>;

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    // TODO: 添加到购物车逻辑
    setShowModal(true);
  };

  const handleBuyNow = () => {
    // TODO: 立即购买逻辑
    router.push('/checkout');
  };

  return (
    <div className={styles.container}>
      <div className={styles.gallery}>
        <img src={product.images?.[0] ?? ''} alt={product?.name ?? ''} className={styles.mainImage} />
        <div className={styles.thumbnails}>
          {product.images.map((image, index) => (
            <img 
              key={index} 
              src={image} 
              alt={`${product?.name ?? ''}-${index}`} 
              className={styles.thumbnail}
            />
          ))}
        </div>
      </div>

      <div className={styles.info}>
        <h1 className={styles.name}>{product?.name ?? ''}</h1>
        <div className={styles.price}>¥{product.price}</div>
        <div className={styles.description}>{product.description}</div>

        <div className={styles.specs}>
          <h3>商品规格</h3>
          {Object.entries(product.specs).map(([key, value]) => (
            <div key={key} className={styles.specItem}>
              <span className={styles.specKey}>{key}：</span>
              <span className={styles.specValue}>{value}</span>
            </div>
          ))}
        </div>

        <div className={styles.quantity}>
          <span>数量：</span>
          <button 
            className={styles.quantityBtn} 
            onClick={() => handleQuantityChange(-1)}
            disabled={quantity <= 1}
          >
            -
          </button>
          <span className={styles.quantityNum}>{quantity}</span>
          <button 
            className={styles.quantityBtn} 
            onClick={() => handleQuantityChange(1)}
            disabled={quantity >= product.stock}
          >
            +
          </button>
          <span className={styles.stock}>库存：{product.stock}件</span>
        </div>

        <div className={styles.actions}>
          <Button type="default" onClick={handleAddToCart}>加入购物车</Button>
          <Button type="primary" onClick={handleBuyNow}>立即购买</Button>
        </div>
      </div>

      <Modal
        visible={showModal}
        title="提示"
        onClose={() => setShowModal(false)}
      >
        <p>商品已成功加入购物车！</p>
        <div className={styles.modalActions}>
          <Button type="default" onClick={() => setShowModal(false)}>继续购物</Button>
          <Button type="primary" onClick={() => router.push('/cart')}>去购物车结算</Button>
        </div>
      </Modal>
    </div>
  );
};

export default ProductDetailPage; 