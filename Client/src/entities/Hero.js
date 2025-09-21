'use strict';
import actionManager from './actionManager';
import effectManager from './effectManager';
import soundManager from './soundManager';
import Calc from './calc';
import Info from './info';
import Network from './network';
import Option from './option';
import Char from './char';
import Map from './map';
import gameUI from './gameUI';
import Data from './data';
import Pet from './pet';
import gameManager from './gameManager';
class Hero extends Char{
    constructor(cont,x,y,opt={}) {
        super(cont,x,y,'hero',180,opt.map||1,opt);
        this.body_type='idle';

        this.playable = true;
        if(opt.playable == false) this.playable = false;
        
        //console.log(opt.guide);
        try{
            this.guide = JSON.parse(opt.guide||'[1]');
            this.buff = JSON.parse(opt.buff||'{}');
            this.daily_shop = JSON.parse(opt.daily_shop||'{}');
            this.pass = JSON.parse(opt.pass||'{"buy":{},"growth_pass":{"fre":{},"pre":{}},"growth_pass_01":{"fre":{},"pre":{}},"growth_pass_02":{"fre":{},"pre":{}},"growth_pass_03":{"fre":{},"pre":{}},"daily_pass":{"fre":{},"pre":{}},"event_pass":{"fre":{},"pre":{}},"daily":{"day":0},"event":{"day":0,"no":0}}');
            this.buy = JSON.parse(opt.buy||'{}');
            this.title = JSON.parse(opt.title||'{"inuse":0}');
            this.monster_index = JSON.parse(opt.monster_index||'{}');
        }
        catch{
            this.guide = opt.guide||[1];
            this.buff = opt.buff||{};
            this.daily_shop = opt.daily_shop||{};
            this.pass = opt.pass||{buy:{},growth_pass:{fre:{},pre:{}},growth_pass_01:{fre:{},pre:{}},growth_pass_02:{fre:{},pre:{}},growth_pass_03:{fre:{},pre:{}},daily_pass:{fre:{},pre:{}},event_pass:{fre:{},pre:{}},daily:{day:0},event:{day:0,no:0}};
            this.buy = opt.buy||{};
            this.title = opt.title||{inuse:0};
            this.monster_index = opt.monster_index||{};
        }
        
        if(!this.pass.growth_pass_01) this.pass.growth_pass_01 = {fre:{},pre:{}};
        if(!this.pass.growth_pass_02) this.pass.growth_pass_02 = {fre:{},pre:{}};
        if(!this.pass.growth_pass_03) this.pass.growth_pass_03 = {fre:{},pre:{}};
        if(!this.pass.growth_pass_04) this.pass.growth_pass_04 = {fre:{},pre:{}};

        if(!this.daily_shop.term) this.daily_shop.term = {};
        if(!this.daily_shop.hero) this.daily_shop.hero = {};
        if(!this.daily_shop.user) this.daily_shop.user = {};
        if(!this.daily_shop.daily) this.daily_shop.daily = {};
        if(!this.daily_shop.weekly) this.daily_shop.weekly = {};
        if(!this.daily_shop.monthly) this.daily_shop.monthly = {};
        
        let look = opt.look || {};
        this.look = {};
        this.look.race = look.race || "human";
        this.look.tone = look.tone || 1;
        this.look.face = look.face || 1;
        this.look.hair = look.hair || {no:0,color:"black",facial:0};

        this.name = opt.name || "";

        let wealth = opt.wealth || 0;
        if(wealth)
        {
            this.wealth=wealth;
        }
        else
        {
            this.wealth = {};
            this.wealth.gold = 0;
            this.wealth.gem = 0;
            this.wealth.chaos = 0;
            this.wealth.exchange = 0;
            this.wealth.cow = 0;
            this.wealth.pvp = 0;
            this.wealth.acc_fix = 0;
            this.wealth.inven = 100;
            this.wealth.mileage = 0;
            this.wealth.race = 0;
            this.wealth.ticket_weapon = 0;
            this.wealth.ticket_auxiliary = 0;
            this.wealth.ticket_cloth = 0;
            this.wealth.ticket_accessory = 0;
            this.wealth.weapon_summon_exp = 0;
            this.wealth.auxiliary_summon_exp = 0;
            this.wealth.cloth_summon_exp = 0;
            this.wealth.accessory_summon_exp = 0;
            this.wealth.weapon_summon_rewrad_level = 1;
            this.wealth.auxiliary_summon_rewrad_level = 1;
            this.wealth.cloth_summon_rewrad_level = 1;
            this.wealth.accessory_summon_rewrad_level = 1;
            this.wealth.ugem = {};
            this.wealth.relic = 0;
            this.wealth.decomp = 0;
            this.wealth.ad = {};
        }
        if(!this.wealth.inven) this.wealth.inven=100;
        if(!this.wealth.mileage) this.wealth.mileage=0;
        if(!this.wealth.challenge) this.wealth.challenge=0;
        if(!this.wealth.dayweek) this.wealth.dayweek=0;
        if(!this.wealth.race) this.wealth.race=0;
        if(!this.wealth.exchange) this.wealth.exchange=0;
        if(!this.wealth.decomp) this.wealth.decomp=0;
        if(!this.wealth.ticket_weapon) this.wealth.ticket_weapon = 0;
        if(!this.wealth.ticket_auxiliary) this.wealth.ticket_auxiliary = 0;
        if(!this.wealth.ticket_cloth) this.wealth.ticket_cloth = 0;
        if(!this.wealth.ticket_accessory) this.wealth.ticket_accessory = 0;
        if(!this.wealth.weapon_summon_exp) this.wealth.weapon_summon_exp = 0;
        if(!this.wealth.auxiliary_summon_exp) this.wealth.auxiliary_summon_exp = 0;
        if(!this.wealth.cloth_summon_exp) this.wealth.cloth_summon_exp = 0;
        if(!this.wealth.accessory_summon_exp) this.wealth.accessory_summon_exp = 0;
        if(!this.wealth.weapon_summon_reward_level) this.wealth.weapon_summon_reward_level = 1;
        if(!this.wealth.auxiliary_summon_reward_level) this.wealth.auxiliary_summon_reward_level = 1;
        if(!this.wealth.cloth_summon_reward_level) this.wealth.cloth_summon_reward_level = 1;
        if(!this.wealth.accessory_summon_reward_level) this.wealth.accessory_summon_reward_level = 1;
        //if(!this.monster_index) this.monster_index={};
        

        if(wealth.ugem)
        {
            for(let x=0;x<Info.get_item_max_grade();x++)
                this.wealth.ugem[x+1] = wealth.ugem[x+1] || 0;
        }
        else
        {
            this.wealth.ugem = {};
            for(let x=0;x<Info.get_item_max_grade();x++)
                this.wealth.ugem[x+1] = 0;
        }
        if(wealth.lgem)
        {
            for(let x=0;x<Info.get_item_max_grade();x++)
                this.wealth.lgem[x+1] = wealth.lgem[x+1] || 0;
        }
        else
        {
            this.wealth.lgem = {};
            for(let x=0;x<Info.get_item_max_grade();x++)
                this.wealth.lgem[x+1] = 0;
        }
        if(wealth.ad)
        {
        }
        else
        {
            this.wealth.ad = {};
        }

        if(!this.stat['obl'])
        {
            this.stat['obl'] = {
                str:0,
                hea:0,
                int:0,
                dex:0,
                wil:0,
                luc:0
            };
        }
        else if(this.stat['obl']==1)
        {
            this.stat['obl'] = {
                str:0,
                hea:0,
                int:0,
                dex:0,
                wil:0,
                luc:0
            };
        }
        
        this.best=opt.best || 0;

        let daily_wealth = opt.daily_wealth || {};
        this.daily_wealth = {};
        this.daily_wealth.chaos = daily_wealth.chaos || 0;
        this.daily_wealth.cow = daily_wealth.cow || 0;
        this.daily_wealth.pvp = daily_wealth.pvp || 0;
        this.daily_wealth.day = daily_wealth.day || 0;
        this.daily_wealth.race = daily_wealth.race || 0;
        this.daily_wealth.challenge = daily_wealth.challenge || 0;
        this.daily_wealth.dayweek = daily_wealth.dayweek || 0;
        this.daily_wealth.exchange = daily_wealth.exchange || 0;

        this.pvp_mmr = opt.pvp_mmr||0;

        this.chaos = opt.chaos||0;
        this.chaos_hard = opt.chaos_hard||0;
        
        this.cow_level = opt.cow_level||1;
    
        this.challenge = opt.challenge||0;

        this.birth_time = new Date(opt.birth_time||0);
        this.save_time = new Date(opt.save_time||0);

        this.auto=0;

        this.alter = false;

        this.skill_priority = 0;
        this.enemy = null;//오토일때검사할적들
        this.auto_skill = [true,true,true,true];
        this.skill_slot = 1;

        this.beforeMap = 1;


        this.charm_stat = {};

        
        
        this.pet = null;

        this.shop = opt.shop||{
            list: [],
            time: 0,
            level: 1
        };

        this.auto_drop=false;

        this.login_time = new Date(opt.login_time||Network.date()).realTime();

        this.exp_min_time = Network.date().realTime();
        this.exp_min = 0; 

        this.min_exp = opt.min_exp || 0;
        this.level = Info.get_level(this.exp);

        this.inventory = opt.inventory||{};
        this.passive = opt.passive || {};

        this.body_color='grey';

        this.learnable_passive = opt.learnable_passive || {};

        this.progress=opt.progress||{};
        this.quest = opt.quest||{};

        this.pet_list = opt.pet_list||{};
        if(this.pet_list['equip'])
        {
            this.set_pet(this.pet_list['equip'],false);
        }
        
        this.skill_list = opt.skill_list||{};

        this.bothhands=false;
        this.handry=0;
        this.handly=0;
        
        

        this.right_joint = new WG.Container({ 
            parent: this.bodyCont,
            x:-8,
            y:-6,
            rotation:0,
            zOrder:9
        });

        this.particler = new WG.Particle({
            //parent: this.pCont,
            parent:this.right_joint,
            x: 0,
            y: 0,
            image: "empty_sprite.png",
            options: WG.resource["weapon.json"],
            zOrder:9990
        });
        this.particler.container.visible=false;

        
        this.right_cont = new WG.Container({ 
            parent: this.right_joint,
            x:0,
            y:0,
            rotation:-0.4,
            zOrder:4
        });
        this.right_weapon = new WG.Sprite('empty_sprite.json', {
            parent: this.right_cont,
            scaleMode:Info.pixel(),
            zOrder:2
        });
        
        this.right_hand = new WG.Sprite(this.look.race+'_hand_skintone_'+this.look.tone+'.png', {
            parent: this.right_cont,
            x:0,
            y:0,
            scaleMode:Info.pixel(),
            zOrder:3
        });

        this.body = new WG.Sprite(this.body_color+'_body_'+this.body_type+'.json', {
            parent: this.bodyCont,
            x:0,
            y:-16,
            zOrder:3,
            speed:600,
            scaleMode:Info.pixel()
        });
        this.body_cloth = new WG.Sprite('empty_sprite.json', {
            parent: this.bodyCont,
            x:0,
            y:-6,
            zOrder:3,
            speed:600,
            scaleMode:Info.pixel()
        });

        this.head_cont = new WG.Container({
            parent: this.bodyCont,
            x:0,
            y:-16,
            zOrder:2
        });

        this.head = new WG.Sprite(this.look.race+'_skin'+this.look.tone+'_head_'+this.look.face+'.png', {
            parent: this.head_cont,
            x:0,
            y:0,
            scaleMode:Info.pixel()
        });
        //console.log(this.hair);
        let hair = this.look.race+'_'+this.look.hair.color+'_hair_'+this.look.hair.no+'.png';
        if(this.look.hair.no==0)
            hair = 'empty_sprite.png';
        this.hair = new WG.Sprite(hair, {
            parent: this.head_cont,
            x:0,
            y:0,
            scaleMode:Info.pixel()
        });

        let facial = this.look.race+'_'+this.look.hair.color+'_facial_hair_'+this.look.hair.facial+'.png';
        if(this.look.hair.facial==0)
            facial = 'empty_sprite.png';
        this.facial = new WG.Sprite(facial, {
            parent: this.head_cont,
            x:0,
            y:0,
            scaleMode:Info.pixel()
        });

        this.cloth = new WG.Sprite('empty_sprite.json', {
            parent: this.head_cont,
            x:0,
            y:0,
            scaleMode:Info.pixel()
        });
        
        this.left_joint = new WG.Container({ 
            parent: this.bodyCont,
            x:5,
            y:-6,
            rotation:0,
            zOrder:1
        });

        this.particlel = new WG.Particle({
            //parent: this.pCont,
            parent:this.left_joint,
            x: 0,
            y: 0,
            image: "empty_sprite.png",
            options: WG.resource["weapon.json"],
            zOrder:9990
        });
        this.particlel.container.visible=false;


        this.left_cont = new WG.Container({
            parent: this.left_joint,
            x:0,
            y:0,
            zOrder:1
        });

        this.left_hand = new WG.Sprite(this.look.race+'_hand_skintone_'+this.look.tone+'.png', {
            parent: this.left_cont,
            x:0,
            y:0,
            scaleMode:Info.pixel(),
            zOrder:1
        });

        this.left_weapon = new WG.Sprite('empty_sprite.json', {
            parent: this.left_cont,
            x:0,
            y:0,
            scaleMode:Info.pixel(),
            zOrder:2
        });

        let name_text = 'lv.'+this.level+" "+this.name;
        if(this.name=="") name_text = "";
        this.lvtext = new WG.Text(name_text, {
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

        this.title_text = new WG.Text("", {
            parent: this.cont,
            fontFamily : 'NotoSansKR-Regular',
            fill:0xffffff,
            fontSize: 8,
            x:0,
            y:-this.body.height-22,
            stroke: 0x000000,
            strokeThickness: 1,
            alpha:0.8
        });
        this.set_title();
        

        if(opt.equip)
        {
            this.set_weapon(opt.equip.weapon);
            this.set_auxiliary(opt.equip.auxiliary);
            this.set_cloth(opt.equip.cloth);
            this.set_accessory(opt.equip.accessory);
        }

        this.variable_stat();
        this.maxHP = this.get_variable("MAXHP");
        this.maxMP = this.get_variable("MAXMP");
        this.hp = this.maxHP;
        this.mp = this.maxMP;
        this.death=0;


        this.waitforupdate = 1;
        //console.log(this.particler.container.width);
        //this.particler.container.width = Math.abs(this.particler.container.width) * (this.bodyCont.width/Math.abs(this.bodyCont.width));

        this.calc_charm_stat();
    }
    

    walk_animation()
    {
        if((this.body_type=='walk'||this.body_type=='run')&&this.battle==0)
        {
            let duration=300;
            this.walking=true;
            new WG.Action(this.left_joint, {
                value: "rotation",
                to: 0.5,
                duration: duration,
                delay: 0,
                easing: WG.Easing.easeOutBack,
                onComplete: ()=>{
                }
            });
            new WG.Action(this.left_cont, {
                value: "rotation",
                to: -1,
                duration: duration,
                delay: 0,
                easing: WG.Easing.easeOutBack,
                onComplete: ()=>{
                }
            });
            this.left_walk = new WG.Action(this.left_joint, {
                value: "x",
                to: -10,
                duration: duration,
                delay: 0,
                easing: WG.Easing.easeOutBack,
                onComplete: ()=>{
                    new WG.Action(this.left_cont, {
                        value: "rotation",
                        to: 0.5,
                        duration: duration,
                        delay: 0,
                        easing: WG.Easing.easeOutBack,
                        onComplete: ()=>{
                        }
                    });
                    new WG.Action(this.left_joint, {
                        value: "rotation",
                        to: 0,
                        duration: duration,
                        delay: 0,
                        easing: WG.Easing.easeOutBack,
                        onComplete: ()=>{
                        }
                    });
                    this.left_walk = new WG.Action(this.left_joint, {
                        value: "x",
                        to: 5,
                        duration: duration,
                        delay: 0,
                        easing: WG.Easing.easeOutBack,
                        onComplete: ()=>{
                            
                        }
                    });
                }
            });
            new WG.Action(this.right_joint, {
                value: "rotation",
                to: -0.5,
                duration: duration,
                delay: 0,
                easing: WG.Easing.easeOutBack,
                onComplete: ()=>{
                }
            });
            this.right_walk = new WG.Action(this.right_joint, {
                value: "x",
                to: 10,
                duration: duration,
                delay: 0,
                easing: WG.Easing.easeOutBack,
                onComplete: ()=>{
                    new WG.Action(this.right_joint, {
                        value: "rotation",
                        to: 0,
                        duration: duration,
                        delay: 0,
                        easing: WG.Easing.easeOutBack,
                        onComplete: ()=>{
                        }
                    });
                    this.right_walk = new WG.Action(this.right_joint, {
                        value: "x",
                        to: -8,
                        duration: duration,
                        delay: 0,
                        easing: WG.Easing.easeOutBack,
                        onComplete: ()=>{
                           this.walking=false;
                        }
                    });
                }
            });
        }
        
    }

    add_title(no,save=true)
    {
        let title_list = Info.title_list();
        if(title_list[no])
        {
            this.title[no]=1;
            if(this==gameUI.target)
            {
                //if(save) //Data.saveHero(this,['title'],true);
                gameUI.alert(1,Info.vText(Info.lang("gettitle"),{title:Info.lang(title_list[no].name)}));
                gameUI.rewrite_UI(["HPMP", "status"]);
            }
        }
    }
    set_title(no=null)
    {
        if(no)
        {
            if(this.title[no])
                this.title.inuse=no;
        } 
        else if(no==0) this.title.inuse=0;
        
        let title = Info.title(this.title.inuse);
        let text = Info.lang(title.name);
        this.title_text.text=text;
        this.title_text.fill=title.color;
        this.title_text.stroke=title.stroke;
        if(this==gameUI.target)
        {
            gameUI.title.button_text.text=text;
            gameUI.title.button_text.fill=title.color;
            gameUI.title.button_text.stroke=title.stroke;
        }
    }

    // product_buy(product)
    // {
    //     let package_product = Info.package_list()[product];
    //     if(package_product.daily)
    //     {
    //         if(!this.daily_shop[product]) this.daily_shop[product]=1;
    //         else this.daily_shop[product]++;
    //         //Data.saveHero(this,["daily_shop"]);
    //     }
    //     else 
    //     {
    //         if(!this.buy[product]) this.buy[product]=1;
    //         else this.buy[product]++;
    //         //Data.saveHero(this,["buy"]);
    //     }
    // }

    get_community_data()
    {
        let data = {
            look:this.look,
            equip:this.equip,
            name:this.name,
            exp:this.exp,
            mDir:this.mDir,
            tDir:this.tDir,
            map:this.map,
            title:this.title,
            pet:this.pet_list['equip']||0,
            pos:{x:this.x,y:this.y}
        };
        return data;
    }
    
    reset_daily_wealth(callback)
    {
        Network.get_server_time((stime)=>{
            let today = Calc.getToday(stime);
            if(this.daily_wealth.day < today)
            {
                this.daily_wealth.chaos = 2;
                this.daily_wealth.cow = 2;
                this.daily_wealth.pvp = 5;
                this.daily_wealth.challenge = 2;
                this.daily_wealth.race = 2;
                this.daily_wealth.dayweek = 2;
                this.daily_wealth.exchange = 2;
                this.daily_wealth.day = today;
                //Data.saveHero(this,["daily_wealth"]);
            }

            if(callback) callback();
        });
        
    }
    reset_daily_pass(callback)
    {
        Network.get_server_time((stime)=>{

            let today = Calc.getToday(stime);

            if(this.pass.daily.day < today)
            {
                this.pass.daily.daily_pass = 0;
                this.pass.daily_pass = {fre:{},pre:{}};
                this.pass.daily.day = today;
                
                //Data.saveHero(this,["pass"]);
                ////Data.saveHero(this,["daily_wealth"]);
            }


            if(callback) callback();
        });
    }
    reset_daily_shop(callback)
    {
        Network.get_server_time((stime)=>{

            let ts = stime;
            let today = Calc.getToday(ts);
            let thisweek = Calc.getThisweek(ts);
            let thismonth = Calc.getThismonth(ts);
    
            if(!this.daily_shop.day) this.daily_shop.day=0;
            if(!this.daily_shop.week) this.daily_shop.week=0;
            if(!this.daily_shop.month) this.daily_shop.month=0;
    
            let save = false;
            if(this.daily_shop.day < today)
            {
                let term = today - this.daily_shop.day;
                console.log("term : "+term);
                if(!this.daily_shop.term) this.daily_shop.term = {};
                for(let row in this.daily_shop.term){
                    let count = 0;
                    if(this.daily_shop.term[row]<=term) 
                        count = this.daily_shop.term[row];
                    else
                        count = term;
                    console.log(row,count);
                    Network.report_term(row,count);
                    this.daily_shop.term[row] -= count;
                }
                this.daily_shop.daily={};
                this.daily_shop.day = today;
                save=true;
            }
            if(this.daily_shop.week < thisweek)
            {
                this.daily_shop.weekly={};
                this.daily_shop.week = thisweek;
                save=true;
            }
            if(this.daily_shop.month < thismonth)
            {
                this.daily_shop.monthly={};
                this.daily_shop.month = thismonth;
                save=true;
            }
            
            if(callback) callback();
            //if(save) //Data.saveHero(this,["daily_shop"]);
        });
        
    }
    set_look(all=null)
    {
        if(all)
        {
            this.look=all;
        }

        this.reset_look();
    }
    reset_look()
    {
        this.left_hand.texture = this.look.race+'_hand_skintone_'+this.look.tone+'.png';

        this.head.texture = this.look.race+'_skin'+this.look.tone+'_head_'+this.look.face+'.png';
        
        //let hair = this.look.race+'_'+this.look.hair.color+'_hair_'+this.look.hair.no+'.png';
        let hair = 'human_'+this.look.hair.color+'_hair_'+this.look.hair.no+'.png';
        if(this.look.hair.no==0)
            hair = 'empty_sprite.png';
        this.hair.texture = hair;

        let facial = this.look.race+'_'+this.look.hair.color+'_facial_hair_'+this.look.hair.facial+'.png';
        if(this.look.hair.facial==0)
            facial = 'empty_sprite.png';
        this.facial.texture = facial;

        this.right_hand.texture = this.look.race+'_hand_skintone_'+this.look.tone+'.png';
    }
    get_hero_data()
    {
        let hero_data={
            wealth:this.wealth,
            look:this.look,
            stat:this.stat,
            inventory:this.inventory,
            equip:this.equip,
            passive:this.passive,
            progress:this.progress,
            skill:this.skill,
            skill_list:this.skill_list,
            map:this.map,
            exp:this.exp
        };
        return Info.clone(hero_data);
    }
    total_stat()
    {
        let total_stat = this.stat.str+this.stat.hea+this.stat.int+this.stat.dex+this.stat.wil+this.stat.luc;
        return total_stat;
    }
    remain_stat_point()
    {
        let total_stat = this.stat.str+this.stat.hea+this.stat.int+this.stat.dex+this.stat.wil+this.stat.luc;
        return (this.level*6+6)-total_stat;
    }
    add_stat(type,value=1)
    {
        let remain = this.remain_stat_point();
        //console.log(type, value, remain);
        if(remain>=value)
        {//사용가능포인트가 있을 경우
            this.stat[type]+=value;
            ////Data.saveHero(this,["stat"]);
        }
        else if(remain>0)
        {
            this.stat[type]+=remain;
            ////Data.saveHero(this,["stat"]);
        }
    }
    add_pet(pet_no)
    {
        if(!this.pet_list[pet_no])
        {
            let pet = Info.pet(pet_no);
            if(pet)
            {
                gameUI.alert(0,Info.vText(Info.lang("get_pet"),{name:Info.lang(pet.name),grade:pet.grade}));
                this.pet_list[pet_no]={
                    no:pet_no,
                    exp:0
                };
                //Data.saveHero(this,["pet_list"],true);
                gameUI.remake_pet();
            }
            else
                gameUI.alert(1,"nopet");
        }
    }
    del_pet(pet_no)
    {
        if(this.pet_list[pet_no])
        {
            if(this.pet)
            {
                if(this.pet.info.no == pet_no)
                {
                    this.pet.destroy();
                    this.pet=null;
                    delete this.pet_list['equip'];
                }
            }
            delete this.pet_list[pet_no];
            //Data.saveHero(this,["pet_list"]);
            gameUI.remake_pet();
            gameUI.rewrite_UI(["HPMP","status"]);
        }
    }
    set_pet(pet_no,save=true)
    {//여기서 소유 등 체크
        if(this.pet) {
            if(this.pet.info.no == pet_no) return;
            this.pet.destroy();
            this.pet=null;
            delete this.pet_list['equip'];
        }
        if(this.pet_list[pet_no]||this.community)
        {//보유중이어야함
            this.pet = new Pet(this.pCont,this,this.x,this.y,pet_no);
            this.pet_list['equip']=pet_no;
            
            if(this == gameUI.target)
            {
                let info = Info.pet(pet_no);
                gameUI.pet.nowicon.texture = info.img+"_idle.json";
                if(save) {
                    soundManager.playSound("pet_select")
                    //Data.saveHero(this,["pet_list"]);
                }
            }
        }
        gameUI.refresh_pet();
    }
    apply_buff(type,v)
    {
        if(this.buff)
        {
            switch(type)
            {
                case 'attackSpeed':
                    for(let row in this.buff)
                    {
                        switch(row)
                        {
                            case 'novice':
                                v = (v*1.5);
                                break;
                            case 'speed':
                                v = (v*1.5);
                                break;
                        }
                    }
                    break;
                case 'moveSpeed':
                    for(let row in this.buff)
                    {
                        switch(row)
                        {
                            case 'novice':
                                v = v+50;
                                break;
                            case 'speed':
                                v = v+50;
                                break;
                            case 'heavy':
                                v = Math.floor(v*0.7);
                                break;
                        }
                    }
                    break;
                case 'defence':
                    for(let row in this.buff)
                    {
                        switch(row)
                        {
                            case 'novice':
                                v += 1000;
                                break;
                            case 'power':
                                v = Math.floor(v*1.5);
                                break;
                        }
                    }
                    break;
                case 'MAXHP':
                    for(let row in this.buff)
                    {
                        switch(row)
                        {
                            case 'novice':
                                v += 3000;
                                break;
                            case 'power':
                                v = Math.floor(v*1.5);
                                break;
                        }
                    }
                    break;
                case 'MAXMP':
                    for(let row in this.buff)
                    {
                        switch(row)
                        {
                            case 'novice':
                                v += 200;
                                break;
                            case 'power':
                                v = Math.floor(v*2);
                                break;
                        }
                    }
                    break;
                case 'dropRate':
                    for(let row in this.buff)
                    {
                        switch(row)
                        {
                            case 'linua':
                                v += 0.3;
                                break;
                        }
                    }
                    break;
            }
        }
        return v;
    }
    add_buff(type,time)
    {
        if(this.buff[type])
        {
            this.buff[type]+=time;
        }
        else
        {
            this.buff[type] = new Date().realTime() + time;
        }
        //Data.saveHero(this,["buff"],true);
    }
    del_buff(type)
    {
        
        delete this.buff[type];
        //Data.saveHero(this,["buff"]);
        
    }
    pet_stat()
    {
        let vs = {};
        vs.add = {};
        vs.mul = {};        
        
        let pet_info = Info.pet_list();
        let pet_level = this.pet.level();
        for(let row in this.pet_list)
        {
            if(row == "equip") continue;
            let pet = this.pet_list[row];
            let info = pet_info[pet.no];
            let level = Info.get_level(this.pet_list[row].exp);
            for(let stat in info.buff['default'].stat)
            {
                if(!vs.add[stat]) vs.add[stat]=0;
                vs.add[stat]+=info.buff['default'].stat[stat]*level;
            }
            for(let stat in info.buff['default']._stat)
            {
                if(!vs.mul[stat]) vs.mul[stat]=0;
                vs.mul[stat]+=info.buff['default']._stat[stat]*level;
            }
        }
        if(this.pet)
        {
            let info = pet_info[this.pet.info.no];
            for(let level in info.buff)
            {
                if(level == 'default') continue;
                if(parseInt(level)<=pet_level)
                {
                    for(let stat in info.buff[level].stat)
                    {
                        if(!vs.add[stat]) vs.add[stat]=0;
                        vs.add[stat]+=info.buff[level].stat[stat];
                    }
                    for(let stat in info.buff[level]._stat)
                    {
                        if(!vs.mul[stat]) vs.mul[stat]=0;
                        vs.mul[stat]+=info.buff[level]._stat[stat];
                    }
                }
            }
        }
        //console.log(vs);
        //console.trace();
        return vs;
    }
    prog_quest(obj,cnt=1,fix=false,ref=true)
    {
        if(this==gameUI.target)
        {
            Network.get_server_time((stime)=>{

                let today = Calc.getToday(stime);
                let quest_info = Info.questList();
                let list = quest_info["object"][obj]||[];
                for(let x=0;x<list.length;x++)
                {
                    if(this.quest[list[x]])
                    {
                        if(this.quest[list[x]].birth<today)
                            if(ref) gameUI.refresh_quest(0,null,obj);
                        if(!fix)
                            this.quest[list[x]].progress[this.quest[list[x]].level]+=cnt;
                        else
                        {
                            if(this.quest[list[x]].progress[this.quest[list[x]].level]<cnt)
                                this.quest[list[x]].progress[this.quest[list[x]].level]=cnt;
                        }
                            
                        while(this.quest[list[x]].progress[this.quest[list[x]].level]>=this.quest[list[x]].value[this.quest[list[x]].level])
                        {
                            if(this.quest[list[x]].level>=this.quest[list[x]].value.length-1)
                            {
                                this.quest[list[x]].progress[this.quest[list[x]].level]=this.quest[list[x]].value[this.quest[list[x]].level]
                                break;
                            }
                            if(!fix)
                            {
                                let small = this.quest[list[x]].progress[this.quest[list[x]].level]-this.quest[list[x]].value[this.quest[list[x]].level];
                                this.quest[list[x]].progress[this.quest[list[x]].level]+=small;
                            }
                            else
                                this.quest[list[x]].progress[this.quest[list[x]].level]=cnt;
                            
    
                            this.quest[list[x]].level++;
                        }
                    }
                }
                if(ref) gameUI.refresh_quest(0,null,obj);
            });
        }
    }
    get_skill_point()
    {
        let level_count = 0;
        // for (let row in this.target.skill_list) {
        //     level_count += this.target.skill_list[row].level - 1;
        // }
        let passive_list = Info.passive_list();
        for (let row in this.passive) {
            level_count += (this.passive[row].level * passive_list[row].grade);
        }
        return Math.floor(Info.get_level(this.exp) / gameUI.skill_learn_term) - level_count + 6;
    }
    rebirth()
    {
        this.death=0;
        this.bodyCont.alpha=1;
        this.hp = 0;
        this.get_damage(-this.get_variable("MAXHP"));
        effectManager.playEffect("skill_24",this.cont);
    }
    update() {
        this.char_update();
        //공격중일경우알아서이동

        //걷기애니
        if(!this.walking) this.walk_animation();

        if(this.target)
        {
            if(this.target.destroy)//용의자없는죽음일경우
            {//아마자동공격과관련있을듯
                this.set_target(null);
            }
        }
        //펫
        if(this.pet) this.pet.update();

        //자동관련
        if(this.auto)
        {//자동스킬
            if(this.target)
            {
                if(!this.using_skill)
                {
                    let start = (this.skill_slot-1)*gameUI.skill_slot_count;
                    for(let x=0;x<gameUI.skill_slot_count;x++)
                    {
                        let skill_number = (this.skill_priority+x)%gameUI.skill_slot_count + start;
                        //console.log(skill_number);
                        if(this.auto_skill[skill_number%gameUI.skill_slot_count])
                        {
                            if(this.skill[skill_number])
                            {
                                let skill_no = this.skill[skill_number].no;
                                let skill = Info.active(skill_no,true);
                                let range = skill.range;
                                let cnt = 1;
                                if(skill.condition.length>=1){
                                    if(skill.type=="nontarget"){
                                        if(skill.target[0]=="self"||skill.target[0]=="party"){
                                            for(let c=0;c<skill.condition.length;c++){
                                                for(let pc=0;pc<this.condition.length;pc++){
                                                    //let ctime = skill.condition.time[0] + (skill.condition.time[1]*(this.skill[skill_number].level||1));
                                                    if(this.condition[pc].no == skill.condition[c].no){
                                                        if(this.condition[pc].tick-this.condition[pc].birth<this.condition[pc].life-(skill.value.casting||0))
                                                            cnt=0;
                                                        else
                                                            cnt=1;
                                                    }
                                                    
                                                }
                                            }
                                        }
                                    }
                                    
                                }
                                else if(skill.value.alter){
                                    for(let p=0;p<this.puppets.length;p++){
                                        if(this.puppets[p].alter){
                                            if(this.puppets[p].condition[0].tick-this.puppets[p].condition[0].birth<this.puppets[p].condition[0].life-(skill.value.casting||0))
                                                cnt=0;
                                            break;
                                        }
                                    }
                                }
                                else if(skill.value.summon){
                                    let summon_no = skill.value.summon;
                                    let lValue=(skill.level.summon[0]||0)*Math.floor((this.skill[skill_number].level||1)/skill.level.summon[1]);
                                    if(Math.abs(skill.level.summon[2])<Math.abs(lValue)) lValue=skill.level.summon[2];
                                    summon_no+=lValue;

                                    let summon_count = skill.value.summon_count;
                                    let cValue=(skill.level.summon_count[0]||0)*Math.floor((this.skill[skill_number].level||1)/skill.level.summon_count[1]);
                                    if(Math.abs(skill.level.summon_count[2])<Math.abs(cValue)) cValue=skill.level.summon_count[2];
                                    summon_count+=cValue;

                                    let c=0;
                                    for(let p=0;p<this.puppets.length;p++){
                                        if(this.puppets[p].no == summon_no){
                                            if(this.puppets[p].condition[0]){
                                                if(this.puppets[p].condition[0].tick-this.puppets[p].condition[0].birth<this.puppets[p].condition[0].life-(skill.value.casting||0))
                                                c++;
                                            }
                                            
                                        }
                                    }
                                    if(c>=summon_count) cnt=0;
                                }
                                
                                if(skill.type == "nontarget" && skill.target[0] == "enemy")
                                {
                                    cnt=0;
                                    if(skill.special.range)//스페셜사거리(무기사거리비율)
                                    {
                                        range = this.get_variable("range")*skill.special.range;
                                    }

                                    for(let ex=0;ex<this.enemy.length;ex++)
                                    {//사거리 체크 (뻘스킬 없애기 위해)
                                        if(this.enemy[ex].hp>0)
                                        {
                                            if(Calc.getDistance(this,this.enemy[ex])<=range)
                                            {
                                                cnt++;
                                                break;
                                            }
                                        }
                                        
                                    }
                                }
                                
                                //console.log(cnt,skill_number);
                                if(cnt) this.use_skill(skill_number);
                                break;
                            }
                            
                        }
                    }
                    this.skill_priority = (this.skill_priority+1)%gameUI.skill_slot_count;
                }
            }
            if(gameUI.isLoad==-1)//로딩중이아닐때만
            {
                if(this.enemy)
                    gameManager.set_hero_target_auto(this,this.enemy);
                //else
                //    gameManager.set_hero_target_auto(this,this.enemy);
            }
        }

        //팔 관절 조작 (원거리 무기를 위해)
        if(this.battle!=0)
        {
            let bow = false;
            if(this.equip.weapon)
            {
                let item = Info.item(this.equip.weapon);
                if(item.action == "gun" || item.action == "handgun" || item.action == "crossbow" || item.action == "bow")
                {
                    if(item.action=="bow") bow=true;
                    if(this.target)
                    {
                        let vec = {x:this.target.x-this.x,y:this.target.y-this.y};
                        let rot = Calc.getAngle(vec);
                        if(this.bodyCont.width>0)
                            rot = rot + Math.PI;
                        else
                            rot = rot * -1;
                        this.right_joint.rotation=rot;
                    }
                    else
                    {
                        this.left_joint.rotation = 0;
                    }
                    this.right_cont.width = Math.abs(this.right_cont.width);
                }
                //else
                //    this.right_joint.rotation = 0;
            }
            if(this.equip.auxiliary)
            {
                let item = Info.item(this.equip.auxiliary);
                if(item.action == "gun" || item.action == "handgun" || item.action == "crossbow" || item.action == "bow")
                {
                    if(this.target)
                    {
                        let vec = {x:this.target.x-this.x,y:this.target.y-this.y};
                        let rot = Calc.getAngle(vec);
                        if(this.bodyCont.width>0)
                            rot = rot + Math.PI;
                        else
                            rot = rot * -1;
                        this.left_joint.rotation=rot;
                    }
                    else
                    {
                        this.left_joint.rotation = 0;
                    }
                    this.left_cont.width = Math.abs(this.left_cont.width);
                }
                //else
                //    this.left_joint.rotation = 0;
            }
            if(bow)
            {//보우의보조손관절조작
                if(this.target)
                    {
                        let vec = {x:this.target.x-this.x,y:this.target.y-this.y};
                        let rot = Calc.getAngle(vec);
                        if(this.bodyCont.width>0)
                            rot = rot + Math.PI;
                        else
                            rot = rot * -1;
                        this.left_joint.rotation=rot;
                    }
                    else
                    {
                        this.left_joint.rotation = 0;
                    }
                    this.left_cont.width = Math.abs(this.left_cont.width);
            }
        }
        

        //죽음 처리
        if(this.hp<=0)
        {

            if(this.puppet)
            {
                effectManager.playEffect("death",this.cont,1,1,false,false);
                this.particler.container.visible=false;//분신의파티클이남는경우가있는데차후에확인할것
                this.particlel.container.visible=false;
                this.onDestroy();
                return ;
            }
            else
            {
                if(!this.death)
                {
                    this.set_target(null);
                    this.death=1;
                    this.bodyCont.alpha=0.25;
                    gameUI.hero_death(this);
                    for(let x=0;x<this.puppets.length;x++)
                    {//하수인들
                        this.puppets[x].hp=0;
                    }
                    effectManager.playEffect("death",this.cont);
                }
            }
            
        }

        if(this.level != Info.get_level(this.exp))
        {//레벨업시
            this.level = Info.get_level(this.exp);
            this.hp=this.get_variable("MAXHP");
            this.mp=this.get_variable("MAXMP");
            let name_text = 'lv.'+this.level+" "+this.name;
            if(this.name=="") name_text = "";
            this.lvtext.text = name_text;
            effectManager.playEffect("lvup_sprite_effect",this.cont);
            gameUI.levelup(this);
            this.prog_quest("levelup");
            if(gameUI.target == this)
            {
                gameUI.refresh_skill();
            }
            //Data.saveHero(this,["level"]);
        }
        
        
        if(this!=gameManager.player)
        {
            this.mDir.x+=this.tDir.x;
            this.mDir.y+=this.tDir.y;
        }
        else
        {
            if(this.mDir.x==0&&this.mDir.y==0)
            {
                this.mDir.x+=this.tDir.x;
                this.mDir.y+=this.tDir.y;
            }
        }
        this.mDir=Calc.normalize(this.mDir);

        this.move(1);

        if(this.mDir.x==0&&this.mDir.y==0)
        {
            if(this.body_type!='idle')
            {
                this.body_type='idle';
                this.body_change(this.body_type);
                this.body.speed=600;

                //걷기애니메이션
                //this.left_walk.stop();
                //this.right_walk.stop();
            }
        }
        else
        {
            if(this.body_type!='run')
            {
                this.body_type='run';
                this.body_change(this.body_type);
                this.body.speed=500;
            }
        }
            
        //console.log(this.body._currentFrame,this.head.y)
        if(this.body_type=='idle')
        {
            switch(this.body._currentFrame)
            {
                case 0: this.head_cont.y=-16; this.body_cloth.y=-6; break;
                case 1: this.head_cont.y=-15; this.body_cloth.y=-5; if(!this.battle){this.left_cont.y=this.handly+1; this.right_cont.y=this.handry+1;} break;
                case 2: this.head_cont.y=-14; this.body_cloth.y=-4; break;
                case 3: this.head_cont.y=-15; this.body_cloth.y=-5; if(!this.battle){this.left_cont.y=this.handly; this.right_cont.y=this.handry;} break;
            }
        }
        else if(this.body_type=='walk'||this.body_type=='run')
        {
            
            switch(this.body._currentFrame)
            {
                case 0: this.head_cont.y=-16; this.body_cloth.y=-6; break;
                case 1: this.head_cont.y=-15; this.body_cloth.y=-5; if(!this.battle){this.left_cont.y=this.handly+1; this.right_cont.y=this.handry+1;} break;
                case 2: this.head_cont.y=-16; this.body_cloth.y=-6; break;
                case 3: this.head_cont.y=-17; this.body_cloth.y=-7; if(!this.battle){this.left_cont.y=this.handly; this.right_cont.y=this.handry;} break;
                case 4: this.head_cont.y=-16; this.body_cloth.y=-6; break;
                case 5: this.head_cont.y=-15; this.body_cloth.y=-5; if(!this.battle){this.left_cont.y=this.handly+1;} break;
                case 6: this.head_cont.y=-16; this.body_cloth.y=-6; break;
                case 7: this.head_cont.y=-17; this.body_cloth.y=-7; if(!this.battle){this.left_cont.y=this.handly; this.right_cont.y=this.handry;} soundManager.playSound("step"); break;
            }
        }

        
        if(!this.mannequin)
            this.onCamera();
        this.damaged_animation();

        if(this.hp>0)
        {
            let pos = {
                x:-(this.right_weapon.width*this.right_weapon.anchor.x-(this.right_weapon.width/2)),
                y:-(this.right_weapon.height*this.right_weapon.anchor.y-(this.right_weapon.height/2))
            };
            let r = this.right_joint.rotation+this.right_cont.rotation+this.right_weapon.rotation;
            let posx = Math.cos(r)*pos.x - Math.sin(r)*pos.y;
            let posy = Math.sin(r)*pos.x + Math.cos(r)*pos.y;
            this.pos = pos;
            //this.particler.container.x=0;
            //this.particler.container.y=0;
            this.particler._emitter.startScale.value=this.right_weapon.scale.x;
            this.particler._emitter.updateOwnerPos(this.right_cont.x+posx,this.right_cont.y+posy);
            this.particler._emitter.maxStartRotation=r*56;
            this.particler._emitter.minStartRotation=r*56;

            pos = {
                x:-(this.left_weapon.width*this.left_weapon.anchor.x-(this.left_weapon.width/2)),
                y:-(this.left_weapon.height*this.left_weapon.anchor.y-(this.left_weapon.height/2))
            };
            r = this.left_joint.rotation+this.left_cont.rotation+this.left_weapon.rotation;
            posx = Math.cos(r)*pos.x - Math.sin(r)*pos.y;
            posy = Math.sin(r)*pos.x + Math.cos(r)*pos.y;
            this.pos = pos;
            //this.particlel.container.x=0;
            //this.particlel.container.y=0;
            this.particlel._emitter.startScale.value=this.left_weapon.scale.x;
            this.particlel._emitter.updateOwnerPos(this.left_cont.x+posx,this.left_cont.y+posy);
            this.particlel._emitter.maxStartRotation=r*56;
            this.particlel._emitter.minStartRotation=r*56;

            //this.particler._emitter.startScale.value=this.left_weapon.scale.x;
        }
        
        /*if(this.mDir.x>0)
        {
            this.particler.container.width=-Math.abs(this.particler.container.width);
        }
        else if(this.mDir.x<0)
            this.particler.container.width=Math.abs(this.particler.container.width);*/
            //console.log(this.particler.container.width)
        //console.log(this.particler.container.width);
        
        // if(this.waitforupdate==0)
        //     this.particler.container.width = Math.abs(this.particler.container.width) * (this.bodyCont.width/Math.abs(this.bodyCont.width));
        // else
        //     this.waitforupdate--;
    }
    body_change(type)
    {
        this.body_type=type;
        this.body.texture = this.body_color+'_body_'+this.body_type+'.json'; //나중에바디바꿀때확인
    }
    attack_animation(speed,r=1,l){

        if(speed>800) speed=800;
        
    
        if(l)
        {
            if(this.equip.auxiliary)
            {
                let litem = Info.item(this.equip.auxiliary);
                if(litem.action!=null)
                {//즉, 무기다.
                    if(this.equip.weapon)
                        actionManager.hero_attack(this.left_cont,speed*0.6,function(){this.particlel.container.visible=true}.bind(this),function(){this.particlel.container.visible=false}.bind(this),litem.action,{left:true});
                    else
                        actionManager.hero_attack(this.left_cont,speed*0.6,function(){this.particlel.container.visible=true}.bind(this),function(){this.particlel.container.visible=false}.bind(this),litem.action,{left:false});
                    if(!this.equip.weapon) r=0;
                }
            }
        }
        

        if(r)
        {
            let ritem = Info.item(this.equip.weapon);
            actionManager.hero_attack(this.right_cont,speed,function(){this.particler.container.visible=true}.bind(this),function(){this.particler.container.visible=false}.bind(this),ritem.action,{bowHand:this.left_cont});
        }
       
        
        return speed;
        
    }

    skill_animation(speed,animaion="magic",hand="right"){

        let weapon = Info.item(this.equip.weapon);
        weapon = weapon.action;
        let cont = this.right_cont;
        if(hand=="left") cont = this.left_cont;
        

        if(animaion=="round_loop")
        {//양손쓰는스킬
            cont = this.right_cont;
            let auxiliary = Info.item(this.equip.auxiliary);
            auxiliary = auxiliary.action;
            if(auxiliary)
                actionManager.hero_skill(this.left_cont,speed,function(){this.particlel.container.visible=true}.bind(this),function(){this.particlel.container.visible=false}.bind(this),animaion,{weapon:auxiliary});
        }
        actionManager.hero_skill(cont,speed,function(){this.particler.container.visible=true}.bind(this),function(){this.particler.container.visible=false}.bind(this),animaion,{weapon:weapon});
        
        return speed;
        
    }

    learn_skill(skill_no,level=1,save=true)
    {
        if(level==0)//0은 삭제
            delete this.skill_list[skill_no];
        else
        {
            if(this.skill_list[skill_no])
            {
                if(this.skill_list[skill_no].level<level)
                {
                    this.skill_list[skill_no].level=level;
                }
            }
            else
            {  
                this.skill_list[skill_no]={
                    no:skill_no,
                    level:level
                };
            }
            //if(save) //Data.saveHero(this,["skill_list"]);
        }
        //if(save) gameUI.refresh_skill();//UI매니저에게 보고하기
    }

    go_idle(speed)
    {
        let r=0;
        let l=0;
        let la=Info.item(this.equip.auxiliary).action;
        if(this.equip.weapon) r=1;
        if(this.equip.auxiliary) l=1;
        this.handry = actionManager.hero_idle_right(this.right_cont,speed,r);
        this.handly = actionManager.hero_idle_left(this.left_cont,speed,l,la);
            
    }
    passive_levelup(no,level)
    {
        this.passive[no].level+=level;
        //Data.saveHero(this,["passive"]);
    }
    learn_passive(no)
    {
        this.passive[no]={no:no,level:1};
        //Data.saveHero(this,["passive"]);
    }
    setMap(no)
    {
        let map = Info.map(no);
        this.map=no;

        if(map.start)
        {
            this.x=map.start.x;
            this.y=map.start.y;
        }
        else
        {
            this.x=0;
            this.y=map.limit.y[0]+200;
        }
        for(let x=0;x<this.puppets.length;x++)
        {
            this.puppets[x].map=no;
            this.puppets[x].x = this.x + Math.random()*120-60;
            this.puppets[x].y = this.y + Math.random()*120-60;
        }
        if(this.pet)
        {
            this.pet.x=this.x + Math.random()*120-60;
            this.pet.y=this.y + Math.random()*120-60;
        }

        
        if(!this.progress[no]) this.progress[no] = {
            boss:0,
            clear:0
        };
        //if(this == gameUI.target)
        //    Option.set_reach(no,0);
        //this.progress[no].reach=0;
        this.progress[no].boss=0;
        
        
        
        //Data.saveHero(this,["map"]);
        
        
    }
    get_exp(exp,monster=0,type="normal")
    {
        //console.log(Map.getMap());
        //console.log(exp);
        if(type=="percent")
        {
            let level_exp = Info.get_exp(this.level+1) - Info.get_exp(this.level);
            exp = Math.round(level_exp*exp);
        }
        else if(type=="level")
        {
            exp = Info.get_exp(this.level+exp) - this.exp;
        }

        if(this.hp>0)
        {
            let savedata = ["exp"];
            if(monster) {
                //if(Map.info.type!="dungeon")
                Option.set_reach(Map.getMap(),Option.get_reach(Map.getMap())+1);
                //this.progress[Map.getMap()].reach++;
                
                this.prog_quest("hunt");
                this.pass.daily.daily_pass ++;
                let pass_info = Info.pass_list("daily_pass");
                for(let row in pass_info)
                {
                    if(this.pass.daily.daily_pass>=parseInt(row))
                    {
                        if(!this.pass.daily_pass.fre[row])
                        {
                            gameUI.on_new('pass');
                        }
                    }
                }

                ////Data.saveHero(this,["pass"]);
                savedata.push("pass");
                if(this.pet)
                {
                    
                    if(this.pet_list[this.pet.info.no].exp<1984686330)
                    {
                        if(Info.get_level(this.pet_list[this.pet.info.no].exp)!=Info.get_level(this.pet_list[this.pet.info.no].exp+1))
                        {
                            gameUI.alert(4, Info.vText(Info.lang("belevel_pet"),{
                                name:Info.lang(this.pet.info.name),
                                level:Info.get_level(this.pet_list[this.pet.info.no].exp+1)
                            }));
                            effectManager.playEffect("lvup_sprite_effect",this.pet.cont,0.5,0.5);
                        }
                        this.pet_list[this.pet.info.no].exp+=1;
                        savedata.push("pet_list");
                    }
                }

                //분당경험치계산 (몬스터 획득 경험치만 봅니다요)
                if(Info.map(this.map).type=="field")
                {
                    let real_now = Network.date().realTime();
                    if(this.exp_min_time+60000<real_now)
                    {
                        if(this.min_exp<this.exp_min)
                        {
                            this.min_exp = this.exp_min;
                            this.exp_min=0;
                            //Data.saveHero(this,["min_exp"]);
                        }
                        this.exp_min_time = real_now;
                    }
                    this.exp_min+=exp;
                }
                if(this.buff['novice']) exp *= 3;
                if(this.buff['exp']) exp = Math.floor(exp*1.2);
                if(this.buff['linua']) exp = Math.floor(exp*1.3);
            }

            

            
            this.exp += exp;

            //체험판온리
            if(window.demo){
                if(this.exp>470765060) {
                    this.exp = 470765060;
                }
            }

            gameUI.heroGet("exp",this);
            //Data.saveHero(this,['exp'],true);
            //Data.saveHero(this,savedata);
        }
        
        
    }
    get_wealth(type,value,save=true)
    {
        if(type=="ugem")
        {
            this.wealth["ugem"][value[0]]+=value[1];
            gameUI.heroGet(type,this,value[0]);
        }
        else if(type=="lgem")
        {
            this.wealth["lgem"][value[0]]+=value[1];
            gameUI.heroGet(type,this,value[0]);
        }
        else
        {
            if(type.indexOf('ugem') !== -1)
            {//다른 형태의 강화석
                this.wealth["ugem"][type.substr(-1)]+=value;
                gameUI.heroGet("ugem",this,type.substr(-1));
            }
            else
            {
                if(!this.wealth[type]) this.wealth[type]=0;
                this.wealth[type]+=value;
                gameUI.heroGet(type,this);
            }
            
        }
        //if(save) //Data.saveHero(this,["wealth"]);
        
    }

    categorized_inventory(type='all',sub_type='all',sort=0)
    {
        let inventory = {};
        if(type=='all')
        {
            //inventory = Info.clone(this.inventory);
            let cnt = 0;
            for(let row in this.inventory)
            {
                let item = Info.item(row);
                //if(item.sub_type == sub_type || sub_type == 'all')
                //{
                    let idx = (item._level)+(100000-(item.grade*10000));
                    if(inventory[idx+""+cnt]) cnt++;
                    idx = idx + "" + cnt;
                    //if(this.inventory[row].type==type)
                        inventory[idx] = Info.clone(this.inventory[row]);
                //}
            }
        }
        else if(type=='etc_usable')
        {
            //console.log(type);
            let cnt = 0;
            for(let row in this.inventory)
            {
                let idx = (999-this.inventory[row].level)+(100000-(this.inventory[row].grade*10000));
                if(inventory[idx+""+cnt]) cnt++;
                idx = idx + "" + cnt;
                if(this.inventory[row].type!='weapon'&&this.inventory[row].type!='auxiliary'&&this.inventory[row].type!='cloth'&&this.inventory[row].type!='accessory')
                {
                    if(this.inventory[row].count<=0)
                        delete this.inventory[row];
                    else
                        inventory[idx] = Info.clone(this.inventory[row]);
                }
                    
            }
        }
        else
        {
            let cnt = 0;
            if(sub_type=='all')
            {
                for(let row in this.inventory)
                {
                    let item = Info.item(row);
                    if(item.sub_type == sub_type || sub_type == 'all')
                    {
                        let idx = (item._level)+(100000-(item.grade*10000));
                        if(inventory[idx+""+cnt]) cnt++;
                        idx = idx + "" + cnt;
                        if(this.inventory[row].type==type)
                            inventory[idx] = Info.clone(this.inventory[row]);
                    }
                }
            }
            else
            {
                let item_list = Info.item_list();
                for(let no in item_list)
                {
                    let item = item_list[no];
                    if(item_list[no].type == type && item_list[no].sub_type == sub_type && item_list[no].auth!=0)
                    {
                        let idx = (item._level)+(100000-(item.grade*10000));
                        if(inventory[idx+""+cnt]) cnt++;
                        idx = idx + "" + cnt;
                        if(this.inventory[no]){
                            inventory[idx] = Info.clone(this.inventory[no]);
                        } else {
                            inventory[idx] = {
                                no:no,
                                count:0,
                                type:type,
                                upgrade:0,
                                level:0
                            }
                        }
                    }
                }
            }
            
        }
        return inventory;
    }
    

    set_weapon(item_no)
    {
        if(this.equip.weapon==item_no) item_no = 0;

        let item = Info.item(item_no);

        if(item.action!=null)
        {
            if(this.equip.auxiliary)
            {
                let litem = Info.item(this.equip.auxiliary);
                if(litem.action!=null)
                {
                    this.bothhands=true;

                    // if(item.action==litem.action)
                    // {
                    //     this.bothhands=true;
                    // }
                    // else
                    // {
                    //     this.set_auxiliary(0);
                    //     this.bothhands=false;
                    //     gameUI.alert(1,"wrong_both");
                    //     //return -1;
                    // }
                }
            }
        }
        else this.bothhands=false;

        this.bothattack=false;

        
        
        let img_adj = Info.img_adj(item.img);
        //WG.getTexture('sword_01_21.json')['sword_01_21.png'];
        // this.particler._emitter.particleImages[0]=WG.resource[item.img.replace('.json','.png')];
        //console.log(item);
        this.particler._emitter.particleImages[0]=WG.getTexture(item.img, WG.Types.ScaleMode.NEAREST)[item.img.replace('.json','.png')];
        //console.log(item_no);
        this.right_weapon.texture=item.img;
        this.right_weapon.anchor.x=img_adj.anchor_x;
        this.right_weapon.anchor.y=img_adj.anchor_y;
        this.right_weapon.rotation=img_adj.rotate;
        this.right_weapon.scale=img_adj.scale

        this.equip.weapon=item_no;

        this.go_idle(0);
        gameUI.hero_change_weapon(this);
        return item_no;
    }
    set_auxiliary(item_no)
    {
        if(this.equip.auxiliary==item_no) item_no = 0;

        let item = Info.item(item_no);

        if(item.action!=null) 
        {
            if(this.equip.weapon)
            {
                let ritem = Info.item(this.equip.weapon);
                // if(item.action!=ritem.action)
                // {
                //     if(item_no!=0)
                //     {
                //         this.set_weapon(0);
                //         this.bothhands=false;
                //         gameUI.alert(1,"wrong_both");
                //     }
                // }
                // else
                    this.bothhands=true;
            }
            else
                this.bothhands=false;


            this.bothattack=false;

            this.left_hand.zOrder=1;
            this.particlel._emitter.particleImages[0]=WG.getTexture(item.img, WG.Types.ScaleMode.NEAREST)[item.img.replace('.json','.png')];
            
            if(item.action=="handgun"||item.action=="crossbow")
                this.left_cont.width = Math.abs(this.left_cont.width);
            else
                this.left_cont.width = -Math.abs(this.left_cont.width);
        }
        else 
        {
            this.bothhands=false;
            this.left_hand.zOrder=3;
            this.left_cont.width = Math.abs(this.left_cont.width);
        }

        let img_adj = Info.img_adj(item.img);
        this.left_weapon.texture=item.img;
        this.left_weapon.anchor.x=img_adj.anchor_x;
        this.left_weapon.anchor.y=img_adj.anchor_y;
        this.left_weapon.rotation=img_adj.rotate;
        this.left_weapon.scale=img_adj.scale;

        this.equip.auxiliary=item_no;

        this.go_idle(0);
        gameUI.hero_change_weapon(this);
        return item_no;
    }
    set_cloth(item_no)
    {
        if(this.equip.cloth==item_no) item_no = 0;

        let item = Info.item(item_no);
        let img_adj = Info.img_adj(item.img);
        this.cloth.texture=item.img;
        this.cloth.anchor.x=img_adj.anchor_x;
        this.cloth.anchor.y=img_adj.anchor_y;
        this.cloth.rotation=img_adj.rotate;
        this.cloth.scale=img_adj.scale;

        if(item_no==0)
        {//모자를 쓰면 머리가 가려집니다.(없어집니다)
            let hair = this.look.race+'_'+this.look.hair.color+'_hair_'+this.look.hair.no+'.png';
            if(this.look.hair.no==0)
                hair = 'empty_sprite.png';
            this.hair.texture=hair;
        }
        else
        {
            this.hair.texture='empty_sprite.png';
        }

        if(item_no==0)
        {
            this.body_color='grey';
            this.body_cloth.texture = 'empty_sprite.json';
        }
        else
        {
            if(item.body_color) this.body_color=item.body_color;
            else this.body_color='grey';

            if(item.body_img) {
                this.body_cloth.texture = item.body_img;
                let body_img_adj = Info.img_adj(item.body_img);
                this.body_cloth.scale = body_img_adj.scale;
                this.body_cloth.anchor.x = body_img_adj.anchor_x;
                this.body_cloth.anchor.y = body_img_adj.anchor_y;
            }
            else this.body_cloth.texture = 'empty_sprite.json';
        }

    
            
        this.body.texture = this.body_color+'_body_'+this.body_type+'.json'; //나중에바디바꿀때확인

        this.equip.cloth=item_no;
        return item_no;
    }
    set_accessory(item_no)
    {
        if(this.equip.accessory==item_no) item_no = 0;
        this.equip.accessory=item_no;
        return item_no;
    }
    take_equip(type)
    {
        let err = 0;
        if(type=="weapon")
            err = this.set_weapon(0);
        else if(type=="auxiliary")
            err = this.set_auxiliary(0);
        else if(type=="cloth")
            err = this.set_cloth(0);
        else if(type=="accessory")
            err = this.set_accessory(0);
        //Data.saveHero(this,["equip"]);
        return err;
    }
    set_equip(item_no)
    {
        if(typeof this.inventory[item_no] != 'undefined')
        {
            if(this.inventory[item_no].count>0)
            {
                let item = Info.item(item_no);
                let err = 0;
                if(item["type"]=="weapon")
                    err = this.set_weapon(item_no);
                else if(item["type"]=="auxiliary")
                    err = this.set_auxiliary(item_no);
                else if(item["type"]=="cloth")
                    err = this.set_cloth(item_no);
                else if(item["type"]=="accessory")
                    err = this.set_accessory(item_no);

                //Data.saveHero(this,["equip"],true);
                return err; 
            }
            else
                return 0;
        }
        else
        {
            return 0;
        }
    }

    calc_charm_stat()
    {
        this.charm_stat = {};
        for(let item_no in this.inventory)
        {
            //console.log(item_no);
            let item = Info.item(item_no);
            let charm = Info.charm(item.sub_type,item.grade);

            for(let row in charm)
            {
                for(let r in charm[row])
                {
                    if(!this.charm_stat[r]) this.charm_stat[r]=0;
                    switch(row)
                    {
                        case 'primary':
                            this.charm_stat[r] += charm[row][r];
                            break;
                        case 'level':
                            this.charm_stat[r] += charm[row][r]*this.inventory[item_no].level;
                            break;
                        case 'upgrade':
                            this.charm_stat[r] += charm[row][r]*this.inventory[item_no].upgrade;
                            break;
                    }
                }
            }
        }
    }

    stat_reset(save=true)
    {
        switch(this.look.race)
        {
            case 'human':
                this.stat.str = 2;
                this.stat.hea = 2;
                this.stat.int = 2;
                this.stat.dex = 2;
                this.stat.wil = 2;
                this.stat.luc = 2;
                break;
            case 'elf':
                this.stat.str = 1;
                this.stat.hea = 1;
                this.stat.int = 3;
                this.stat.dex = 3;
                this.stat.wil = 2;
                this.stat.luc = 2;
                break;
            case 'orc':
                this.stat.str = 3;
                this.stat.hea = 3;
                this.stat.int = 1;
                this.stat.dex = 1;
                this.stat.wil = 2;
                this.stat.luc = 2;
                break;
            case 'goblin':
                this.stat.str = 1;
                this.stat.hea = 1;
                this.stat.int = 3;
                this.stat.dex = 1;
                this.stat.wil = 3;
                this.stat.luc = 3;
                break;
        }
        // for(let row in this.stat)
        // {
        //     if(row!="obl")
        //         this.stat[row]=1;
        // }
        //gameUI.rewrite_UI(["status"]);
        //if(save) //Data.saveHero(this,["stat"]);
    }

    add_item(item_no,count=1)
    {
        
        if(typeof this.inventory[item_no] != 'undefined')
        {
            this.inventory[item_no].count += count;
        }
        else
        {
            let item = Info.item(item_no);
            //console.log(item_no, item);
            if(item){
                if(item.type != "usable") count +=1;

                this.inventory[item_no]={};
                this.inventory[item_no].no = item_no;
                this.inventory[item_no].count = count;
                this.inventory[item_no].type = item.type;
                this.inventory[item_no].upgrade = 0;
                this.inventory[item_no].level = 0;
                this.inventory[item_no].new = 1;
                this.calc_charm_stat();
            }
            
        }
    }
    del_item(item_no,count=1)
    {
        if(typeof this.inventory[item_no] != 'undefined')
        {
            if(count==-1)
                this.inventory[item_no].count=0;
            else if(this.inventory[item_no].count >= count)
                this.inventory[item_no].count -= count;
            if(this.inventory[item_no].count<=0) 
               delete this.inventory[item_no];
        }
    }

    use_item(item_no,count=1)
    {
        if(this.hp<=0) return;
        if(typeof this.inventory[item_no] != 'undefined')
        {
            if(this.inventory[item_no].count >= count)
            {
                let item = Info.item(item_no);
                if(item.type=="usable")
                {
                    
                    let vs = this.variable_stat();
                    let maxhp = this.get_variable("MAXHP",vs);
                    let maxmp = this.get_variable("MAXMP",vs);
                    for(let row in item.stat)
                    {
                        switch(row)
                        {
                            case "hpup":
                                if(maxhp>this.hp)
                                {
                                    this.hp+=item.stat[row];
                                    if(this.hp>maxhp) this.hp = maxhp;
                                    gameUI.rewrite_UI(["HPMP"]);
                                }
                                else return "fail";
                                break;
                            case "hpup_rate":
                                if(maxhp>this.hp)
                                {
                                    this.hp+=Math.floor(item.stat[row]*maxhp);
                                    if(this.hp>maxhp) this.hp = maxhp;
                                    gameUI.rewrite_UI(["HPMP"]);
                                }
                                else return "fail";
                                break;
                            case "mpup":
                                if(maxmp>this.mp)
                                {
                                    this.mp+=item.stat[row];
                                    if(this.mp>maxmp) this.mp = maxmp;
                                    gameUI.rewrite_UI(["HPMP"]);
                                }
                                else return "fail";
                                break;
                            case "mpup_rate":
                                if(maxmp>this.mp)
                                {
                                    this.mp+=Math.floor(item.stat[row]*maxmp);
                                    if(this.mp>maxmp) this.mp = maxmp;
                                    gameUI.rewrite_UI(["HPMP"]);
                                }
                                else return "fail";
                                break;
                            case "stat_reset":
                                this.stat_reset();
                                break;
                            case "skill_reset":
                                

                                for(let row in this.passive)
                                {
                                    this.passive[row].inuse=0;
                                }
                                gameUI.passive_equip.refresh();

                                this.passive = {};
                                for(let row in this.skill_list)
                                {
                                    this.skill_list[row].level=1;
                                }
                                // for(let row in this.skill)
                                // {
                                //     this.set_skill(row,0,0,0,false,true);
                                // }
                                // for(let x=0;x<this.auto_skill.length;x++)
                                // {
                                //     gameUI.skill_button[x].auto_effect.visible = false;
                                //     this.auto_skill[x]=false;
                                // }

                                let skill_tree = Info.skill_tree();
                                for(let row in skill_tree)
                                {
                                    if(skill_tree[row].given)
                                    {
                                        if(!this.passive[skill_tree[row].skill_no])
                                        {
                                            this.learn_passive(skill_tree[row].skill_no);
                                        }
                                    }
                                }

                                let skillCnt = 0;
                                for(let row in this.skill_list)
                                    skillCnt += this.skill_list[row].level-1;
                                for(let row in this.passive)
                                    skillCnt += this.passive[row].level;
                                skillCnt -= 6;

                                gameUI.skill_reset_button_text.text = Info.lang("reset")+"\n{i-smallicon|gem_icon.png|icon} - "+(skillCnt*100);
                                    
                                //Data.saveHero(this,["skill","skill_list","passive"]);
                                gameUI.refresh_skill();
                                //gameUI.skill_reset_button_text.text = Info.lang("reset")+"\n{i-smallicon|gem_icon.png|icon} - 0";
                                break;
                            case "levelup":
                                //console.log(this.level+item.stat[row]);
                                this.get_exp(Info.get_exp(this.level+item.stat[row])-Info.get_exp(this.level));
                                //this.exp = Info.get_exp(this.level+item.stat[row]);
                                break;
                            case "select_item":
                                gameUI.select_item(item_no);
                                count=0;
                                break;
                            case 'novice':case 'exp':case 'power':case 'speed':case 'linua':
                                this.add_buff(row,item.stat[row]);
                                break;
                            case 'bosspass':
                                let map = Info.map(Map.getMap());
                                if(!this.progress[map.no].clear)
                                    Option.set_reach(map.no,map.reach);
                                this.add_buff(row,item.stat[row]);
                                break;
                        }
                    }

                    if(item.sub_type=="hp_posion")
                    {
                        this.prog_quest("posion");
                        effectManager.playEffect("skill_05",this.cont,1,1,false,false);
                    }
                    else if(item.sub_type=="mp_posion")
                    {
                        this.prog_quest("posion");
                        effectManager.playEffect("condition_05",this.cont,1,1,false,false);
                    }
                    if(item.sound) soundManager.playSound(item.sound);
                    this.inventory[item_no].count -= count;
                    if(this.inventory[item_no].count<=0)
                        return "empty";
                    
                    return "success";
                }
            }
            return "notenough";
        }
        return "notenough";
    }
    
    
}
export default Hero;