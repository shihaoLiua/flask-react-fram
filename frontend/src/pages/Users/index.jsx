import React, { useState, useEffect, useCallback } from 'react';
import {
  Table,
  Card,
  Button,
  Space,
  Tag,
  Typography,
  Input,
  Popconfirm,
  message,
  Avatar,
  Row,
  Col,
  Badge,
  Modal,
  Descriptions,
  Tooltip,
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  ReloadOutlined,
  DeleteOutlined,
  EyeOutlined,
  UserOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { userAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import './style.css';

const { Title, Text } = Typography;

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [keyword, setKeyword] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [detailVisible, setDetailVisible] = useState(false);
  const { user: currentUser } = useAuth();

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await userAPI.getList({ page, per_page: perPage, keyword });
      if (res?.data) {
        setUsers(res.data.users || []);
        setTotal(res.data.total || 0);
      }
    } catch (error) {
      // 错误已在拦截器中处理
    } finally {
      setLoading(false);
    }
  }, [page, perPage, keyword]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // 搜索
  const handleSearch = (value) => {
    setKeyword(value);
    setPage(1);
  };

  // 查看详情
  const handleViewDetail = async (record) => {
    try {
      const res = await userAPI.getDetail(record.id);
      if (res?.data?.user) {
        setSelectedUser(res.data.user);
        setDetailVisible(true);
      }
    } catch {
      // handled by interceptor
    }
  };

  // 删除用户
  const handleDelete = async (userId) => {
    try {
      const res = await userAPI.delete(userId);
      message.success(res?.message || '删除成功');
      fetchUsers();
    } catch {
      // handled by interceptor
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      render: (id) => <Text style={{ color: '#5a6b7c' }}>#{id}</Text>,
    },
    {
      title: '用户',
      dataIndex: 'username',
      key: 'username',
      render: (text, record) => (
        <Space>
          <Avatar
            size="small"
            icon={<UserOutlined />}
            style={{ backgroundColor: '#1677ff' }}
            src={record.avatar}
          />
          <Text style={{ color: '#e8edf5' }}>{text}</Text>
          {currentUser?.id === record.id && (
            <Tag color="blue" style={{ fontSize: 11 }}>我</Tag>
          )}
        </Space>
      ),
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
      render: (text) => <Text style={{ color: '#8899aa' }}>{text}</Text>,
    },
    {
      title: '角色',
      dataIndex: 'is_admin',
      key: 'is_admin',
      render: (isAdmin) => (
        isAdmin ? (
          <Tag color="gold">管理员</Tag>
        ) : (
          <Tag color="default">普通用户</Tag>
        )
      ),
    },
    {
      title: '状态',
      dataIndex: 'is_active',
      key: 'is_active',
      render: (isActive) => (
        <Badge
          status={isActive ? 'success' : 'error'}
          text={isActive ? '正常' : '已禁用'}
        />
      ),
    },
    {
      title: '注册时间',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (text) => (
        <Text style={{ color: '#5a6b7c' }}>
          {text ? new Date(text).toLocaleDateString('zh-CN') : '-'}
        </Text>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (_, record) => (
        <Space>
          <Tooltip title="查看详情">
            <Button
              type="link"
              size="small"
              icon={<EyeOutlined />}
              onClick={() => handleViewDetail(record)}
              style={{ padding: 0 }}
            >
              详情
            </Button>
          </Tooltip>
          {currentUser?.id !== record.id && (
            <Popconfirm
              title="确认删除"
              description="确定要删除此用户吗？此操作不可恢复。"
              onConfirm={() => handleDelete(record.id)}
              okText="确认删除"
              cancelText="取消"
              okButtonProps={{ danger: true }}
            >
              <Button
                type="link"
                size="small"
                danger
                icon={<DeleteOutlined />}
                style={{ padding: 0 }}
              >
                删除
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div>
      {/* 页面标题 */}
      <div className="page-header">
        <Space align="center">
          <TeamOutlined style={{ fontSize: 24, color: '#1677ff' }} />
          <div>
            <Title level={4} className="page-title" style={{ margin: 0 }}>
              用户管理
            </Title>
            <Text className="page-subtitle">
              管理系统中的所有用户
            </Text>
          </div>
        </Space>
      </div>

      {/* 操作栏 + 表格 */}
      <Card
        className="users-card"
        bodyStyle={{ padding: '16px 24px' }}
      >
        {/* 工具栏 */}
        <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
          <Col>
            <Space>
              <Input.Search
                placeholder="搜索用户名/邮箱"
                allowClear
                onSearch={handleSearch}
                style={{ width: 300 }}
                prefix={<SearchOutlined />}
              />
              <Tooltip title="刷新数据">
                <Button
                  icon={<ReloadOutlined />}
                  onClick={fetchUsers}
                />
              </Tooltip>
            </Space>
          </Col>
          <Col>
            <Text style={{ color: '#5a6b7c' }}>
              共 {total} 条记录
            </Text>
          </Col>
        </Row>

        {/* 数据表格 */}
        <Table
          dataSource={users}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{
            current: page,
            pageSize: perPage,
            total,
            onChange: (p) => setPage(p),
            showSizeChanger: false,
            showTotal: (t) => `共 ${t} 条`,
            style: { marginTop: 16 },
          }}
          className="users-table"
        />
      </Card>

      {/* 用户详情弹窗 */}
      <Modal
        title={
          <Space>
            <UserOutlined />
            <span>用户详情</span>
          </Space>
        }
        open={detailVisible}
        onCancel={() => setDetailVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailVisible(false)}>
            关闭
          </Button>,
        ]}
        width={600}
      >
        {selectedUser && (
          <Descriptions
            column={2}
            bordered
            size="small"
            style={{ marginTop: 16 }}
          >
            <Descriptions.Item label="ID" span={2}>
              <Text code>{selectedUser.id}</Text>
            </Descriptions.Item>
            <Descriptions.Item label="用户名">
              <Text strong>{selectedUser.username}</Text>
            </Descriptions.Item>
            <Descriptions.Item label="邮箱">
              {selectedUser.email}
            </Descriptions.Item>
            <Descriptions.Item label="角色">
              {selectedUser.is_admin ? (
                <Tag color="gold">管理员</Tag>
              ) : (
                <Tag>普通用户</Tag>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="状态">
              <Badge
                status={selectedUser.is_active ? 'success' : 'error'}
                text={selectedUser.is_active ? '正常' : '已禁用'}
              />
            </Descriptions.Item>
            <Descriptions.Item label="个人简介" span={2}>
              {selectedUser.bio || '暂无简介'}
            </Descriptions.Item>
            <Descriptions.Item label="注册时间">
              {selectedUser.created_at
                ? new Date(selectedUser.created_at).toLocaleString('zh-CN')
                : '-'}
            </Descriptions.Item>
            <Descriptions.Item label="最后登录">
              {selectedUser.last_login_at
                ? new Date(selectedUser.last_login_at).toLocaleString('zh-CN')
                : '从未登录'}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
}

export default Users;
