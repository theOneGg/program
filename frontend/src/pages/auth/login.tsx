import React, { useState } from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { Button, Input } from '@/components/common';
import { loginUser } from '@/store/modules/user';
import styles from './login.module.scss';

const LoginPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const [form, setForm] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    // 清除对应字段的错误
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.username) {
      newErrors.username = '请输入用户名';
    }
    if (!form.password) {
      newErrors.password = '请输入密码';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      await dispatch(loginUser(form));
      // 登录成功后跳转
      window.location.href = '/';
    } catch (error) {
      console.error('登录失败:', error);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <h2>用户登录</h2>
        <div className={styles.formItem}>
          <Input
            type="text"
            placeholder="请输入用户名"
            value={form.username}
            onChange={handleChange('username')}
            error={errors.username}
          />
        </div>
        <div className={styles.formItem}>
          <Input
            type="password"
            placeholder="请输入密码"
            value={form.password}
            onChange={handleChange('password')}
            error={errors.password}
          />
        </div>
        <Button type="primary" onClick={handleSubmit}>
          登录
        </Button>
        <div className={styles.links}>
          <a href="/auth/register">注册账号</a>
          <a href="/auth/forgot-password">忘记密码？</a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage; 