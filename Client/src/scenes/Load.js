'use strict';

import Data from '../object/data';
import Info from '../object/Info';
import md5 from '../object/md5';
import option from '../object/option';
import soundManager from '../object/soundManager';

export default class Load {

  constructor() {
    
  }
  init() {
    Data.init();
    Info.init();
    md5.init();
    option.init();
    soundManager.init();
    //디버그를 위해
    window.Data = Data;
    window.option = option;
  }
  update() {
    //console.log("load");
    WG.Scene.change("Main");
  }

  destroy() {
  }
}