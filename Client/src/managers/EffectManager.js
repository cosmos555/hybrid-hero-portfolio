'use strict';
import gameUI from './gameUI';
import SoundManager from './soundManager';
import Info from './info';
import option from './option';

class EffectManager {
    static init() {
        this.effectList = {};
        
    }
    static playEffect(name,cont,scale=1,anchory=1,loop=false,sound=true,flip=1,opt={})
    {
        //console.log(cont._parent);
        if(option.data.skillEffect)
        {
            if(cont._parent)
            {   
                if(WG.resource[name+".json"])
                {
                    let sprite = new WG.Sprite(name+".json", {
                        parent: cont,
                        scale:scale,
                        x:opt.x||0,
                        y:opt.y||0,
                        loop:loop,
                        scaleMode:Info.pixel()
                    });
                    sprite.anchor.y=anchory;
                    sprite.width *= flip;
                    if(sound) SoundManager.playSound(name);
                    return sprite;
                }
                
            }
        }
        
        
    }
    static playSprite(name,cont,scale=1,anchory=1,loop=false,sound=true,flip=1,opt={})
    {//도트효과가 없는 이펙트 주로 UI이펙트
        if(cont._parent)
        { 
            if(WG.resource[name+".json"])
            {
                let sprite = new WG.Sprite(name+".json", {
                    parent: cont,
                    scale:scale,
                    x:opt.x||0,
                    y:opt.y||0,
                    loop:loop,
                    zOrder:opt.zOrder||null
                });
                sprite.anchor.y=anchory;
                sprite.width *= flip;
                if(sound) SoundManager.playSound(name);
                return sprite;
            }
        }
        
    }
    static playParticle(type,pos,option={})
    {
        if(type=="obs")
        {
            let particle = new WG.Particle({
                parent: gameUI.cont,
                x: pos.x,
                y: pos.y,
                image: "particle.png",
                options: WG.resource["particle.json"],
                zOrder:-10
            });
            particle._emitter.playOnceAndDestroy();
        }
        else if(type=="coin")
        {
            let particle = new WG.Particle({
                parent: gameUI.cont,
                x: pos.x,
                y: pos.y,
                image: "coin_.png",
                options: WG.resource["coin.json"],
                zOrder:-10
            });
            particle._emitter.playOnceAndDestroy();
        }
        else if(type=="ball")
        {
            let particle = new WG.Particle({
                parent: gameUI.cont,
                x: pos.x,
                y: pos.y,
                image: "ball"+option.img+".png",
                options: WG.resource["ball.json"],
                zOrder:-10
            });
            particle._emitter.playOnceAndDestroy();
        }
        else if(type=="bomb")
        {
            let particle = new WG.Particle({
                parent: gameUI.cont,
                x: pos.x,
                y: pos.y,
                image: "boom.png",
                options: WG.resource["boom.json"],
                zOrder:-10
            });
            particle._emitter.playOnceAndDestroy();
        }
        else if(type=="celeb")
        {
            let particle = new WG.Particle({
                parent: gameUI.cont,
                x: pos.x,
                y: pos.y,
                image: "boom.png",
                options: WG.resource["celeb.json"],
                zOrder:-1000
            });
            particle._emitter.playOnceAndDestroy();
        }

        
        //particle.endTime = Date.now()+1000;
        //this.effectList[particle._id]=particle;
    }
    static getText(cont,type,value)
    {
        if(type==1)
        {//골드일 경우
            let damageText = new WG.BitmapText("+"+value, {
                parent: cont,
                fontFamily: 'numberDefault',
                align: 'center',
                scale: 0.06,
                tint:0xffea00
            });
            new WG.Action(damageText, {
                value: "y",
                to: -40,
                duration: 200,
                delay: 0,
                easing: WG.Easing.easeOutBounce
            });
            new WG.Action(damageText, {
                value: "x",
                to: Math.random()*20-10,
                duration: 200,
                delay: 0,
                easing: WG.Easing.easeOutBounce
            });
            new WG.Action(damageText, {
                value: "scale",
                to: 0.1,
                duration: 300,
                delay: 0,
                easing: WG.Easing.easeInOutSine,
                onComplete: ()=>{
                    damageText.destroy();
                }
            });
        }
    }
    static damageText(cont,damage,type=1)
    {
        if(option.data.damageText)
        {
            //console.log(damage);
            if(!cont.dtCnt) cont.dtCnt=0;
            if(!cont.dtTime) cont.dtTime=0;
            if(cont._parent)
            {//1 일반 2 회복 3 크리티컬 4 마나
                let tint = 0xffffff;
                let size = 0.15;
                let alpha = 0.9;

                if(type==2)
                    tint = 0x2edb00;
                else if(type==3)
                {
                    tint = 0xf1752b;
                    size = 0.2;
                }
                else if(type==4)
                    tint = 0x0028d7;
                else if(type==11)
                    tint = 0xfff8ae;
                else if(type==12)
                    tint = 0x2edb00;
                else if(type==13)
                {
                    tint = 0xf1752b;
                    size = 0.2;
                }
                else if(type==14)
                    tint = 0x0028d7;
                else if(type==0)
                {
                    tint = 0xaaaaaa;
                    alpha = 0.8;
                }
                let now = new Date().getTime();
                if(cont.dtTime+600<now)
                {
                    cont.dtTime=now;
                    cont.dtCnt=0;
                }
                cont.dtCnt++;
                let damageText = new WG.BitmapText(damage.toString(), {
                    parent: cont,
                    fontFamily: 'numberDefault',
                    align: 'center',
                    scale: 0.06,
                    alpha:alpha,
                    tint:tint
                });
                damageText.y=0 -((cont.dtCnt-1)*15);
                new WG.Action(damageText, {
                    value: "y",
                    to: -40 -((cont.dtCnt-1)*15),
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutBounce
                });
                new WG.Action(damageText, {
                    value: "x",
                    to: Math.random()*20-10,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutBounce
                });
                new WG.Action(damageText, {
                    value: "scale",
                    to: size,
                    duration: 300,
                    delay: 0,
                    easing: WG.Easing.easeInOutSine,
                    onComplete: ()=>{
                        //cont.dtCnt--;
                        
                        new WG.Action(damageText, {
                            value: "scale",
                            to: 0.01,
                            duration: 30,
                            delay: 150,
                            onComplete: ()=>{
                                
                                damageText.destroy();
                                    
                            }
                        });
                    }
                });
            }
        }
        
        
    }
    static update()
    {
        /*let now = Date.now();
        for(let i in this.effectList)
        {
            if(this.effectList[i].endTime<now)
            {
                this.effectList[i].stop();
                delete this.effectList[i];
            }
        }*/
    }
    static clear()
    {
        /*for(let i in this.effectList)
        {
           
            this.effectList[i].stop();
            delete this.effectList[i];
            
        }*/
    }
}
export default EffectManager;
