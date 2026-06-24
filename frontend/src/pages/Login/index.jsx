import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, message, Space, Divider } from 'antd';
import {
  UserOutlined,
  LockOutlined,
  GithubOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import './style.css';

const { Title, Text } = Typography;

function Login() {
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // 如果已登录，重定向到首页
  React.useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await login(values.username, values.password);
      message.success(res?.message || '登录成功');
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    } catch (error) {
      // 错误已在拦截器中处理
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <Card
        className="login-card"
        bordered={false}
      >
        {/* Logo 区域 */}
        <div className="login-header">
          <div className="login-logo">
            <GithubOutlined className="login-logo-icon" />
          </div>
          <Title level={3} className="login-title">Flask React Fram</Title>
          <Text className="login-subtitle">全栈开发脚手架 · 欢迎回来</Text>
        </div>

        <Divider style={{ borderColor: '#2d4a6a', margin: '16px 0' }} />

        {/* 登录表单 */}
        <Form
          name="login"
          onFinish={onFinish}
          layout="vertical"
          size="large"
          requiredMark={false}
          initialValues={{ username: '', password: '' }}
        >
          <Form.Item
            name="username"
            rules={[
              { required: true, message: '请输入用户名或邮箱' },
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="用户名 / 邮箱"
              autoComplete="username"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: '请输入密码' },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码"
              autoComplete="current-password"
              iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 12 }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              登 录
            </Button>
          </Form.Item>
        </Form>

        {/* 注册链接 */}
        <div className="login-footer">
          <Space>
            <Text style={{ color: '#8899aa' }}>还没有账号？</Text>
            <Link to="/register" className="login-link">立即注册</Link>
          </Space>
        </div>
      </Card>
    </div>
  );
}

export default Login;
