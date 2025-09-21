'use strict';

require('dotenv').config();

const http = require('http');
const socketIO = require('socket.io');

const app = require('./app');
const config = require('./config/config');
const logger = require('./utils/logger');
const database = require('./models/database');

/**
 * 서버 시작 및 초기화
 * HTTP 서버와 Socket.IO를 함께 구성
 */
class Server {
  constructor() {
    this.httpServer = null;
    this.io = null;
    this.isShuttingDown = false;
  }

  /**
   * 서버 초기화 및 시작
   */
  async start() {
    try {
      // 데이터베이스 연결 초기화
      await this.initializeDatabase();

      // HTTP 서버 생성
      this.httpServer = http.createServer(app);

      // Socket.IO 설정
      this.setupSocketIO();

      // 서버 시작
      await this.startServer();

      // Graceful shutdown 설정
      this.setupGracefulShutdown();

      logger.info('서버 시작 완료', {
        port: config.server.port,
        environment: config.server.nodeEnv,
        pid: process.pid,
      });

    } catch (error) {
      logger.error('서버 시작 실패', {
        error: error.message,
        stack: error.stack,
      });
      process.exit(1);
    }
  }

  /**
   * 데이터베이스 초기화
   */
  async initializeDatabase() {
    try {
      await database.initialize();
      logger.info('데이터베이스 초기화 완료');
    } catch (error) {
      logger.error('데이터베이스 초기화 실패', {
        error: error.message,
      });
      throw error;
    }
  }

  /**
   * Socket.IO 설정
   */
  setupSocketIO() {
    this.io = socketIO(this.httpServer, {
      cors: {
        origin: config.socketIO.corsOrigin,
        methods: ['GET', 'POST'],
        credentials: true,
      },
      pingTimeout: config.socketIO.pingTimeout,
      pingInterval: config.socketIO.pingInterval,
    });

    // Socket.IO 이벤트 처리
    this.io.on('connection', (socket) => {
      logger.info('클라이언트 연결', {
        socketId: socket.id,
        clientIP: socket.handshake.address,
        userAgent: socket.handshake.headers['user-agent'],
      });

      // 기본 이벤트 핸들러들
      this.setupSocketEvents(socket);

      socket.on('disconnect', (reason) => {
        logger.info('클라이언트 연결 해제', {
          socketId: socket.id,
          reason,
        });
      });

      socket.on('error', (error) => {
        logger.error('소켓 에러', {
          socketId: socket.id,
          error: error.message,
        });
      });
    });

    logger.info('Socket.IO 설정 완료');
  }

  /**
   * 소켓 이벤트 핸들러 설정
   * @param {Object} socket - Socket.IO 소켓 객체
   */
  setupSocketEvents(socket) {
    // 게임 관련 이벤트들
    socket.on('game:join', (data) => {
      logger.info('게임 참가 요청', {
        socketId: socket.id,
        data,
      });

      // 게임 참가 로직 (실제 구현 필요)
      socket.emit('game:joined', {
        success: true,
        message: '게임에 참가했습니다',
      });
    });

    socket.on('game:leave', () => {
      logger.info('게임 나가기 요청', {
        socketId: socket.id,
      });

      // 게임 나가기 로직 (실제 구현 필요)
      socket.emit('game:left', {
        success: true,
        message: '게임에서 나갔습니다',
      });
    });

    socket.on('game:action', (data) => {
      logger.debug('게임 액션 수신', {
        socketId: socket.id,
        action: data.action,
      });

      // 게임 액션 처리 로직 (실제 구현 필요)
      socket.emit('game:actionResult', {
        success: true,
        result: data,
      });
    });

    // 채팅 관련 이벤트들
    socket.on('chat:message', (data) => {
      logger.info('채팅 메시지 수신', {
        socketId: socket.id,
        message: data.message?.substring(0, 100), // 로그에는 100자만
      });

      // 채팅 메시지 브로드캐스트 (실제 구현 필요)
      socket.broadcast.emit('chat:newMessage', {
        sender: data.sender,
        message: data.message,
        timestamp: new Date().toISOString(),
      });
    });
  }

  /**
   * HTTP 서버 시작
   */
  startServer() {
    return new Promise((resolve, reject) => {
      this.httpServer.listen(config.server.port, config.server.host, (error) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  }

  /**
   * Graceful shutdown 설정
   */
  setupGracefulShutdown() {
    const shutdown = async (signal) => {
      if (this.isShuttingDown) return;
      this.isShuttingDown = true;

      logger.info(`${signal} 신호 수신, 서버 종료 시작`);

      try {
        // 새로운 연결 거부
        this.httpServer.close(() => {
          logger.info('HTTP 서버 종료');
        });

        // Socket.IO 연결 종료
        if (this.io) {
          this.io.close(() => {
            logger.info('Socket.IO 서버 종료');
          });
        }

        // 데이터베이스 연결 종료
        await database.close();

        logger.info('Graceful shutdown 완료');
        process.exit(0);
      } catch (error) {
        logger.error('Graceful shutdown 중 오류 발생', {
          error: error.message,
        });
        process.exit(1);
      }
    };

    // 시그널 핸들러 등록
    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

    // PM2 클러스터 모드 지원
    process.on('message', (msg) => {
      if (msg === 'shutdown') {
        shutdown('PM2_SHUTDOWN');
      }
    });
  }

  /**
   * 서버 인스턴스 반환 (테스트용)
   */
  getServer() {
    return this.httpServer;
  }

  /**
   * Socket.IO 인스턴스 반환
   */
  getIO() {
    return this.io;
  }
}

// 서버 시작 (직접 실행시에만)
if (require.main === module) {
  const server = new Server();
  server.start();
}

module.exports = Server;