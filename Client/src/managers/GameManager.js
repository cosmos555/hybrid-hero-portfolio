'use strict';
import ActionManager from './actionManager';
import EffectManager from './effectManager';
import Calc from './calc';
import Hero from './hero';
import Npc from './npc';
import Monster from './monster';
import Camera from './camera';
import Map from './map';
import Info from './info';
import GameUI from './gameUI';
import Data from './data';
import network from './network';
import Projectile from './projectile';
import Obj from './obj';
import Option from './option';
import Racer from './racer';
import SoundManager from './soundManager';
import Gate from './gate';
import option from './option';

class GameManager {
    static init(rootCont, UICont) {

        this.rootCont = rootCont;
        this.UICont = UICont;

        this.spawn_monster = new Date().getTime();

        

        ActionManager.init(this.rootCont);

        Camera.init();

        Map.init(this.rootCont);

        //userData.init();

        

        this.projectile = [];

        this.obj_list = [];

        this.boss=null;

        this.monster_max = 20;


        this.race_rank = [];

        this.gold_time = 0;

        this.event1_time = new Date().realTime();
        //this.event1_time = 0;

        this.pause=false;

        this.map=Map;


        this.community_move_tick=0;


        this.hero = [];
        this.monster_list = [];
        this.npc_list = [];
        this.community_list = {};
        this.gate = [];

        //console.log(Data.hero);
        this.hero.push(new Hero(this.rootCont, 100, 400,Data.hero));
        this.hero[0].enemy=this.monster_list;
        //this.hero[0].skill_set = option.get_skill_set()+1;
        //this.hero.push(new Hero(this.rootCont, 150, 400));
        
        

        this.player = this.hero[0];

        
        gameUI.init(this.UICont, "game",this.player);


        //플레이어 기본 검사 및 실행
        let ref_passive = false;
        let skill_tree = Info.skill_tree();
        for(let row in skill_tree)
        {
            if(skill_tree[row].given)
            {
                if(!this.player.passive[skill_tree[row].skill_no])
                {
                    this.player.learn_passive(skill_tree[row].skill_no);
                    ref_passive = true;
                }
            }
        }
        if(ref_passive)
        {
            //gameUI.passive_equip.refresh();
            gameUI.refresh_skill();
            //Data.saveHero(this.player,['passive']);
        }
        //this.player.party.push(this.hero[1]);
        //this.hero[1].party.push(this.hero[0]);

        

        
        //this.monster_list.push(new Monster(this.rootCont, Math.floor(Math.random() * 400), Math.floor(Math.random() * 400), "monster", 10, 111,{disposition:1}));


        Camera.set_target(this.player);

        //디버깅을 위한
        window.hero = this.hero;
        window.monster_list = this.monster_list;
        window.npc_list = this.npc_list;
        window.obj_list = this.obj_list;
        window.gameUI=gameUI;
        window.effectManager=effectManager;
        window.actionManager=actionManager;
        window.calc=Calc;
        window.info=Info;
        window.camera=Camera;
        window.map=Map;

        //테스트를 위한
        //for(let x=1;x<=18;x++) this.hero_get_item(0,x);
        //올클리어
        // let map_list = Info.mapList();
        // for(let row in map_list)
        // {
        //     if(row==0) continue;//0번패스
        //     gameUI.move.mapList[row].button.alpha=1;
        //     this.hero[0].progress[row] = {
        //         reach:0,
        //         boss:0,
        //         clear:0
        //     };
        // }

        // gameUI.move.mapList[3].button.alpha=1;
        //     this.hero[0].progress[3] = {
        //         reach:0,
        //         boss:0,
        //         clear:0
        //     };
        
        let item_list = Info.item_list();
        // for(let row in item_list)
        // {
        //     if(row!=0)
        //     {
        //         //if(item_list[row].sub_type=="axe"||item_list[row].sub_type=="polearm"||item_list[row].sub_type=="ranged"||item_list[row].type=="cloth")
        //             this.hero_get_item(0,item_list[row].no);
        //     }
        // }
        if(this.player.exp==0&&this.player.wealth.gold==0)
        {
            this.player_get_item(501,1,1,0);
            this.player_get_item(601,1,1,0);
            this.player_get_item(201,1,1,0);
            this.player_get_item(1101,1,1,0);
            this.player_get_item(401,1,1,0);
            this.player_get_item(101,1,1,0);
            this.player_get_item(20001,1,1,0);
            this.player_get_item(100501,1,1,1);
            gameUI.on_new('post');
            // this.player_get_item(5001);
            // this.player_get_item(100001);
            // this.player_get_item(104001);
            // this.hero_get_item(0,200201,10);
            // this.hero_get_item(0,200202,10);
            // this.hero_get_item(0,200203,100);
            // let skill_list = Info.skill_list();
            // // this.player.exp=Info.get_exp(150);
            this.player.wealth.ad['item_200301']=1;
            this.player.get_wealth("gold",1000);
            //if(this.player.wealth.ad)
            ////Data.saveHero(this.player,["wealth"]);
            //this.player.get_wealth("gem",0);
        }
        
            // this.hero_get_item(0,200201,10);
            // this.hero_get_item(0,200202,10);
            // this.hero_get_item(0,200203,100);
        //this.hero_get_item(0,284);
        // this.player.learn_skill(101,8);
        // this.player.learn_skill(103,8);
        // gameUI.refresh_skill();
        // for(let row in skill_list)
        // {
        //     if(row!=0)
        //         this.player.learn_skill(skill_list[row].no,8);
        // }
        //for(let x=100;x<=1005;x++) this.hero_get_item(0,x);
        //let test_skill = 610;
        //this.player.set_skill(0,test_skill,9);
        //this.player.set_skill(1,test_skill,9);
        // this.player.set_skill(2,103,1);
        // this.player.set_skill(3,110,1);
        //this.player.set_skill(2,110,1)
        //this.player.set_skill(3,102,1)
        //this.player.exp=Info.get_exp(10);
        //gameUI.create_joystick(this.player);

        //this.hero[0].set_pet(21);

        this.map_change_(gameUI.nowMap(),{init:true});


        this.proj_shadow = new WG.Graphics({
            parent: this.rootCont,
            alpha:0.6,
            zOrder:-9999
        });
        
        gameUI.load(false);

        
        network.get_channel_list();
       
       
        
        
    }

