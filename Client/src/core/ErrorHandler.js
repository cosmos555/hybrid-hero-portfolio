'use strict';

import Logger from '../utils/Logger.js';
import EventBus, { GAME_EVENTS } from './EventBus.js';

/**
 * 게임 에러 타입 정의
 */
export const ERROR_TYPES = {
  NETWORK: 'NETWORK',
  RESOURCE: 'RESOURCE',
  GAME_LOGIC: 'GAME_LOGIC',
  RENDERING: 'RENDERING',
  AUDIO: 'AUDIO',
  STORAGE: 'STORAGE',
  UNKNOWN: 'UNKNOWN'
};

/**
 * 게임 에러 클래스
 */
export class GameError extends Error {
  constructor(message, type = ERROR_TYPES.UNKNOWN, code = null, data = null) {
    super(message);
    this.name = 'GameError';
    this.type = type;
    this.code = code;
    this.data = data;
    this.timestamp = new Date().toISOString();
  }
}

/**
 * 네트워크 에러 클래스
 */
export class NetworkError extends GameError {
  constructor(message, code = null, data = null) {
    super(message, ERROR_TYPES.NETWORK, code, data);
    this.name = 'NetworkError';
  }
}

/**
 * 리소스 에러 클래스
 */
export class ResourceError extends GameError {
  constructor(message, resourcePath = null, data = null) {
    super(message, ERROR_TYPES.RESOURCE, null, { resourcePath, ...data });
    this.name = 'ResourceError';
  }
}

/**
 * 게임 로직 에러 클래스
 */
export class GameLogicError extends GameError {
  constructor(message, context = null, data = null) {
    super(message, ERROR_TYPES.GAME_LOGIC, null, { context, ...data });
    this.name = 'GameLogicError';
  }
}

/**
 * 통합 에러 핸들러
 */
class ErrorHandler {
  constructor() {
    if (ErrorHandler.instance) {
      return ErrorHandler.instance;
    }

    this.errorQueue = [];
    this.errorHandlers = new Map();
    this.isHandling = false;
    this.maxQueueSize = 100;

    // 기본 에러 핸들러 등록
    this.registerDefaultHandlers();

    // 전역 에러 캐치
    this.setupGlobalErrorHandling();

    ErrorHandler.instance = this;
    Logger.info('ErrorHandler 초기화됨');
  }

  /**
   * 싱글톤 인스턴스 반환
   */
  static getInstance() {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }

  /**
   * 기본 에러 핸들러 등록
   */
  registerDefaultHandlers() {
    // 네트워크 에러 핸들러
    this.registerHandler(ERROR_TYPES.NETWORK, (error) => {
      Logger.error('네트워크 에러', error);

      // 사용자에게 알림 (개발 환경에서만)
      if (process.env.NODE_ENV === 'development') {
        console.error('네트워크 연결에 문제가 발생했습니다:', error.message);
      }

      // 재연결 시도
      if (error.code === 'CONNECTION_LOST') {
        this.attemptReconnection();
      }
    });

    // 리소스 에러 핸들러
    this.registerHandler(ERROR_TYPES.RESOURCE, (error) => {
      Logger.error('리소스 로드 에러', error);

      // 대체 리소스 시도
      if (error.data && error.data.resourcePath) {
        this.handleResourceFallback(error.data.resourcePath);
      }
    });

    // 게임 로직 에러 핸들러
    this.registerHandler(ERROR_TYPES.GAME_LOGIC, (error) => {
      Logger.error('게임 로직 에러', error);

      // 게임 상태 복구 시도
      if (error.data && error.data.context) {
        this.handleGameStateRecovery(error.data.context);
      }
    });

    // 렌더링 에러 핸들러
    this.registerHandler(ERROR_TYPES.RENDERING, (error) => {
      Logger.error('렌더링 에러', error);

      // 렌더링 재시도
      this.handleRenderingRetry();
    });

    // 오디오 에러 핸들러
    this.registerHandler(ERROR_TYPES.AUDIO, (error) => {
      Logger.warn('오디오 에러 (비치명적)', error);

      // 오디오는 게임 진행에 필수가 아니므로 경고만 로그
    });
  }

  /**
   * 전역 에러 핸들링 설정
   */
  setupGlobalErrorHandling() {
    // 일반 JavaScript 에러
    window.addEventListener('error', (event) => {
      this.handleError(new GameError(
        event.message,
        ERROR_TYPES.UNKNOWN,
        null,
        {
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno,
          stack: event.error?.stack
        }
      ));
    });

    // Promise 거부 에러
    window.addEventListener('unhandledrejection', (event) => {
      this.handleError(new GameError(
        event.reason?.message || 'Unhandled Promise Rejection',
        ERROR_TYPES.UNKNOWN,
        null,
        {
          reason: event.reason,
          stack: event.reason?.stack
        }
      ));
    });
  }

