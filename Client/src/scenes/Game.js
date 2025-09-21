'use strict';

import GameUI from '../ui/GameUI';
import GameManager from '../managers/GameManager';

export default class Game {

  constructor() {
    //gameManager.sceneLink(this);
    
  }
  init() {
    this.cont = new WG.Container({ // 게임 씬 루트 컨테이너
      parent: WG.Stage,
      x:0,
      y:0,
      mode: WG.Types.CoordinateMode.DEFAULT
    });

    this.UICont = new WG.Container({ // 게임 씬 UI루트 컨테이너
      parent: WG.Stage,
      x:0,
      y:0,
      mode: WG.Types.CoordinateMode.DEFAULT
    });


    GameManager.init(this.cont, this.UICont);


    // 디버그를 위해 (개발 환경에서만)
    if (process.env.NODE_ENV === 'development') {
      window.__GAME_DEBUG__ = { GameManager };
    }
  }
  update() {
    GameManager.update();
  }

  destroy() {
  }
}