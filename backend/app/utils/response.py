"""统一响应格式"""
from flask import jsonify


def success(data=None, message='操作成功', status_code=200):
    """成功响应"""
    response = {
        'code': 0,
        'message': message,
        'data': data,
    }
    return jsonify(response), status_code


def error(message='操作失败', status_code=400, code=-1, data=None):
    """错误响应"""
    response = {
        'code': code,
        'message': message,
        'data': data,
    }
    return jsonify(response), status_code


def unauthorized(message='未授权，请先登录'):
    """未授权响应"""
    return error(message=message, status_code=401, code=1001)


def forbidden(message='权限不足'):
    """禁止访问响应"""
    return error(message=message, status_code=403, code=1002)


def not_found(message='资源不存在'):
    """资源不存在响应"""
    return error(message=message, status_code=404, code=1003)


def validation_error(message='参数验证失败', data=None):
    """参数验证失败响应"""
    return error(message=message, status_code=422, code=1004, data=data)
