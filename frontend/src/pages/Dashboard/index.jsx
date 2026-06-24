import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic, Typography, Space, Table, Tag, Spin, Alert } from 'antd';
import {
  UserOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ArrowUpOutlined,
  ApiOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { systemAPI } from '../../api';
import './style.css';

const { Title, Text } = Typography;

function Dashboard() {
  const { user } = useAuth();
  const [systemStatus, setSystemStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSystemStatus();
  }, []);

  const fetchSystemStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await systemAPI.health();
      if (res?.data) {
        setSystemStatus(res.data);
      }
    } catch (err) {
      setError('无法获取系统状态');
    } finally {
      setLoading(false);
    }
  };

  // 欢迎语
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 6) return '夜深了';
    if (hour < 9) return '早上好';
    if (hour < 12) return '上午好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    return '晚上好';
  };

  const statsCards = [
    {
      title: '总用户数',
      value: 128,
      icon: <TeamOutlined />,
      color: '#1677ff',
      trend: '+12%',
    },
    {
      title: '活跃用户',
      value: 86,
      icon: <UserOutlined />,
      color: '#52c41a',
      trend: '+8%',
    },
    {
      title: '请求次数',
      value: '2,846',
      icon: <ApiOutlined />,
      color: '#722ed1',
      trend: '+23%',
    },
    {
      title: '在线率',
      value: '99.9%',
      icon: <CheckCircleOutlined />,
      color: '#13c2c2',
      trend: '+0.1%',
    },
  ];

  // 最近活动（模拟数据）
  const recentActivity = [
    { key: '1', user: 'admin', action: '登录系统', time: '2 分钟前', status: 'success' },
    { key: '2', user: '张三', action: '更新个人信息', time: '15 分钟前', status: 'success' },
    { key: '3', user: '李四', action: '注册新账号', time: '1 小时前', status: 'success' },
    { key: '4', user: '王五', action: '修改密码', time: '2 小时前', status: 'success' },
    { key: '5', user: '赵六', action: '上传头像', time: '3 小时前', status: 'success' },
  ];

  const activityColumns = [
    {
      title: '用户',
      dataIndex: 'user',
      key: 'user',
      render: (text) => <Text style={{ color: '#e8edf5' }}>{text}</Text>,
    },
    {
      title: '操作',
      dataIndex: 'action',
      key: 'action',
      render: (text) => <Text style={{ color: '#8899aa' }}>{text}</Text>,
    },
    {
      title: '时间',
      dataIndex: 'time',
      key: 'time',
      render: (text) => <Text style={{ color: '#5a6b7c' }}>{text}</Text>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'success' ? 'success' : 'error'}>
          {status === 'success' ? '成功' : '失败'}
        </Tag>
      ),
    },
  ];

  return (
    <div>
      {/* 页面标题 */}
      <div className="page-header">
        <Title level={4} className="page-title">
          {getGreeting()}，{user?.username || '用户'} 👋
        </Title>
        <Text className="page-subtitle">
          欢迎回到 Flask React Fram 全栈管理系统
        </Text>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {statsCards.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <div className="stat-card">
              <Row justify="space-between" align="middle">
                <Col>
                  <div className="stat-card-value">{stat.value}</div>
                  <div className="stat-card-label">{stat.title}</div>
                  <Text style={{ color: '#52c41a', fontSize: 12 }}>
                    <ArrowUpOutlined /> {stat.trend}
                  </Text>
                </Col>
                <Col>
                  <div className="stat-card-icon" style={{ color: stat.color }}>
                    {stat.icon}
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        ))}
      </Row>

      {/* 系统状态和最近活动 */}
      <Row gutter={[16, 16]}>
        {/* 系统状态 */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <Space>
                <ApiOutlined />
                <span>系统状态</span>
              </Space>
            }
            className="dashboard-card"
          >
            {loading ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <Spin />
              </div>
            ) : error ? (
              <Alert
                message="获取状态失败"
                description={error}
                type="error"
                showIcon
                action={
                  <a onClick={fetchSystemStatus}>重试</a>
                }
              />
            ) : (
              <Space direction="vertical" style={{ width: '100%' }} size="middle">
                <div className="status-item">
                  <Space>
                    <CheckCircleOutlined style={{
                      color: systemStatus?.mysql === 'connected' ? '#52c41a' : '#ff4d4f',
                    }} />
                    <span>MySQL 数据库</span>
                  </Space>
                  <Tag color={systemStatus?.mysql === 'connected' ? 'success' : 'error'}>
                    {systemStatus?.mysql === 'connected' ? '已连接' : '断开'}
                  </Tag>
                </div>
                <div className="status-item">
                  <Space>
                    <CheckCircleOutlined style={{
                      color: systemStatus?.redis === 'connected' ? '#52c41a' : '#ff4d4f',
                    }} />
                    <span>Redis 缓存</span>
                  </Space>
                  <Tag color={systemStatus?.redis === 'connected' ? 'success' : 'error'}>
                    {systemStatus?.redis === 'connected' ? '已连接' : '断开'}
                  </Tag>
                </div>
                <div className="status-item">
                  <Space>
                    <ClockCircleOutlined style={{ color: '#1677ff' }} />
                    <span>系统运行状态</span>
                  </Space>
                  <Tag color={systemStatus?.status === 'healthy' ? 'success' : 'warning'}>
                    {systemStatus?.status === 'healthy' ? '正常' : '降级'}
                  </Tag>
                </div>
              </Space>
            )}
          </Card>
        </Col>

        {/* 最近活动 */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <Space>
                <ClockCircleOutlined />
                <span>最近活动</span>
              </Space>
            }
            className="dashboard-card"
          >
            <Table
              dataSource={recentActivity}
              columns={activityColumns}
              pagination={false}
              size="small"
              className="dashboard-table"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Dashboard;