    static cheat(msg)//테스트를 위한 치트 라이브에서 반드시 삭제!!
    {
        /*if(msg=="-allitem")
        {
            let item_list = Info.item_list();
            for(let row in item_list) 
            {
                if(row!=0 && item_list[row].grade<7)
                    this.player_get_item(row,1,0,0,false);
            }
            gameUI.refresh_inventory();
            gameUI.alert(1,Info.lang("bepaid"));
            return true;
        }
        else if(msg=="-purchasetest"){
            Data.buy("com.daerisoft.jcrpg.gem.11000",true);
        }
        else if(msg=="-naverhome"){
            WG.Native.naverStartHome();
        }
        else if(msg=="-requestreview"){
            WG.Native.requestReview()
        }
        else if(msg=="-onepunch"){
            if(gameManager.onepunch) {
                gameManager.onepunch=null;
                gameUI.alert(1,Info.lang("isunset"));
            }else {
                gameManager.onepunch=true;
                gameUI.alert(1,Info.lang("isset"));
            }
        }
        else if(msg=="-immortal"){
            if(gameManager.immortal) {
                gameManager.immortal=null;
                gameUI.alert(1,Info.lang("isunset"));
            }else {
                gameManager.immortal=true;
                gameUI.alert(1,Info.lang("isset"));
            }
        }
        else if(msg=="-allskill")
        {
            if(Object.keys(gameUI.target.skill_list).length >= 60)
            {
                for(let row in gameUI.target.skill_list)
                {
                    gameUI.target.skill_list[row].level=20;
                }
            }
            else
            {
                let active_skill = Info.skill_list();
                //분류작업
                for(let row in active_skill)
                {
                    if(row==0) continue;
                    if(row>=10000) break;
                    //console.log(row);
                    gameUI.target.learn_skill(row, 1,false);
                }
            }
            
                                    
            //Data.saveHero(gameUI.target,["skill_list"]);
            gameUI.refresh_skill();
            gameUI.alert(1,Info.lang("bepaid"));
            return true;
        }
        else if(msg=="-alllocation")
        {
            let map_list = Info.mapList();
            //분류작업
            for(let row in map_list)
            {
                if(map_list[row].open)
                {
                    if(map_list[row].type=="field")
                    {
                        gameUI.move.mapList[row].button.alpha=1;
                            
                        if(gameUI.move.groupList[map_list[row].group])
                            if(!gameUI.move.groupList[map_list[row].group].open.visible)
                                gameUI.move.groupList[map_list[row].group].open.visible=true;
                        
                        gameUI.target.progress[row] = {
                            boss:0,
                            clear:0
                        };
                        Option.set_reach(row,0);
                    }
                }
                
            }
                                    
            //Data.saveHero(gameUI.target,["progress"]);
            gameUI.alert(1,Info.lang("bepaid"));
            return true;
        }
        else if(msg=="-wealth")
        {
            gameUI.target.get_wealth("gem",999999999);
            gameUI.target.get_wealth("gold",999999999);
            gameUI.target.get_wealth("pvp",99999);
            gameUI.target.get_wealth("chaos",99999);
            gameUI.target.get_wealth("cow",99999);
            gameUI.target.get_wealth("challenge",99999);
            gameUI.target.get_wealth("dayweek",99999);
            gameUI.target.get_wealth("relic",9999);
            gameUI.target.get_wealth("mileage",99999);
            gameUI.target.get_wealth("exchange",9999);
            gameUI.target.get_wealth("race",99);
            for(let x=1;x<=6;x++)
                gameUI.target.get_wealth("ugem",[x,9999999]);
            gameUI.alert(1,Info.lang("bepaid"));
            return true;
        }
        else if(msg == "-dayago"){
            gameUI.target.daily_shop.day -= 1;
            gameUI.target.pass.daily.day -= 1;

            network.day_ago();
            //Data.saveHero(gameUI.target,['daily_shop','pass'],true);

            location.reload();
        }
        else if(msg=="-levelup")
        {
            gameUI.target.get_exp(Info.get_exp(gameUI.target.level+10)-Info.get_exp(gameUI.target.level));
            return true;
        }
        else if(msg=="-fps"){
            if(gameUI.fps_text.visible){
                gameUI.fps_text.visible=false;
                gameUI.alert(1,Info.lang("isunset"));
            }else {
                gameUI.fps_text.visible=true;
                gameUI.alert(1,Info.lang("isset"));
            }
        }
        else if(msg=="-reset")
        {
            gameUI.confirm(1,"계정을 삭제하고, 게임을 초기화합니다.","예",()=>{
                localStorage.removeItem('hybridHero_lpw');
                localStorage.removeItem('hybridHero_uid');
                location.reload();
            });
            return true;
        }
        else if(msg == "-itemlevelupall")
        {
            let inventory = this.player.inventory;
            for(let no in inventory)
            {
                if(inventory[no].type!='usable'){
                    this.player.inventory[no].level+=10;
                    this.player.inventory[no].upgrade+=1;
                }
            }
            gameUI.refresh_inventory();
            gameUI.alert(1,Info.lang("bepaid"));
            return true;
        }
        if(msg.indexOf('-')==0) return true;
        else*/ false;
        
    }
    static clear_community()
    {
        for (let cx in this.community_list)
            this.community_list[cx].onDestroy();
    }
    static del_community(socket_id)
    {
        if(this.community_list[socket_id])
            this.community_list[socket_id].onDestroy();
    }
    static set_community_move(data)
    {
        if(this.community_list[data.socket_id])
        {
            
            this.community_list[data.socket_id].equip = data.equip;
            this.community_list[data.socket_id].look = data.look;
            this.community_list[data.socket_id].mDir = Calc.add_pos(data.mDir,data.tDir);
            this.community_list[data.socket_id].exp = data.exp;
            this.community_list[data.socket_id].x = data.pos.x;
            this.community_list[data.socket_id].y = data.pos.y;
            this.community_list[data.socket_id].map = data.map;
            if(data.pet)
                if(this.community_list[data.socket_id].pet_list.equip!=data.pet)
                this.community_list[data.socket_id].set_pet(data.pet);
            
            
        }
        else
        {
            if(Object.keys(this.community_list).length<30)
            {
                data.community=true;
                this.community_list[data.socket_id] = new Hero(this.rootCont, data.pos.x, data.pos.y,data);
                this.community_list[data.socket_id].map = data.map;
            }
        }
    }
    static update() {

        let now = new Date().getTime();
        let real_now = new Date().realTime();

        //오브젝트
        for (let ox = 0; ox < this.obj_list.length; ox++)
        {
            if(!this.obj_list[ox].destroy)
            {
                this.obj_list[ox].update();
            }
            else
            {
                delete this.obj_list.splice(ox--, 1)[0];
            }
        }


        if(this.pause) return;

        Data.saveHero(this.player,[],false,true);
        //커뮤니티 관련코드
        if(network.community)
        {
            //console.log(this.community_move_tick,real_now);
            if(this.community_move_tick<real_now)
            {
                //network.community_move(this.player);
                this.community_move_tick=real_now+200;
                //console.log("move");
            }
        }

        for (let gx = 0; gx < this.gate.length; gx++)
        {
            if(!this.gate[gx].destroy)
            {
                this.gate[gx].update();
            }
            else
            {
                delete this.gate.splice(gx--, 1)[0];
            }
        }
        for (let cx in this.community_list)
        {
            if(!this.community_list[cx].destroy)
            {
                this.community_list[cx].update();
            }
            else
            {
                delete this.community_list[cx];
            }
        }
        for (let hx = 0; hx < this.hero.length; hx++)
        {
            if(!this.hero[hx].destroy)
            {
                if(!gameUI.dungeon_result_window)//던전 결과가 나왔을 때 멈추기
                    this.hero[hx].update();
            }
            else
            {
                delete this.hero.splice(hx--, 1)[0];
            }
        }
        for (let mx = 0; mx < this.monster_list.length; mx++) {
            if(!this.monster_list[mx].destroy)
            {
                if(!gameUI.dungeon_result_window)//던전 결과가 나왔을 때 멈추기
                    this.monster_list[mx].update();
            }
            else
            {
                delete this.monster_list.splice(mx--, 1)[0];
            }
        }
        
        for (let nx = 0; nx < this.npc_list.length; nx++) {
            if(!this.npc_list[nx].destroy)
            {
                this.npc_list[nx].update();
            }
            else
            {
                delete this.npc_list.splice(nx--, 1)[0];
            }
        }
        
        //발사체
        this.proj_shadow.clear();
        
        for (let px = 0; px < this.projectile.length; px++)
        {
            if(!this.projectile[px].destroy)
            {
                this.projectile[px].update();
            }
            else
            {
                delete this.projectile.splice(px--, 1)[0];
            }
        }
        this.proj_shadow.closePath();

        if(Map.info.sub_type!="chaos")
        {//카오스 던전은 몬스터 추가 생성 ㄴㄴ
            if(this.spawn_monster+1000<=real_now)
            {//몬스터스폰
                //console.log(Map.info.sub_type);
                let monster_max = Map.info.monster_max||this.monster_max;
                if(Map.info.sub_type=="cow")
                {
                    //monster_max = 50;
                    gameUI.guide_check(this.player.guide[0],1,"cow");
                }
                if(Map.info.sub_type=="dayweek")
                {
                    //monster_max = 50;
                }
                    
                if(this.monster_list.length<monster_max)
                {
                    let gold = 0;
                    let mon_list = Info.map(gameUI.nowMap()).monster;
                    if(Map.info.sub_type=="dayweek")
                    {
                        //{"no":5,"rate":1000},{"no":4,"rate":600},{"no":3,"rate":300}
                        mon_list = [
                            {no:Calc.getRandomInt(1,Math.floor((this.player.level/500+0.01)*100)),rate:1000,level:this.player.level},
                            {no:Calc.getRandomInt(1,Math.floor((this.player.level/500+0.01)*100)),rate:600,level:this.player.level+1},
                            {no:Calc.getRandomInt(1,Math.floor((this.player.level/500+0.01)*100)),rate:300,level:this.player.level+2}
                        ];
                    }
                    
                    let rate_max = 0;
                    for (let mx = 0; mx < mon_list.length; mx++) 
                        rate_max += mon_list[mx].rate;
                    let mon_no = 0;
                    let mon_rate = Math.floor(Math.random() * rate_max)+1;
                    let acc_rate = 0;
                    let mon_info = null;
                    for (let mx = 0; mx < mon_list.length; mx++) {
                        acc_rate += mon_list[mx].rate;
                        if(mon_rate<=acc_rate)
                        {
                            let gold_ahng = 100;
                            if(real_now - this.gold_time>600000) gold_ahng=Calc.getRandomInt(1,100);
                            let level = 0;
                            if(gold_ahng<=1 && Map.info.type=="field")
                            {
                                mon_no = 110003;
                                gold = 1;
                                level = Info.map(gameUI.nowMap()).level||1;
                            }
                            else
                            {
                                mon_no = mon_list[mx].no;
                            }

                            if(real_now>this.event1_time+600000){
                                if(Map.info.type=="field"){
                                    mon_no = 110004;
                                    gold = 2;
                                    level = Info.map(gameUI.nowMap()).level||1;
                                }
                            }

                            
                            mon_info = Info.clone(Info.monster(mon_no));
                            if(level) mon_info.level = level;
                            if(mon_list[mx].level) mon_info.level = mon_list[mx].level;
                            if(mon_list[mx].scale) mon_info.img_scale = mon_list[mx].scale;
                            break;
                        }
                    }

                    if(mon_info)
                    {
                        let ma1 = [-1000,-1000];
                        let ma2 = [1000,1000];
                        if(Map.info.monster_area)
                        {
                            ma1[0] = Map.info.monster_area.x[0];
                            ma1[1] = Map.info.monster_area.y[0];
                            ma2[0] = Map.info.monster_area.x[1];
                            ma2[1] = Map.info.monster_area.y[1];
                        }


                        if(Map.info.sub_type=="cow")
                            mon_info.level = option.get_cow_level()*5-2;
                        let monster = new Monster(this.rootCont,  Math.floor(Math.random() * (ma2[0] - ma1[0]))+ma1[0], Math.floor(Math.random() * (ma2[1] - ma1[1]))+ma1[1],gameUI.nowMap(),mon_info)
                        this.monster_list.push(monster);

                        if(Map.info.sub_type=="dayweek") {
                            monster.target=this.boss;
                            monster.recog=9999;
                            monster.visibility=9999;
                            monster.disposition=1;
                        }

                        effectManager.playEffect("skill_47",monster.cont,1,1,false,false);

                        if(gold==1)
                        {
                            ActionManager.gold_focus(monster);
                            this.gold_time = real_now;
                        }
                        else if(gold==2)
                        {
                            ActionManager.silver_focus(monster);
                            this.event1_time = real_now;
                        }
                    }
                    //this.hero.push(new Hero(this.rootCont, 0, 0,userData.hero()));
                }
                
                this.spawn_monster=real_now;
            }
        }
        

        
        

        
        Map.update();
        Camera.update();
        gameUI.update();
    }

