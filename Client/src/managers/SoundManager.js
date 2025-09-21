'use strict';
import Logger from './Logger.js';
import option from './option.js';
import Calc from './calc.js';

class SoundManager {
    static init() {
        this.soundList = {};
        this.volume = 1;
    }
    static playTest()
    {
        Logger.debug('사운드 옵션 데이터', option.data);
    }
    static mute(on)
    {
        if(option.data.bgm.on) WG.Sound.bgm.setMute(on);
    }
    static playHit(action)
    {
        switch(action)
        {
            case "scythe":
                this.playSound("sword_hit");
                break;
            case "sword":
                this.playSound("sword_hit");
                break;
            case "polearm":
                this.playSound("sword_hit");
                break;
            case "mace":
                this.playSound("mace_hit");
                break;
            case "dagger":
                this.playSound("dagger_hit");
                break;
            case "bow":case "crossbow":
                this.playSound("bow_hit");
                break;
            case "monster":
                this.playSound("monster_hit");
                break;
            default:
                this.playSound("hit");
                break;
        }
    }
    static playSound(name) {
        if(option.data.sfx.on)
        {
            WG.Sound.sfx.volumn=option.data.sfx.vol;
            let count = 3;
            let sound = name;
            switch(name)
            {
                case "swing":
                    sound+=Calc.getRandomInt(1,3);
                    break;
                case "hammer_effect":
                    sound+=Calc.getRandomInt(1,3);
                    break;
                case "monster_hit":
                    sound+=Calc.getRandomInt(1,6);
                    break;
                case "bow_hit":
                    sound+=Calc.getRandomInt(1,5);
                    break;
                case "sword_hit":
                    sound+=Calc.getRandomInt(1,4);
                    break;
                case "dagger_hit":
                    sound+=Calc.getRandomInt(1,5);
                    break;
                case "mace_hit":
                    sound+=Calc.getRandomInt(1,3);
                    break;
                case "hit":
                    sound+=Calc.getRandomInt(1,4);
                    break;
                case "criticalhit":
                    sound+=Calc.getRandomInt(1,4);
                    break;
                case "gold":
                    sound+=Calc.getRandomInt(1,2);
                    break;
                case "gem":
                    sound+=Calc.getRandomInt(1,2);
                    break;
                case "bow":
                    sound+=Calc.getRandomInt(1,3);
                    break;
                case "gun":
                    sound+=Calc.getRandomInt(1,5);
                    break;
                case "protected":
                    sound+=Calc.getRandomInt(1,3);
                    break;
                case "posion_shop":
                    sound+=Calc.getRandomInt(1,6);
                    break;
                case "shop":
                    sound+=Calc.getRandomInt(1,5);
                    break;
                case "dungeon_keeper":
                    sound+=Calc.getRandomInt(1,5);
                    break;
                case "summon":
                    sound+=Calc.getRandomInt(1,6);
                    break;
                case "boss":
                    sound+=Calc.getRandomInt(1,8);
                    break;
                case "button":
                    sound+=Calc.getRandomInt(1,3);
                    break;
                case "step":
                    count=1;
                    sound+=Calc.getRandomInt(1,2);
                    break;
                case "funny":
                    sound+=Calc.getRandomInt(1,4);
                    break;
            }

            
            //console.log(sound);
            if (this.soundList[name] !== undefined && this.soundList[name] >= count) return;
            if(WG.Sound.srcBuffer[sound+".mp3"]===undefined) return;
            WG.Sound.sfx.play(sound+".mp3").then(key => {
                if (this.soundList[name] === undefined) {
                    this.soundList[name] = 1;
                }
                else {
                    this.soundList[name]++;
                }

                WG.Sound.sfx.onended(key, () => {
                    this.soundList[name]--;
                });
            });   
        }
        
    }
    static playBGM(name){
        
        if(this.bgm_name != name)
        {
            this.bgm_name = name;
            let bgm = name;
            switch(name)
            {
                case "field":
                    bgm+=Calc.getRandomInt(1,4);
                    break;
            }

            WG.Sound.bgm.play(bgm+".mp3");
            
            WG.Sound.bgm.volumn=option.data.bgm.vol;
            WG.Sound.bgm.setMute(!option.data.bgm.on);
        }
        
    }
}
export default SoundManager;