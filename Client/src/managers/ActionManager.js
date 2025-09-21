'use strict';
import Char from './char';
import Calc from './calc';
import SoundManager from './soundManager';
import EffectManager from './effectManager';
import gameUI from './gameUI';
import info from './info';
import Camera from './camera';
import GameManager from './gameManager';


class ActionManager {
    static init(rootCont) {
       
        this.rootCont=rootCont;


        this._dark = null;
       
    }

    static update(){
       
    }

    static boss_ready(cont)
    {
        SoundManager.playSound("boss_back");
        let boss = new WG.Sprite("boss_back.png", {
            parent: cont,
            scale:1,
            x:gameUI.UIScreen.width/2,
            y:gameUI.UIScreen.height/2,
            alpha:0.01,
            zOrder: -9999
        });
        new WG.Action(boss, {
            value: "scale",
            to: 1.1,
            duration: 3000,
            delay: 0,
            onComplete: ()=>{
            }
        });
        new WG.Action(boss, {
            value: "alpha",
            to: 0.3,
            duration: 3000,
            delay: 0,
            onComplete: ()=>{
                new WG.Action(boss, {
                    value: "alpha",
                    to: 0.01,
                    duration: 2000,
                    delay: 0,
                    onComplete: ()=>{
                        boss.destroy();
                    }
                });
            }
        });
    }

    static upgrade_effect(cont,x,y,scale=1,callback=null){
        let background = new WG.Sprite("pattern1.png", {
            parent: cont,
            isTiling: true,
            width:gameUI.UIScreen.w*2,
            height:gameUI.UIScreen.h*2,
            alpha:0.5,
            x:x,
            y:y,
            zOrder: -9999
        });
        background.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        let anvil = new WG.Sprite("anvil.png", {
            parent: cont,
            scale:scale,
            x:x,
            y:y,
            zOrder: -9999
        });
        let hammer = new WG.Sprite("hammer.png", {
            parent: cont,
            scale:scale,
            x:x-(200*scale),
            y:y-(200*scale),
            zOrder: -9999
        });
        hammer.anchor.y=0.9;
        new WG.Timer({
            duration: 350,
            delay: 0,
            onComplete: ()=>{
                effectManager.playSprite("hammer_effect",cont,scale,0.5,false,true,1,{
                    x:x+((Math.random()*50)*scale),
                    y:y-(40*scale),
                    zOrder:-9999
                });
            }
        });
        new WG.Timer({
            duration: 1350,
            delay: 0,
            onComplete: ()=>{
                effectManager.playSprite("hammer_effect",cont,scale,0.5,false,true,1,{
                    x:x+((Math.random()*50)*scale),
                    y:y-(40*scale),
                    zOrder:-9999
                });
            }
        });
        new WG.Timer({
            duration: 2350,
            delay: 0,
            onComplete: ()=>{
                effectManager.playSprite("hammer_effect",cont,scale,0.5,false,true,1,{
                    x:x+((Math.random()*50)*scale),
                    y:y-(40*scale),
                    zOrder:-9999
                });
            }
        });
        new WG.Action(hammer, {
            value: "x",
            to: x-(170*scale),
            duration: 400,
            delay: 200,
            easing: WG.Easing.easeOutBounce
        });
        new WG.Action(hammer, {
            value: "y",
            to: y-(100*scale),
            duration: 400,
            delay: 200,
            easing: WG.Easing.easeOutBounce
        });
        new WG.Action(hammer, {
            value: "rotation",
            to: Math.PI/2,
            duration: 400,
            delay: 200,
            easing: WG.Easing.easeOutBounce,
            onComplete: ()=>{
                new WG.Action(hammer, {
                    value: "x",
                    to: x-(200*scale),
                    duration: 600,
                    delay: 0,
                    easing: WG.Easing.easeOutBack
                });
                new WG.Action(hammer, {
                    value: "y",
                    to: y-(200*scale),
                    duration: 600,
                    delay: 0,
                    easing: WG.Easing.easeOutBack
                });
                new WG.Action(hammer, {
                    value: "rotation",
                    to: 0,
                    duration: 600,
                    delay: 0,
                    easing: WG.Easing.easeOutBack,
                    onComplete: ()=>{
                        new WG.Action(hammer, {
                            value: "x",
                            to: x-(170*scale),
                            duration: 400,
                            delay: 0,
                            easing: WG.Easing.easeOutBounce
                        });
                        new WG.Action(hammer, {
                            value: "y",
                            to: y-(100*scale),
                            duration: 400,
                            delay: 0,
                            easing: WG.Easing.easeOutBounce
                        });
                        new WG.Action(hammer, {
                            value: "rotation",
                            to: Math.PI/2,
                            duration: 400,
                            delay: 0,
                            easing: WG.Easing.easeOutBounce,
                            onComplete: ()=>{
                                new WG.Action(hammer, {
                                    value: "x",
                                    to: x-(200*scale),
                                    duration: 600,
                                    delay: 0,
                                    easing: WG.Easing.easeOutBack
                                });
                                new WG.Action(hammer, {
                                    value: "y",
                                    to: y-(200*scale),
                                    duration: 600,
                                    delay: 0,
                                    easing: WG.Easing.easeOutBack
                                });
                                new WG.Action(hammer, {
                                    value: "rotation",
                                    to: 0,
                                    duration: 600,
                                    delay: 0,
                                    easing: WG.Easing.easeOutBack,
                                    onComplete: ()=>{
                                        new WG.Action(hammer, {
                                            value: "x",
                                            to: x-(170*scale),
                                            duration: 400,
                                            delay: 0,
                                            easing: WG.Easing.easeOutBounce
                                        });
                                        new WG.Action(hammer, {
                                            value: "y",
                                            to: y-(100*scale),
                                            duration: 400,
                                            delay: 0,
                                            easing: WG.Easing.easeOutBounce
                                        });
                                        new WG.Action(hammer, {
                                            value: "rotation",
                                            to: Math.PI/2,
                                            duration: 400,
                                            delay: 0,
                                            easing: WG.Easing.easeOutBounce,
                                            onComplete: ()=>{
                                                new WG.Action(hammer, {
                                                    value: "x",
                                                    to: x-(200*scale),
                                                    duration: 600,
                                                    delay: 0,
                                                    easing: WG.Easing.easeOutBack
                                                });
                                                new WG.Action(hammer, {
                                                    value: "y",
                                                    to: y-(200*scale),
                                                    duration: 600,
                                                    delay: 0,
                                                    easing: WG.Easing.easeOutBack
                                                });
                                                new WG.Action(hammer, {
                                                    value: "rotation",
                                                    to: 0,
                                                    duration: 600,
                                                    delay: 0,
                                                    easing: WG.Easing.easeOutBack,
                                                    onComplete: ()=>{
                                                        hammer.destroy();
                                                        anvil.destroy();
                                                        background.destroy();
                                                        if(callback) callback();
                                                    }
                                                });
                                            }
                                        });
                                    }
                                });
                            }
                        });
                    }
                });
            }
        });
    }