    static test_()
    {

        //for(let x=1;x<=3;x++)
        //this.projectile.push(new Projectile(this.player.pCont,"circle","bolt_17.png","skill_14",this.player.x,this.player.y,this.player,this.monster_list,10000,{cnt:3,no:x,damage:100,damageType:"PDamage",dist:60,range:30,forced:1,speed:1000,mdir:1}));
        
        // let sprite = effectManager.playEffect("skill_12",this.hero[0].right_cont);
        
        // sprite.anchor.x=0;
        // sprite.scale=0.5;
        // for(let row in this.hero[0].right_cont._children)
        // {
        //     sprite.x = this.hero[0].right_cont._children[row].height/2;//this.hero[0].right_cont.width/2;
        //     sprite.y = -this.hero[0].right_cont._children[row].width/2;
        //     sprite.rotation=-Math.PI/2 + this.hero[0].right_cont._children[row].rotation;
        //     break;
        // }
        
    }

    static clear()
    {
        for (let gx = 0; gx < this.gate.length; gx++) {
            this.gate[gx].onDestroy();
        }
        for (let mx = 0; mx < this.monster_list.length; mx++) {
            this.monster_list[mx].onDestroy();
        }
        for (let nx = 0; nx < this.npc_list.length; nx++) {
            this.npc_list[nx].onDestroy();
        }
        for (let ox = 0; ox < this.obj_list.length; ox++) {
            this.obj_list[ox].onDestroy();
        }
        for (let hx = 0; hx < this.hero.length; hx++) {
            if(hx!=0) this.hero[hx].onDestroy();
           this.hero[hx].target=null;
        }
        for (let px = 0; px < this.projectile.length; px++) {
            this.projectile[px].onDestroy();
        }
    }

