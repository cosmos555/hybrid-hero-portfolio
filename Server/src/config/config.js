'use strict';

require('dotenv').config();

/**
 * 서버 설정 관리
 * 환경변수를 통해 모든 민감한 정보를 관리합니다
 */
const config = {
  // 서버 기본 설정
  server: {
    port: process.env.PORT || 3000,
    host: process.env.HOST || 'localhost',
    nodeEnv: process.env.NODE_ENV || 'development',
  },

  // 데이터베이스 설정
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 3306,
    name: process.env.DB_NAME || 'hybrid_game',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT) || 10,
    acquireTimeout: 60000,
    timeout: 60000,
    reconnect: true,
  },

  // 보안 설정
  security: {
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h',
    encryptionKey: process.env.ENCRYPTION_KEY,
    encryptionPassword: process.env.ENCRYPTION_PASSWORD,
    bcryptRounds: 12,
  },

  // 외부 API 설정
  externalApi: {
    url: process.env.EXTERNAL_API_URL,
    key: process.env.EXTERNAL_API_KEY,
    timeout: 10000,
  },

  // 로깅 설정
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    filePath: process.env.LOG_FILE_PATH || './logs/app.log',
    maxSize: '20m',
    maxFiles: '14d',
  },

  // CORS 설정
  cors: {
    origins: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Authorization', 'X-Requested-With', 'Content-Type'],
  },

  // Rate Limiting 설정
  rateLimiting: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15분
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  },

  // Socket.IO 설정
  socketIO: {
    corsOrigin: process.env.SOCKET_IO_CORS_ORIGIN || 'http://localhost:3000',
    pingTimeout: 60000,
    pingInterval: 25000,
  },
};

// 필수 환경변수 검증
const requiredEnvVars = [
  'DB_PASSWORD',
  'JWT_SECRET',
  'ENCRYPTION_KEY',
  'ENCRYPTION_PASSWORD',
];

const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0 && config.server.nodeEnv === 'production') {
  throw new Error(`Missing required environment variables: ${missingEnvVars.join(', ')}`);
}

// 개발 환경에서 누락된 환경변수에 대한 경고
if (missingEnvVars.length > 0 && config.server.nodeEnv === 'development') {
  console.warn(`⚠️  Warning: Missing environment variables: ${missingEnvVars.join(', ')}`);
  console.warn('Please check your .env file');
}

module.exports = config;