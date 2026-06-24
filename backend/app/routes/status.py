"""系统状态路由"""
from flask import Blueprint
from app.extensions import db, get_redis
from app.utils.response import success, error

status_bp = Blueprint('status', __name__)


@status_bp.route('/api/health')
def health_check():
    """健康检查接口"""
    # 检查 MySQL 连接
    try:
        db.session.execute(db.text('SELECT 1'))
        mysql_ok = True
    except Exception as e:
        mysql_ok = False
        mysql_error = str(e)

    # 检查 Redis 连接
    try:
        redis_cli = get_redis()
        redis_ok = redis_cli.ping() if redis_cli else False
    except Exception as e:
        redis_ok = False
        redis_error = str(e)

    status = {
        'status': 'healthy' if mysql_ok and redis_ok else 'degraded',
        'mysql': 'connected' if mysql_ok else 'disconnected',
        'redis': 'connected' if redis_ok else 'disconnected',
    }

    if not mysql_ok or not redis_ok:
        return error(
            message='部分服务不可用',
            status_code=503,
            data=status,
        )

    return success(data=status, message='服务运行正常')
