'use strict';

/**
 * 게임 설정 관리 클래스
 * 환경변수와 기본값을 통해 설정을 관리합니다
 */
class GameConfig {
  static get serverConfig() {
    return {
      logUrl: process.env.LOG_SERVER_URL || 'http://localhost:3000/log',
      gameServerUrl: process.env.GAME_SERVER_URL || 'http://localhost:3001',
    };
  }

  static get gameSettings() {
    return {
      name: 'HybridHero',
      width: 720,
      height: 1280,
      resolution: 2,
      debug: process.env.NODE_ENV === 'development',
    };
  }

  static get adConfig() {
    return {
      android: {
        admob: {
          bannerAd: process.env.ADMOB_ANDROID_BANNER_ID || '',
          interstitial: process.env.ADMOB_ANDROID_INTERSTITIAL_ID || '',
          rewardedAd: process.env.ADMOB_ANDROID_REWARDED_ID || '',
        },
        facebook: {
          bannerAd: process.env.FACEBOOK_BANNER_ID || '',
          interstitial: process.env.FACEBOOK_INTERSTITIAL_ID || '',
          rewardedAd: process.env.FACEBOOK_REWARDED_ID || '',
        },
        unity: {
          id: process.env.UNITY_AD_ID || '',
        },
      },
      ios: {
        admob: {
          bannerAd: process.env.ADMOB_IOS_BANNER_ID || '',
          interstitial: process.env.ADMOB_IOS_INTERSTITIAL_ID || '',
          rewardedAd: process.env.ADMOB_IOS_REWARDED_ID || '',
        },
        facebook: {
          bannerAd: process.env.FACEBOOK_BANNER_ID || '',
          interstitial: process.env.FACEBOOK_INTERSTITIAL_ID || '',
          rewardedAd: process.env.FACEBOOK_REWARDED_ID || '',
        },
        unity: {
          id: process.env.UNITY_AD_ID || '',
        },
      },
    };
  }
}

export default GameConfig;