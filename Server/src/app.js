'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const morgan = require('morgan');

const config = require('./config/config');
const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');

/**
 * Express 애플리케이션 설정
 * 보안, 로깅, 라우팅 등 모든 미들웨어를 구성합니다
 */
class App {
  constructor() {
    this.app = express();
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  /**
   * 미들웨어 설정
   */
  setupMiddleware() {
    // 보안 헤더 설정
    this.app.use(helmet({
      contentSecurityPolicy: false, // 게임 클라이언트를 위해 비활성화
      crossOriginEmbedderPolicy: false,
    }));

    // 압축 활성화
    this.app.use(compression());

    // CORS 설정
    this.app.use(cors({
      origin: config.cors.origins,
      credentials: config.cors.credentials,
      methods: config.cors.methods,
      allowedHeaders: config.cors.allowedHeaders,
    }));

    // Rate Limiting
    const limiter = rateLimit({
      windowMs: config.rateLimiting.windowMs,
      max: config.rateLimiting.maxRequests,
      message: {
        error: 'Too many requests from this IP',
        retryAfter: Math.ceil(config.rateLimiting.windowMs / 1000),
      },
      standardHeaders: true,
      legacyHeaders: false,
      handler: (req, res) => {
        logger.security('Rate limit exceeded', {
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          url: req.url,
        });
        res.status(429).json({
          error: 'Too many requests from this IP',
          retryAfter: Math.ceil(config.rateLimiting.windowMs / 1000),
        });
      },
    });
    this.app.use(limiter);

    // Body parser 설정
    this.app.use(express.json({
      limit: '50mb',
      verify: (req, res, buf) => {
        // 요청 본문 크기 로깅
        if (buf.length > 10 * 1024 * 1024) { // 10MB 이상
          logger.warn('Large request body detected', {
            size: `${(buf.length / 1024 / 1024).toFixed(2)}MB`,
            ip: req.ip,
            url: req.url,
          });
        }
      },
    }));

    this.app.use(express.urlencoded({
      limit: '50mb',
      extended: false,
    }));

    // HTTP 로깅 (Morgan + Winston)
    const morganFormat = config.server.nodeEnv === 'production' ? 'combined' : 'dev';
    this.app.use(morgan(morganFormat, {
      stream: {
        write: (message) => {
          logger.info(message.trim());
        },
      },
    }));

    // 응답 시간 측정 미들웨어
    this.app.use((req, res, next) => {
      const startTime = Date.now();

      res.on('finish', () => {
        const responseTime = Date.now() - startTime;
        logger.httpLog(req, res, responseTime);

        // 느린 요청 경고
        if (responseTime > 5000) { // 5초 이상
          logger.performance('Slow API response', responseTime, {
            method: req.method,
            url: req.url,
            statusCode: res.statusCode,
          });
        }
      });

      next();
    });
  }

  /**
   * 라우트 설정
   */
  setupRoutes() {
    // Health check 엔드포인트
    this.app.get('/health', (req, res) => {
      res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: config.server.nodeEnv,
        version: process.env.npm_package_version || '1.0.0',
      });
    });

    // API 버전별 라우팅 (향후 확장)
    this.app.use('/api/v1', require('./routes'));

    // 기본 라우트 (레거시 호환성)
    this.app.use('/', require('./routes/legacy'));

    // 404 핸들러
    this.app.use('*', (req, res) => {
      logger.warn('404 - Route not found', {
        method: req.method,
        url: req.url,
        ip: req.ip,
        userAgent: req.get('User-Agent'),
      });

      res.status(404).json({
        error: 'Route not found',
        message: `Cannot ${req.method} ${req.url}`,
      });
    });
  }

  /**
   * 에러 핸들링 설정
   */
  setupErrorHandling() {
    // 전역 에러 핸들러
    this.app.use(errorHandler);

    // Uncaught Exception 처리
    process.on('uncaughtException', (error) => {
      logger.error('Uncaught Exception', {
        error: error.message,
        stack: error.stack,
      });

      // Graceful shutdown
      process.exit(1);
    });

    // Unhandled Promise Rejection 처리
    process.on('unhandledRejection', (reason, promise) => {
      logger.error('Unhandled Rejection', {
        reason,
        promise,
      });
    });
  }

  /**
   * Express 앱 인스턴스 반환
   * @returns {Express} Express 애플리케이션
   */
  getApp() {
    return this.app;
  }
}

module.exports = new App().getApp();