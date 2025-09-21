'use strict';

/**
 * 게임 로거 클래스
 * 환경에 따라 로깅 레벨을 조절하여 개발/배포 환경을 구분
 */
class Logger {
  static LOG_LEVELS = {
    DEBUG: 0,
    INFO: 1,
    WARN: 2,
    ERROR: 3,
    NONE: 4,
  };

  static currentLevel = process.env.NODE_ENV === 'production'
    ? Logger.LOG_LEVELS.ERROR
    : Logger.LOG_LEVELS.DEBUG;

  /**
   * 디버그 레벨 로그
   * @param {string} message - 로그 메시지
   * @param {...any} args - 추가 인자들
   */
  static debug(message, ...args) {
    if (Logger.currentLevel <= Logger.LOG_LEVELS.DEBUG) {
      console.log(`[DEBUG] ${message}`, ...args);
    }
  }

  /**
   * 정보 레벨 로그
   * @param {string} message - 로그 메시지
   * @param {...any} args - 추가 인자들
   */
  static info(message, ...args) {
    if (Logger.currentLevel <= Logger.LOG_LEVELS.INFO) {
      console.log(`[INFO] ${message}`, ...args);
    }
  }

  /**
   * 경고 레벨 로그
   * @param {string} message - 로그 메시지
   * @param {...any} args - 추가 인자들
   */
  static warn(message, ...args) {
    if (Logger.currentLevel <= Logger.LOG_LEVELS.WARN) {
      console.warn(`[WARN] ${message}`, ...args);
    }
  }

  /**
   * 에러 레벨 로그
   * @param {string} message - 로그 메시지
   * @param {...any} args - 추가 인자들
   */
  static error(message, ...args) {
    if (Logger.currentLevel <= Logger.LOG_LEVELS.ERROR) {
      console.error(`[ERROR] ${message}`, ...args);
    }
  }

  /**
   * 게임 이벤트 로그 (개발 환경에서만)
   * @param {string} event - 이벤트 이름
   * @param {Object} data - 이벤트 데이터
   */
  static gameEvent(event, data = {}) {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[GAME_EVENT] ${event}:`, data);
    }
  }

  /**
   * 네트워크 로그 (개발 환경에서만)
   * @param {string} type - 네트워크 타입 (send/receive)
   * @param {string} endpoint - 엔드포인트
   * @param {Object} data - 전송/수신 데이터
   */
  static network(type, endpoint, data = {}) {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[NETWORK_${type.toUpperCase()}] ${endpoint}:`, data);
    }
  }
}

export default Logger;