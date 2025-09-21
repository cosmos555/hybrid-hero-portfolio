'use strict';
import Camera from './camera';
import Calc from './calc';
import Char from './char';
import Info from './info';
import Map from './map';
import Option from './option';
import gameManager from './gameManager';
import soundManager from './soundManager';
import effectManager from './effectManager';
import actionManager from './actionManager';
import gameUI from './gameUI';
import Data from './data';
class Npc extends Char{
    constructor(cont,x,y,map,action,opt={}) {
        super(cont,x,y,"npc",opt.moveSpeed||60,map,opt);
        //this.type = type;
        this.imageNo = opt.img||1;
        this.tPos={x:x,y:y};
        this.body_texture = this.imageNo+'_attack.json';

        this.fiddle_time = new Date().getTime();

        this.action = action;

        this.summon = opt.summon || 0;
        

        this.level=opt.level||1;
        this.name = opt.name||"";
        this.vName = this.name;
        this.name = Info.lang(this.name);
        this.no = opt.no || 0;


        this.visibility = opt.visibility||600;


        
        if(this.action=="suppressor") {
            this.sub_type="suppressor";
            this.var_stat.hea=5;
            this.hp=1000;
        }


        if(this.action=="shop")
        {
            this.hp=999999;
            this.attack=1;
        }
        

        this.body = new WG.Sprite(this.body_texture, {
            parent: this.bodyCont,
            x:0,
            y:0,
            scale:opt.img_scale||1,
            tint:opt.img_tint||0xffffff,
            scaleMode:Info.pixel()
        });
        this.body.anchor.y=1;
        
        this.disposition = opt.disposition || 0;

       
        

        if(this.summon)
        {
            let bar_tint = 0xffffff;

            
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

            this.lvtext = new WG.Text('lv.'+this.level+" "+this.name, {
                parent: this.cont,
                fontFamily : 'NotoSansKR-Regular',
                fill:0xeeeeee,
                fontSize: 8,
                x:0,
                y:-this.body.height-13,
                alpha:0.7
            });

        }
        else
        {
            if(opt.bottom_name)
            {
                this.lvtext = new WG.Text(this.name, {
                    parent: this.cont,
                    fontFamily : 'NotoSansKR-Regular',
                    fill:0xffffff,
                    fontSize: 12,
                    stroke: 0x000000,
                    strokeThickness: 2,
                    x:0,
                    y:13,
                    alpha:0.7
                });
            }
            else
            {
                this.lvtext = new WG.Text(this.name, {
                    parent: this.cont,
                    fontFamily : 'NotoSansKR-Regular',
                    fill:0xffffff,
                    fontSize: 12,
                    stroke: 0x000000,
                    strokeThickness: 2,
                    x:0,
                    y:-this.body.height,
                    alpha:0.7
                });
            }
            
        }

            
        this.minRange = opt.minRange || 50;
        this.maxRange = opt.maxRange || 300;
        this.range = opt.range || 50;
        this.recog = opt.recog || 300;

        this.bodyCont.width = this.bodyCont.width*(opt.dir||1);

        this.update();
    }
    update() {

        if(this.summon)
        {
            this.bar.width=20*(this.hp/this.get_variable("MAXHP"));
            //console.log(this.bar.width);
            //if(this.bar.width<0) this.bar.width=0;
        }


        if(this.hp>0)
        {
            this.char_update();

            if(this.summon)
            {
                if(this.master)
                {
                    let puppets = this.master.puppets;
                    for(let x=0;x<puppets.length;x++)
                    {
                        if(puppets[x]!=this)
                        {
                            let aw = this.bodyCont.width/2;
                            let bw = puppets[x].bodyCont.width/2;
                            if(Calc.getDistance(this,puppets[x])<aw+bw)
                            {
                                let vec = Calc.vSubLength(this,puppets[x],aw+bw+1);
                                this.tPos.x=vec.x;
                                this.tPos.y=vec.y;
                                //vec = Calc.vSubLength(puppets[x],this,aw+bw);
                                //puppets[x].x=vec.x;
                                //puppets[x].y=vec.y;

                                break;
                            }
                        }
                    }
                }
                
            }

            
                this.mDir.x = this.tPos.x - this.x;
                this.mDir.y = this.tPos.y - this.y;

                this.mDir.x+=this.tDir.x;
                this.mDir.y+=this.tDir.y;

                this.mDir=Calc.normalize(this.mDir);
                //console.log("1 : "+this.mDir.len);
                this.move(-1);
                //console.log("2 : "+this.mDir.len);
            
            



            
            


            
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
                //if(this.puppet) console.log(this.mDir.len)
                //this.mDir=Calc.normalize(this.mDir);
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

            
        }
        else
        {
            this.hp=0;
            if(this.body_texture != this.imageNo+'_death.json')
            {
                this.change_texture('death');
                
                if(gameManager.boss == this)
                {//보스라면
                    Camera.set_target(this);
                    this.cont.zOrder=-99999;
                    actionManager.dark(true,()=>{
                        soundManager.playSound("boss");
                        window.timeRate=0.3;
                        gameUI.boss_kill(()=>{
                            window.timeRate=1;
                            actionManager.dark(false,()=>{
                                if(Map.info.sub_type=="dayweek") gameManager.clear_map();
                            });
                        },"suppressor");
                    });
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

    npc_action()
    {
        if(this.target != gameUI.target)
        {
            if(this.action=="shop")
            {
                //gameUI.bottomWindow["purchase"].purchaseTap["shop"].callback();
                //gameUI.click_main_menu("purchase","shop");
                //gameUI.click_main_menu("purchase","summon");
                gameUI.click_sub_menu("exchange_item");
                soundManager.playSound("shop");
            }
            else if(this.action=="summon_acc")
            {
                //gameUI.bottomWindow["purchase"].purchaseTap["summon_acc"].callback();
                gameUI.click_main_menu("summon");
                
                soundManager.playSound("summon");
            }
            else if(this.action=="dungeon")
            {
                //gameUI.bottomWindow["purchase"].purchaseTap["summon_acc"].callback();
                gameUI.click_main_menu("dungeon");
                
                soundManager.playSound("dungeon_keeper");
            }
            else if(this.action=="posion")
            {
                //gameUI.bottomWindow["purchase"].purchaseTap["posion"].callback();
                gameUI.click_main_menu("purchase","posion");
                
                soundManager.playSound("posion_shop");
            }
            else if(this.action=="race_bet")
            {
                gameUI.race_popup();
            }
            else if(this.action=="decomposition_item")
            {
                gameUI.click_sub_menu("decomposition_item");
            }
            else if(this.action=="tomb")
            {
                gameUI.alert(1,Info.lang(this.vName+"_explain"));
            }
            else if(this.action == "experience_end")
            {
                if(gameUI.target.auto) gameUI.auto_button.event();
                //gameUI.target.auto=0;
                if(gameUI.target.attack) gameUI.target.set_attack();
                //gameUI.target.attack=0;
                gameUI.target.set_target(null);
                //gameManager.hero[0].guide = Info.clone(gameUI.target.guide);
                if(gameManager.player.ox) gameManager.player.x = gameManager.player.ox;
                if(gameManager.player.oy) gameManager.player.y = gameManager.player.oy;
                gameUI.target = gameManager.hero[0];
                gameManager.player = gameManager.hero[0];
                Camera.set_target(gameUI.target);
                gameUI.refresh_skill();
                gameUI.char_skill_set();
                gameUI.refresh_skill_slot();
                gameUI.rewrite_UI(["HPMP", "status"]);
            }
            else if(this.action == "move_tomb")
            {
                gameUI.confirm(2,"move_tomb","move",()=>{
                    gameManager.map_change_(3);
                });
            }

            //this.get_exp(Info.get_exp(this.level+item.stat[row])-Info.get_exp(this.level));
        }
        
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
export default Npc;