    static exchange_item(item_no,offering=[])
    {
        let item = Info.item(item_no);
        let offering_count=2;
        let cnt=0;
        //보유 및 단계 체크
        for(let row in offering)
        {
            let offer_item = Info.item(offering[row]);
            if(!(offer_item.grade == item.grade && offer_item._level == item._level))
            {
                gameUI.alert(1,"offering_error");
                return;
            }
            else
            {
                if(this.player.inventory[offering[row]].count<=1)
                {
                    gameUI.alert(1,"offering_error");
                    return;
                }
            }
            cnt++;
        }

        if(cnt>=offering_count)
        {
            for(let row in offering)
                this.player_lose_item(offering[row],1,0);
            this.player_get_item(item_no,1,1);
        }
    }
    
    static clear_effect()
    {
        let map = Map.info;
        if(map.type=="field")
        {
            
            if(map.next)
            {
                let next_map = Info.map(map.next);
                if(next_map.open)
                {
                    gameUI.alert(4,Info.vText(Info.lang("map_open"),{name:next_map.name}));
                    Camera.set_target(this.gate[1]);
                    this.gate[1].gate_open();
                    new WG.Timer({
                        duration: 3000,
                        delay: 0,
                        onStart: null,
                        onProgress: null,
                        onComplete: ()=>{
                            Camera.set_target(this.player);
                        }
                    });
                }
            }
        }
    }
    static clear_map()
    {
        let map = Map.info;
        this.boss=null;
        if(map.type=="field")
        {
            
            gameUI.boss_icon.visible = false;
            gameUI.boss_text.visible = false;
            
            gameManager.player.progress[map.no].clear=1;
            
            
            if(map.next)
            {
                let map_info = Info.map(map.next);
                if(map_info.open)
                {
                    gameUI.next_map_button.visible = true;
                    if(typeof this.player.progress[map.next] == "undefined")
                    {
                        if(this.player==gameUI.target)
                            gameUI.move.mapList[map.next].button.alpha=1;
                        
                        
                        if(gameUI.move.groupList[map_info.group])
                            if(!gameUI.move.groupList[map_info.group].open.visible)
                                gameUI.move.groupList[map_info.group].open.visible=true;
                        
                        this.player.progress[map.next] = {
                            boss:0,
                            clear:0
                        };
                        Option.set_reach(map.next,0);
    
                    }
                       
                }
                //Data.saveHero(this.player,["progress"],true);
            }
            
        }
        else if(map.sub_type=="chaos")
        {//카오스 던전 클리어시
            gameUI.chaos_result_popup("victory");
        }
        else if(map.sub_type=="dayweek")
        {//요일던전 던전 클리어시
            gameUI.dayweek_result_popup("defeat", "suppressor_destroy");
            //gameUI.dayweek_result_popup("victory");
        }
        
    }

