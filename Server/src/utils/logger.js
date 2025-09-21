'use strict';

const winston = require('winston');
const path = require('path');
const config = require('../config/config');

/**
 * Winston 기반 로깅 시스템
 * 환경에 따른 로그 레벨 및 포맷 설정
 */

// 로그 포맷 정의
const logFormat = winston.format.combine(
  winston.format.timestamp({
    format: 'YYYY-MM-DD HH:mm:ss',
  }),
  winston.format.errors({ stack: true }),
  winston.format.printf(({ timestamp, level, message, stack }) => {
    return `${timestamp} [${level.toUpperCase()}]: ${stack || message}`;
  })
);

// 콘솔 로그 포맷 (개발 환경용)
const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({
    format: 'HH:mm:ss',
  }),
  winston.format.printf(({ timestamp, level, message, stack }) => {
    return `${timestamp} ${level}: ${stack || message}`;
  })
);

// 로거 생성
const logger = winston.createLogger({
  level: config.logging.level,
  format: logFormat,
  defaultMeta: { service: 'hybrid-game-server' },
  transports: [
    // 파일 로그 (모든 레벨)
    new winston.transports.File({
      filename: config.logging.filePath,
      maxsize: config.logging.maxSize,
      maxFiles: config.logging.maxFiles,
      tailable: true,
    }),

    // 에러 전용 파일
    new winston.transports.File({
      filename: path.join(path.dirname(config.logging.filePath), 'error.log'),
      level: 'error',
      maxsize: config.logging.maxSize,
      maxFiles: config.logging.maxFiles,
    }),
  ],
});

// 개발 환경에서는 콘솔 출력 추가
if (config.server.nodeEnv !== 'production') {
  logger.add(new winston.transports.Console({
    format: consoleFormat,
  }));
}

/**
 * HTTP 요청 로그 포맷터
 * @param {Object} req - Express request 객체
 * @param {Object} res - Express response 객체
 * @param {number} responseTime - 응답 시간 (ms)
 */
logger.httpLog = (req, res, responseTime) => {
  const { method, url, ip, headers } = req;
  const { statusCode } = res;
  const userAgent = headers['user-agent'] || 'Unknown';

  const logData = {
    method,
    url,
    ip,
    statusCode,
    responseTime: `${responseTime}ms`,
    userAgent,
  };

  const level = statusCode >= 400 ? 'warn' : 'info';
  logger[level]('HTTP 요청', logData);
};

/**
 * 데이터베이스 쿼리 로그
 * @param {string} query - SQL 쿼리
 * @param {Array} params - 쿼리 파라미터
 * @param {number} executionTime - 실행 시간 (ms)
 */
logger.dbLog = (query, params = [], executionTime) => {
  if (config.server.nodeEnv === 'development') {
    logger.debug('DB 쿼리 실행', {
      query: query.replace(/\s+/g, ' ').trim(),
      params,
      executionTime: `${executionTime}ms`,
    });
  }
};

/**
 * 보안 이벤트 로그
 * @param {string} event - 보안 이벤트 타입
 * @param {Object} details - 이벤트 상세 정보
 */
logger.security = (event, details) => {
  logger.warn('보안 이벤트', {
    event,
    ...details,
    timestamp: new Date().toISOString(),
  });
};

/**
 * 성능 모니터링 로그
 * @param {string} operation - 작업 이름
 * @param {number} duration - 소요 시간 (ms)
 * @param {Object} metadata - 추가 메타데이터
 */
logger.performance = (operation, duration, metadata = {}) => {
  if (duration > 1000) { // 1초 이상 걸린 작업만 로깅
    logger.warn('성능 경고', {
      operation,
      duration: `${duration}ms`,
      ...metadata,
    });
  } else {
    logger.debug('성능 모니터링', {
      operation,
      duration: `${duration}ms`,
      ...metadata,
    });
  }
};

module.exports = logger;