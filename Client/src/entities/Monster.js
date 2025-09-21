'use strict';
import Camera from './camera';
import Calc from './calc';
import Char from './char';
import Info from './info';
import Data from './data';
import gameManager from './gameManager';
import soundManager from './soundManager';
import effectManager from './effectManager';
import actionManager from './actionManager';
import Map from './map';
import network from './network';
import gameUI from './gameUI';
class Monster extends Char{
    constructor(cont,x,y,map,opt={}) {
        super(cont,x,y,"monster",120,map,opt);
        //this.type = type;
        this.imageNo = opt.img||1;
        this.tPos={x:x,y:y};
        this.body_texture = this.imageNo+'_idle.json';

        this.fiddle_time = new Date().getTime();

        
        this.name = opt.name||"";
        this.name = Info.lang(this.name);


        this.visibility = opt.visibility||600;
        

        this.special = opt.special || 0;

        if(this.special==1)
        {
            this.exp *= this.level;
        }
            
        
        
        
        
        this.body = new WG.Sprite(this.body_texture, {
            parent: this.bodyCont,
            x:0,
            y:0,
            scale:opt.img_scale||1,
            tint:this.img_tint,
            scaleMode:Info.pixel()
        });
        this.body.anchor.y=1;
        
        this.disposition = opt.disposition || 0;

        if(this.disposition==-1)
        {//도망가는타입일경우
            this.bx=this.x;
            this.by=this.y;
            this.rType = 1;
            this.run_time = new Date().getTime();
        }
        

        if(this.type=='monster')
        {
            this.sub_type = opt.sub_type;
            this.projectile = opt.projectile || null;

            this.barbg = new WG.Sprite('bar_red_bg.png', {
                parent: this.cont,
                x:0,
                y:-this.body.height-5,
                alpha:0.7
            });
            this.bar = new WG.Sprite('bar_red.png', {
                parent: this.cont,
                x:-10,
                y:-this.body.height-5,
                alpha:0.7
            });
            this.bar.anchor.x=0;

            if(this.elite>1)
            {
                this.elite_text = new WG.Text(Info.lang("elite"), {
                    parent: this.cont,
                    fontFamily : 'NotoSansKR-Regular',
                    fill:0xff0000,
                    fontSize: 8,
                    x:0,
                    y:-this.body.height-22,
                    stroke: 0x000000,
                    strokeThickness: 1,
                    alpha:0.8
                });
            }

            this.lvtext = new WG.Text('lv.'+this.level+" "+this.name, {
                parent: this.cont,
                fontFamily : 'NotoSansKR-Regular',
                fill:0xffffff,
                fontSize: 8,
                x:0,
                y:-this.body.height-13,
                stroke: 0x000000,
                strokeThickness: 1.5,
                alpha:0.8
            });

            this.minRange = 0;
            if(opt.minRange) this.minRange = opt.minRange;
            this.maxRange = 0;
            if(opt.maxRange) this.maxRange = opt.maxRange;
            this.range = 0;
            if(opt.range) this.range = opt.range;
            this.recog = 0;
            if(opt.recog) this.recog = opt.recog;
            this.monster_no = opt.no || 0;
        }

        if(this.sub_type=="gold")
        {
            this.stat.hea = Math.ceil(Math.pow(this.level,2.6)-Math.pow(this.level,2.56));
        }
        else if(this.sub_type=="cow") //카우일 경우
        {
            let val = this.level * (Math.floor((this.level-1)/10)+10);
            this.stat.str = val;
            this.stat.dex = val;
            this.stat.int = val;
            this.stat.hea = val;
            this.stat.wil = val;
            this.stat.luc = val;

            this.exp = this.level * this.level * 100 / 2.5;
            //console.log(this.exp);
        }
        
        this.update();
    }
    update() {

        
        //몬스터
        if(this.type=='monster')
        {
            this.bar.width=20*(this.hp/this.get_variable("MAXHP"));
            //console.log(this.bar.width);
            //if(this.bar.width<0) this.bar.width=0;
        }

        
        
        
        if(this.hp>0)
        {
            this.char_update();

            if(this.destroy) return; //스킬로 삭제되는 경우

            this.mDir.x = this.tPos.x - this.x;
            this.mDir.y = this.tPos.y - this.y;

            this.mDir.x+=this.tDir.x;
            this.mDir.y+=this.tDir.y;

            this.mDir=Calc.normalize(this.mDir);

            this.move(-1);
            
            
            if(this.body_texture == this.imageNo+'_attack.json')
            {
                //console.log(this.body.currentFrame,this.body.frameLength);
                if(this.body.currentFrame==this.body.frameLength-1)
                {
                    this.change_texture('idle');
                }
            }
            else
            {
                if(this.mDir.len>0.5)
                {
                    if(this.body_texture != this.imageNo+'_walk.json')
                    {
                        this.change_texture('walk');
                    }
                }
                else
                {
                    this.x=this.tPos.x;
                    this.y=this.tPos.y;
                    if(this.body_texture != this.imageNo+'_idle.json')
                    {
                        this.change_texture('idle');
                    }
                }
            }

            if(this.type=='monster')
            {
                let now = new Date().getTime();

                

                if(this.target==null)
                {
                    
                    if(this.fiddle_time<=now)
                    {
                        if(this.disposition)//선공형일경우
                        {
                            let min_dist=999999999;
                            let target=null;
                            for (let row in gameManager.hero)
                            {
                                if(gameManager.hero[row].hp>0)
                                {
                                    if(gameManager.hero[row].map==this.map)
                                    {//같은 맵이어야 함.
                                        let dist = Calc.getDistance(this,gameManager.hero[row]);
                                        if(dist<min_dist) 
                                        {
                                            min_dist=dist;
                                            target = gameManager.hero[row];
                                        }
                                    }
                                }
                            }
                            if(this.recog>=min_dist)
                                this.target=target;
                            
                        }

                        this.tPos.x += Math.floor(Math.random()*100-50);
                        this.tPos.y += Math.floor(Math.random()*100-50);
                        this.fiddle_time += Math.floor(Math.random()*5+5)*1000;
                    }
                }
                else
                {
                    //황금앙그
                    if(this.sub_type=="gold")
                    {
                        if(!this.leak_time) this.leak_time=now;
                        if(now - this.leak_time > 1000)
                        {
                            gameManager.new_obj(this.x,this.y,"gold",this.map,{value:this.level,tx:this.x+Math.random()*40-20,ty:this.y+Math.random()*40-20});

                            //gameManager.new_obj(this.x+Math.random()*40-20,this.y+Math.random()*40-20,"gold",this.map,{value:this.level});
                            this.leak_time = now;
                        }
                        
                    }
                }
                
            }
        }
        else
        {
            this.hp=0;
            if(this.body_texture != this.imageNo+'_death.json')
            {
                this.change_texture('death');
                //경험치 주는 곳
                if(this.type=="monster")
                {
                    if(this.monster_no)
                    {
                        let dx=1;
                        if(gameManager.boss == this)
                        {//보스라면
                            //클리어판정및퀘스트진행
                            gameManager.player.prog_quest("boss_hunt");
                            


                            Camera.set_target(this);
                            this.cont.zOrder=-99999;
                            actionManager.dark(true,()=>{
                                soundManager.playSound("boss");
                                window.timeRate=0.3;
                                gameUI.boss_kill(()=>{
                                    window.timeRate=1;
                                    gameManager.clear_effect();
                                    actionManager.dark(false,()=>{
                                        //console.log(Map.info.type);
                                        if(Map.info.type=="dungeon") gameManager.clear_map();
                                    });
                                });
                            });
                            
                            
                            
                            //this.body.speed *= 2;
                            dx=10;
                            if(Map.info.type=="field")
                            {
                                if(Info.trueBoss(this.monster_no))
                                    network.bitic({type:4,monster_no:this.monster_no});
                                
                                network.log("field","boss_clear",{value:this.map,data:this.monster_no});
                            }
                            
                        }
                        let monster = Info.monster(this.monster_no);

                        if(this.sub_type=="gold")
                        {
                            dx=30;
                        }
                        
                        for(let x=0;x<gameManager.hero.length;x++)
                        {
                            if(gameManager.hero[x].map == this.map)
                            {
                                if(gameManager.hero[x].type=="hero")
                                {
                                    let exp = this.exp;
                                    //console.log(exp);
                                    if(Map.info.sub_type=="cow")
                                        gameUI.map_exp += exp;
                                    
                                    if(!this.puppet)
                                        gameManager.hero[x].get_exp(exp,1);
                                    // if(value) gameManager.hero[x].get_wealth("gold",value);
                                    if(gameManager.hero[x].guide[0]!=-1)
                                    {//가이드퀘스트관련코드
                                        if(gameManager.hero[0]==gameUI.target){
                                            //console.log("guide");
                                            gameUI.guide_check(gameManager.hero[x].guide[0],1,"monster");
                                        }
                                            
                                    }
                                }
                            }
                        }
                        
                        let x=0;
                        for(x=0;x<dx;x++)
                        {
                            for(let row in monster.drop)
                            {
                                if(monster.drop[row].type=="gold")
                                {
                                    let value = monster.drop[row].value||[0,0];
                                    value = calc.getRandomInt(value[0],value[1]);
                                    if(this.special==1)
                                        value = value * this.level;
                                    
                                    if(Map.info.sub_type=="cow")
                                        value = this.level * 1000;

                                    if(value)
                                        gameManager.new_obj(this.x,this.y,"gold",this.map,{value:value,tx:this.x+Math.random()*80-40,ty:this.y+Math.random()*80-40,late:x*100});
                                        //gameManager.new_obj(this.x+Math.random()*40-20,this.y+Math.random()*40-20,"gold",this.map,{value:value});
                                }
                                else if(monster.drop[row].type=="relic")
                                {
                                    let value = monster.drop[row].value||[0,0];
                                    value = calc.getRandomInt(value[0],value[1]);
                                    if(value)
                                        gameManager.new_obj(this.x,this.y,"relic",this.map,{value:value,tx:this.x+Math.random()*80-40,ty:this.y+Math.random()*80-40,late:x*100});
                                        //gameManager.new_obj(this.x+Math.random()*40-20,this.y+Math.random()*40-20,"gold",this.map,{value:value});
                                }
                            }
                            if(gameManager.boss !== this)
                            {//보스는 별도로
                                let r = Calc.getRandomInt(1,100);
                                let rate = 5;
                                //if(gameManager.player.buff['linua']) rate = 8;
                                rate += gameManager.player.get_variable("dropRate")*rate;
                                if(r<=rate)
                                {
                                    let map = Info.map(this.map);
                                    //console.log(map);
                                    if(map.reward)
                                    {
                                        if(map.reward.drop){
                                            let p = Calc.getRandomInt(1,100);
                                            //console.log(p);
                                            let reward = map.reward.drop;
                                            let pick = 0;
                                            let item_no = 0;
                                            for(let d=0;d<reward.length;d++)
                                            {
                                                
                                                if(pick<p&&p<=pick+reward[d].rate)
                                                {
                                                    if(reward[d].type=="item")
                                                        item_no = Info.item(reward[d].value).no;
                                                    
                                                }
                                                pick += reward[d].rate;
                                            }

                                            //let item_no = Info.drop_item(this.level);
                                            if(item_no)
                                                gameManager.new_obj(this.x,this.y,"item",this.map,{value:item_no,tx:this.x+Math.random()*80-40,ty:this.y+Math.random()*80-40,late:x*100});
                                        }
                                    }
                                    
                                    
                                }
                            }
                            
                        }

                        if(gameManager.boss == this)
                        {//보스 드랍
                            let map = Info.map(this.map);
                            //console.log(map);
                            if(map.reward)
                            {
                                if(map.reward.boss){
                                    let boss_drop = [];
                                    for(let d=0;d<map.reward.boss.length;d++)
                                    {
                                        if(map.reward.boss[d].type=="boss_item")
                                            boss_drop = boss_drop.concat(Info.boss_item(map.reward.boss[d].grade,map.reward.boss[d].level,map.reward.boss[d].count));
                                    }
                                    //console.log(boss_drop);
                                    for(let d=0;d<boss_drop.length;d++)
                                    {
                                        gameManager.new_obj(this.x,this.y,"item",this.map,{value:boss_drop[d],tx:this.x+Math.random()*80-40,ty:this.y+Math.random()*80-40,late:x*80});
                                        x++;
                                    }
                                }
                            }


                            if(map.type!="dungeon") gameManager.clear_map();

                        }
                        
                        
                        //도감관련코드
                        let monster_index = Info.monster_index(this.monster_no);
                        if(monster_index)//인덱스 정보가 있는..
                        {
                            if(!gameManager.player.monster_index[this.monster_no])
                                gameManager.player.monster_index[this.monster_no] = {cnt:0,level:0};
                            
                            if(monster_index.cnt>gameManager.player.monster_index[this.monster_no].cnt)
                            {
                                gameManager.player.monster_index[this.monster_no].cnt++;
                                let step = monster_index.cnt/6;
                                let now = gameManager.player.monster_index[this.monster_no].cnt-(gameManager.player.monster_index[this.monster_no].level*step);
                                if(now>=step)
                                {
                                    if(!gameUI.monster_index.cont.visible)
                                        gameUI.on_new("monster_index");
                                }
                                Data.saveHero(gameManager.player, ["monster_index"]);
                            }
                            
                            
                        }
                    }
                }
            }
            else
            {
                if(this.body.currentFrame==this.body.frameLength-1)
                {
                    this.body.stop=true;
                    new WG.Action(this.bodyCont, {
                        value: "alpha",
                        to: 0,
                        duration: 2000,
                        delay: 0,
                        easing: WG.Easing.easeOutExpo,
                        onComplete: ()=>{
                           this.onDestroy();
                        }
                    });
                }
                    
            }
        }

        this.onCamera();
        this.damaged_animation();
    }
    change_texture(status)
    {
        if(status!='attack')
            this.body.speed=1000;
        this.body_texture = this.imageNo+'_'+status+'.json';
        this.body.texture=this.body_texture;
        this.body.currentFrame=0;
    }

    attack_animation(speed){
        if(speed>800) speed=800;
        this.body.speed = speed;
        this.change_texture('attack');
        return speed;
    }

    skill_animation(speed){
        if(speed>800) speed=800;
        this.body.speed = speed;
        this.change_texture('attack');
        return speed;
    }

    go_idle(speed)
    {
        
    }
    
}
export default Monster;