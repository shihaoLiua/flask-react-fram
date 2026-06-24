"""扩展初始化"""
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS
import redis

db = SQLAlchemy()
migrate = Migrate()
cors = CORS()

# Redis 客户端（延迟初始化）
redis_client = None


def init_redis(app):
    """初始化 Redis 连接"""
    global redis_client
    redis_config = {
        'host': app.config['REDIS_HOST'],
        'port': app.config['REDIS_PORT'],
        'db': app.config['REDIS_DB'],
        'decode_responses': True,
    }
    if app.config.get('REDIS_PASSWORD'):
        redis_config['password'] = app.config['REDIS_PASSWORD']

    redis_client = redis.Redis(**redis_config)
    return redis_client


def get_redis():
    """获取 Redis 客户端实例"""
    return redis_client
