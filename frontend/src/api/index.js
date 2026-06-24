/** API 请求配置 */
import axios from 'axios';
import { message } from 'antd';

// 根据环境配置基础 URL（Vite 使用 VITE_ 前缀）
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const request = axios.create({
  baseURL: `${BASE_URL}/api`,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 自动附加 token
request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器 - 统一处理错误
request.interceptors.response.use(
  (response) => {
    // 直接返回后端数据
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config;

    // 如果是 401 错误且不是刷新令牌接口，尝试刷新令牌
    if (error.response?.status === 401
        && !originalRequest._retry
        && !originalRequest.url.includes('/auth/login')
        && !originalRequest.url.includes('/auth/refresh')) {

      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refresh_token');

      if (refreshToken) {
        try {
          const res = await axios.post(`${BASE_URL}/api/auth/refresh`, {
            refresh_token: refreshToken,
          });

          if (res.data?.data?.access_token) {
            const newToken = res.data.data.access_token;
            localStorage.setItem('access_token', newToken);
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return request(originalRequest);
          }
        } catch (refreshError) {
          // 刷新失败，清空登录态
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          localStorage.removeItem('user');
          message.error('登录已过期，请重新登录');
          // 跳转到登录页
          window.location.href = '/login';
          return Promise.reject(refreshError);
        }
      } else {
        // 没有 refresh token，清空并跳转
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        return Promise.reject(error);
      }
    }

    // 其他错误
    const errorMsg = error.response?.data?.message || error.message || '请求失败';
    if (errorMsg !== '登录已过期，请重新登录') {
      message.error(errorMsg);
    }

    return Promise.reject(error);
  }
);

// ========== 认证相关 API ==========
export const authAPI = {
  login: (data) => request.post('/auth/login', data),
  register: (data) => request.post('/auth/register', data),
  refresh: (data) => request.post('/auth/refresh', data),
  logout: () => request.post('/auth/logout'),
  getMe: () => request.get('/auth/me'),
};

// ========== 用户管理 API ==========
export const userAPI = {
  getList: (params) => request.get('/users', { params }),
  getDetail: (id) => request.get(`/users/${id}`),
  update: (id, data) => request.put(`/users/${id}`, data),
  delete: (id) => request.delete(`/users/${id}`),
};

// ========== 系统状态 API ==========
export const systemAPI = {
  health: () => request.get('/health'),
};

export default request;
