'use strict';

const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const gameRoutes = require('./game');
const userRoutes = require('./user');
const adminRoutes = require('./admin');

/**
 * API v1 라우터
 * 모든 API 엔드포인트를 모듈별로 관리
 */

// API 정보
router.get('/', (req, res) => {
  res.json({
    name: 'Hybrid Game Server API',
    version: '1.0.0',
    description: '하이브리드 게임 서버 REST API',
    endpoints: {
      auth: '/api/v1/auth',
      game: '/api/v1/game',
      user: '/api/v1/user',
      admin: '/api/v1/admin',
    },
    docs: '/api/v1/docs',
    timestamp: new Date().toISOString(),
  });
});

// 모듈별 라우트 등록
router.use('/auth', authRoutes);
router.use('/game', gameRoutes);
router.use('/user', userRoutes);
router.use('/admin', adminRoutes);

module.exports = router;