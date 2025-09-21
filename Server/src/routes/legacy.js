'use strict';

const express = require('express');
const router = express.Router();
const logger = require('../utils/logger');
const encryptionUtil = require('../utils/encryption');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * 레거시 API 호환성 라우터
 * 기존 클라이언트와의 호환성을 위한 엔드포인트들
 */

/**
 * 레거시 요청 로깅 미들웨어
 */
router.use((req, res, next) => {
  logger.info('레거시 API 호출', {
    method: req.method,
    url: req.url,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
  });
  next();
});

/**
 * 기본 POST 핸들러 (기존 index.js의 동작 모방)
 */
router.post('/', asyncHandler(async (req, res) => {
  const { body } = req;

  // 기본 응답 구조
  let response = {
    status: 'success',
    timestamp: new Date().toISOString(),
  };

  // 요청 타입에 따른 처리 (기존 로직 기반)
  if (body.action) {
    switch (body.action) {
      case 'version_check':
        response.data = {
          version: '1.0.0',
          minVersion: '1.0.0',
          updateRequired: false,
        };
        break;

      case 'login':
        // 로그인 로직 (실제 구현은 auth 서비스에서)
        response.data = {
          token: 'legacy_token',
          user: {
            id: 'user_id',
            name: 'user_name',
          },
        };
        break;

      case 'game_data':
        // 게임 데이터 요청 처리
        response.data = {
          gameData: 'legacy_game_data',
        };
        break;

      default:
        logger.warn('알 수 없는 레거시 액션', { action: body.action });
        response = {
          status: 'error',
          message: 'Unknown action',
          timestamp: new Date().toISOString(),
        };
    }
  } else {
    // 액션이 없는 경우 기본 응답
    response.message = 'No action specified';
  }

  // 암호화된 응답인 경우 처리
  if (body.encrypted === true && response.status === 'success') {
    try {
      const encryptedData = encryptionUtil.encryptData(JSON.stringify(response.data));
      response.data = encryptedData;
      response.encrypted = true;
    } catch (error) {
      logger.error('응답 암호화 실패', { error: error.message });
      response = {
        status: 'error',
        message: 'Encryption failed',
        timestamp: new Date().toISOString(),
      };
    }
  }

  res.json(response);
}));

/**
 * 버전 체크 엔드포인트 (레거시)
 */
router.get('/version', asyncHandler(async (req, res) => {
  res.json({
    version: '1.0.0',
    minVersion: '1.0.0',
    updateRequired: false,
    downloadUrl: null,
    releaseNotes: '포트폴리오용 리팩토링 버전',
    timestamp: new Date().toISOString(),
  });
}));

/**
 * 공지사항 엔드포인트 (레거시)
 */
router.get('/notice', asyncHandler(async (req, res) => {
  // 환경변수에서 공지사항을 가져오거나 기본값 사용
  const notice = process.env.GAME_NOTICE || null;

  res.json({
    notice,
    showPopup: notice !== null,
    timestamp: new Date().toISOString(),
  });
}));

/**
 * 서버 상태 체크 (레거시)
 */
router.get('/status', asyncHandler(async (req, res) => {
  res.json({
    status: 'online',
    maintenance: false,
    playerCount: 0, // 실제 구현에서는 실시간 플레이어 수
    serverTime: new Date().toISOString(),
  });
}));

/**
 * 암호화 테스트 엔드포인트 (개발용)
 */
if (process.env.NODE_ENV === 'development') {
  router.post('/encrypt-test', asyncHandler(async (req, res) => {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        error: 'Text parameter required',
      });
    }

    try {
      const encrypted = encryptionUtil.encryptData(text);
      const decrypted = encryptionUtil.decryptData(encrypted);

      res.json({
        original: text,
        encrypted,
        decrypted,
        success: text === decrypted,
      });
    } catch (error) {
      res.status(500).json({
        error: 'Encryption test failed',
        message: error.message,
      });
    }
  }));
}

module.exports = router;