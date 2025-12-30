import React, { useState } from 'react';
import { Button } from '@/components/common';
import styles from './index.module.scss';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const CartPage: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: '示例商品1',
      price: 999,
      quantity: 1,
      image: '/images/product-1.jpg'
    },
    {
      id: '2',
      name: '示例商品2',
      price: 499,
      quantity: 2,
      image: '/images/product-2.jpg'
    }
  ]);

  const handleQuantityChange = (id: string, delta: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={styles.container}>
      <h1>购物车</h1>
      <div className={styles.cartItems}>
        {cartItems.map(item => (
          <div key={item.id} className={styles.cartItem}>
            <img src={item.image} alt={item?.name ?? ''} className={styles.image} />
            <div className={styles.info}>
              <h3>{item?.name ?? ''}</h3>
              <div className={styles.meta}>
                <span>¥{item.price}</span>
                <div className={styles.quantity}>
                  <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                </div>
              </div>
            </div>
            <Button type="danger" onClick={() => handleRemoveItem(item.id)}>移除</Button>
          </div>
        ))}
      </div>
      <div className={styles.footer}>
        <span className={styles.total}>总计：¥{totalAmount}</span>
        <Button type="primary" onClick={() => console.log('去结算')}>去结算</Button>
      </div>
    </div>
  );
};

export default CartPage; 