"""用户管理路由"""
from flask import Blueprint, request
from app.services.user_service import UserService
from app.utils.jwt_util import login_required
from app.utils.response import success

users_bp = Blueprint('users', __name__)


@users_bp.route('', methods=['GET'])
@login_required
def get_users():
    """获取用户列表"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    keyword = request.args.get('keyword', '').strip() or None

    return UserService.get_user_list(page=page, per_page=per_page, keyword=keyword)


@users_bp.route('/<int:user_id>', methods=['GET'])
@login_required
def get_user(user_id):
    """获取单个用户"""
    return UserService.get_user(user_id)


@users_bp.route('/<int:user_id>', methods=['PUT'])
@login_required
def update_user(user_id):
    """更新用户信息"""
    data = request.get_json() or {}
    return UserService.update_user(user_id, data)


@users_bp.route('/<int:user_id>', methods=['DELETE'])
@login_required
def delete_user(user_id):
    """删除用户"""
    return UserService.delete_user(user_id)
