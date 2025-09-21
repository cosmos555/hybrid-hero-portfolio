'use strict';

const logger = require('../utils/logger');
const config = require('../config/config');

/**
 * 커스텀 에러 클래스들
 */
class AppError extends Error {
  constructor(message, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.name = this.constructor.name;

    Error.captureStackTrace(this, this.constructor);
  }
}

class ValidationError extends AppError {
  constructor(message, field = null) {
    super(message, 400);
    this.field = field;
  }
}

class AuthenticationError extends AppError {
  constructor(message = 'Authentication failed') {
    super(message, 401);
  }
}

class AuthorizationError extends AppError {
  constructor(message = 'Insufficient permissions') {
    super(message, 403);
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, 404);
  }
}

class ConflictError extends AppError {
  constructor(message = 'Resource conflict') {
    super(message, 409);
  }
}

class RateLimitError extends AppError {
  constructor(message = 'Too many requests') {
    super(message, 429);
  }
}

/**
 * 개발 환경용 에러 응답 생성
 * @param {Error} error - 에러 객체
 * @returns {Object} 에러 응답 객체
 */
const createDevErrorResponse = (error) => {
  return {
    error: {
      name: error.name,
      message: error.message,
      statusCode: error.statusCode || 500,
      stack: error.stack,
      isOperational: error.isOperational || false,
      timestamp: new Date().toISOString(),
    }
  };
};

/**
 * 프로덕션 환경용 에러 응답 생성
 * @param {Error} error - 에러 객체
 * @returns {Object} 에러 응답 객체
 */
const createProdErrorResponse = (error) => {
  // 운영 에러인 경우만 자세한 정보 제공
  if (error.isOperational) {
    return {
      error: {
        message: error.message,
        statusCode: error.statusCode || 500,
        timestamp: new Date().toISOString(),
      }
    };
  }

  // 시스템 에러인 경우 일반적인 메시지만 제공
  return {
    error: {
      message: 'Something went wrong',
      statusCode: 500,
      timestamp: new Date().toISOString(),
    }
  };
};

/**
 * 데이터베이스 에러 처리
 * @param {Error} error - MySQL 에러
 * @returns {AppError} 변환된 에러
 */
const handleDatabaseError = (error) => {
  let message = 'Database operation failed';
  let statusCode = 500;

  switch (error.code) {
    case 'ER_DUP_ENTRY':
      message = 'Duplicate entry detected';
      statusCode = 409;
      break;
    case 'ER_NO_SUCH_TABLE':
      message = 'Database table not found';
      statusCode = 500;
      break;
    case 'ER_ACCESS_DENIED_ERROR':
      message = 'Database access denied';
      statusCode = 500;
      break;
    case 'ECONNREFUSED':
      message = 'Database connection refused';
      statusCode = 503;
      break;
    case 'ETIMEDOUT':
      message = 'Database operation timed out';
      statusCode = 408;
      break;
    default:
      message = config.server.nodeEnv === 'development'
        ? `Database error: ${error.message}`
        : 'Database operation failed';
  }

  return new AppError(message, statusCode, true);
};

/**
 * JSON 파싱 에러 처리
 * @param {Error} error - JSON 파싱 에러
 * @returns {AppError} 변환된 에러
 */
const handleJSONError = (error) => {
  return new ValidationError('Invalid JSON format');
};

/**
 * 전역 에러 핸들러 미들웨어
 * @param {Error} error - 에러 객체
 * @param {Object} req - Express request 객체
 * @param {Object} res - Express response 객체
 * @param {Function} next - Next 함수
 */
const errorHandler = (error, req, res, next) => {
  let err = error;

  // 에러 타입별 변환
  if (error.name === 'SequelizeValidationError' || error.name === 'ValidationError') {
    err = new ValidationError(error.message);
  } else if (error.code && error.code.startsWith('ER_')) {
    err = handleDatabaseError(error);
  } else if (error.type === 'entity.parse.failed') {
    err = handleJSONError(error);
  } else if (!(error instanceof AppError)) {
    err = new AppError(error.message || 'Something went wrong', 500, false);
  }

  // 에러 로깅
  const logData = {
    name: err.name,
    message: err.message,
    statusCode: err.statusCode,
    isOperational: err.isOperational,
    method: req.method,
    url: req.url,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    timestamp: new Date().toISOString(),
  };

  if (err.statusCode >= 500) {
    logger.error('서버 에러 발생', {
      ...logData,
      stack: err.stack,
    });
  } else {
    logger.warn('클라이언트 에러 발생', logData);
  }

  // 보안 이벤트 로깅 (인증/인가 실패)
  if (err instanceof AuthenticationError || err instanceof AuthorizationError) {
    logger.security('인증/인가 실패', {
      type: err.name,
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      url: req.url,
    });
  }

  // 응답 생성
  const response = config.server.nodeEnv === 'development'
    ? createDevErrorResponse(err)
    : createProdErrorResponse(err);

  res.status(err.statusCode || 500).json(response);
};

/**
 * 비동기 함수 에러 래핑 유틸리티
 * @param {Function} fn - 비동기 함수
 * @returns {Function} 래핑된 함수
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = {
  errorHandler,
  asyncHandler,
  AppError,
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  ConflictError,
  RateLimitError,
};