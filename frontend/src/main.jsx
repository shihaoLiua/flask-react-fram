import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider, App as AntApp, theme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import './App.css';

// 深蓝色主题配置
const darkBlueTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    // 主色调 - 深蓝色系
    colorPrimary: '#1677ff',
    colorInfo: '#1677ff',
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#ff4d4f',

    // 基础颜色
    colorBgBase: '#0d1b2a',      // 最深底色
    colorBgContainer: '#1b2838', // 容器背景
    colorBgElevated: '#243447',  // 浮层背景
    colorBgLayout: '#0d1b2a',    // 布局背景

    // 边框
    colorBorder: '#2d4a6a',
    colorBorderSecondary: '#1d3557',

    // 文字
    colorTextBase: '#e8edf5',
    colorTextSecondary: '#8899aa',
    colorTextTertiary: '#5a6b7c',

    // 其他
    borderRadius: 6,
    wireframe: false,

    // 自定义组件
    colorHeaderBg: '#0a1628',
    colorSidebarBg: '#0f1d2f',
  },
  components: {
    Layout: {
      headerBg: '#0a1628',
      siderBg: '#0f1d2f',
      bodyBg: '#0d1b2a',
    },
    Menu: {
      darkItemBg: '#0f1d2f',
      darkItemSelectedBg: '#1a3a5c',
      darkItemHoverBg: '#162b42',
    },
    Card: {
      colorBgContainer: '#1b2838',
    },
    Table: {
      colorBgContainer: '#1b2838',
      borderColor: '#2d4a6a',
      headerBg: '#162b42',
      headerColor: '#e8edf5',
    },
    Modal: {
      contentBg: '#1b2838',
      headerBg: '#0d1b2a',
    },
    Form: {
      labelColor: '#8899aa',
    },
    Input: {
      colorBgContainer: '#243447',
      colorBorder: '#2d4a6a',
      activeBorderColor: '#1677ff',
    },
    Button: {
      primaryShadow: '0 2px 0 rgba(22, 119, 255, 0.3)',
    },
  },
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ConfigProvider
        theme={darkBlueTheme}
        locale={zhCN}
      >
        <AntApp>
          <AuthProvider>
            <App />
          </AuthProvider>
        </AntApp>
      </ConfigProvider>
    </BrowserRouter>
  </React.StrictMode>
);