    static action_vText(cont,text,eVar)
    {
        /*let timer = new WG.Timer({
            duration: 300,
            delay: 0,
            easing: WG.Easing.linear,
            onStart: null,
            onProgress: progress => {
                let pev = {};
                for(let row in eVar)
                {
                    if(Calc.isNumeric(eVar[row]))
                        pev[row] = (eVar[row] * progress).toFixed(2);
                    else
                        pev[row]=eVar[row];
                }
                
               cont.text = info.vText(text,pev);
            },
            onComplete: ()=>{
               cont.text = info.vText(text,eVar);
            }
        });*/
        cont.scale=1.2;
        let timer = new WG.Action(cont, {
            value: "scale",
            to: 1,
            duration: 300,
            delay: 0,
            easing: WG.Easing.easeOutBounce
        });
        return timer;
    }
    static gold_focus(monster)
    {
        gameUI.gold_appear();
        Camera.set_target(monster);
        EffectManager.playEffect("skill_113",monster.cont,1,1,false,false);
        SoundManager.playSound("funny");
        new WG.Timer({
            duration: 2000,
            delay: 0,
            onStart: null,
            onProgress: null,
            onComplete: ()=>{
                Camera.set_target(gameManager.player);
            }
        });
    }
    static silver_focus(monster)
    {
        gameUI.silver_appear();
        Camera.set_target(monster);
        EffectManager.playEffect("skill_113",monster.cont,1,1,false,false);
        SoundManager.playSound("funny");
        new WG.Timer({
            duration: 2000,
            delay: 0,
            onStart: null,
            onProgress: null,
            onComplete: ()=>{
                Camera.set_target(gameManager.player);
            }
        });
    }

    static dark(on=true,callback=null)
    {
        if(on)
        {
            if(this._dark) return;
            this._dark = new WG.Sprite("pattern1.png", {
                parent: this.rootCont,
                alpha:0.01,
                isTiling:true,
                zOrder:9999
            });
            new WG.Action(this._dark, {
                value: "alpha",
                to: 1,
                duration: 300,
                delay: 0,
                onComplete: ()=>{
                    if(callback) callback();
                }
            });
            this._dark.x=gameUI.UIScreen.width/2;
            this._dark.y=gameUI.UIScreen.height/2;
            this._dark.width=gameUI.UIScreen.w;
            this._dark.height=gameUI.UIScreen.h;
        }
        else
        {
            if(!this._dark) return;
            new WG.Action(this._dark, {
                value: "alpha",
                to: 0.01,
                duration: 300,
                delay: 0,
                onComplete: ()=>{
                    this._dark.destroy();
                    this._dark=null;
                    if(callback) callback();
                }
            });
        }
        
    }

