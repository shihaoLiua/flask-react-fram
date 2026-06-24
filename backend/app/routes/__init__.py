from .auth import auth_bp
from .users import users_bp
from .status import status_bp


def register_blueprints(app):
    """注册所有蓝图"""
    app.register_blueprint(status_bp)
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(users_bp, url_prefix='/api/users')