    static boss_appear()
    {
        if(this.boss==null)
        {
            let mon_list = Info.map(gameUI.nowMap()).boss;
            if(Map.info.sub_type=="dayweek")
            {
                mon_list = [
                    {no:10000+Calc.getRandomInt(1,Math.floor((this.player.level/500+0.01)*100)),scale:2,rate:1000,level:this.player.level}
                ];
            }
            let rate_max = 0 ;
            for (let mx = 0; mx < mon_list.length; mx++) 
                rate_max += mon_list[mx].rate;
            let mon_no = 0;
            let mon_rate = Math.floor(Math.random() * rate_max)+1;
            let acc_rate = 0;
            let mon_info = null;
            for (let mx = 0; mx < mon_list.length; mx++) {
                acc_rate += mon_list[mx].rate;
                if(mon_rate<=acc_rate)
                {
                    mon_no = mon_list[mx].no;
                    mon_info = Info.clone(Info.monster(mon_no));
                    if(mon_list[mx].level) mon_info.level = mon_list[mx].level;
                    if(mon_list[mx].scale) mon_info.img_scale = mon_list[mx].scale;
                    break;
                }
            }

            if(mon_info)
            {
                this.player.progress[this.player.map].boss = 1;

                this.boss=new Monster(this.rootCont, Math.floor(Math.random() * 2800)-1400, Math.floor(Math.random() * 2800)-1400,gameUI.nowMap(),mon_info);
                this.boss.recog=9999;
                this.boss.visibility=9999;
                this.boss.disposition=1;
                this.monster_list.push(this.boss);
            }

            Camera.set_target(this.boss);
            effectManager.playEffect("skill_98",this.boss.cont,1,1,false,false);
            soundManager.playSound("boss");
            new WG.Timer({
                duration: 3000,
                delay: 0,
                onStart: null,
                onProgress: null,
                onComplete: ()=>{
                    Camera.set_target(this.player);
                }
            });
            
            gameUI.create_boss_gage();
        }
    }
    static go_race(lap)
    {
        if(Map.info.sub_type=="race")
        {
            gameUI.dungeon_counter.text = Info.lang("race_rank")+"\n";
            this.race_rank = [];
            new WG.Timer({
                duration: 500,
                delay: 0,
                onStart: ()=>{
                    gameManager.npc_list[6].attack_animation(1000);
                },
                onComplete: ()=>{
                    soundManager.playSound("gun")
                    for(let x=0;x<6;x++) {
                        gameManager.npc_list[x].race(lap[x]);
                    }
                }
            });
            
        }
    }
    static race_goal(no)
    {
        this.race_rank.push(no);
        //console.log(this.race_rank.length);
        gameUI.dungeon_counter.text += this.race_rank.length+". "+this.npc_list[no].name+"\n";
        if(this.race_rank.length==1)
        {
            //console.log(this.npc_list[no]);
            effectManager.playEffect("firework",this.npc_list[no].cont);
        }
    }
    static map_change(map=gameUI.nowMap(),opt={},callback=null)
    {
        
        let mapinfo = Info.map(map);
        let name = Info.lang(mapinfo.name);
        if(mapinfo.sub_type == "chaos") name = Info.lang("chaos");
        switch(Map.info.sub_type)
        {
            case 'chaos':
            case 'cow':
            case 'dayweek':
            case 'challenge':
            case 'pvp':
                gameUI.confirm(2,Info.vText(Info.lang("map_change_confirm"),{name:name}),"move",()=>{
                    this.map_change_(map,opt,callback);
                });
            break;
            case 'event1':
                if(gameUI.target.auto) gameUI.auto_button.event();
                //gameUI.target.auto=0;
                if(gameUI.target.attack) gameUI.target.set_attack();
                //gameUI.target.attack=0;
                gameUI.target.set_target(null);
                if(this.player.ox) this.player.x = this.player.ox;
                if(this.player.oy) this.player.y = this.player.oy;
                gameUI.target = this.hero[0];
                this.player = this.hero[0];
                Camera.set_target(gameUI.target);
                gameUI.refresh_skill();
                gameUI.char_skill_set();
                gameUI.refresh_skill_slot();
                gameUI.rewrite_UI(["HPMP", "status"]);

                
            default:
                this.map_change_(map,opt,callback);
        }
    }
    static map_change_(map=gameUI.nowMap(),opt={},callback=null)
    {
        let pass = true;

        let mapinfo = Info.map(map);
        
        switch(mapinfo.sub_type)
        {
            case 'chaos':
            case 'cow':
            case 'dayweek':
            case 'challenge':
            case 'pvp':
                if (this.player.death||this.player.hp<=0) this.player.rebirth();
                if(!opt.init)
                {
                    pass = false;

                    if (this.player.daily_wealth[mapinfo.sub_type] > 0) {
                        this.player.daily_wealth[mapinfo.sub_type] -= 1;
                        //Data.saveHero(this.player, ["daily_wealth"]);
                        pass = true;
                    } else if (this.player.wealth[mapinfo.sub_type] > 0) {
                        this.player.wealth[mapinfo.sub_type] -= 1;
                        //Data.saveHero(this.player, ["wealth"]);
                        pass = true;
                    }
                    if (pass) {
                        network.log(mapinfo.sub_type,"start",{value:option.get_cow_level(),data:null});
                        gameUI.dungeon_start_time = 0;
                        option.set_dungeon_start_time(0);
                        if (Map.info.type != "dungeon")
                            this.player.beforeMap = Map.info.no;
    
                    } else {
                        gameUI.alert(1, Info.lang("not_enough_"+mapinfo.sub_type),{deny:true});
                    }
                }
            break;
            default:
        }
        
        if(callback) callback();
        if(pass)
        {
            gameUI.load(true, () => {
                if(this.boss)
                {
                    this.boss.onDestroy();
                    this.boss=null;
                }
                
                gameUI.bet_button.visible=false;
                this.clear();
                gameUI.clear();
                gameUI.setMap(map);
                let monsterMax = mapinfo.monster_max||this.monster_max;
                Camera.set_target(this.player);
                soundManager.playBGM(mapinfo.bgm);
                
                if(mapinfo.sub_type=="chaos")
                {
                    monsterMax = mapinfo.reach;
                    option.set_reach(map,0);
                    this.player.prog_quest("enter_chaos");
                }
                else if(mapinfo.sub_type=="cow")
                {
                    option.set_reach(map,0);
                    this.player.prog_quest("enter_cow");
                }
                else if(mapinfo.sub_type=="race")
                {
                    Camera.set_target(null);
                    Camera.zoom=1;
                    gameUI.bet_button.visible=true;
                    
                    let img = ["char24","char51","char17","char46","char15","char50"];
                    for(let x=0;x<6;x++)
                    {//레이서 스폰
                        this.npc_list.push(new Racer(this.rootCont,map,x,-240+(x*96),-360,Info.lang("racer"+(x+1)),img[x]));
                    }
                }
                else if(mapinfo.sub_type=="pvp")
                {
                    if(opt.hero_data)
                    {
                        this.player.hp=this.player.get_variable("MAXHP");
                        Camera.set_target(null);
                        Camera.x=0;
                        Camera.y=0;
                        Camera.update();
                        Map.update();
                        Camera.set_target(this.player);
                        this.pause=true;
                        //opt.hero_data.map=map;
                        let enemy = new Hero(this.rootCont, 200, 0,opt.hero_data);
                        enemy.map=map;
                        enemy.enemy=this.hero;
                        enemy.set_attack(1);
                        enemy.auto=1;
                        enemy.auto_skill=[true,true,true,true];
                        this.monster_list.push(enemy);
        
                        this.player.update();
                        enemy.update();
        
                        ActionManager.countDown(3,Info.lang("fight_start"),()=>{
                            this.pause=false;
                        });
                    }
                    else
                    {
                        
                        this.player.hp=0;
                        //gameUI.pvp_result_popup();
        
        
                        //this.map_change(1);
                    }
                } 
                else if(mapinfo.sub_type=="challenge")
                {
                    let mon_info = Info.clone(Info.monster(120001));
                    
                    this.player.hp=this.player.get_variable("MAXHP");
        
                    
                    this.player.prog_quest("enter_challenge");
        
                    Camera.set_target(null);
                    Camera.x=0;
                    Camera.y=0;
                    Camera.update();
                    Map.update();
                    Camera.set_target(this.player);this.pause=true;
        
                    let enemy = new Monster(this.rootCont, 200, 0,gameUI.nowMap(),mon_info);
        
                    enemy.enemy=this.hero;
                    enemy.set_attack(1);
        
                    
                    this.monster_list.push(enemy);
                    
                    enemy.update();
                    this.player.update();
                    ActionManager.countDown(3,Info.lang("fight_start"),()=>{
                        this.pause=false;
                    });
                    
                } 
                else if(mapinfo.sub_type=="dayweek")
                {
                    option.set_reach(map,0);
                    this.player.prog_quest("enter_dayweek");
                }
                else if(mapinfo.sub_type=="event1")
                {
                    gameUI.confirm(1,"tombs_guide","confirm",null,null,22,true);
                    let skill_list = [[109,101,103,110],[201,202,208,207],[303,301,309,308],[407,401,406,405],[503,505,508,510],[604,605,606,608]];
                    let item_list = [[20,10020,100820],[220,20020,100720],[420,20420,100420],[720,20220,100620],[120,10120,100520],[1120,20320,100320]];
                    let pos_list = [[-576,-48],[-384,-48],[-576,48],[-384,48],[-576,144],[-384,144]];
                    let stat_list = [
                        {str:100,hea:1,dex:1,int:1,wil:300,luc:1},
                        {str:200,hea:1,dex:1,int:1,wil:300,luc:1},
                        {str:1,hea:1,dex:1,int:200,wil:300,luc:1},
                        {str:1,hea:1,dex:1,int:1,wil:300,luc:1},
                        {str:1,hea:1,dex:1,int:1,wil:1,luc:1},
                        {str:1,hea:1,dex:1,int:1,wil:1,luc:1}
                    ]
                    for(let x=0;x<pos_list.length;x++)
                    {
                        let hero_data = {};
                        hero_data.map = mapinfo.no;
                        hero_data.playable = false;
                        hero_data.event = "experience";
                        hero_data.exp = Info.get_exp(150);
                        hero_data.name = Info.lang("experience"+(x+1)+"_name");
                        hero_data.skill = [];
                        hero_data.skill_list = {};
                        for(let no in skill_list[x])
                        {
                            hero_data.skill.push({no:skill_list[x][no],level:10,useTime:0,coolTime:0});
                            hero_data.skill_list[skill_list[x][no]] = {no:skill_list[x][no],level:10};
                        }
                        let hero = this.new_hero(0,0,hero_data);
                        //hero.stat.wil=300;
                        for(let row in stat_list[x]) hero.stat[row] = stat_list[x][row];
                        hero.add_item(item_list[x][0],1);
                        hero.set_weapon(item_list[x][0]);
                        hero.add_item(item_list[x][1],1);
                        hero.set_auxiliary(item_list[x][1]);
                        hero.add_item(item_list[x][2],1);
                        hero.set_cloth(item_list[x][2]);
                        hero.x=pos_list[x][0];
                        hero.y=pos_list[x][1];
                        hero.ox=hero.x;
                        hero.oy=hero.y;
                        gameUI.on_exclamation(hero.cont,0.1);
                    }
                    
                }
                for(let row in mapinfo.npc)
                {//엔피씨 스폰
                    if(!mapinfo.npc[row].close){
                        let pos = mapinfo.npc[row].pos;
                        let img = mapinfo.npc[row].img;
                        let name = mapinfo.npc[row].name;
                        let type = mapinfo.npc[row].type;
                        let dir = mapinfo.npc[row].dir||1;
                        let img_tint = mapinfo.npc[row].img_tint||0xffffff;
                        let bottom_name = mapinfo.npc[row].bottom_name||false;
                        this.npc_list.push(new Npc(this.rootCont, pos.x,pos.y,gameUI.nowMap(),type,{img:img,name:name,dir:dir,bottom_name:bottom_name,img_tint:img_tint}));
                    }
                    
                }
        
                //게이트
                if(mapinfo.type == "field")
                {
                    this.gate.push(new Gate(this.rootCont,0,mapinfo.limit.y[0]+10,{value:mapinfo.previous,on:true,back:true}));
                    let next_gate_on=false;
                    if(this.player.progress[mapinfo.next]) next_gate_on=true;
                    this.gate.push(new Gate(this.rootCont,0,mapinfo.limit.y[1]-10,{value:mapinfo.next,on:next_gate_on}));
                
                    if(this.player.best < map)
                    {
                        this.player.best = map;
                        //Data.saveHero(this.player,["best"]);
                    }
        
                    //보스즉시소환
                    if(this.player.buff.bosspass)
                    {
                        let map = Info.map(Map.getMap());
                        if(!this.player.progress[map.no].clear)
                            Option.set_reach(map.no,map.reach);
                    }
                }
                else if(mapinfo.type=="town")
                {
                    if(map==1)
                    {
                        if(this.player.guide[0]<3&&this.player.guide[0]>0)
                        {
                            this.gate.push(new Gate(this.rootCont,0,mapinfo.limit.y[1],{value:101,on:false}));
        
                        }
                        else
                        {
                            this.gate.push(new Gate(this.rootCont,0,mapinfo.limit.y[1],{value:101,on:true}));
                        }
                    }
                }
        
                let mon_list = Info.map(gameUI.nowMap()).monster;
        
                if(Map.info.sub_type=="dayweek")
                {
                    //{"no":5,"rate":1000},{"no":4,"rate":600},{"no":3,"rate":300}
                    mon_list = [
                        {no:Calc.getRandomInt(1,Math.floor((this.player.level/500+0.01)*100)),rate:1000,level:this.player.level},
                        {no:Calc.getRandomInt(1,Math.floor((this.player.level/500+0.01)*100)),rate:600,level:this.player.level+1},
                        {no:Calc.getRandomInt(1,Math.floor((this.player.level/500+0.01)*100)),rate:300,level:this.player.level+2}
                    ];
        
                    //억제기보스화
                    for(let x=0;x<this.npc_list.length;x++)
                    {
                        if(this.npc_list[x].sub_type=="suppressor")
                        {
                            this.boss = this.npc_list[x];
                            break;
                        }
                    }
                    gameUI.create_boss_gage();
                }
                let rate_max = 0;
                for (let mx = 0; mx < mon_list.length; mx++) 
                    rate_max += mon_list[mx].rate;

                let ma1 = [-600,-600];
                let ma2 = [600,600];
                if(mapinfo.monster_area)
                {
                    ma1[0] = mapinfo.monster_area.x[0];
                    ma1[1] = mapinfo.monster_area.y[0];
                    ma2[0] = mapinfo.monster_area.x[1];
                    ma2[1] = mapinfo.monster_area.y[1];
                }

                for(let x=0;x<monsterMax;x++)
                {//몬스터 스폰
                    //console.log(this.monster_list.length);
                    //if(this.monster_list.length<this.monster_max)
                    //{
                        
                        let mon_no = 0;
                        let mon_rate = Math.floor(Math.random() * rate_max)+1;
                        let acc_rate = 0;
                        let mon_info = null;
                        for (let mx = 0; mx < mon_list.length; mx++) {
                            acc_rate += mon_list[mx].rate;
                            if(mon_rate<=acc_rate)
                            {
                                mon_no = mon_list[mx].no;
                                mon_info = Info.clone(Info.monster(mon_no));
                                if(mon_list[mx].level) mon_info.level = mon_list[mx].level;
                                if(mon_list[mx].scale) mon_info.img_scale = mon_list[mx].scale;
                                if(mon_list[mx].elite) mon_info.elite = mon_list[mx].elite;
                                break;
                            }
                        }
        
                        if(mon_info)
                        {
                            if(Map.info.sub_type=="cow")
                                mon_info.level = option.get_cow_level()*5-2;
                            //console.log(mon_info);
                            let monster = new Monster(this.rootCont, Math.floor(Math.random() * (ma2[0] - ma1[0]))+ma1[0], Math.floor(Math.random() * (ma2[1] - ma1[1]))+ma1[1],gameUI.nowMap(),mon_info)
                            this.monster_list.push(monster);
        
                            if(Map.info.sub_type=="dayweek") {
                                monster.target=this.boss;
                                monster.recog=9999;
                                monster.visibility=9999;
                                monster.disposition=1;
                            }
                        }
                        //this.hero.push(new Hero(this.rootCont, 0, 0,userData.hero()));
                    //}
                }
                gameUI.load(false);
            });
        }

        
        
    }