    static blink_window(cont)
    {
        let sprite = new WG.Sprite("pattern2.png", {
            parent: cont,
            alpha:0.01,
            isTiling:true,
            zOrder:-9999
        });
        sprite.width = cont.width;
        sprite.height = cont.height;
        let timer = new WG.Timer({
            duration: 300,
            delay: 0,
            easing: WG.Easing.easeOutElastic,
            onStart: null,
            onProgress: progress => {
                sprite.alpha = progress * 0.3;
            },
            onComplete: ()=>{
                new WG.Timer({
                    duration: 300,
                    delay: 0,
                    easing: WG.Easing.easeOutElastic,
                    onStart: null,
                    onProgress: progress => {
                        sprite.alpha = (1-(progress)) * 0.3;
                    },
                    onComplete: ()=>{
                        sprite.destroy();
                    }
                });
            }
        });
        return timer;
    }

    static touch(cont)
    {
        //console.log(cont);
        if(cont.y)
        {
            let scale = cont.scale.x;
            let y = cont.y;
            //cont.scale = scale * 1.2;
            cont.y-=10;
            // let timer = new WG.Timer({
            //     duration: 300,
            //     delay: 0,
            //     easing: WG.Easing.easeOutBounce,
            //     onStart: null,
            //     onProgress: progress => {
            //         //cont.scale = scale*progress;
            //         cont.y = y*progress;
            //     }
            // });
            let timer = new WG.Action(cont, {
                value: "y",
                to: y,
                duration: 300,
                delay: 0,
                easing: WG.Easing.easeOutBounce
            });
            return timer;
        }
        
    }
    static emphasis(cont)
    {
        //console.log(cont);
        cont.scale=1.2;
        let timer = new WG.Action(cont, {
            value: "scale",
            to: 1,
            duration: 300,
            delay: 0,
            easing: WG.Easing.easeOutBounce
        });
        return timer;
    }
    static emphasis_long(cont,cnt=5)
    {
        //console.log(cont);
        let timer = null;
        let savealpha = cont.alpha;
        let saveTint = cont.tint;
        let repeat = (count) => {
            cont.tint = 0xffffff;
            cont.scale=1.2;
            timer = new WG.Action(cont, {
                value: "scale",
                to: 1,
                duration: 500,
                delay: 0,
                easing: WG.Easing.easeOutBounce,
                onComplete: ()=>{
                    if(cont&&count>1)
                    {
                        repeat(count-1);
                    }
                }
            });
            cont.alpha = 0.5
            new WG.Action(cont, {
                value: "alpha",
                to: 1,
                duration: 500,
                delay: 0,
                easing: WG.Easing.easeOutBounce,
                onComplete: ()=>{
                    if(cont&&count<=1)
                    {
                        cont.alpha = savealpha;
                        cont.tint = saveTint;
                    }
                }
            });
        }
        repeat(cnt);
        return timer;
    }

    static countDown(count,msg="0",callback=null)
    {
        for(let x=0;x<=count;x++)
        {
            let text = count-x;

            if(text==0) text=msg;
            let cText = new WG.Text(text, {
                parent: gameUI.rootCont,
                fontSize: 200,
                fill: 0xffffff,
                alpha:0.8,
                x:gameUI.UIScreen.width*0.5,
                y:gameUI.UIScreen.height*0.4,
                stroke: 0x000000,
                fontWeight: 'bold',
                fontFamily : 'NotoSansKR-Regular',
                scale:0.01,
                align:"center",
                strokeThickness: 15
            });
            cText.anchor.x=0.5;
            cText.anchor.y=0.5;
            new WG.Action(cText, {
                value: "scale",
                to: 1,
                duration: 500,
                delay: 1000*x,
                easing: WG.Easing.easeOutElastic,
                onComplete: ()=>{
                    this.temp = new WG.Action(cText, {
                        value: "scale",
                        to: 0.01,
                        duration: 500,
                        easing: WG.Easing.easeInExpo,
                        onComplete: ()=>{
                            cText.destroy();
                            if(count-x==0)
                            {
                                if(callback) callback();
                            }
                        }
                    });
                }
            });
        }
    }
    static get_item(img,start,end,count=1,scale=1,callback=null)
    {
        for(let x=0;x<count;x++)
        {
            
            let scalemode = info.pixel();
            
            
            let sprite = new WG.Sprite(img, {
                parent: gameUI.rootCont,
                x:start.x,
                y:start.y,
                scale:scale,
                scaleMode:scalemode,
                zOrder:-9999
            });
            new WG.Action(sprite, {
                value: "x",
                to: start.x+Math.random()*200-100,
                duration: 800,
                delay: 0,
                easing: WG.Easing.easeOutElastic
            });
            new WG.Action(sprite, {
                value: "y",
                to: start.y+Math.random()*200-100,
                duration: 800,
                delay: 0,
                easing: WG.Easing.easeOutElastic,
                onComplete: ()=>{
                    new WG.Action(sprite, {
                        value: "x",
                        to: end.x,
                        duration: 300,
                        easing: WG.Easing.easeInQuart
                    });
                    new WG.Action(sprite, {
                        value: "y",
                        to: end.y,
                        duration: 300,
                        easing: WG.Easing.easeInQuart,
                        onComplete: ()=>{
                            sprite.destroy();
                            
                        }
                    });
                }
            });
        }
        new WG.Timer({
            duration: 0,
            delay: 1100,
            onStart: null,
            onComplete: ()=>{
                if(callback) callback();
            }
        });
    }
    static get_wealth(type,start,end,count=5,scale=2,callback=null)
    {
        for(let x=0;x<count;x++)
        {
            let img = type+'Sprite.json';
            let scalemode = info.pixel();
            if(type=="exp")
            {
                scalemode = 1;
                img = "exp_icon.png";
            }
            else if(type=="lgem5")
            {
                scalemode = 1;
                img = "lgem5_icon.png";
            }
            let sprite = new WG.Sprite(img, {
                parent: gameUI.rootCont,
                x:start.x,
                y:start.y,
                scale:scale,
                scaleMode:scalemode,
                zOrder:-9999
            });
            new WG.Action(sprite, {
                value: "x",
                to: start.x+Math.random()*200-100,
                duration: 800,
                delay: 0,
                easing: WG.Easing.easeOutElastic
            });
            new WG.Action(sprite, {
                value: "y",
                to: start.y+Math.random()*200-100,
                duration: 800,
                delay: 0,
                easing: WG.Easing.easeOutElastic,
                onComplete: ()=>{
                    new WG.Action(sprite, {
                        value: "x",
                        to: end.x,
                        duration: 300,
                        easing: WG.Easing.easeInQuart
                    });
                    new WG.Action(sprite, {
                        value: "y",
                        to: end.y,
                        duration: 300,
                        easing: WG.Easing.easeInQuart,
                        onComplete: ()=>{
                            sprite.destroy();
                            
                        }
                    });
                }
            });
        }
        new WG.Timer({
            duration: 0,
            delay: 1100,
            onStart: null,
            onComplete: ()=>{
                if(callback) callback();
            }
        });
        
    }
    
