import React from 'react';
import styles from './index.module.scss';

interface ButtonProps {
  type?: 'primary' | 'default' | 'danger';
  size?: 'large' | 'middle' | 'small';
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const Button: React.FC<ButtonProps> = ({
  type = 'default',
  size = 'middle',
  loading = false,
  disabled = false,
  children,
  onClick
}) => {
  return (
    <button 
      className={`${styles.button} ${styles[type]} ${styles[size]}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
};

export default Button; 