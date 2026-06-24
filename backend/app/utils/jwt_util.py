"""JWT 工具类"""
import jwt
from datetime import datetime, timezone
from flask import current_app, request
from functools import wraps
from .response import unauthorized


def generate_access_token(user_id, username):
    """生成访问令牌"""
    payload = {
        'user_id': user_id,
        'username': username,
        'type': 'access',
        'iat': datetime.now(timezone.utc),
        'exp': datetime.now(timezone.utc) + current_app.config['JWT_ACCESS_TOKEN_EXPIRES'],
    }
    return jwt.encode(
        payload,
        current_app.config['JWT_SECRET_KEY'],
        algorithm='HS256',
    )


def generate_refresh_token(user_id, username):
    """生成刷新令牌"""
    payload = {
        'user_id': user_id,
        'username': username,
        'type': 'refresh',
        'iat': datetime.now(timezone.utc),
        'exp': datetime.now(timezone.utc) + current_app.config['JWT_REFRESH_TOKEN_EXPIRES'],
    }
    return jwt.encode(
        payload,
        current_app.config['JWT_SECRET_KEY'],
        algorithm='HS256',
    )


def decode_token(token):
    """解码令牌"""
    try:
        payload = jwt.decode(
            token,
            current_app.config['JWT_SECRET_KEY'],
            algorithms=['HS256'],
        )
        return payload
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None


def login_required(f):
    """登录认证装饰器"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        # 从请求头获取 token
        auth_header = request.headers.get('Authorization', '')
        if auth_header.startswith('Bearer '):
            token = auth_header[7:]

        if not token:
            return unauthorized(message='缺少认证令牌')

        payload = decode_token(token)
        if not payload:
            return unauthorized(message='认证令牌无效或已过期')

        if payload.get('type') != 'access':
            return unauthorized(message='令牌类型错误')

        # 将用户信息注入请求上下文
        request.current_user = {
            'user_id': payload['user_id'],
            'username': payload['username'],
        }

        return f(*args, **kwargs)

    return decorated