    static hero_get_item(no,item_no,count=1)
    {
        this.hero[no].add_item(item_no,count);
        if(this.hero[no]==gameUI.target) //아이템을 얻은 히어로가 나일 경우
        {
            gameUI.refresh_inventory();
        }
    }

    static player_get_wealth(type,count,alert=true,ref=true,save=true){

        this.player.get_wealth(type, count, save);

        if(alert){
            if(type.substr(0,4)=='ugem')
            {
                gameUI.alert(1, Info.vText(Info.lang("get_"+type.substr(0,4)), {
                    count: count,
                    grade:Calc.NumberFormat(parseInt(type.substr(-1)))
                }));
            }
            else{
                gameUI.alert(1, Info.vText(Info.lang("get_"+type), {
                    count: Calc.NumberFormat(count)
                }));
            }
            
        }
        
    }
    static player_get_item(item_no,count=1,alert=1,ref=1,bitic=true)
    {
        if(alert) 
        {
            gameUI.alert(3,item_no,{count:count});
            soundManager.playSound("drop_item_get");
        }
        this.player.add_item(item_no,count);
        //this.player.inventory[item_no].new=1;
        
        let item = Info.item(item_no);
        gameUI.on_new('inven');
        gameUI.on_new(item.type);
        gameUI.bottomWindow["inven"].sub_type.on_new(item.sub_type);

        if(item.grade>=5)
        {
            network.log("item","get",{value:item.no,data:null});
            if(item.grade>=6&&bitic)
            {
                network.bitic({type:2,item_no:item.no});
            }
        }

        if(ref) gameUI.refresh_inventory(true,false,false,false);
    }
    static player_lose_item(item_no,count=1,ref=1)
    {
        this.player.del_item(item_no,count);
        if(ref) gameUI.refresh_inventory();
        
    }
    static hero_lose_item(no,item_no,count=1)
    {
        this.hero[no].del_item(item_no,count);
        if(this.hero[no]==gameUI.target) 
        {
            gameUI.refresh_inventory();
        }
    }