  /**
   * 에러 핸들러 등록
   * @param {string} errorType - 에러 타입
   * @param {Function} handler - 핸들러 함수
   */
  registerHandler(errorType, handler) {
    if (!this.errorHandlers.has(errorType)) {
      this.errorHandlers.set(errorType, []);
    }
    this.errorHandlers.get(errorType).push(handler);
  }

  /**
   * 에러 처리
   * @param {Error|GameError} error - 처리할 에러
   */
  async handleError(error) {
    try {
      // 큐 크기 제한
      if (this.errorQueue.length >= this.maxQueueSize) {
        this.errorQueue.shift(); // 가장 오래된 에러 제거
      }

      this.errorQueue.push(error);

      // 재귀 처리 방지
      if (this.isHandling) {
        return;
      }

      this.isHandling = true;

      // GameError가 아닌 경우 래핑
      if (!(error instanceof GameError)) {
        error = new GameError(
          error.message || 'Unknown error',
          ERROR_TYPES.UNKNOWN,
          null,
          { originalError: error }
        );
      }

      // 에러 로깅
      Logger.error(`에러 발생: ${error.type}`, {
        message: error.message,
        code: error.code,
        data: error.data,
        stack: error.stack
      });

      // 해당 타입의 핸들러 실행
      const handlers = this.errorHandlers.get(error.type) || [];
      for (const handler of handlers) {
        try {
          await handler(error);
        } catch (handlerError) {
          Logger.error('에러 핸들러 실행 중 오류', handlerError);
        }
      }

      // 이벤트 발생
      EventBus.getInstance().emit('error', error);

    } catch (handlingError) {
      Logger.error('에러 처리 중 치명적 오류 발생', handlingError);
    } finally {
      this.isHandling = false;
    }
  }

  /**
   * 재연결 시도
   */
  attemptReconnection() {
    Logger.info('네트워크 재연결 시도');

    setTimeout(() => {
      EventBus.getInstance().emit(GAME_EVENTS.NETWORK_CONNECT);
    }, 3000);
  }

  /**
   * 리소스 폴백 처리
   * @param {string} resourcePath - 실패한 리소스 경로
   */
  handleResourceFallback(resourcePath) {
    Logger.info(`리소스 폴백 시도: ${resourcePath}`);

    // 기본 리소스로 대체 시도
    const fallbackPath = resourcePath.replace(/\.[^.]+$/, '_fallback$&');

    // 리소스 재로드 시도 (실제 구현은 게임 엔진에 따라 다름)
    EventBus.getInstance().emit('resource:reload', {
      original: resourcePath,
      fallback: fallbackPath
    });
  }

  /**
   * 게임 상태 복구 처리
   * @param {string} context - 에러 발생 컨텍스트
   */
  handleGameStateRecovery(context) {
    Logger.info(`게임 상태 복구 시도: ${context}`);

    // 안전한 상태로 복구
    EventBus.getInstance().emit('game:recover', { context });
  }

  /**
   * 렌더링 재시도
   */
  handleRenderingRetry() {
    Logger.info('렌더링 재시도');

    // 다음 프레임에서 재시도
    requestAnimationFrame(() => {
      EventBus.getInstance().emit('render:retry');
    });
  }

  /**
   * 에러 통계 조회
   * @returns {Object} 에러 통계
   */
  getErrorStats() {
    const stats = {};

    this.errorQueue.forEach(error => {
      if (!stats[error.type]) {
        stats[error.type] = 0;
      }
      stats[error.type]++;
    });

    return {
      total: this.errorQueue.length,
      byType: stats,
      recent: this.errorQueue.slice(-10) // 최근 10개
    };
  }

  /**
   * 에러 큐 정리
   */
  clearErrorQueue() {
    this.errorQueue = [];
    Logger.info('에러 큐 정리됨');
  }

  /**
   * Try-Catch 래퍼 유틸리티
   * @param {Function} fn - 실행할 함수
   * @param {string} context - 컨텍스트 정보
   * @param {string} errorType - 에러 타입
   * @returns {*} 함수 실행 결과
   */
  static async safeExecute(fn, context = 'unknown', errorType = ERROR_TYPES.UNKNOWN) {
    const errorHandler = ErrorHandler.getInstance();

    try {
      return await fn();
    } catch (error) {
      const gameError = new GameError(
        error.message || 'Safe execution failed',
        errorType,
        null,
        { context, originalError: error }
      );

      await errorHandler.handleError(gameError);
      return null;
    }
  }
}

export default ErrorHandler;