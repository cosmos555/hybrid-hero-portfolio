'use strict';

const mysql = require('mysql2/promise');
const config = require('../config/config');
const logger = require('../utils/logger');

/**
 * MySQL 데이터베이스 연결 관리
 * Connection Pool을 사용하여 효율적인 연결 관리
 */
class Database {
  constructor() {
    this.pool = null;
    this.isConnected = false;
  }

  /**
   * 데이터베이스 연결 초기화
   */
  async initialize() {
    try {
      this.pool = mysql.createPool({
        host: config.database.host,
        port: config.database.port,
        user: config.database.user,
        password: config.database.password,
        database: config.database.name,
        connectionLimit: config.database.connectionLimit,
        acquireTimeout: config.database.acquireTimeout,
        timeout: config.database.timeout,
        reconnect: config.database.reconnect,
        charset: 'utf8mb4',
        timezone: '+09:00', // 한국 시간대
        multipleStatements: false, // 보안을 위해 다중 쿼리 비활성화
        ssl: config.server.nodeEnv === 'production' ? {
          rejectUnauthorized: false
        } : false,
      });

      // 연결 테스트
      const connection = await this.pool.getConnection();
      await connection.ping();
      connection.release();

      this.isConnected = true;
      logger.info('데이터베이스 연결 성공', {
        host: config.database.host,
        database: config.database.name,
        connectionLimit: config.database.connectionLimit,
      });

      return this.pool;
    } catch (error) {
      logger.error('데이터베이스 연결 실패', {
        error: error.message,
        code: error.code,
        errno: error.errno,
      });
      throw error;
    }
  }

  /**
   * 쿼리 실행
   * @param {string} query - SQL 쿼리
   * @param {Array} params - 쿼리 파라미터
   * @returns {Promise<Array>} 쿼리 결과
   */
  async execute(query, params = []) {
    if (!this.isConnected) {
      throw new Error('데이터베이스가 연결되지 않았습니다');
    }

    const startTime = Date.now();
    let connection = null;

    try {
      connection = await this.pool.getConnection();
      const [results] = await connection.execute(query, params);

      const executionTime = Date.now() - startTime;
      logger.dbLog(query, params, executionTime);

      return results;
    } catch (error) {
      logger.error('쿼리 실행 실패', {
        query: query.replace(/\s+/g, ' ').trim(),
        params,
        error: error.message,
        code: error.code,
      });
      throw error;
    } finally {
      if (connection) {
        connection.release();
      }
    }
  }

  /**
   * 트랜잭션 실행
   * @param {Function} callback - 트랜잭션 콜백 함수
   * @returns {Promise<*>} 콜백 함수 실행 결과
   */
  async transaction(callback) {
    if (!this.isConnected) {
      throw new Error('데이터베이스가 연결되지 않았습니다');
    }

    const connection = await this.pool.getConnection();

    try {
      await connection.beginTransaction();

      // 트랜잭션 컨텍스트 객체 생성
      const trxContext = {
        execute: async (query, params = []) => {
          const startTime = Date.now();
          const [results] = await connection.execute(query, params);
          const executionTime = Date.now() - startTime;
          logger.dbLog(`[TRX] ${query}`, params, executionTime);
          return results;
        }
      };

      const result = await callback(trxContext);
      await connection.commit();

      logger.debug('트랜잭션 커밋 성공');
      return result;
    } catch (error) {
      await connection.rollback();
      logger.error('트랜잭션 롤백', {
        error: error.message,
        code: error.code,
      });
      throw error;
    } finally {
      connection.release();
    }
  }

  /**
   * 연결 상태 확인
   * @returns {boolean} 연결 상태
   */
  async healthCheck() {
    try {
      if (!this.pool) return false;

      const connection = await this.pool.getConnection();
      await connection.ping();
      connection.release();
      return true;
    } catch (error) {
      logger.error('데이터베이스 헬스체크 실패', { error: error.message });
      return false;
    }
  }

  /**
   * 연결 통계 조회
   * @returns {Object} 연결 통계
   */
  getStats() {
    if (!this.pool) {
      return { connected: false };
    }

    return {
      connected: this.isConnected,
      totalConnections: this.pool.pool._allConnections.length,
      freeConnections: this.pool.pool._freeConnections.length,
      usedConnections: this.pool.pool._allConnections.length - this.pool.pool._freeConnections.length,
      acquiringConnections: this.pool.pool._acquiringConnections.length,
    };
  }

  /**
   * 연결 종료
   */
  async close() {
    if (this.pool) {
      await this.pool.end();
      this.isConnected = false;
      logger.info('데이터베이스 연결 종료');
    }
  }
}

// 싱글톤 인스턴스 생성
const database = new Database();

module.exports = database;