    static new_obj(x,y,type,map,opt={})
    {
        let newObj = new Obj(this.rootCont,x,y,type,map,opt);
        this.obj_list.push(newObj);
        return newObj;
    }

    static new_hero(x,y,hero_data)
    {
        let newHero = new Hero(this.rootCont, x, y,hero_data);
        this.hero.push(newHero);
        return newHero;
        //this.monster_list.push(new Monster(this.rootCont, Math.floor(Math.random() * 1200)-600, Math.floor(Math.random() * 1200)-600,gameUI.nowMap(),Info.monster(9998)));

        //this.hero.push(new Hero(this.rootCont, 0, 0,userData.hero()));
    }

    static new_summon(x, y,summon,level,int=1)
    {
        /* constructor(cont,x,y,map,action,opt={}) {
        super(cont,x,y,"npc",opt.move_speed||60,map,opt); */
        let sData = Info.clone(summon);
        let sLevel = Math.floor(Math.floor(int/2) * level/20);
        if(sLevel<1) sLevel=1;
        for(let row in sData.stat)
        {
            sData.stat[row] = sData.stat[row][0] + sData.stat[row][1]*(sLevel);
        }
        sData.level = level;
        sData.summon=1;
        //console.log(sData);
        let newHero = new Npc(this.rootCont, x, y,gameUI.nowMap(),null,sData);
        
        return newHero;
    }
    static new_summon_monster(x, y,summon,level)
    {
        /* constructor(cont,x,y,map,action,opt={}) {
        super(cont,x,y,"npc",opt.move_speed||60,map,opt); */
        let sData = Info.clone(summon);
        sData.level = level;
        sData.summon=1;
        //console.log(sData);
        let newHero = new Monster(this.rootCont, x, y,gameUI.nowMap(),sData);
        
        return newHero;
    }
    static monster_appear(mon_no,x,y)
    {
        this.monster_list.push(new Monster(this.rootCont, x, y,gameUI.nowMap(),Info.clone(Info.monster(mon_no))));
    }

