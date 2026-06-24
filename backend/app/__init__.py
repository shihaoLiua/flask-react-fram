"""Flask 应用工厂"""
import os
from flask import Flask
from app.config import config_map
from app.extensions import db, migrate, cors, init_redis
from app.routes import register_blueprints


def create_app(config_name=None):
    """创建 Flask 应用实例"""
    if config_name is None:
        config_name = os.environ.get('FLASK_ENV', 'default')

    app = Flask(__name__)
    app.config.from_object(config_map.get(config_name, config_map['default']))

    # 初始化扩展
    db.init_app(app)
    migrate.init_app(app, db)
    cors.init_app(app, resources={
        r'/api/*': {
            'origins': '*',
            'supports_credentials': True,
        }
    })

    # 初始化 Redis
    init_redis(app)

    # 注册蓝图
    register_blueprints(app)

    # 注册错误处理器
    register_error_handlers(app)

    # 创建数据库表并初始化种子数据
    with app.app_context():
        from app.models import User  # noqa: 确保模型被导入
        db.create_all()
        _seed_default_users()

    return app


def _seed_default_users():
    """初始化默认用户（仅当数据库为空时）"""
    from app.models import User
    from app.extensions import db

    if User.query.first() is not None:
        return  # 已有用户，不重复创建

    # 创建默认管理员: admin / admin123
    admin = User(
        username='admin',
        email='admin@example.com',
        is_admin=True,
        is_active=True,
        bio='系统管理员',
    )
    admin.set_password('admin123')

    # 创建测试用户: test / test123
    test_user = User(
        username='test',
        email='test@example.com',
        is_admin=False,
        is_active=True,
        bio='测试用户',
    )
    test_user.set_password('test123')

    db.session.add(admin)
    db.session.add(test_user)
    db.session.commit()


def register_error_handlers(app):
    """注册全局错误处理器"""

    @app.errorhandler(400)
    def bad_request(e):
        from app.utils.response import error
        return error(message='请求参数错误', status_code=400)

    @app.errorhandler(401)
    def unauthorized(e):
        from app.utils.response import unauthorized as auth_error
        return auth_error()

    @app.errorhandler(403)
    def forbidden(e):
        from app.utils.response import forbidden
        return forbidden()

    @app.errorhandler(404)
    def not_found(e):
        from app.utils.response import not_found
        return not_found(message='请求的资源不存在')

    @app.errorhandler(405)
    def method_not_allowed(e):
        from app.utils.response import error
        return error(message='请求方法不允许', status_code=405)

    @app.errorhandler(500)
    def internal_error(e):
        from app.utils.response import error
        return error(message='服务器内部错误', status_code=500)
