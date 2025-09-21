'use strict';

const crypto = require('crypto');
const Rijndael = require('rijndael-js');
const padder = require('pkcs7-padding');
const config = require('../config/config');
const logger = require('./logger');

/**
 * 암호화/복호화 유틸리티
 * 환경변수에서 키를 가져와 안전하게 관리
 */
class EncryptionUtil {
  constructor() {
    this.algorithm = 'aes-256-cbc';
    this.keyLength = 32;
    this.ivLength = 16;

    // 환경변수에서 암호화 키 가져오기
    if (!config.security.encryptionPassword) {
      throw new Error('암호화 패스워드가 설정되지 않았습니다');
    }

    this.masterKey = crypto.createHash('sha256')
      .update(config.security.encryptionPassword)
      .digest();
  }

  /**
   * 데이터 암호화 (기존 Rijndael 방식 유지)
   * @param {string} plaintext - 암호화할 평문
   * @param {string} customPassword - 커스텀 패스워드 (선택사항)
   * @returns {string} Base64 인코딩된 암호화 데이터
   */
  encryptData(plaintext, customPassword = null) {
    try {
      const password = customPassword || config.security.encryptionPassword;
      const pwd = crypto.createHash('sha256').update(password).digest();

      let padded = plaintext;
      const len = plaintext.length;
      const padSize = 32 - ((len + 32 - 1) % 32 + 1);

      for (let i = 0; i < padSize; i++) {
        padded += '\0';
      }

      padded = Buffer.from(padded);
      const iv = crypto.randomBytes(32);
      const enctext = Buffer.from(new Rijndael(pwd, 'cbc').encrypt(padded, 256, iv));
      const hmac = crypto.createHmac('sha256', pwd).update(enctext).digest();
      const encrypted = enctext.toString('hex') + iv.toString('hex') + hmac.toString('hex');

      return Buffer.from(encrypted, 'hex').toString('base64');
    } catch (error) {
      logger.error('데이터 암호화 실패', { error: error.message });
      throw new Error('데이터 암호화에 실패했습니다');
    }
  }

  /**
   * 데이터 복호화 (기존 Rijndael 방식 유지)
   * @param {string} ciphertext - 암호화된 데이터
   * @param {string} customPassword - 커스텀 패스워드 (선택사항)
   * @returns {string|false} 복호화된 평문 또는 false
   */
  decryptData(ciphertext, customPassword = null) {
    try {
      if (ciphertext === false || !ciphertext) return false;

      const password = customPassword || config.security.encryptionPassword;
      const base64DecodedText = Buffer.from(ciphertext, 'base64');
      const len = base64DecodedText.length;

      if (len < 64) return false;

      const ivStPos = len - 64;
      const iv = base64DecodedText.slice(ivStPos, ivStPos + 32);
      const hmacStPos = len - 32;
      const hmac = base64DecodedText
        .slice(hmacStPos, hmacStPos + 32)
        .toString('binary');
      const content = base64DecodedText.slice(0, ivStPos);

      const pwd = crypto.createHash('sha256').update(password).digest();
      const hmacCheck = crypto
        .createHmac('sha256', pwd)
        .update(content)
        .digest('binary');

      if (hmac !== hmacCheck) {
        logger.security('HMAC 검증 실패', {
          source: 'decryptData',
          timestamp: new Date().toISOString()
        });
        return false;
      }

      const decipher = new Rijndael(pwd, 'cbc');
      const decryptedPadded = decipher.decrypt(content, 256, iv);
      const decrypted = padder.unpad(decryptedPadded, 32);
      const clearText = Buffer.from(decrypted).toString('utf8').replace(/\0/g, '');

      if (clearText.length <= 0) return false;

      return clearText;
    } catch (error) {
      logger.error('데이터 복호화 실패', { error: error.message });
      return false;
    }
  }

  /**
   * AES-256-CBC를 이용한 새로운 암호화 방식
   * @param {string} text - 암호화할 텍스트
   * @returns {string} 암호화된 데이터 (형식: iv:encrypted)
   */
  encryptAES(text) {
    try {
      const iv = crypto.randomBytes(this.ivLength);
      const cipher = crypto.createCipher(this.algorithm, this.masterKey, iv);

      let encrypted = cipher.update(text, 'utf8', 'hex');
      encrypted += cipher.final('hex');

      return `${iv.toString('hex')}:${encrypted}`;
    } catch (error) {
      logger.error('AES 암호화 실패', { error: error.message });
      throw new Error('AES 암호화에 실패했습니다');
    }
  }

  /**
   * AES-256-CBC를 이용한 복호화
   * @param {string} encryptedData - 암호화된 데이터 (형식: iv:encrypted)
   * @returns {string} 복호화된 텍스트
   */
  decryptAES(encryptedData) {
    try {
      const [ivHex, encrypted] = encryptedData.split(':');
      const iv = Buffer.from(ivHex, 'hex');
      const decipher = crypto.createDecipher(this.algorithm, this.masterKey, iv);

      let decrypted = decipher.update(encrypted, 'hex', 'utf8');
      decrypted += decipher.final('utf8');

      return decrypted;
    } catch (error) {
      logger.error('AES 복호화 실패', { error: error.message });
      throw new Error('AES 복호화에 실패했습니다');
    }
  }

  /**
   * 해시 생성 (MD5 대신 SHA-256 사용 권장)
   * @param {string} data - 해시할 데이터
   * @param {string} algorithm - 해시 알고리즘 (기본: sha256)
   * @returns {string} 해시값
   */
  createHash(data, algorithm = 'sha256') {
    return crypto.createHash(algorithm).update(data).digest('hex');
  }

  /**
   * 안전한 랜덤 문자열 생성
   * @param {number} length - 문자열 길이
   * @returns {string} 랜덤 문자열
   */
  generateRandomString(length = 32) {
    return crypto.randomBytes(Math.ceil(length / 2))
      .toString('hex')
      .slice(0, length);
  }

  /**
   * HMAC 생성
   * @param {string} data - HMAC을 생성할 데이터
   * @param {string} secret - 비밀키 (선택사항)
   * @returns {string} HMAC 값
   */
  createHMAC(data, secret = null) {
    const key = secret || config.security.encryptionKey;
    return crypto.createHmac('sha256', key).update(data).digest('hex');
  }
}

// 싱글톤 인스턴스 생성
const encryptionUtil = new EncryptionUtil();

module.exports = encryptionUtil;