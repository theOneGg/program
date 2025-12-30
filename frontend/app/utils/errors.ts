export class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export class AuthError extends APIError {
  constructor(message = '认证失败') {
    super(message, 401, 'AUTH_ERROR');
  }
}

export class ValidationError extends APIError {
  constructor(message = '数据验证失败') {
    super(message, 400, 'VALIDATION_ERROR');
  }
}

export class NetworkError extends APIError {
  constructor(message = '网络连接失败') {
    super(message, 503, 'NETWORK_ERROR');
  }
}

export class PermissionError extends APIError {
  constructor(message = '权限不足') {
    super(message, 403, 'PERMISSION_ERROR');
  }
}

export class NotFoundError extends APIError {
  constructor(message = '资源不存在') {
    super(message, 404, 'NOT_FOUND_ERROR');
  }
} 