"""认证服务"""
from datetime import datetime, timezone
from app.extensions import db, get_redis
from app.models.user import User
from app.utils.jwt_util import generate_access_token, generate_refresh_token, decode_token
from app.utils.response import success, error, unauthorized


class AuthService:
    """认证相关业务逻辑"""

    @staticmethod
    def register(username, email, password):
        """用户注册"""
        # 检查用户名是否已存在
        if User.query.filter_by(username=username).first():
            return error(message='用户名已被注册', status_code=409)

        # 检查邮箱是否已存在
        if User.query.filter_by(email=email).first():
            return error(message='邮箱已被注册', status_code=409)

        # 创建用户
        user = User(username=username, email=email)
        user.set_password(password)

        db.session.add(user)
        db.session.commit()

        return success(
            data={'user': user.to_dict()},
            message='注册成功',
            status_code=201,
        )

    @staticmethod
    def login(username, password):
        """用户登录"""
        # 支持用户名或邮箱登录
        user = User.query.filter(
            (User.username == username) | (User.email == username)
        ).first()

        if not user or not user.check_password(password):
            return error(message='用户名或密码错误', status_code=401)

        if not user.is_active:
            return error(message='账户已被禁用', status_code=403)

        # 生成令牌
        access_token = generate_access_token(user.id, user.username)
        refresh_token = generate_refresh_token(user.id, user.username)

        # 更新最后登录时间
        user.last_login_at = datetime.now(timezone.utc)
        db.session.commit()

        # 将令牌存入 Redis（用于黑名单和刷新）
        redis_cli = get_redis()
        if redis_cli:
            redis_cli.setex(
                f'access_token:{user.id}',
                7200,  # 2小时
                access_token,
            )

        return success(data={
            'access_token': access_token,
            'refresh_token': refresh_token,
            'user': user.to_dict(),
        }, message='登录成功')

    @staticmethod
    def refresh_token(refresh_token_str):
        """刷新访问令牌"""
        payload = decode_token(refresh_token_str)
        if not payload or payload.get('type') != 'refresh':
            return unauthorized(message='刷新令牌无效或已过期')

        user = User.query.get(payload['user_id'])
        if not user or not user.is_active:
            return unauthorized(message='用户不存在或已被禁用')

        new_access_token = generate_access_token(user.id, user.username)

        return success(data={
            'access_token': new_access_token,
        }, message='令牌刷新成功')

    @staticmethod
    def logout(user_id):
        """退出登录（将令牌加入黑名单）"""
        redis_cli = get_redis()
        if redis_cli:
            redis_cli.delete(f'access_token:{user_id}')

        return success(message='退出登录成功')

    @staticmethod
    def get_current_user(user_id):
        """获取当前登录用户信息"""
        user = User.query.get(user_id)
        if not user:
            return error(message='用户不存在', status_code=404)

        return success(data={'user': user.to_dict()})
