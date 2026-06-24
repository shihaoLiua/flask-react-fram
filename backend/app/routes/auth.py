"""认证路由"""
from flask import Blueprint, request
from app.services.auth_service import AuthService
from app.utils.jwt_util import login_required
from app.utils.response import success

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/register', methods=['POST'])
def register():
    """用户注册"""
    data = request.get_json() or {}
    username = data.get('username', '').strip()
    email = data.get('email', '').strip()
    password = data.get('password', '')

    # 参数验证
    if not all([username, email, password]):
        return success(message='请填写完整的注册信息')

    if len(username) < 2 or len(username) > 50:
        return success(message='用户名长度为2-50个字符')

    if len(password) < 6:
        return success(message='密码长度不少于6位')

    return AuthService.register(username, email, password)


@auth_bp.route('/login', methods=['POST'])
def login():
    """用户登录"""
    data = request.get_json() or {}
    username = data.get('username', '').strip()
    password = data.get('password', '')

    if not username or not password:
        return success(message='请输入用户名和密码')

    return AuthService.login(username, password)


@auth_bp.route('/refresh', methods=['POST'])
def refresh():
    """刷新令牌"""
    data = request.get_json() or {}
    refresh_token_str = data.get('refresh_token', '')
    if not refresh_token_str:
        return success(message='请提供刷新令牌')

    return AuthService.refresh_token(refresh_token_str)


@auth_bp.route('/logout', methods=['POST'])
@login_required
def logout():
    """退出登录"""
    from flask import request as req
    user_id = req.current_user['user_id']
    return AuthService.logout(user_id)


@auth_bp.route('/me', methods=['GET'])
@login_required
def get_me():
    """获取当前用户信息"""
    from flask import request as req
    user_id = req.current_user['user_id']
    return AuthService.get_current_user(user_id)