    static drop(sprite,callback=null)
    {
        new WG.Action(sprite, {
            value: "y",
            to: -30,
            duration: 300+Calc.getRandomInt(0,100)-50,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: ()=>{
                new WG.Action(sprite, {
                    value: "y",
                    to: 0,
                    duration: 600+Calc.getRandomInt(0,200)-100,
                    delay: 0,
                    easing: WG.Easing.easeOutBounce,
                    onComplete: ()=>{
                        if(callback) callback();
                    }
                });
            }
        });
        
    }

    static get(sprite,callback=null)
    {
        new WG.Action(sprite, {
            value: "y",
            to: -60,
            duration: 600,
            delay: 0,
            easing: WG.Easing.easeOutBack
        });
        new WG.Action(sprite, {
            value: "x",
            to: Math.random()*20-10,
            duration: 600,
            delay: 0,
            easing: WG.Easing.easeOutBack
        });
        new WG.Action(sprite, {
            value: "alpha",
            to: 0,
            duration: 600,
            delay: 0,
            easing: WG.Easing.easeInQuad,
            onComplete: ()=>{
                sprite.destroy();
                if(callback) callback();
            }
        });
    }
    static skill_range(cont,range,duration)
    {//스킬의 사정거리 표기용
        if(cont._parent)
        {
            cont.width=0;
            cont.height=0;
            cont.visible=true;
            new WG.Action(cont, {
                value: "width",
                to: range,
                duration: duration,
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
            new WG.Action(cont, {
                value: "height",
                to: range,
                duration: duration,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: ()=>{
                    cont.width=0;
                    cont.height=0;
                    cont.visible=false;               
                }
            });
        }
        
    }
    static hero_idle(cont,duration)
    {
        // cont.width=Math.abs(cont.width);
        new WG.Action(cont, {
            value: "x",
            to: -12,
            duration: Math.floor(duration*0.2),
            delay: 0,
            easing: WG.Easing.easeOutExpo
        });
        new WG.Action(cont, {
            value: "y",
            to: -9,
            duration: Math.floor(duration*0.2),
            delay: 0,
            easing: WG.Easing.easeOutExpo
        });
        new WG.Action(cont, {
            value: "rotation",
            to: -0.4,
            duration: Math.floor(duration*0.2),
            delay: 0,
            easing: WG.Easing.easeOutExpo
        });
    }
    static hero_idle_right(right,duration,type=0)
    {
        let y=0;
        right.width = Math.abs(right.width);
        if(type==0)
        {
            new WG.Action(right, {
                value: "x",
                to: 0,
                duration: Math.floor(duration*0.2),
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
            new WG.Action(right, {
                value: "y",
                to: 0,
                duration: Math.floor(duration*0.2),
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
            y=0;
        }
        else
        {
            new WG.Action(right, {
                value: "x",
                to: -5,
                duration: Math.floor(duration*0.2),
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
            new WG.Action(right, {
                value: "y",
                to: 0,
                duration: Math.floor(duration*0.2),
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
            y=0;
        }
        new WG.Action(right, {
            value: "rotation",
            to: -0.4,
            duration: Math.floor(duration*0.2),
            delay: 0,
            easing: WG.Easing.easeOutExpo
        });
        return y;
    }
    static hero_idle_left(left,duration,type=1,la)
    {
        let y=0;
        //console.log(la);
        if(la=="handgun"||la=="crossbow")
            left.width = Math.abs(left.width);
        else
            left.width = -Math.abs(left.width);
        if(type==0)
        {
            new WG.Action(left, {
                value: "x",
                to: 0,
                duration: Math.floor(duration*0.2),
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
        }
        else
        {
            new WG.Action(left, {
                value: "x",
                to: 5,
                duration: Math.floor(duration*0.2),
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
        }
        new WG.Action(left, {
            value: "y",
            to: 0,
            duration: Math.floor(duration*0.2),
            delay: 0,
            easing: WG.Easing.easeOutExpo
        });
        y=0;
        new WG.Action(left, {
            value: "rotation",
            to: 0.4,
            duration: Math.floor(duration*0.2),
            delay: 0,
            easing: WG.Easing.easeOutExpo
        });
        return y;
    }
    static hero_skill(cont,duration,start=null,end=null,type,opt={})
    {
        if(duration <= 0) return; //할 필요 없어
        //cont.filters = [new WG.Filters.MotionBlurFilter([5,5],5)];
        //if(type=="sword"||type=="staff"||type=="axe"||type=="polearm")
        
        if(type=="bow")
        {
            this.hero_attack(cont,duration,start,end,type,opt);
        }
        else if(type=="gun"||type=="handgun"||type=="crossbow")
        {
            this.hero_attack(cont,duration,start,end,type,opt);
        }
        else if(type=="round_loop")
        {
            if(start) start();
            SoundManager.playSound("swing");
            cont.rotation=-Math.PI*0.75;
            let c = {x:0,y:-7};
            let r = 10;
            cont.x=c.x-r;
            cont.y=c.y+r;
            new WG.Action(cont, {
                value: "rotation",
                to: Math.PI*1.25,
                duration: duration,
                delay: 0
            });
            new WG.Action(cont, {
                value: "x",
                to: c.x-r,
                duration: duration*0.25,
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
            new WG.Action(cont, {
                value: "y",
                to: c.y-r,
                duration: duration*0.25,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: ()=>{
                    
                    new WG.Action(cont, {
                        value: "x",
                        to: c.x+r,
                        duration: duration*0.25,
                        delay: 0,
                        easing: WG.Easing.easeOutExpo
                    });
                    new WG.Action(cont, {
                        value: "y",
                        to: c.y-r,
                        duration: duration*0.25,
                        delay: 0,
                        easing: WG.Easing.easeOutExpo,
                        onComplete: ()=>{
                            new WG.Action(cont, {
                                value: "x",
                                to: c.x+r,
                                duration: duration*0.25,
                                delay: 0,
                                easing: WG.Easing.easeOutExpo
                            });
                            new WG.Action(cont, {
                                value: "y",
                                to: c.y+r,
                                duration: duration*0.25,
                                delay: 0,
                                easing: WG.Easing.easeOutExpo,
                                onComplete: ()=>{
                                    new WG.Action(cont, {
                                        value: "x",
                                        to: c.x-r,
                                        duration: duration*0.25,
                                        delay: 0,
                                        easing: WG.Easing.easeOutExpo
                                    });
                                    new WG.Action(cont, {
                                        value: "y",
                                        to: c.y+r,
                                        duration: duration*0.25,
                                        delay: 0,
                                        easing: WG.Easing.easeOutExpo,
                                        onComplete: ()=>{
                                            if(end) end();
                                        }
                                    });
                                }
                            });
                        }
                    });
                }
            });
                
        }
        else if(type=="round")
        {
            new WG.Action(cont, {
                value: "rotation",
                to: -Math.PI*1.25,
                duration: duration*0.4,
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
            new WG.Action(cont, {
                value: "x",
                to: -5,
                duration: duration*0.4,
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
            new WG.Action(cont, {
                value: "y",
                to: 8,
                duration: duration*0.4,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: ()=>{
                    if(start) start();
                    let d = 0;
                    if(duration*0.4 < 200)
                        d=duration;
                    else
                        d=500;
                    if(opt.weapon) SoundManager.playSound(opt.weapon);
                    SoundManager.playSound("swing");
                    new WG.Action(cont, {
                        value: "rotation",
                        to: Math.PI*2.4,
                        duration: d*0.4,
                        delay: 0
                    });
                    new WG.Action(cont, {
                        value: "x",
                        to: -10,
                        duration: d*0.1,
                        delay: 0,
                        easing: WG.Easing.easeOutExpo
                    });
                    new WG.Action(cont, {
                        value: "y",
                        to: -15,
                        duration: d*0.1,
                        delay: 0,
                        easing: WG.Easing.easeOutExpo,
                        onComplete: ()=>{
                            new WG.Action(cont, {
                                value: "x",
                                to: 15,
                                duration: d*0.1,
                                delay: 0,
                                easing: WG.Easing.easeOutExpo
                            });
                            new WG.Action(cont, {
                                value: "y",
                                to: -10,
                                duration: d*0.1,
                                delay: 0,
                                easing: WG.Easing.easeOutExpo,
                                onComplete: ()=>{
                                    new WG.Action(cont, {
                                        value: "x",
                                        to: 0,
                                        duration: d*0.1,
                                        delay: 0,
                                        easing: WG.Easing.easeOutExpo
                                    });
                                    new WG.Action(cont, {
                                        value: "y",
                                        to: 10,
                                        duration: d*0.1,
                                        delay: 0,
                                        easing: WG.Easing.easeOutExpo,
                                        onComplete: ()=>{
                                            new WG.Action(cont, {
                                                value: "x",
                                                to: 10,
                                                duration: d*0.1,
                                                delay: 0,
                                                easing: WG.Easing.easeOutExpo
                                            });
                                            new WG.Action(cont, {
                                                value: "y",
                                                to: -28,
                                                duration: d*0.1,
                                                delay: 0,
                                                easing: WG.Easing.easeOutExpo,
                                                onComplete: ()=>{
                                                    if(end) end();
                                                }
                                            });
                                        }
                                    });
                                }
                            });
                        }
                    });
                }
            });
        }
        else if(type=="magic")
        {
            //cont.x=-15;
            // cont.width=Math.abs(cont.width);
            new WG.Action(cont, {
                value: "rotation",
                to: Math.PI/2,
                duration: duration*0.4,
                delay: 0,
                easing: WG.Easing.easeOutExpo
            });
            new WG.Action(cont, {
                value: "y",
                to: -20,
                duration: duration*0.4,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: ()=>{
                    if(start) start();
                    SoundManager.playSound("swing");
                    new WG.Action(cont, {
                        value: "rotation",
                        to: 0,
                        duration: duration*0.4,
                        delay: 0,
                        easing: WG.Easing.easeInOutElastic
                    });
                    new WG.Action(cont, {
                        value: "y",
                        to: -28,
                        duration: duration*0.4,
                        delay: 0,
                        easing: WG.Easing.easeInOutElastic,
                        onComplete: ()=>{
                            if(end) end();
                            
                        }
                    });
                }
            });
        }
        else
        {
            this.hero_attack(cont,duration,start,end,type,opt);
        }
    }

    static alert_frame_action(tint=0xffffff,duration=300)
    {
        gameUI.alert_frame.tint=tint;
        gameUI.alert_frame.visible=true;
        new WG.Action(gameUI.alert_frame, {
            value: "alpha",
            to: 0.2,
            duration: duration*0.6,
            delay: 0,
            easing: WG.Easing.easeOutBack,
            onComplete: ()=>{
                new WG.Action(gameUI.alert_frame, {
                    value: "alpha",
                    to: 0,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.linear,
                    onComplete: ()=>{
                        gameUI.alert_frame.alpha=0;
                        gameUI.alert_frame.visible=false;
                    }
                });
            }
        });
    }

    static hero_attack(cont,duration,start=null,end=null,type,opt={})
    {
        if(duration <= 0) return; //할 필요 없어
        //cont.filters = [new WG.Filters.MotionBlurFilter([5,5],5)];
        //if(type=="sword"||type=="staff"||type=="axe"||type=="polearm")
        
        if(type=="bow")
        {
            cont.x=-14;
            cont.y=0;
            // cont.width=Math.abs(cont.width);

            if(opt.bowHand)
            {
                new WG.Action(opt.bowHand, {
                    value: "rotation",
                    to: 0,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeInOutElastic
                });
                new WG.Action(opt.bowHand, {
                    value: "x",
                    to: -6,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        //if(start) start();
                        SoundManager.playSound("bow");
                        new WG.Action(opt.bowHand, {
                            value: "x",
                            to: -2,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onComplete: ()=>{
                                //if(end) end();
                                
                            }
                        });
                    }
                });
            }

            SoundManager.playSound("bowbend");
            new WG.Action(cont, {
                value: "rotation",
                to: 0,
                duration: duration*0.4,
                delay: 0,
                easing: WG.Easing.easeInOutElastic
            });
            new WG.Action(cont, {
                value: "x",
                to: -10,
                duration: duration*0.4,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: ()=>{
                    //if(start) start();
                    SoundManager.playSound("bow");
                    new WG.Action(cont, {
                        value: "x",
                        to: -14,
                        duration: duration*0.4,
                        delay: 0,
                        easing: WG.Easing.easeOutElastic,
                        onComplete: ()=>{
                            //if(end) end();
                            
                        }
                    });
                }
            });

        }
        else if(type=="gun"||type=="handgun"||type=="crossbow")
        {
            cont.x=-8;
            cont.y=0;
            // cont.width=Math.abs(cont.width);
            new WG.Action(cont, {
                value: "rotation",
                to: 0,
                duration: duration*0.4,
                delay: 0,
                easing: WG.Easing.easeInOutElastic
            });
            if(type!="crossbow") SoundManager.playSound("gunbend");
            else SoundManager.playSound("bowbend");
            new WG.Action(cont, {
                value: "x",
                to: -15,
                duration: duration*0.4,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: ()=>{
                    if(type!="crossbow") SoundManager.playSound("gun");
                    else SoundManager.playSound("bow");
                    new WG.Action(cont, {
                        value: "x",
                        to: -11,
                        duration: duration*0.4,
                        delay: 0,
                        easing: WG.Easing.easeOutElastic,
                        onComplete: ()=>{
                        }
                    });
                }
            });
        }
        else if(type=="dagger")
        {
            cont.width=Math.abs(cont.width);
            
            let tick = Calc.getRandomInt(0,3);
            //let tick = 3;
            let x_adj = 5;
            if(opt.left) x_adj+=2;
            let y_adj = 0;
            if(opt.left) y_adj-=6;

            if(tick==0)
            {
                new WG.Action(cont, {
                    value: "x",
                    to: 15+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: -15+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: -Math.PI/1.8,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        // cont.width=Math.abs(cont.width);
                        new WG.Action(cont, {
                            value: "x",
                            to: -25+x_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "y",
                            to: -5+y_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "rotation",
                            to: -Math.PI/1.8,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                    }
                });
            }
            else if(tick==1)
            {
                new WG.Action(cont, {
                    value: "x",
                    to: 15+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: 8+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: -Math.PI/2.3,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        // cont.width=Math.abs(cont.width);
                        new WG.Action(cont, {
                            value: "x",
                            to: -25+x_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "y",
                            to: -5+y_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "rotation",
                            to: -Math.PI/2.3,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                    }
                });
            }
            else if(tick==2)
            {
                new WG.Action(cont, {
                    value: "x",
                    to: 15+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: 0+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: -Math.PI/2,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        // cont.width=Math.abs(cont.width);
                        new WG.Action(cont, {
                            value: "x",
                            to: -25+x_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "y",
                            to: 0+y_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "rotation",
                            to: -Math.PI/2,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                    }
                });
            }
            else if(tick==3)
            {
                new WG.Action(cont, {
                    value: "x",
                    to: 10+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: -30+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: -Math.PI/1.5,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        // cont.width=Math.abs(cont.width);
                        new WG.Action(cont, {
                            value: "x",
                            to: -25+x_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "y",
                            to: -8+y_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "rotation",
                            to: -Math.PI/1.3,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                    }
                });
            }
        }
        else if(type=="polearm")
        {
            cont.width=Math.abs(cont.width);
            
            let tick = Calc.getRandomInt(0,2);
            //let tick = 2;
            let x_adj = 5;
            if(opt.left) x_adj+=2;
            let y_adj = 0;
            if(opt.left) y_adj-=6;

            if(tick==0)
            {
                new WG.Action(cont, {
                    value: "x",
                    to: 15+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: -15+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: -Math.PI/2,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        // cont.width=Math.abs(cont.width);
                        new WG.Action(cont, {
                            value: "x",
                            to: -19+x_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "y",
                            to: -2+y_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "rotation",
                            to: -Math.PI/1.5,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                    }
                });
            }
            else if(tick==1)
            {
                new WG.Action(cont, {
                    value: "x",
                    to: 15+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: 15+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: -Math.PI/2,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        // cont.width=Math.abs(cont.width);
                        new WG.Action(cont, {
                            value: "x",
                            to: -19+x_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "y",
                            to: -2+y_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "rotation",
                            to: -Math.PI/2.5,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                    }
                });
            }
            else if(tick==2)
            {
                new WG.Action(cont, {
                    value: "x",
                    to: 15+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: 0+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: -Math.PI/2.3,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        // cont.width=Math.abs(cont.width);
                        new WG.Action(cont, {
                            value: "x",
                            to: -19+x_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "y",
                            to: -2+y_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "rotation",
                            to: -Math.PI/2,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                    }
                });
            }
            
        }
        else if(type=="axe")
        {
            let tick = Calc.getRandomInt(0,1);
            cont.width=Math.abs(cont.width);
            
            let x_adj = 5;
            if(opt.left) x_adj+=2;
            let y_adj = 0;
            if(opt.left) y_adj-=6;

            if(tick==0)
            {
                new WG.Action(cont, {
                    value: "x",
                    to: 10+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: -2+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: Math.PI/2,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        new WG.Timer({
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onStart: null,
                            onProgress: progress => {
                                if(cont._parent)
                                {
                                    if(progress>=0.5)
                                        cont.rotation = -Math.PI/2;
                                    else
                                        cont.rotation = Math.PI/2;
                                    
                                    cont.y = (-6+y_adj)*progress -2;
                                    cont.x = (-29+x_adj)*progress +10;
                                }
                                
                            },
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                        
                    }
                });
            }
            else if(tick==1)
            {
                new WG.Action(cont, {
                    value: "x",
                    to: -5+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: -22+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: Math.PI/2,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        // cont.width=Math.abs(cont.width);
                        new WG.Action(cont, {
                            value: "x",
                            to: -19+x_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "y",
                            to: 2+y_adj,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic
                        });
                        new WG.Action(cont, {
                            value: "rotation",
                            to: -Math.PI/1.5,
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                    }
                });
            }
        }
        else
        {
            cont.width=Math.abs(cont.width);
            let tick = Calc.getRandomInt(0,2);
            let x_adj = 5;
            if(opt.left) x_adj+=5;
            let y_adj = 0;
            if(opt.left) y_adj-=6;


            
            if(tick==0)
            {
                if(opt.bodyCont)
                {//임시로 바디 움직임 조작 (바디가 있을 경우)
                    new WG.Action(opt.bodyCont, {
                        value: "rotation",
                        to: 0.2,
                        duration: duration*0.4,
                        delay: 0,
                        easing: WG.Easing.easeOutExpo,
                        onComplete: ()=>{
                            new WG.Action(opt.bodyCont, {
                                value: "rotation",
                                to: 0,
                                duration: duration*0.4,
                                delay: 0,
                                easing: WG.Easing.easeOutElastic,
                                onComplete: ()=>{
                                    
                                }
                            });
                        }
                    });
                }

                new WG.Action(cont, {
                    value: "x",
                    to: 10+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: -2+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: Math.PI/2,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        new WG.Timer({
                            duration: duration*0.4,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onStart: null,
                            onProgress: progress => {
                                if(cont._parent)
                                {
                                    //console.log(cont);
                                    if(progress>=0.5)
                                        cont.rotation = -Math.PI/2;
                                    else
                                        cont.rotation = Math.PI/2;
                                    
                                    cont.y = (-6+y_adj)*progress -2;
                                    cont.x = (-29+x_adj)*progress +10;
                                }
                            },
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                        
                    }
                });
            }
            else if(tick==1)
            {//내려치기
                if(opt.bodyCont)
                {//임시로 바디 움직임 조작 (바디가 있을 경우)
                    new WG.Action(opt.bodyCont, {
                        value: "rotation",
                        to: 0.2,
                        duration: duration*0.4,
                        delay: 0,
                        easing: WG.Easing.easeOutExpo,
                        onComplete: ()=>{
                            new WG.Action(opt.bodyCont, {
                                value: "rotation",
                                to: 0,
                                duration: duration*0.4,
                                delay: 0,
                                easing: WG.Easing.easeOutElastic,
                                onComplete: ()=>{
                                    
                                }
                            });
                        }
                    });
                }
                    


                new WG.Action(cont, {
                    value: "x",
                    to: -5+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: -22+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: Math.PI/2,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        // cont.width=Math.abs(cont.width);
                        new WG.Action(cont, {
                            value: "x",
                            to: -19+x_adj,
                            duration: duration*0.2,
                            delay: 0,
                            easing: WG.Easing.easeOutExpo
                        });
                        new WG.Action(cont, {
                            value: "y",
                            to: 2+y_adj,
                            duration: duration*0.2,
                            delay: 0,
                            easing: WG.Easing.easeOutExpo
                        });
                        new WG.Action(cont, {
                            value: "rotation",
                            to: -Math.PI/1.5,
                            duration: duration*0.2,
                            delay: 0,
                            easing: WG.Easing.easeOutExpo,
                            onComplete: ()=>{
                                if(end) end();
                            }
                        });
                    }
                });
            }
            else if(tick==2)
            {   //올려치기


                if(opt.bodyCont)
                {//임시로 바디 움직임 조작 (바디가 있을 경우)
                    new WG.Action(opt.bodyCont, {
                        value: "rotation",
                        to: -0.2,
                        duration: duration*0.4,
                        delay: 0,
                        easing: WG.Easing.easeOutExpo,
                        onComplete: ()=>{
                            new WG.Action(opt.bodyCont, {
                                value: "rotation",
                                to: 0,
                                duration: duration*0.4,
                                delay: 0,
                                easing: WG.Easing.easeOutElastic,
                                onComplete: ()=>{
                                    
                                }
                            });
                        }
                    });
                }


                new WG.Action(cont, {
                    value: "x",
                    to: -17+x_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeInOutExpo
                });
                new WG.Action(cont, {
                    value: "y",
                    to: 10+y_adj,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeInOutExpo
                });
                new WG.Action(cont, {
                    value: "rotation",
                    to: Math.PI/1.5,
                    duration: duration*0.4,
                    delay: 0,
                    easing: WG.Easing.easeInOutExpo,
                    onComplete: ()=>{
                        if(start) start();
                        SoundManager.playSound("swing");
                        // cont.width=-Math.abs(cont.width);
                        new WG.Action(cont, {
                            value: "x",
                            to: 5+x_adj,
                            duration: duration*0.2,
                            delay: 0,
                            easing: WG.Easing.easeOutExpo
                        });
                        new WG.Action(cont, {
                            value: "y",
                            to: -22+y_adj,
                            duration: duration*0.2,
                            delay: 0,
                            easing: WG.Easing.easeOutExpo
                        });
                        new WG.Action(cont, {
                            value: "rotation",
                            to: Math.PI*2.5,
                            duration: duration*0.2,
                            delay: 0,
                            easing: WG.Easing.easeOutExpo,
                            onComplete: ()=>{
                                
                                if(end) end();
                                
                            }
                        });
                    }
                });
            }
        }
    }



}
export default ActionManager;