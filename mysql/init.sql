-- Flask React Fram 数据库初始化脚本
-- 此脚本在 MySQL 容器首次启动时自动执行

-- 创建数据库（如果 docker-compose 中未自动创建）
-- CREATE DATABASE IF NOT EXISTS flask_react_fram CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 应用启动时会自动创建表，此文件作为初始化扩展使用
-- 如果需要预设数据，可以在此添加

-- 创建示例管理员（密码: admin123）
-- 注意：密码哈希需与后端生成的一致，建议通过后端 API 注册
-- INSERT INTO users (username, email, password_hash, is_admin, is_active)
-- VALUES ('admin', 'admin@example.com', '...', TRUE, TRUE);
