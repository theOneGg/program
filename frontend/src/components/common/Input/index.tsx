import React from 'react';
import styles from './index.module.scss';

interface InputProps {
  type?: 'text' | 'password' | 'number';
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
}

const Input: React.FC<InputProps> = ({
  type = 'text',
  value,
  placeholder,
  disabled = false,
  error,
  onChange,
  onBlur
}) => {
  return (
    <div className={styles.inputWrapper}>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        className={`${styles.input} ${error ? styles.error : ''}`}
        onChange={onChange}
        onBlur={onBlur}
      />
      {error && <div className={styles.errorText}>{error}</div>}
    </div>
  );
};

export default Input; 