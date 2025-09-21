'use strict';

import Logger from '../utils/Logger.js';

/**
 * 게임 상태 관리 스토어
 * Singleton 패턴으로 전역 상태 관리
 */
class GameStore {
  constructor() {
    if (GameStore.instance) {
      return GameStore.instance;
    }

    this.state = {
      // 게임 기본 상태
      isInitialized: false,
      isPaused: false,
      currentScene: null,

      // 플레이어 상태
      player: null,
      heroes: [],

      // 게임 오브젝트 상태
      monsters: [],
      npcs: [],
      projectiles: [],
      objects: [],
      gates: [],

      // UI 상태
      uiElements: {},
      gameUI: null,

      // 게임 설정
      gameSettings: {
        monsterMax: 20,
        debug: process.env.NODE_ENV === 'development'
      },

      // 타이머 및 이벤트
      timers: {
        spawnMonster: 0,
        goldTime: 0,
        event1Time: 0
      },

      // 커뮤니티 및 네트워크
      community: {
        moveTicket: 0,
        list: {},
        raceRank: []
      }
    };

    this.listeners = {};
    GameStore.instance = this;

    Logger.info('GameStore 초기화됨');
  }

  /**
   * 싱글톤 인스턴스 반환
   */
  static getInstance() {
    if (!GameStore.instance) {
      GameStore.instance = new GameStore();
    }
    return GameStore.instance;
  }

  /**
   * 상태 변경 리스너 등록
   * @param {string} event - 이벤트 이름
   * @param {Function} callback - 콜백 함수
   */
  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  /**
   * 상태 변경 리스너 제거
   * @param {string} event - 이벤트 이름
   * @param {Function} callback - 콜백 함수
   */
  off(event, callback) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }
  }

  /**
   * 이벤트 발생
   * @param {string} event - 이벤트 이름
   * @param {*} data - 이벤트 데이터
   */
  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          Logger.error(`이벤트 리스너 실행 중 오류: ${event}`, error);
        }
      });
    }
  }

  /**
   * 상태 업데이트
   * @param {string} path - 상태 경로 (예: 'player.health')
   * @param {*} value - 새로운 값
   */
  setState(path, value) {
    const keys = path.split('.');
    let current = this.state;

    // 경로를 따라 이동하면서 객체 생성
    for (let i = 0; i < keys.length - 1; i++) {
      if (!(keys[i] in current)) {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }

    const lastKey = keys[keys.length - 1];
    const oldValue = current[lastKey];
    current[lastKey] = value;

    // 상태 변경 이벤트 발생
    this.emit('stateChange', { path, oldValue, newValue: value });
    this.emit(`stateChange:${path}`, { oldValue, newValue: value });

    Logger.debug(`상태 업데이트: ${path}`, { oldValue, newValue: value });
  }

  /**
   * 상태 조회
   * @param {string} path - 상태 경로 (예: 'player.health')
   * @returns {*} 상태 값
   */
  getState(path) {
    if (!path) return this.state;

    const keys = path.split('.');
    let current = this.state;

    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return undefined;
      }
    }

    return current;
  }

  /**
   * 배열 상태에 아이템 추가
   * @param {string} path - 배열 경로
   * @param {*} item - 추가할 아이템
   */
  addToArray(path, item) {
    const array = this.getState(path);
    if (Array.isArray(array)) {
      array.push(item);
      this.emit(`arrayAdd:${path}`, item);
      Logger.debug(`배열에 추가: ${path}`, item);
    }
  }

  /**
   * 배열 상태에서 아이템 제거
   * @param {string} path - 배열 경로
   * @param {*} item - 제거할 아이템 또는 인덱스
   */
  removeFromArray(path, item) {
    const array = this.getState(path);
    if (Array.isArray(array)) {
      const index = typeof item === 'number' ? item : array.indexOf(item);
      if (index !== -1) {
        const removedItem = array.splice(index, 1)[0];
        this.emit(`arrayRemove:${path}`, removedItem);
        Logger.debug(`배열에서 제거: ${path}`, removedItem);
        return removedItem;
      }
    }
  }

  /**
   * 게임 초기화
   * @param {Object} config - 초기화 설정
   */
  initializeGame(config = {}) {
    this.setState('isInitialized', true);
    this.setState('timers.spawnMonster', new Date().getTime());
    this.setState('timers.event1Time', new Date().getTime());

    Object.assign(this.state.gameSettings, config);

    this.emit('gameInitialized', this.state);
    Logger.info('게임 초기화 완료');
  }

  /**
   * 게임 일시정지/재개
   * @param {boolean} paused - 일시정지 여부
   */
  setPaused(paused) {
    this.setState('isPaused', paused);
    this.emit('gamePaused', paused);
    Logger.info(`게임 ${paused ? '일시정지' : '재개'}`);
  }

  /**
   * 플레이어 설정
   * @param {Object} player - 플레이어 객체
   */
  setPlayer(player) {
    this.setState('player', player);
    this.emit('playerSet', player);
    Logger.info('플레이어 설정됨');
  }

  /**
   * 상태 리셋
   */
  reset() {
    const oldState = { ...this.state };
    this.state = {
      isInitialized: false,
      isPaused: false,
      currentScene: null,
      player: null,
      heroes: [],
      monsters: [],
      npcs: [],
      projectiles: [],
      objects: [],
      gates: [],
      uiElements: {},
      gameUI: null,
      gameSettings: {
        monsterMax: 20,
        debug: process.env.NODE_ENV === 'development'
      },
      timers: {
        spawnMonster: 0,
        goldTime: 0,
        event1Time: 0
      },
      community: {
        moveTicket: 0,
        list: {},
        raceRank: []
      }
    };

    this.emit('stateReset', { oldState, newState: this.state });
    Logger.info('게임 상태 리셋됨');
  }
}

export default GameStore;