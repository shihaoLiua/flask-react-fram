"""用户服务"""
from app.extensions import db
from app.models.user import User
from app.utils.response import success, error


class UserService:
    """用户相关业务逻辑"""

    @staticmethod
    def get_user_list(page=1, per_page=10, keyword=None):
        """获取用户列表"""
        query = User.query

        if keyword:
            query = query.filter(
                User.username.like(f'%{keyword}%') |
                User.email.like(f'%{keyword}%')
            )

        pagination = query.order_by(User.created_at.desc()).paginate(
            page=page, per_page=per_page, error_out=False
        )

        return success(data={
            'users': [user.to_dict() for user in pagination.items],
            'total': pagination.total,
            'page': pagination.page,
            'per_page': pagination.per_page,
            'pages': pagination.pages,
        })

    @staticmethod
    def get_user(user_id):
        """获取单个用户"""
        user = User.query.get(user_id)
        if not user:
            return error(message='用户不存在', status_code=404)

        return success(data={'user': user.to_dict()})

    @staticmethod
    def update_user(user_id, data):
        """更新用户信息"""
        user = User.query.get(user_id)
        if not user:
            return error(message='用户不存在', status_code=404)

        # 更新允许的字段
        allowed_fields = ['avatar', 'bio', 'email']
        for field in allowed_fields:
            if field in data:
                setattr(user, field, data[field])

        # 如果要更新密码
        if 'password' in data and data['password']:
            user.set_password(data['password'])

        db.session.commit()

        return success(data={'user': user.to_dict()}, message='更新成功')

    @staticmethod
    def delete_user(user_id):
        """删除用户"""
        user = User.query.get(user_id)
        if not user:
            return error(message='用户不存在', status_code=404)

        db.session.delete(user)
        db.session.commit()

        return success(message='删除成功')
