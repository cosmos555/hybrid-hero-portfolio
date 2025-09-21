'use strict';

import mainUI from '../object/mainUI';
import effectManager from '../object/effectManager';
import adManager from '../object/adManager.js';
import network from '../object/network.js';

export default class Main {

  constructor() {
    //Data.init();
    
  }
  init() {
    this.UICont = new WG.Container({ // UI루트 컨테이너
      parent: WG.Stage,
      x:0,
      y:0,
      mode: WG.Types.CoordinateMode.DEFAULT
    });

    network.init();
    mainUI.init(this.UICont,"main");
    window.network = network;
    window.mainUI = mainUI;
  }
  update() {
    mainUI.update();
    //console.log(this.particle);
  }

  destroy() {
  }
}