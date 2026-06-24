# ---- 构建阶段 ----
FROM node:20-alpine AS builder

WORKDIR /app

# 复制依赖文件
COPY package.json vite.config.js ./

# 安装依赖
RUN npm install

# 复制源代码
COPY index.html ./
COPY public ./public
COPY src ./src

# 构建生产版本（输出到 build/ 目录）
RUN npm run build

# ---- 运行阶段（仅静态文件）----
FROM alpine:3.19

# 仅保留构建产物，通过卷共享给 Nginx
COPY --from=builder /app/build /build

# 标记卷
VOLUME ["/build"]

CMD ["echo", "Static files built. Use nginx service to serve them."]
