'use strict';

import WG from '../webgame.min.js';
import Logger from './utils/Logger.js';
import GameConfig from './constants/GameConfig.js';
import adManager from '../object/adManager.js';
import Char from '../object/char.js';
import Game from './scenes/Game.js';
import Main from './scenes/Main.js';
import Load from './scenes/Load.js';
import GameUI from './ui/GameUI.js';
import GameManager from './managers/GameManager.js';
import debug from '../object/debug.js';
import Decomp from '../Decomp.js';

// 리소스 파일 설정
const files = [];
const resourceScaleMode = {
  nearest: [],
  both: []
};

/**
 * 리소스 파일을 로드하는 함수
 * @param {Object} r - require.context 결과
 */
function requireAll(r) {
  r.keys().forEach(fileName => {
    const isExtension = /\.[^/]*$/g;
    const imageRegex = /\.(json|png|jpg|gif|json|moc3|woff|woff2|fnt)$/;
    const tarRegex = /\.(tar)$/;
    const soundRegex = /\.(?:wav|mp3)$/i;
    const uncompressRegex = /\/image\/uncompress/;
    const scaleModeRegex = {
      // 정규식 또는 특정 파일 지정을 통해 특정 scaleMode가 반영된 텍스쳐를 미리 생성 가능함
      nearest: [ // NEAREST인 텍스쳐만 존재하는 파일 목록
        './assets/image/uncompress/_target.png',
        /\.\/assets\/image\/uncompress\/hero/,
        /\.\/assets\/image\/uncompress\/npc/,
        /\.\/assets\/image\/uncompress\/effect/,
        /\.\/assets\/image\/uncompress\/equip/,
        /\.\/assets\/image\/uncompress\/item/,
        /\.\/assets\/image\/uncompress\/projectile/
      ],
      both: [ // 두 텍스쳐(NEAREST/LINEAR) 모두 존재하는 파일 목록
        './assets/image/uncompress/empty_sprite.json',
        './assets/image/uncompress/empty_sprite.png'
      ]
    };

    if (isExtension.test(fileName) === false) return;
    const realFilePath = `./assets/${fileName.slice(2)}`;

    if (uncompressRegex.test(realFilePath)) {
      // uncompress 폴더 아래에 있는 이미지 포함시키기
      if (imageRegex.test(fileName)) {
        // uncompress 폴더의 image형식만 포함
        files.push(realFilePath);
      }
    } else {
      if (tarRegex.test(fileName)) {
        files.push(realFilePath);
      } else if (soundRegex.test(fileName)) {
        files.push(realFilePath);
      }
    }

    if (scaleModeRegex.nearest.some(e => e === realFilePath || (e.test && e.test(realFilePath)))) {
      resourceScaleMode.nearest.push(realFilePath);
    }
    if (scaleModeRegex.both.some(e => e === realFilePath || (e.test && e.test(realFilePath)))) {
      resourceScaleMode.both.push(realFilePath);
    }
  });
}

requireAll(require.context('../assets/', true));

/**
 * 기본 게임 설정
 */
const wginit_default = {
  name: GameConfig.gameSettings.name,
  log: GameConfig.serverConfig.logUrl,
  width: GameConfig.gameSettings.width,
  height: GameConfig.gameSettings.height,
  renderStyle: WG.Types.RenderType.FIXED,
  resolution: GameConfig.gameSettings.resolution,
  outsideVisible: true,
  debug: GameConfig.gameSettings.debug,
  guideLine: false,
  scene: [Load, Main, Game],
  resource: files,
  resourceScaleMode,
  startScene: 'Load'
};

// 플랫폼별 설정
let wginit_aos = Object.assign(wginit_default, GameConfig.adConfig.android);
let wginit_ios = Object.assign(wginit_default, GameConfig.adConfig.ios);

// 키보드 이벤트 처리
window.onkeydown = function(event) {
  debug.keyDown(event);
};

// 게임 초기화
window.addEventListener('DOMContentLoaded', () => {
  if (WG.isIOS) {
    WG.init(wginit_ios);
  } else {
    WG.init(wginit_aos);
  }

  window.WG = WG;
  window.decomp = Decomp;

  // 소셜 로그인 이벤트 설정
  WG.Native.social.setOnLoginSuccess((uid, name) => {
    Logger.info('구글 플레이 로그인 성공');
    if (process.env.NODE_ENV === 'development') {
      alert(`uid : ${uid} name : ${name}`);
      window.__GAME_DEBUG__.uid = uid;
      window.__GAME_DEBUG__.name = name;
    }
  });

  WG.Native.social.setOnLoginFail((e) => {
    Logger.error('로그인 실패', e);
  });
});

// 메모리 사용량 로깅 (개발 환경에서만)
if (process.env.NODE_ENV === 'development') {
  let start = new Date().getTime();
  setInterval(() => {
    if (performance.memory) {
      let used = performance.memory.usedJSHeapSize;
      let total = performance.memory.totalJSHeapSize;
      let limit = performance.memory.jsHeapSizeLimit;
      Logger.debug(`메모리 사용량: ${((used/limit)*100).toFixed(2)}% 전체: ${((total/limit)*100).toFixed(2)}%`);
    }
  }, 60000); // 1분마다
}