    static set_hero_target_auto(jTarget,targets=this.monster_list,forced=false) {
        let minLength = 999999999;
        let target = -1;
        
        for (let mx = 0; mx < targets.length; mx++) {
            if(targets[mx].hp>0)
            {
                // let minx = targets[mx].x - jTarget.x;
                // let miny = targets[mx].y - jTarget.y;
                // let length = Calc.getLength({
                //     x: minx,
                //     y: miny
                // });
                let length = Calc.getDistance(jTarget,targets[mx]);

                if(targets[mx].target==jTarget)
                    length -= targets[mx].get_variable("range");
                //length -= jTarget.get_variable("range");
                if(length<0) length=0;
                if (minLength > length) {
                    minLength = length;
                    target = mx;
                }
            }
            
        }

        if (target != -1) {
            if(jTarget.target)
            {
                let length = Calc.getDistance(jTarget,jTarget.target);
                length -= jTarget.target.get_variable("range");
                //length -= jTarget.get_variable("range");
                if(length<0) length=0;
                if(minLength>=length) return;
                let ct = jTarget.target.hp/jTarget.target.get_variable("MAXHP");
                let nt = targets[target].hp/targets[target].get_variable("MAXHP");
                if(nt>ct) return;
                if(jTarget.forced_target&&!forced) return;
            }
            jTarget.set_target(targets[target]);
        }
    }

}
export default GameManager;