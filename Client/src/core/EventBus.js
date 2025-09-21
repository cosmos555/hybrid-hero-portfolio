'use strict';

import Logger from '../utils/Logger.js';

/**
 * 게임 이벤트 버스
 * 컴포넌트 간 느슨한 결합을 위한 이벤트 시스템
 */
class EventBus {
  constructor() {
    if (EventBus.instance) {
      return EventBus.instance;
    }

    this.events = {};
    this.onceEvents = new Set();
    EventBus.instance = this;

    Logger.debug('EventBus 초기화됨');
  }

  /**
   * 싱글톤 인스턴스 반환
   */
  static getInstance() {
    if (!EventBus.instance) {
      EventBus.instance = new EventBus();
    }
    return EventBus.instance;
  }

  /**
   * 이벤트 리스너 등록
   * @param {string} event - 이벤트 이름
   * @param {Function} callback - 콜백 함수
   * @param {Object} context - 콜백 실행 컨텍스트
   */
  on(event, callback, context = null) {
    if (!this.events[event]) {
      this.events[event] = [];
    }

    this.events[event].push({
      callback,
      context,
      once: false
    });

    Logger.debug(`이벤트 리스너 등록: ${event}`);
  }

  /**
   * 일회성 이벤트 리스너 등록
   * @param {string} event - 이벤트 이름
   * @param {Function} callback - 콜백 함수
   * @param {Object} context - 콜백 실행 컨텍스트
   */
  once(event, callback, context = null) {
    if (!this.events[event]) {
      this.events[event] = [];
    }

    const listener = {
      callback,
      context,
      once: true
    };

    this.events[event].push(listener);
    this.onceEvents.add(listener);

    Logger.debug(`일회성 이벤트 리스너 등록: ${event}`);
  }

  /**
   * 이벤트 리스너 제거
   * @param {string} event - 이벤트 이름
   * @param {Function} callback - 제거할 콜백 함수
   * @param {Object} context - 콜백 실행 컨텍스트
   */
  off(event, callback, context = null) {
    if (!this.events[event]) return;

    this.events[event] = this.events[event].filter(listener => {
      const shouldRemove = listener.callback === callback && listener.context === context;
      if (shouldRemove && listener.once) {
        this.onceEvents.delete(listener);
      }
      return !shouldRemove;
    });

    if (this.events[event].length === 0) {
      delete this.events[event];
    }

    Logger.debug(`이벤트 리스너 제거: ${event}`);
  }

  /**
   * 특정 이벤트의 모든 리스너 제거
   * @param {string} event - 이벤트 이름
   */
  removeAllListeners(event) {
    if (this.events[event]) {
      this.events[event].forEach(listener => {
        if (listener.once) {
          this.onceEvents.delete(listener);
        }
      });
      delete this.events[event];
      Logger.debug(`모든 리스너 제거: ${event}`);
    }
  }

  /**
   * 이벤트 발생
   * @param {string} event - 이벤트 이름
   * @param {*} data - 이벤트 데이터
   */
  emit(event, data = null) {
    if (!this.events[event]) return;

    const listeners = [...this.events[event]]; // 복사본 생성
    const toRemove = [];

    listeners.forEach((listener, index) => {
      try {
        if (listener.context) {
          listener.callback.call(listener.context, data);
        } else {
          listener.callback(data);
        }

        // 일회성 이벤트 처리
        if (listener.once) {
          toRemove.push(index);
          this.onceEvents.delete(listener);
        }
      } catch (error) {
        Logger.error(`이벤트 리스너 실행 중 오류 발생: ${event}`, error);
      }
    });

    // 일회성 리스너 제거 (역순으로 제거하여 인덱스 문제 방지)
    toRemove.reverse().forEach(index => {
      this.events[event].splice(index, 1);
    });

    if (this.events[event].length === 0) {
      delete this.events[event];
    }

    Logger.debug(`이벤트 발생: ${event}`, data);
  }

  /**
   * 비동기 이벤트 발생
   * @param {string} event - 이벤트 이름
   * @param {*} data - 이벤트 데이터
   */
  async emitAsync(event, data = null) {
    if (!this.events[event]) return;

    const listeners = [...this.events[event]];
    const toRemove = [];

    for (let i = 0; i < listeners.length; i++) {
      const listener = listeners[i];
      try {
        let result;
        if (listener.context) {
          result = listener.callback.call(listener.context, data);
        } else {
          result = listener.callback(data);
        }

        // Promise인 경우 대기
        if (result instanceof Promise) {
          await result;
        }

        if (listener.once) {
          toRemove.push(i);
          this.onceEvents.delete(listener);
        }
      } catch (error) {
        Logger.error(`비동기 이벤트 리스너 실행 중 오류 발생: ${event}`, error);
      }
    }

    // 일회성 리스너 제거
    toRemove.reverse().forEach(index => {
      this.events[event].splice(index, 1);
    });

    if (this.events[event].length === 0) {
      delete this.events[event];
    }

    Logger.debug(`비동기 이벤트 발생: ${event}`, data);
  }

  /**
   * 등록된 이벤트 목록 반환
   * @returns {Array<string>} 이벤트 이름 배열
   */
  getEvents() {
    return Object.keys(this.events);
  }

  /**
   * 특정 이벤트의 리스너 수 반환
   * @param {string} event - 이벤트 이름
   * @returns {number} 리스너 수
   */
  getListenerCount(event) {
    return this.events[event] ? this.events[event].length : 0;
  }

  /**
   * 모든 이벤트 리스너 제거
   */
  clear() {
    this.events = {};
    this.onceEvents.clear();
    Logger.debug('모든 이벤트 리스너 제거됨');
  }
}

// 전역 이벤트 상수 정의
export const GAME_EVENTS = {
  // 게임 생명주기
  GAME_INIT: 'game:init',
  GAME_START: 'game:start',
  GAME_PAUSE: 'game:pause',
  GAME_RESUME: 'game:resume',
  GAME_END: 'game:end',

  // 씬 전환
  SCENE_CHANGE: 'scene:change',
  SCENE_LOAD: 'scene:load',

  // 플레이어 이벤트
  PLAYER_SPAWN: 'player:spawn',
  PLAYER_MOVE: 'player:move',
  PLAYER_ATTACK: 'player:attack',
  PLAYER_LEVEL_UP: 'player:levelUp',
  PLAYER_DIE: 'player:die',

  // 몬스터 이벤트
  MONSTER_SPAWN: 'monster:spawn',
  MONSTER_DIE: 'monster:die',
  MONSTER_ATTACK: 'monster:attack',

  // UI 이벤트
  UI_UPDATE: 'ui:update',
  UI_BUTTON_CLICK: 'ui:buttonClick',
  UI_SHOW: 'ui:show',
  UI_HIDE: 'ui:hide',

  // 네트워크 이벤트
  NETWORK_CONNECT: 'network:connect',
  NETWORK_DISCONNECT: 'network:disconnect',
  NETWORK_ERROR: 'network:error',

  // 사운드 이벤트
  SOUND_PLAY: 'sound:play',
  SOUND_STOP: 'sound:stop',
  SOUND_VOLUME_CHANGE: 'sound:volumeChange'
};

export default EventBus;