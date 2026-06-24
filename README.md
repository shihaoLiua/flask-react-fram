# Flask React Fram 🚀

> 一个基于 **Flask + React** 的全栈开发脚手架，采用深蓝色调主题，开箱即用。

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Flask](https://img.shields.io/badge/Flask-3.0-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange)
![Redis](https://img.shields.io/badge/Redis-7-red)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ed)

---

## 📋 项目概述

本项目是一个面向全栈开发者的脚手架，帮助后端开发者快速上手现代前端开发，同时也为前端开发者提供完整可用的后端 API 基础。

### ✨ 功能特性

- **🔐 用户认证系统** — JWT 双令牌机制（Access Token + Refresh Token），支持登录、注册、退出
- **👥 用户管理** — 用户列表、详情查看、删除，支持搜索分页
- **📊 控制面板** — 数据统计展示、系统状态监控（MySQL/Redis 健康检查）
- **🎨 深蓝色主题** — 全局一致的深蓝色视觉风格，基于 Ant Design 定制
- **🔄 自动令牌刷新** — 前端 Axios 拦截器自动处理令牌过期与刷新
- **🐳 Docker 部署** — 一键部署，MySQL + Redis + Backend + Frontend

### 🏗️ 技术栈

| 层级 | 技术 | 说明 |
|------|------|------|
| **前端** | React 18 + Ant Design 5 | 现代 UI 框架 |
| **前端路由** | React Router v6 | SPA 路由管理 |
| **HTTP 客户端** | Axios | API 请求与拦截器 |
| **后端** | Flask 3.0 | Python Web 框架 |
| **ORM** | SQLAlchemy + Flask-Migrate | 数据库操作与迁移 |
| **认证** | PyJWT | JSON Web Token 认证 |
| **数据库** | MySQL 8.0 | 关系型数据库 |
| **缓存** | Redis 7 | 缓存与令牌管理 |
| **部署** | Docker Compose | 容器化编排 |

---

## 🚀 快速开始

### 前置要求

- Docker & Docker Compose

### 一键启动

```bash
# 克隆项目
git clone <your-repo-url>
cd flask-react-fram

# 启动所有服务
docker compose up -d

# 查看运行状态
docker compose ps

# 查看实时日志
docker compose logs -f
```

启动后访问：

| 服务 | 地址 | 说明 |
|------|------|------|
| **前端** | http://localhost:8080 | React 应用 |
| **后端 API** | http://localhost:8080/api | Flask API（经 Nginx 代理） |
| **MySQL** | localhost:3307 | 数据库（外部端口 3307） |
| **Redis** | localhost:6380 | 缓存（外部端口 6380） |

### 本地开发（不依赖 Docker）

#### 1️⃣ 启动后端

```bash
# 进入后端目录
cd backend

# 创建虚拟环境
python -m venv venv
source venv/bin/activate  # Mac/Linux
# venv\Scripts\activate   # Windows

# 安装依赖
pip install -r requirements.txt

# 修改 .env 中的 MySQL/Redis 连接地址为 localhost
# 确保本地 MySQL 和 Redis 已启动

# 启动开发服务器
python run.py
```

#### 2️⃣ 启动前端

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器（默认代理到 localhost:5000）
npm start
```

---

## 🏛️ 项目结构

```
flask-react-fram/
├── backend/                    # Flask 后端
│   ├── app/
│   │   ├── __init__.py        # 应用工厂
│   │   ├── config.py          # 配置管理
│   │   ├── extensions.py      # 扩展初始化（DB, Redis, CORS）
│   │   ├── models/
│   │   │   └── user.py        # 用户模型
│   │   ├── routes/
│   │   │   ├── auth.py        # 认证接口（登录/注册/刷新/退出）
│   │   │   ├── users.py       # 用户管理接口（CRUD）
│   │   │   └── status.py      # 系统状态接口
│   │   ├── services/
│   │   │   ├── auth_service.py   # 认证业务逻辑
│   │   │   └── user_service.py   # 用户业务逻辑
│   │   └── utils/
│   │       ├── jwt_util.py    # JWT 工具类 + 装饰器
│   │       └── response.py    # 统一响应格式
│   ├── Dockerfile
│   ├── requirements.txt
│   └── run.py                 # 应用入口
├── frontend/                   # React 前端
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── index.js       # Axios 配置 + API 封装
│   │   ├── components/
│   │   │   ├── Layout/        # 布局组件（侧边栏 + 顶栏）
│   │   │   └── ProtectedRoute.jsx  # 路由守卫
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # 认证上下文
│   │   ├── pages/
│   │   │   ├── Login/         # 登录页
│   │   │   ├── Register/      # 注册页
│   │   │   ├── Dashboard/     # 控制面板
│   │   │   └── Users/         # 用户管理
│   │   ├── App.jsx            # 路由配置
│   │   └── index.jsx          # 入口（主题配置）
│   ├── Dockerfile
│   └── package.json
├── nginx/
│   └── nginx.conf             # Nginx 反向代理配置
├── mysql/
│   └── init.sql               # 数据库初始化脚本
├── docker-compose.yml         # Docker 编排
├── .env                       # 环境变量
└── docs/
    └── 前端学习指南.md          # 🎯 后端同学的前端学习指南
```

---

## 📡 API 接口文档

### 系统状态

| 方法 | 路径 | 说明 | 认证 |
|------|------|------|------|
| GET | `/api/health` | 健康检查 | ❌ |

### 认证

| 方法 | 路径 | 说明 | 认证 |
|------|------|------|------|
| POST | `/api/auth/register` | 用户注册 | ❌ |
| POST | `/api/auth/login` | 用户登录 | ❌ |
| POST | `/api/auth/refresh` | 刷新令牌 | ❌ |
| POST | `/api/auth/logout` | 退出登录 | ✅ |
| GET | `/api/auth/me` | 获取当前用户 | ✅ |

### 用户管理

| 方法 | 路径 | 说明 | 认证 |
|------|------|------|------|
| GET | `/api/users` | 用户列表（分页+搜索） | ✅ |
| GET | `/api/users/:id` | 用户详情 | ✅ |
| PUT | `/api/users/:id` | 更新用户 | ✅ |
| DELETE | `/api/users/:id` | 删除用户 | ✅ |

### 请求/响应格式

**请求头**：
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**成功响应**：
```json
{
  "code": 0,
  "message": "操作成功",
  "data": { ... }
}
```

**错误响应**：
```json
{
  "code": -1,
  "message": "错误描述",
  "data": null
}
```

---

## 🛠️ 常用命令

```bash
# Docker 相关
docker compose up -d          # 启动所有服务
docker compose down           # 停止所有服务
docker compose restart        # 重启服务
docker compose logs -f        # 查看日志
docker compose ps             # 查看服务状态

# 重建特定服务
docker compose build backend  # 重建后端
docker compose build frontend # 重建前端
docker compose up -d backend  # 重启后端

# 数据库迁移（进入 backend 容器后）
docker compose exec backend flask db init
docker compose exec backend flask db migrate -m "描述"
docker compose exec backend flask db upgrade

# 进入容器
docker compose exec backend bash
docker compose exec mysql mysql -u flask_user -p flask_react_fram
docker compose exec redis redis-cli
```

---

## 🎯 开发建议

### 如何扩展功能

1. **添加新的数据模型** → 在 `backend/app/models/` 中创建模型文件
2. **添加新的 API 路由** → 在 `backend/app/routes/` 中创建蓝图，在 `__init__.py` 中注册
3. **添加新的前端页面** → 在 `frontend/src/pages/` 中创建页面，在 `App.jsx` 中添加路由
4. **添加新的 API 调用** → 在 `frontend/src/api/index.js` 中添加方法

### 数据流

```
用户操作 → React 组件 → Axios API 调用 → Flask 路由
    → Service 业务逻辑层 → Model 数据模型 → MySQL/Redis
    → 响应（JSON）→ Axios 拦截器 → React 组件状态更新
```

### 部署到生产环境

1. 修改 `.env` 中的密钥
2. 配置 `SECRET_KEY` 和 `JWT_SECRET_KEY` 为强密码
3. 设置 MySQL 和 Redis 的强密码
4. 修改 `nginx/nginx.conf` 中的域名配置
5. 使用 HTTPS（推荐使用 Certbot + Let's Encrypt）
6. 运行 `docker compose -f docker-compose.yml up -d`

---

## 📚 学习资源

- [后端学习前端的完整指南](./docs/前端学习指南.md) — 🎯 **强烈推荐！**
- [Flask 官方文档](https://flask.palletsprojects.com/)
- [React 官方文档](https://react.dev/)
- [Ant Design 组件库](https://ant.design/)
- [Docker Compose 文档](https://docs.docker.com/compose/)

---

## 📝 许可证

MIT License © 2024

---

> **🎯 目标是全栈工程师？** 请务必阅读 [后端学习前端的完整指南](./docs/前端学习指南.md)，这是一份专门为后端同学准备的现代前端学习路线图。
