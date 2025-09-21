'use strict';
import GameManager from './gameManager';
import Calc from './calc';
import Info from './info';
import option from './option';
import Map from './map';
import Camera from './camera';
import UI from './UI';
import ActionManager from './actionManager';
import SoundManager from './soundManager';
import Data from './data';
import network from './network';
import EffectManager from './effectManager';
import Hero from './hero';

class GameUI extends UI {
    static init(rootCont, type, target) {
        this.super_init(rootCont)
        //this.rootCont=rootCont;
        this.type = type;

        //this.auto=0;

        this.gold = 0;
        this.gem = 0;

        this.exp = 0;
        this.level = Info.get_level(this.exp);


        this.inventory_type = 1;

        this.skill_learn_term = 1;

        this.confirm_window = null;

        this.onScroll = false;

        this.quick_selection = 0;

        this.usable_time = {};

        this.minute_counter = new Date().getTime();

        this.channel_no = null;

        //this.map_gold = 0;
        this.map_exp = 0;

        this.post_data = [];

        this.keyboard = {};//키보드 체크용

        this.afk_start = new Date().realTime();


        this.skill_priority = 0;

        this.shop_auto_reset_counter = 0;

        this.news = {};
        this.excl = {};

        this.bitic_queue = [];
        this.inBitic=false;

        this.stat = {
            str: 0,
            hea: 0,
            int: 0,
            dex: 0,
            wil: 0,
            luc: 0
        };

        this.skill_slot_count = 4;

        // this.clientWidth = WG.Screen.clientSize.width;
        // this.clientHeight = WG.Screen.clientSize.height;

        // this.UIScreen ={
        //     width : WG.Screen.gameSize.width,
        //     widthExt : ((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width),
        //     height : WG.Screen.gameSize.height,
        //     heightExt : ((WG.Screen.clientSize.height*(1/WG.Screen.ratio))-WG.Screen.gameSize.height),
        //     w: WG.Screen.gameSize.width+((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width),
        //     h: WG.Screen.gameSize.height+((WG.Screen.clientSize.height*(1/WG.Screen.ratio))-WG.Screen.gameSize.height)
        // };

        // this.topleftCont = new WG.Container({ // 위왼 
        //     parent: this.rootCont
        // });
        // this.toprightCont = new WG.Container({ // 위오 
        //     parent: this.rootCont
        // });
        // this.bottomleftCont = new WG.Container({ // 아왼 
        //     parent: this.rootCont
        // });
        // this.bottomrightCont = new WG.Container({ // 아오 
        //     parent: this.rootCont
        // });

        this._target = new WG.Container({ // 아오 
            parent: gameManager.rootCont,
            x: 0,
            y: 0,
            alpha: 0.75,
            zOrder: 99998
        });
        this._target_image = new WG.Sprite('_target.png', {
            parent: this._target,
            scaleMode: Info.pixel()
        });
        this._target_text = new WG.Text("", {
            parent: this._target,
            fontSize: 12,
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 20
        });
        this._target.visible = false;

        this.target = target;
        //개인 옵션 로드
        option.load();

        // this.dusk = new WG.Sprite('pattern1.png', {
        //     parent: this.topleftCont,
        //     isTiling:true,
        //     alpha:0.5,
        //     width:this.UIScreen.w,
        //     height:this.UIScreen.h
        // });
        // this.dusk.anchor.x=0;
        // this.dusk.anchor.y=0;
        // this.dusk.visible=false;
        this.create_joystick(target);


        this.item_quick = option.get_item_quick();
        this.create_bottomUI();

        // this.uppertopleftCont = new WG.Container({ // 위왼 덮
        //     parent: this.rootCont
        // });
        // this.uppertoprightCont = new WG.Container({ // 위오 덮
        //     parent: this.rootCont
        // });

        // this.loading_screen = new WG.Container({ // 로딩스크린 
        //     parent: this.rootCont,
        //     x:0,
        //     y:-50,
        //     zOrder:-9999
        // });
        // this.curtain2 = new WG.Sprite('curtain2.png', {
        //     parent: this.loading_screen,
        //     isTiling:true
        // });
        // this.curtain2.anchor.x=0;
        // this.curtain2.anchor.y=0;
        // this.loading_bg = new WG.Sprite('pattern1.png', {
        //     parent: this.loading_screen,
        //     isTiling:true
        // });
        // this.loading_sprite = new WG.Sprite('bonfire.json', {
        //     parent: this.loading_screen,
        //     scaleMode:Info.pixel()
        // });
        // this.loading_bg.anchor.x=0;
        // this.loading_bg.anchor.y=0;
        // this.curtain1 = new WG.Sprite('curtain1.png', {
        //     parent: this.loading_screen,
        //     isTiling:true
        // });
        // this.curtain1.anchor.x=0;
        // this.curtain1.anchor.y=0;
        // this.isLoad=-1;


        // window.purchaseReport = (report) =>{

        //     let rep = {};
        //     let store = "playstore";
        //     if (Info.package_name) {
        //         if (Info.package_name.indexOf('.one') !== -1) {
        //             store = "onestore";
        //         }
        //     }

        //     if(store == "playstore"){
        //         rep = JSON.parse(report.split(': ')[1]);
        //     }
        //     else if(store == "onestore"){
        //         rep = report;
        //     }
            
        //     console.log(rep,store);
        //     network.payment_report(rep,store);
        // }


        this.minimap_dots = {};

        //베팅 버튼
        this.bet_button = this.createBtn({ //보스 소환 버튼
            parent: this.toprightCont,
            x: -(this.UIScreen.w) / 2,
            y: this.UIScreen.h / 2,
            zOrder: -1010,
            scale: 1,
            text:Info.lang("betting"),
            textFill:0xffffff,
            sprite: 'positive_long_button.png',
            callback: () => {
                this.race_popup();
            }
        });
        this.bet_button.visible=false;

        this.dungeon_counter = new WG.Text("counter", {
            parent: this.topleftCont,
            fontSize: 26,
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3,
            align: "left",
            fontFamily: 'NotoSansKR-Regular',
            x: 10,
            y: 445,
            alpha: 0.8
        });
        this.dungeon_counter.anchor.x = 0;
        this.dungeon_counter.anchor.y = 0;
        this.dungeon_counter.visible = false;
        this.dungeon_counter_time = 0;
        this.dungeon_start_time = 0;

        this.progress_bg = new WG.Sprite('progress_bg.png', {
            parent: this.toprightCont,
            x: -(this.UIScreen.w) / 2,
            y: 210
        });
        this.progress_bar = new WG.Sprite('progress_bar.png', {
            parent: this.toprightCont,
            x: -(this.UIScreen.w) / 2 - 135.5,
            y: 210
        });
        this.progress_bg.anchor.x = 0.5;
        this.progress_bar.anchor.x = 0;

        this.progress_text = new WG.Text(Info.lang("reach_text"), {
            parent: this.toprightCont,
            fontSize: 18 * Info.langScale("reach_text"),
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3,
            fontFamily: 'NotoSansKR-Regular',
            x: -(this.UIScreen.w) / 2,
            y: 230
        });

        this.boss_icon = new WG.Sprite('boss.png', {
            parent: this.toprightCont,
            x: -(this.UIScreen.w) / 2,
            y: 230,
            scale: 0.5
        });

        this.boss_summon = this.createBtn({ //보스 소환 버튼
            parent: this.toprightCont,
            x: -(this.UIScreen.w) / 2,
            y: 220,
            zOrder: -1010,
            scale: 1,
            sprite: 'icon_boss.png',
            callback: () => {
                this.off_exclamation('boss');
                let map = Info.map(Map.getMap());
                if (this.target.progress[map.no].boss == 0) {
                    this.progress_bg.visible = false;
                    this.progress_bar.visible = false;
                    this.progress_text.visible = false;
                    this.boss_summon.visible = false;
                    this.boss_icon.visible = true;
                    this.boss_text.visible = true;
                    this.boss_icon.scale = 0.01;
                    this.boss_text.scale = 0.01;
                    new WG.Action(this.boss_icon, {
                        value: "scale",
                        to: 0.5,
                        duration: 400,
                        easing: WG.Easing.easeInOutElastic
                    });
                    new WG.Action(this.boss_text, {
                        value: "scale",
                        to: 1,
                        duration: 400,
                        easing: WG.Easing.easeInOutElastic
                    });
                    
                    gameManager.boss_appear();
                }
            }
        });
        this.boss_summon_text = new WG.Text(Info.lang("summon_boss"), {
            parent: this.boss_summon,
            fontSize: 18 * Info.langScale("summon_boss"),
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            y: 20
        });
        this.boss_summon.visible = false;

        this.boss_text = new WG.Text(Info.lang("boss_text"), {
            parent: this.toprightCont,
            fontSize: 18 * Info.langScale("boss_text"),
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            x: -(this.UIScreen.w) / 2,
            y: 240
        });
        this.boss_icon.visible = false;
        this.boss_text.visible = false;


        this.fps = 60;
        this.cFps = 0;
        this.secondCheck = new Date().realTime();


        this.inventory_tap = "weapon";
        this.purchase_tap = "package";

        this.bet_data = [0, 0, 0, 0, 0, 0];

        //알림프레임(피격시)
        this.alert_frame = new WG.Sprite('alert_frame.png', {
            parent: this.rootCont,
            alpha:0,
            zOrder: -9999
        });
        this.alert_frame.visible=false;
        this.alert_frame.anchor.x=0;
        this.alert_frame.anchor.y=0;

        this.create_topUI();


        this.create_uppertopUI();

        this.UIPositionSet();


        this.refresh_skill();
        this.refresh_quest();
        this.refresh_inventory(false);
        //this.refresh_inventory(false);

        //this.setMap(this.target.map);

        //타겟의 퀵슬롯 초기 값
        // for (let x = 0; x < this.target.skill.length; x++) {
        //     if (this.target.skill[x]) {
        //         this.char_set_skill(this.target,x,this.target.skill[x].no);
        //     }
        // }

        this.loading_screen.y = -(100 + this.UIScreen.heightExt / 2);
        this.loading_screen.visible = true;


        for (let x = 0; x < this.item_quick.length; x++) {
            this.set_quick(x, this.item_quick[x]);
        }

        

        //오프라인 보상 계산
        this.offline_reward_popup();
        this.daily_reward_popup();
        network.get_bet_data();


        //네이버 호출
        WG.Native.naverStartHome();
    }

    static create_channel_button() {
        if (this.channel_button) {
            this.channel_button.destroy();
        }

        let channel_names = [];
        let channel_nos = [];
        for (let x = 0; x < network.channel_list.length; x++) {
            channel_names[x] = network.channel_list[x].name;
            channel_nos[x] = x;
        }

        this.channel_button = this.createSbox({
            parent: this.uppertoprightCont,
            sprite: "select_channel_button.png",
            _sprite: "channel_button.png",
            fontSize: 24,
            x: -56,
            y: 22.5,
            list: channel_names,
            values: channel_nos,
            default: " ",
            zOrder: -1010
        }, function () {
            //option.set_quick(this.name,1,this.value);
            if (network.channel != this.value)
                network.join_channel(this.value);
        });
    }

    static server_name() {
        return network.server_name;
    }

    static create_boss_gage() {
        if (this.boss_gage_cont) this.boss_gage_cont.destroy();
        if (this.boss_dir_cont) this.boss_dir_cont.destroy();

        this.boss_dir_cont = new WG.Container({ // 아오 
            parent: this.topleftCont,
            alpha:0.8,
            x: this.UIScreen.w / 2,
            y: this.UIScreen.h / 2
        });
        let boss_dir_icon = new WG.Sprite('icon_boss.png', {
            parent: this.boss_dir_cont,
            y: 50
        });
        let boss_dir_arrow = new WG.Sprite('up.png', {
            parent: this.boss_dir_cont
        });

        this.boss_gage_cont = new WG.Container({ // 아오 
            parent: this.topleftCont,
            x: this.UIScreen.w / 2,
            y: 300
        });
        let bar_bg = new WG.Sprite('hero_hp_bar_bg.png', {
            parent: this.boss_gage_cont,
            x: 0,
            y: 0
        });
        this.boss_gage = [];
        this.boss_gage_tint = [
            0xffffff,
            0x0000ff,
            0x00ff00,
            0xff0000,
            0x00ffff,
            0xff00ff,
            0xffff00,
            0x0000ff,
            0x00ff00,
            0xff0000
        ];
        for (let x = 0; x < 10; x++) {
            this.boss_gage[x] = new WG.Sprite('hero_hp_bar.png', {
                parent: this.boss_gage_cont,
                x: -111,
                y: 0,
                tint: this.boss_gage_tint[x]
            });
            this.boss_gage[x].anchor.x = 0;
        }
        this.boss_gage_hp = new WG.Text("", {
            parent: this.boss_gage_cont,
            fontSize: 18,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: 0,
            y: 0
        });
        this.boss_gage_cnt = new WG.Text("x10", {
            parent: this.boss_gage_cont,
            fontSize: 18,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align: "right",
            x: 120,
            y: 0
        });
        this.boss_gage_cnt.anchor.x = 0;
        let name = new WG.Text(gameManager.boss.lvtext.text, {
            parent: this.boss_gage_cont,
            fontSize: 20,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: 0,
            y: -25
        });
        let combat = new WG.Text(Info.lang("combat") + " : " + gameManager.boss.get_variable("combat"), {
            parent: this.boss_gage_cont,
            fontSize: 20,
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            x: 0,
            y: 28
        });
    }

    static destroy_boss_gage() {
        if (this.boss_gage_cont) {
            this.boss_gage_cont.destroy();
            this.boss_gage_cont = null;
        }
        if (this.boss_dir_cont)
        {
            this.boss_dir_cont.destroy();
            this.boss_dir_cont = null;
        }
    }

    static hero_death(hero) {
        if (Map.info.sub_type == "pvp") {
            Camera.set_target(hero);
            window.timeRate=0.3;
            let zoom = Camera.zoom;
            new WG.Timer({
                duration: 800,
                delay: 0,
                onProgress: progress => {
                    Camera.zoom = zoom + (2 - zoom) * progress
                },
                onComplete: ()=>{
                    gameManager.pause = true;
                    window.timeRate=1;
                    Camera.zoom=zoom;
                    Camera.set_target(this.target);
                    this.pvp_result_popup();
                }
            });
            
        } else if (hero == this.target) {
            //console.log(Map.info.sub_type);
            if (Map.info.sub_type == "challenge") {
                this.challenge_result_popup();
            }
            else
            {
                this.dusk_on();
                this.death_confirm();
            }
        }
    }
    // static dusk_on()
    // {
    //     if(this.dusk.visible==false)
    //         this.dusk.visible=true;
    // }
    // static dusk_off()
    // {
    //     if(this.dusk.visible==true)
    //         this.dusk.visible=false;
    // }

    static nowMap() {
        return this.target.map;
    }

    static heroGet(type, hero, value) {
        if (this.target == hero) {
            switch (type) {
                case 'exp':
                    actionManager.emphasis(this.expbox);
                    actionManager.emphasis(this.expicon);
                    actionManager.emphasis(this.exptext);
                    break;
                case 'gold':
                    actionManager.emphasis(this.goldbox);
                    actionManager.emphasis(this.goldicon);
                    actionManager.emphasis(this.goldtext);
                    soundManager.playSound("gold");
                    break;
                case 'gem':
                    actionManager.emphasis(this.gembox);
                    actionManager.emphasis(this.gemicon);
                    actionManager.emphasis(this.gemtext);
                    soundManager.playSound("gem");
                    break;
                case 'mileage':
                    if(this.bottomWindow['purchase'].content['mileage'])
                    {
                        actionManager.emphasis(this.bottomWindow['purchase'].content['mileage'].mileagebox);
                        actionManager.emphasis(this.bottomWindow['purchase'].content['mileage'].mileageicon);
                        actionManager.emphasis(this.bottomWindow['purchase'].content['mileage'].mileagetext);
                        this.bottomWindow['purchase'].content['mileage'].mileagetext.text = Calc.NumberFormat(this.target.wealth.mileage);
                    }
                    soundManager.playSound("gem");
                    break;
                case 'relic':
                    if(this.event.content['event1'])
                    {
                        actionManager.emphasis(this.event.content['event1'].eventbox);
                        actionManager.emphasis(this.event.content['event1'].eventicon);
                        actionManager.emphasis(this.event.content['event1'].eventtext);
                        this.event.content['event1'].eventtext.text = Calc.NumberFormat(this.target.wealth.relic);
                    }
                    soundManager.playSound("gem");
                    break;
                case 'ugem':
                    actionManager.emphasis(this.bottomWindow["inven"].ugem[value]);
                    soundManager.playSound("gem");
                    this.refresh_ugem();
                    break;
                case 'lgem':
                    //actionManager.emphasis(this.bottomWindow["inven"].lgem[value]);
                    soundManager.playSound("gem");
                    //this.refresh_lgem();
                    break;
                case 'ticket_weapon':
                case 'ticket_auxiliary':
                case 'ticket_cloth':
                case 'ticket_accessory':
                    this.bottomWindow['summon'].cont[type+'text'].text = Calc.NumberFormat(this.target.wealth[type]);
                    break;
            }
        }

    }

    static setMap(no) {
        this.target.setMap(no);
        //this.map_info = Info.map(no);
        Map.setMap(no);

        this.next_map_button.tint = this.next_map_button.defaultTint;
        this.next_map_button.toggle = false;
        this.auto_next_map = false;
        this.next_map_button.visible = false;

        if(this.target.progress[no].clear)
        {
            this.progress_bg.visible = false;
            this.progress_bar.visible = false;
            this.progress_text.visible = false;
            this.boss_summon.visible = false;
            this.boss_icon.visible = false;
            this.boss_text.visible = false;
        }
        else
        {
            this.progress_bg.visible = true;
            this.progress_bar.visible = true;
            this.progress_text.visible = true;
            this.boss_summon.visible = false;
            this.boss_icon.visible = false;
            this.boss_text.visible = false;
        }
        
        
        this.dungeon_counter.visible = false;
        //this.map_gold = 0;
        this.map_exp = 0;

        this.map_intro(no);
        if (Map.info.type == "dungeon") {
            this.dungeon_counter.visible = true;
            this.dungeon_counter.text = "";
            this.dungeon_start_time = new Date().realTime();
            
                if (option.get_dungeon_start_time())
                {
                    if(Map.info.sub_type == "dayweek")
                    {
                        gameManager.map_change_(1);
                        return ;
                    }
                    this.dungeon_start_time = option.get_dungeon_start_time();
                }
                    
            
            option.set_dungeon_start_time(this.dungeon_start_time);

            if (Map.info.sub_type == "pvp") {
                this.progress_bg.visible = false;
                this.progress_bar.visible = false;
                this.progress_text.visible = false;
            }
            if (Map.info.sub_type == "race") {
                this.alpha_UI(0.2);
            }
            else
                this.alpha_UI(1);
        } else {
            this.alpha_UI(1);
            this.dungeon_start_time = 0;
        }


        option.set_dungeon_start_time(this.dungeon_start_time);

    }

    static race_confirm(){
        if(this.rootCont.visible && Map.info.sub_type != "pvp" && Map.info.sub_type != "race")
        {
            for(let x=0;x<this.bet_data.length;x++){
                if(this.bet_data[x])
                {
                    this.confirm(2,"wanna_go_race","move",()=>{
                        gameManager.map_change(10102);
                    });
                    break;
                }
            }
        }
    }

    static click_char(char) {
        if (this.target != char) {
            this.target.set_target(char, true);
        }
    }

    static onHand()
    {
        this.afk_start = new Date().realTime();
    }

    static alpha_UI(alpha) {
        this.joystick_cont.alpha = alpha;
        this.bottomrightCont.alpha = alpha;
        this.minimap_cont.alpha = alpha * 0.5;
        this.lvText.alpha = alpha;
        this.combatText.alpha = alpha;
        this.hero_hp_bar.alpha = alpha;
        this.hero_barrier_bar.alpha = alpha;
        this.hero_hp_bar_bg.alpha = alpha;
        this.hero_hp_text.alpha = alpha;
        this.hero_mp_bar.alpha = alpha;
        this.hero_mp_bar_bg.alpha = alpha;
        this.hero_mp_text.alpha = alpha;
        this.quest.icon.alpha = alpha;
        this.option.button.alpha = alpha;
        this.pet.icon.alpha = alpha;
        this.pass.icon.alpha = alpha;
        //this.move.icon.alpha = alpha;
        this.race.icon.alpha = alpha
        this.view_off.alpha = alpha;
        this.rank.icon.alpha = alpha;
        this.post.icon.alpha = alpha;
        this.event.button.alpha = alpha;
        this.monster_index.button.alpha = alpha;
    }

    static hero_change_weapon(hero)
    {
        
        if(hero==this.target)
        {
            let rItem = Info.item(hero.equip.weapon);
            let lItem = Info.item(hero.equip.auxiliary);

            let start = (this.skill_slot.value-1) * this.skill_slot_count;
            let end = (this.skill_slot.value) * this.skill_slot_count;
            for(let x=start;x<end;x++)
            {
                if(hero.skill[x])
                {
                    let skill = Info.active(hero.skill[x].no,true);
                    if(!skill.weapon.all)
                    {//사용가능무기가all이아닌경우
                        if(!skill.weapon[rItem.category])
                        {
                            if(!skill.weapon[lItem.category])
                                this.skill_button[x-start].banned.visible=true;
                            else
                                this.skill_button[x-start].banned.visible=false;
                        }
                        else
                            this.skill_button[x-start].banned.visible=false;
                    }
                    else
                        this.skill_button[x-start].banned.visible=false;
                }
                
            }
        }
        
    }

    static char_skill_set()
    {
        let confirm = true;
        let now = new Date().getTime();
        for(let x=0;x<this.skill_slot_count;x++)
        {
            if(this.target.skill[x+((this.skill_slot.value-1)*this.skill_slot_count)])
                if(this.target.skill[x+((this.skill_slot.value-1)*this.skill_slot_count)].coolTime>now) confirm = false;
            if(this.target.skill[x+(this.target.skill_slot-1)*this.skill_slot_count])
                if(this.target.skill[x+(this.target.skill_slot-1)*this.skill_slot_count].coolTime>now) confirm = false;

        }

        if(confirm)
        {
            for(let x=0;x<this.skill_slot_count;x++)
            {
                if(this.target.skill[x+((this.skill_slot.value-1)*this.skill_slot_count)])
                    this.char_set_skill(this.target,x,this.target.skill[x+((this.skill_slot.value-1)*this.skill_slot_count)].no);
                else
                    this.char_set_skill(this.target,x,0);
            }
            this.target.skill_slot = this.skill_slot.value;
            return true;
        }
        else
            return false;
    }
    static char_set_skill(char, number, skill_no) { //0은 삭제
        if(number>=4) return;
        if (this.target == char) {
            this.skill_button[number].coolCover.height = 0;
            this.skill_button[number].coolText.visible = false;
            this.skill_button[number].banned.visible = false;
            this.skill_button[number].auto_effect.visible = false;
            if (skill_no == 0) {
                this.skill_button[number].icon.texture = "empty_sprite.png";
            } else {
                let skill = Info.active(skill_no,true);
                //console.log(skill_no,skill);
                if(!skill.weapon.all)
                {//사용가능무기가all이아닌경우
                    let item = Info.item(this.target.equip.weapon);
                    if(!skill.weapon[item.category])
                    {
                        item = Info.item(this.target.equip.auxiliary);
                        if(!skill.weapon[item.category])
                            this.skill_button[number].banned.visible=true;
                    }
                }
                this.skill_button[number].icon.texture = "active_" + skill.icon + ".png";

                this.skill_button[number].icon.width = 84;
                this.skill_button[number].icon.height = 84;

                if(this.target.auto_skill[number]&&this.target.auto)
                    this.skill_button[number].auto_effect.visible = true;
            }

        }
    }
    static set_quick(number, item_no) {
        option.set_item_quick(number, item_no);
        if (item_no == 0) {
            this.quick_button[number].icon.texture = "empty_sprite.json";
            this.quick_button[number].count.text = "";
        } else {
            let item = Info.item(item_no);
            let adj = Info.img_adj_inven(item.img);
            this.quick_button[number].icon.texture = item.img;
            this.quick_button[number].icon.scale = adj.scale;


            this.bottomWindow['inven'].slot[number].icon.texture = item.img;
            this.bottomWindow['inven'].slot[number].icon.scale = adj.scale;
            this.bottomWindow['inven'].slot[number].icon.anchor.x = adj.anchor_x;
            this.bottomWindow['inven'].slot[number].icon.anchor.y = adj.anchor_y;
            this.bottomWindow['inven'].slot[number].button.sprite.texture = 'portrait_' + item.grade + '_background.png';
            this.bottomWindow['inven'].slot[number].frame.texture = 'portrait_' + item.grade + '.json';
            this.bottomWindow['inven'].slot[number].frame.speed = 1000;


            this.bottomWindow['inven'].slot[this.quick_selection].label.text = Info.lang('quickslot' + (this.quick_selection + 1));
            this.quick_selection = (number+1)%2;
            this.bottomWindow['inven'].slot[this.quick_selection].label.text = Info.lang('quickslot' + (this.quick_selection + 1)) + "{i-smallicon|condition_icon_130.png|icon}";
        }
    }

    static levelup(hero) {
        if (hero == this.target) {

            //체험판온리
            if(window.demo)
            {
                if(this.target.exp>470765061) {
                    this.target.exp=470765061;
                }
            }

            this.alert(2, hero.level);
            this.rewrite_UI(["HPMP", "status"]);

            let pass_info = Info.pass_list("growth_pass");
            for(let row in pass_info)
            {
                if(hero.level>=parseInt(row))
                {
                    if(!this.target.pass.growth_pass.fre[row])
                    {
                        this.on_new('pass');
                    }
                }
            }

            this.passive_equip.refresh();
            this.refresh_skill_slot();
            
            if(this.oblation.lock)
            {
                if(hero.level>=this.oblation.level)
                {
                    this.oblation.lock.destroy();
                    this.oblation.lock_text.destroy();
                    this.oblation.lock=null;
                    this.oblation.lock_text=null;
                    this.oblation.button.alpha=1;
                }
            }

            if(hero.level%100==0)
            {
                network.bitic({type:3,level:hero.level});
            }
            else if(hero.level%10==0)
            {
                network.log("hero","levelup",{value:hero.level,data:null});
            }
            Data.saveHero(this.target,[],true,true);
        }
    }

    static create_joystick(target) {
        this.target = target;
        this.joystick_cont = new WG.Container({ // 엔드 
            parent: this.rootCont
        });
        this.joystic_bg = new WG.Sprite('joystick_bg.png', {
            parent: this.joystick_cont,
            alpha: 1,
            scale: 1
        });
        this.joystic_active = new WG.Sprite('joystick_active.png', {
            parent: this.joystick_cont,
            alpha: 1,
            scale: 1
        });
        this.joystic_active.visible=false;
        this.joystic = new WG.Sprite('joystick.png', {
            parent: this.joystick_cont,
            alpha: 1,
            scale: 1
        });
        this.joystic_on = false;
        this.joystic_id = 0;

        this.joystick_cont.on('pointerdown', (e) => {
            this.joystic_id = e.data.identifier;
            this.joystic_on = true;
            this.joystic_active.visible=true;
            this.afk_start = new Date().realTime();
        });
        this.joystick_cont.on('pointerup', (e) => {
            if (e.data.identifier == this.joystic_id) {
                this.joystic_on = false;
                this.joystic_active.visible=false;
                this.target.mDir.x = 0;
                this.target.mDir.y = 0;
                this.joystic.x = 0;
                this.joystic.y = 0;
                
                //gameManager.community_move_tick = new Date().realTime();
                this.afk_start = new Date().realTime();
            }
        });
        this.joystick_cont.on('pointerupoutside', (e) => {
            if (e.data.identifier == this.joystic_id) {
                this.joystic_on = false;
                this.joystic_active.visible=false;
                this.target.mDir.x = 0;
                this.target.mDir.y = 0;
                this.joystic.x = 0;
                this.joystic.y = 0;
                this.afk_start = new Date().realTime();
            }
        });
        this.joystick_cont.on('pointermove', (e) => {
            if (this.joystic_on && e.data.identifier == this.joystic_id && !gameManager.pause) {
                let dir = {
                    x: e.calc.x - this.joystick_cont.x,
                    y: e.calc.y - this.joystick_cont.y
                };
                this.joystic.x = dir.x;
                this.joystic.y = dir.y;
                this.joystic_active.x = dir.x;
                this.joystic_active.y = dir.y;
                let jDir = Calc.normalize(dir);
                //console.log(Calc.getAngleDist(this.target.mDir,jDir));
                //if (Calc.getAngleDist(this.target.mDir, jDir) > 0.1) {
                    //let now = 
                //    gameManager.community_move_tick = 0;
                //}
                this.target.mDir = jDir;
                this.afk_start = new Date().realTime();
            }
        });

        this.target.attack = 0;
        this.attack_button = this.createToggleBtn({ //공격 버튼
            parent: this.bottomrightCont,
            x: -170,
            y: -370,
            sprite: 'attack_button.png',
            textFill: 0xffffff,
            zOrder: -1010,
            toggle: this.target.attack,
            toggle_rev: true,
            callback: () => {
                this.target.set_attack();
            }
        });
        

        // this.target_button = this.createBtn({ //타겟지정 버튼
        //     parent: this.bottomrightCont,
        //     x: -270,
        //     y: -370,
        //     zOrder: -1010,
        //     sprite: 'target.png',
        //     textFill: 0xffffff,
        //     callback: () => {
        //         gameManager.set_hero_target_auto(this.target, gameManager.monster_list, true);
        //     }
        // });


        this.auto_next_map = false;
        this.next_map_button = this.createToggleBtn({ //타겟지정 버튼
            parent: this.bottomrightCont,
            x: -100,
            y: -470,
            zOrder: -1010,
            scale:0.8,
            sprite: 'alllevelup_button.png',
            toggle:this.auto_next_map,
            callback: function() {
                //console.log(this.toggle);
                gameUI.auto_next_map=!this.toggle;
                gameUI.off_exclamation("movetonext");
            }
        });

        new WG.Sprite('alllevelup_sprite.json', {
            parent: this.next_map_button,
            scale:0.8
        });

        this.next_map_button.alpha=0.8;
        //this.next_map_button.scale=0.8;

        new WG.Text(Info.lang("movetonext"), {
            parent: this.next_map_button,
            fontSize: 26,
            fill: 0xffffff,
            fontWeight:"bold",
            fontFamily: 'NotoSansKR-Regular',
            align:"center"
        });

        this.skill_button = [];
        for (let x = 0; x < 4; x++) {
            this.skill_button[x] = {};
            this.skill_button[x].button = this.createBtn({ //스킬 버튼
                parent: this.bottomrightCont,
                sprite: 'skill_background.png',
                callback: () => {
                    let number = x + ((this.skill_slot.value-1)*this.skill_slot_count);
                    let button_number = x;
                    if (this.target.auto) {
                        if(this.target.skill[number])
                        {
                            let weapon = true;
                            let skill = Info.active(this.target.skill[number].no,true);
                            if(!skill.weapon.all)
                            {//사용가능무기가all이아닌경우
                                let item = Info.item(this.target.equip.weapon);
                                if(!skill.weapon[item.category])
                                {
                                    weapon = false;
                                    this.alert(1, Info.lang("imweapon"),{deny:true});
                                }
                            }
                            if(weapon)
                            {
                                if (this.target.auto_skill[button_number]) {
                                    this.skill_button[button_number].auto_effect.visible = false;
                                    this.target.auto_skill[button_number] = false;
                                } else {
        
                                    this.skill_button[button_number].auto_effect.visible = true;
                                    this.target.auto_skill[button_number] = true;
                                }
                            }
                            
                        }
                        
                    } else {
                        let err = this.target.use_skill(number);
                        switch (err) {
                            case 'target':
                                this.alert(1, Info.lang("youneedtarget"),{deny:true});
                                break;
                            case 'mp':
                                this.alert(1, Info.lang("notenoughmp"),{deny:true});
                                break;
                            case 'notnow':
                                this.alert(1, Info.lang("notnowskill"),{deny:true});
                                break;
                            case 'weapon':
                                //this.alert(1,Info.vText(Info.lang("plweapon"),{weapon_type:Info.lang(info.action)}));
                                this.alert(1, Info.lang("imweapon"),{deny:true});
                                break;
                        }
                    }
                }
            });
            this.skill_button[x].icon = new WG.Sprite('empty_sprite.png', {
                parent: this.skill_button[x].button
            });

            this.skill_button[x].coolCover = new WG.Sprite('pattern1.png', {
                parent: this.skill_button[x].button,
                y: 42,
                alpha: 0.5
            });
            this.skill_button[x].coolCover.width = 84;
            this.skill_button[x].coolCover.height = 0;
            this.skill_button[x].coolCover.anchor.y = 1;
            this.skill_button[x].coolText = new WG.Text("0", {
                parent: this.skill_button[x].button,
                fontSize: 30,
                fill: 0xffffff,
                alpha: 0.8,
                stroke: 0x000000,
                strokeThickness: 5
            });
            this.skill_button[x].coolText.visible = false;
            this.skill_button[x].frame = new WG.Sprite('skill_frame.png', {
                parent: this.skill_button[x].button
            });
            this.skill_button[x].auto_effect = new WG.Sprite('skill_auto_effect.json', {
                parent: this.skill_button[x].button
            });
            this.skill_button[x].auto_effect.visible = false;
            this.skill_button[x].banned = new WG.Sprite('banned.png', {
                parent: this.skill_button[x].button
            });
            this.skill_button[x].banned.visible=false;
            this.skill_button[x].lock = new WG.Sprite('lock.png', {
                parent: this.skill_button[x].button
            });
            this.skill_button[x].lock.visible=true;
            this.skill_button[x].lock_text = new WG.Text("lv"+Calc.active_slot_level(x), {
                parent: this.skill_button[x].button,
                fontSize: 30,
                fill: 0xffffff,
                alpha: 0.8,
                stroke: 0x000000,
                strokeThickness: 5
            });
            this.skill_button[x].lock_text.visible = false;
        }
        this.skill_button[0].button.x = -170;
        this.skill_button[0].button.y = -270;
        this.skill_button[1].button.x = -70;
        this.skill_button[1].button.y = -270;
        this.skill_button[2].button.x = -170;
        this.skill_button[2].button.y = -170;
        this.skill_button[3].button.x = -70;
        this.skill_button[3].button.y = -170;
        this.refresh_skill_slot();


        this.quick_button = [];
        for (let x = 0; x < 2; x++) {
            this.quick_button[x] = {};
            this.quick_button[x].button = this.createBtn({ //아이템 버튼
                parent: this.bottomrightCont,
                sprite: 'portrait_0_background.png',
                callback: () => {
                    if (Map.info.sub_type == "pvp") {
                        this.alert(1, "nothere",{deny:true});
                        return;
                    }
                    this.use_item(this.item_quick[x])
                }
            });
            this.quick_button[x].icon = new WG.Sprite('empty_sprite.json', {
                parent: this.quick_button[x].button,
                scaleMode: Info.pixel()
            });
            this.quick_button[x].coolCover = new WG.Sprite('pattern1.png', {
                parent: this.quick_button[x].button,
                y: 39,
                alpha: 0.5
            });
            this.quick_button[x].coolCover.width = 78;
            this.quick_button[x].coolCover.height = 0;
            this.quick_button[x].coolCover.anchor.y = 1;
            this.quick_button[x].coolText = new WG.Text("0", {
                parent: this.quick_button[x].button,
                fontSize: 30,
                fill: 0xffffff,
                alpha: 0.5,
                stroke: 0x000000,
                fontFamily: 'NotoSansKR-Regular',
                strokeThickness: 3
            });
            this.quick_button[x].coolText.visible = false;
            this.quick_button[x].frame = new WG.Sprite('portrait_0.png', {
                parent: this.quick_button[x].button
            });
            this.quick_button[x].count = new WG.Text("", {
                parent: this.quick_button[x].button,
                fontSize: 26,
                x: 20,
                y: 20,
                fill: 0xffffff,
                alpha: 0.5,
                stroke: 0x000000,
                fontFamily: 'NotoSansKR-Regular',
                strokeThickness: 3
            });

        }
        this.quick_button[0].button.x = -270;
        this.quick_button[0].button.y = -270;
        this.quick_button[1].button.x = -270;
        this.quick_button[1].button.y = -170;


        
        this.auto_button = this.createToggleBtn({ //오토 버튼
            parent: this.bottomrightCont,
            x: -70,
            y: -370,
            zOrder: -1010,
            sprite: 'auto.png',
            textFill: 0xffffff,
            toggle: this.target.auto,
            toggle_rev:true,
            callback: () => {
                this.off_exclamation('auto');
                if (this.target.auto) {
                    this.target.auto = 0;
                    this.target.set_attack(0);
                    this.attack_button.tint = this.attack_button.defaultTint;
                    this.attack_button.toggle = false;
                    this.auto_effect.visible = false;
                    for (let x = 0; x < 4; x++) {
                        this.skill_button[x].auto_effect.visible = false;
                    }
                } else {
                    this.target.auto = 1;
                    this.target.set_attack(1);
                    this.attack_button.tint = this.attack_button.onTint;
                    this.attack_button.toggle = true;
                    this.auto_effect.visible = true;
                    this.auto_glow_function();
                    for (let x = 0; x < 4; x++) {
                        if (this.target.auto_skill[x])
                            if(this.target.skill[x])
                                this.skill_button[x].auto_effect.visible = true;
                    }
                }
            }
        });

        this.auto_effect = new WG.Sprite('auto_glow.png', {
            parent: this.bottomrightCont,
            x: -70,
            y: -370,
            zOrder: -1010,
        });
        this.auto_effect.visible = false;


        this.skill_slot = this.createSbox({//세트선택
            parent: this.bottomrightCont,
            sprite: "select_button.png",
            fontSize: 28,
            x: -270,
            y: -350,
            zOrder: -1010,
            scale:0.75,
            type:"up",
            stroke:0x000000,
            strokeThickness:3,
            list: ["set1","set2","set3"],
            values: [1,2,3],
            default: option.get_skill_set()
        }, () => {
            if(!this.char_skill_set())
            {
                this.alert(1, "cannotchangeincooltime",{deny:true});
                this.skill_slot.redo();
            }
            else
            {
                option.set_skill_set(this.skill_slot._value);
            }
        });
        this.skill_slot.visible=false;

        this.char_skill_set()//스킬슬롯초기값세팅

    }

    static clear() {
        for (let row in this.minimap_dots) {
            //console.log(row);
            this.minimap_dots[row].destroy();
            delete this.minimap_dots[row];
        }

        this.target.target = null;
    }

    static get_stat_color(type,now=0) {
        let color = 0xffffff;
        if(now == 0) return color;
        if(this.target.get_variable(type)!=now)
        {
            color = 0x0fcfff;
        }
        else
        {
            if (this.target.var_stat[type]) {
                if (this.target.var_stat[type] > this.target.stat[type])
                    color = 0x2acc2a;
                else if (this.target.var_stat[type] < this.target.stat[type])
                    color = 0xd02727;
            }
            if (this.target.var_stat.add[type]) {
                if (this.target.var_stat.add[type] > 0)
                    color = 0x2acc2a;
                else if (this.target.var_stat.add[type] < 0)
                    color = 0xd02727;
            } else if (this.target.var_stat.mul[type]) color = 0x2acc2a;
            let buff = this.target.apply_buff(type, 100);
            if (buff > 100) color = 0x2acc2a;
            else if (buff < 100) color = 0xd02727;
        }
        
        //if(this.stat[type]) color = 0xd8e000;
        return color;
    }

    static reset_UI(type) {
        //console.log(type);
        if (type == "HPMP") {

            let stat = this.target.variable_stat();
            stat = Calc.stat_sum(stat, this.stat);
            let maxhp = this.target.get_variable("MAXHP", stat);
            let _maxhp = this.target.get_variable("MAXHP");

            if (_maxhp != this.target.maxHP) //타겟의 맥스치가 조정되었을 경우 HP
            {
                //console.log(maxhp,this.target.maxHP,this.target.hp,(maxhp/this.target.maxHP),Math.floor(this.target.hp*(maxhp/this.target.maxHP)));
                this.target.hp = Math.floor(this.target.hp * (maxhp / this.target.maxHP));
                //if(maxhp<this.target.hp) this.target.hp=maxhp;
                this.target.maxHP = maxhp;
            }

            if (_maxhp < this.target.hp) this.target.hp = _maxhp;



            //if(t)

            let barrier = "";
            if (this.target.barrier > 0) barrier += "(" + this.target.barrier + ")";
            let hp = this.target.hp;
            this.hero_hp_text.text = hp + ' / ' + maxhp + " " + barrier;
            this.hero_hp_bar.width = 222 * ((hp + this.target.barrier) / (maxhp + this.target.barrier));
            this.hero_barrier_bar.width = 222 * (this.target.barrier / (maxhp + this.target.barrier));
            this.hero_barrier_bar.x = 8 + 222 * ((hp) / (maxhp + this.target.barrier));
            //this.hero_barrier_bar.x=282-(274-(274*(hp/(maxhp))));


            this.bottomWindow["status"].HPText.text = "HP : " + hp + " / " + maxhp + " " + barrier;
            this.bottomWindow["status"].HPText.fill = this.get_stat_color("MAXHP",maxhp);

            let maxmp = this.target.get_variable("MAXMP", stat);
            let _maxmp = this.target.get_variable("MAXMP");

            if (_maxmp != this.target.maxMP) //타겟의 맥스치가 조정되었을 경우 MP
            {
                this.target.mp = Math.floor(this.target.mp * (maxmp / this.target.maxMP));
                this.target.maxMP = maxmp;
            }

            if (_maxmp < this.target.mp) this.target.mp = _maxmp;

            let mp = this.target.mp;
            this.hero_mp_text.text = mp + ' / ' + maxmp;
            this.hero_mp_bar.width = 222 * (mp / maxmp);
            this.bottomWindow["status"].MPText.text = "MP : " + mp + " / " + maxmp;
            this.bottomWindow["status"].MPText.fill = this.get_stat_color("MAXMP",maxmp);
        } else if (type == "exp") {
            this.lvText.text = 'LV. ' + this.level + ' ' + this.target.name;
            let maxexp = Info.get_exp(this.level + 1) - Info.get_exp(this.level);
            let exp = this.exp - Info.get_exp(this.level);
            this.exptext.text = Math.floor((exp / maxexp) * 10000) / 100 + '%';
            this.exp_bar.width = 143 * (exp / maxexp);

            this.bottomWindow["status"].cexpText.text = Info.lang("current_exp") + " : " + exp;
            this.bottomWindow["status"].rexpText.text = Info.lang("remain_exp") + " : " + (maxexp - exp);
        } else if (type == "wealth") {
            this.goldtext.text = Calc.NumberFormat(this.gold);
            this.gemtext.text = Calc.NumberFormat(this.gem);
        } else if (type == "status") {
            let stat = this.target.variable_stat();
            let _stat = {};
            //console.log(stat);
            for(let s in this.stat)
            {
                if(s!="obl")
                    _stat[s] = Math.floor(this.stat[s]*(this.target.stat.obl[s]/100+1));
                    
            }

            
            let stat_list = ['str','hea','int','dex','wil','luc'];
            for(let x=0;x<6;x++)
            {
                //oblation
                this.oblation.btn[x].stat.text = Info.lang(stat_list[x])+" : +"+Math.floor(this.target.stat.obl[stat_list[x]])+"%\n"+Info.lang("now_"+stat_list[x])+" : "+this.target.get_variable(stat_list[x]);

                //rstat
                this.bottomWindow["status"]['r'+stat_list[x]].text = this.target.stat[stat_list[x]];
            }
            
            stat = Calc.stat_sum(stat, _stat);
            
            this.combatText.text = Info.lang('combat') + " : " + this.target.get_variable("combat", stat);
            let recHP = this.target.get_variable("recHP", stat);
            this.bottomWindow["status"].rhpText.text = Info.lang("rec_hp") + " : " + recHP;
            this.bottomWindow["status"].rhpText.fill = this.get_stat_color("recHP",recHP);
            let recMP = this.target.get_variable("recMP", stat);
            this.bottomWindow["status"].rmpText.text = Info.lang("rec_mp") + " : " + recMP;
            this.bottomWindow["status"].rmpText.fill = this.get_stat_color("recMP",recMP);
            let PDamage = this.target.get_variable("PDamage", stat);
            this.bottomWindow["status"].mdmgText.text = Info.lang("PDamage") + " : " + PDamage;
            this.bottomWindow["status"].mdmgText.fill = this.get_stat_color("PDamage",PDamage);
            let SDamage = this.target.get_variable("SDamage", stat);
            this.bottomWindow["status"].sdmgText.text = Info.lang("SDamage") + " : " + SDamage;
            this.bottomWindow["status"].sdmgText.fill = this.get_stat_color("SDamage",SDamage);
            let defence = this.target.get_variable("defence", stat);
            this.bottomWindow["status"].defText.text = Info.lang("defence") + " : " + (this.target.get_variable("defenceRate", stat) * 100).toFixed(2) + "% (" + defence + ")";
            this.bottomWindow["status"].defText.fill = this.get_stat_color("defence",defence);
            let sDefence = this.target.get_variable("sDefence", stat)
            this.bottomWindow["status"].sdefText.text = Info.lang("sDefence") + " : " + (this.target.get_variable("sDefenceRate", stat) * 100).toFixed(2) + "% (" + sDefence + ")";
            this.bottomWindow["status"].sdefText.fill = this.get_stat_color("sDefence",sDefence);
            let attackSpeed = this.target.get_variable("attackSpeed", stat);
            this.bottomWindow["status"].aspeedText.text = Info.lang("attack_speed") + " : " + attackSpeed;
            this.bottomWindow["status"].aspeedText.fill = this.get_stat_color("attackSpeed",attackSpeed);
            let moveSpeed = this.target.get_variable("moveSpeed", stat);
            this.bottomWindow["status"].mspeedText.text = Info.lang("move_speed") + " : " + moveSpeed;
            this.bottomWindow["status"].mspeedText.fill = this.get_stat_color("moveSpeed",moveSpeed);

            let avoid = this.target.get_variable("avoid", stat);
            // this.bottomWindow["status"].avoidText.text = Info.lang("avoid") + " : " + avoid;
            // this.bottomWindow["status"].avoidText.fill = this.get_stat_color("avoid",avoid);
            this.bottomWindow["status"].avoidRateText.text = Info.lang("avoidRate") + " : " + (this.target.get_variable("avoidRate", stat) * 100).toFixed(2) + "%";
            this.bottomWindow["status"].avoidRateText.fill = this.get_stat_color("avoid",avoid);
            let critical = this.target.get_variable("critical", stat);
            // this.bottomWindow["status"].criticalText.text = Info.lang("critical") + " : " + critical;
            // this.bottomWindow["status"].criticalText.fill = this.get_stat_color("critical",critical);
            let PCritical = this.target.get_variable("PCritical", stat);
            this.bottomWindow["status"].PCriticalText.text = Info.lang("PCritical") + " : " + (PCritical * 100).toFixed(2) + "%";
            this.bottomWindow["status"].PCriticalText.fill = this.get_stat_color("PCritical",PCritical);
            let SCritical = this.target.get_variable("SCritical", stat);
            this.bottomWindow["status"].SCriticalText.text = Info.lang("SCritical") + " : " + (SCritical * 100).toFixed(2) + "%";
            this.bottomWindow["status"].SCriticalText.fill = this.get_stat_color("SCritical",SCritical);
            this.bottomWindow["status"].PCriticalRateText.text = Info.lang("PCriticalRate") + " : " + (this.target.get_variable("PCriticalRate", stat) * 100).toFixed(2) + "%";
            this.bottomWindow["status"].PCriticalRateText.fill = this.get_stat_color("critical",critical);
            this.bottomWindow["status"].SCriticalRateText.text = Info.lang("SCriticalRate") + " : " + (this.target.get_variable("SCriticalRate", stat) * 100).toFixed(2) + "%";
            this.bottomWindow["status"].SCriticalRateText.fill = this.get_stat_color("critical",critical);
            let absHP = this.target.get_variable("absHP", stat);
            this.bottomWindow["status"].absHPText.text = Info.lang("absHP") + " : " + (absHP * 100).toFixed(2) + "%";
            this.bottomWindow["status"].absHPText.fill = this.get_stat_color("absHP",absHP);
            let absMP = this.target.get_variable("absMP", stat);
            this.bottomWindow["status"].absMPText.text = Info.lang("absMP") + " : " + (absMP);
            this.bottomWindow["status"].absMPText.fill = this.get_stat_color("absMP",absMP);
            let RDamage = this.target.get_variable("RDamage", stat);
            this.bottomWindow["status"].RDamageText.text = Info.lang("RDamage") + " : " + (RDamage * 100).toFixed(2) + "%";
            this.bottomWindow["status"].RDamageText.fill = this.get_stat_color("RDamage",RDamage);
            this.bottomWindow["status"].rangeText.text = Info.lang("range") + " : " + this.target.get_variable("range", stat) / 50 + "m";
            this.bottomWindow["status"].rangeText.fill = this.get_stat_color("range");
            let recCool = this.target.get_variable("recCool", stat);
            this.bottomWindow["status"].recCoolText.text = Info.lang("recCool") + " : " + (this.target.get_variable("recCool", stat) * 100).toFixed(2) + "%";
            this.bottomWindow["status"].recCoolText.fill = this.get_stat_color("recCool",recCool);
            let penetration = this.target.get_variable("penetration", stat);
            this.bottomWindow["status"].penetrationText.text = Info.lang("penetration") + " : " + (penetration * 100).toFixed(2) + "%";
            this.bottomWindow["status"].penetrationText.fill = this.get_stat_color("penetration",penetration);
            let dropRate = this.target.get_variable("dropRate", stat);
            this.bottomWindow["status"].dropRateText.text = Info.lang("dropRate") + " : " + (dropRate * 100).toFixed(2) + "%";
            this.bottomWindow["status"].dropRateText.fill = this.get_stat_color("dropRate",dropRate);

            //스텟
            this.bottomWindow["status"].str.text = stat.str;
            this.bottomWindow["status"].str.fill = this.get_stat_color("str",stat.str);
            this.bottomWindow["status"].hea.text = stat.hea;
            this.bottomWindow["status"].hea.fill = this.get_stat_color("hea",stat.hea);
            this.bottomWindow["status"].int.text = stat.int;
            this.bottomWindow["status"].int.fill = this.get_stat_color("int",stat.int);
            this.bottomWindow["status"].dex.text = stat.dex;
            this.bottomWindow["status"].dex.fill = this.get_stat_color("dex",stat.dex);
            this.bottomWindow["status"].wil.text = stat.wil;
            this.bottomWindow["status"].wil.fill = this.get_stat_color("wil",stat.wil);
            this.bottomWindow["status"].luc.text = stat.luc;
            this.bottomWindow["status"].luc.fill = this.get_stat_color("luc",stat.luc);

            
            this.target.prog_quest("str",this.target.get_variable("str"),true,false);
            this.target.prog_quest("hea",this.target.get_variable("hea"),true,false);
            this.target.prog_quest("int",this.target.get_variable("int"),true,false);
            this.target.prog_quest("dex",this.target.get_variable("dex"),true,false);
            this.target.prog_quest("wil",this.target.get_variable("wil"),true,false);
            this.target.prog_quest("luc",this.target.get_variable("luc"),true,false);
            //this.refresh_quest();

            let total_stat = this.stat.str + this.stat.hea + this.stat.int + this.stat.dex + this.stat.wil + this.stat.luc;

            let remain_stat = this.target.remain_stat_point()
            this.bottomWindow["status"].point.text = Info.lang("able_point") + " : " + (remain_stat - total_stat);

            if(remain_stat>0) this.on_new('status');
            else    this.off_new('status');

            this.status_reset_button_text.text = Info.lang("reset")+"\n{i-smallicon|gem_icon.png|icon} - "+(this.target.total_stat()-12);
        }
    }
    static keyboard_event(key,type="down")
    {//키보드조작부(개발용)
        //console.log(key,type);
        switch(key)
        {
            case "Enter":
                this.chat.postbutton.effect();
                this.chat.postbutton.callback();
                break;
            case '1':
                if(type=="down" && !this.chat.on) {
                    this.quick_button[0].button.effect();
                    this.quick_button[0].button.event();
                }
                break;
            case '2':
                if(type=="down" && !this.chat.on) {
                    this.quick_button[1].button.effect();
                    this.quick_button[1].button.event();
                }
                break;
            case "a": case "A":
                if(type=="down" && !this.chat.on) {
                    this.auto_button.effect();
                    this.auto_button.event();
                }
                break;
            case "s": case "S":
                if(type=="down" && !this.chat.on) {
                    this.attack_button.effect();
                    this.attack_button.event();
                }
                break;
            case "d": case "D":
                if(type=="down" && !this.chat.on) {
                    this.target_button.effect();
                    this.target_button.event();
                }
                break;
            case "q": case "Q":
                if(type=="down" && !this.chat.on) {
                    this.skill_button[0].button.effect();
                    this.skill_button[0].button.event();
                }
                break;
            case "w": case "W":
                if(type=="down" && !this.chat.on) {
                    this.skill_button[1].button.effect();
                    this.skill_button[1].button.event();
                }
                break;
            case "e": case "E":
                if(type=="down" && !this.chat.on) {
                    this.skill_button[2].button.effect();
                    this.skill_button[2].button.event();
                }
                break;
            case "r": case "R":
                if(type=="down" && !this.chat.on) {
                    this.skill_button[3].button.effect();
                    this.skill_button[3].button.event();
                }
                break;
            case "ArrowUp":
                if(type=="up") this.target.mDir.y=0;
                break;
            case "ArrowLeft":
                if(type=="up") this.target.mDir.x=0;
                break;
            case "ArrowDown":
                if(type=="up") this.target.mDir.y=0;
                break;
            case "ArrowRight":
                if(type=="up") this.target.mDir.x=0;
                break;
        }

        if(type=="down"){
            if(!this.keyboard[key]) this.keyboard[key]=true;
        }
        else if(type=="up"){
            if(this.keyboard[key]) delete this.keyboard[key];
        }

        if(this.keyboard["ArrowUp"]) this.target.mDir.y=-1;
        if(this.keyboard["ArrowLeft"]) this.target.mDir.x=-1;
        if(this.keyboard["ArrowDown"]) this.target.mDir.y=1;
        if(this.keyboard["ArrowRight"]) this.target.mDir.x=1;

        //console.log(this.target.mDir);
        
        if(this.keyboard["ArrowUp"]||this.keyboard["ArrowLeft"]||this.keyboard["ArrowDown"]||this.keyboard["ArrowRight"])
            this.joystic_on=true;
        else
            this.joystic_on=false;

    }
    static stat_point(type, value) {
        let total_stat = this.stat.str + this.stat.hea + this.stat.int + this.stat.dex + this.stat.wil + this.stat.luc;
        let remain = this.target.remain_stat_point();
        remain -= total_stat;
        if (remain >= value)
            this.stat[type] += value;
        else
            this.stat[type] += remain;
        if (remain == 0) actionManager.emphasis(this.bottomWindow["status"].point);
        if (this.stat[type]) {
            this.bottomWindow["status"]['_' + type].text = "(+" + this.stat[type] + ")";
            this.rewrite_UI(["HPMP", "status"]);
            if (!this.statSaveUI.cont.visible) {
                this.statSaveUI.cont.visible = true;
                if(this.statSaveUI.timer)
                    this.statSaveUI.timer.stop();
                this.statSaveUI.timer = new WG.Timer({
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onStart: null,
                    onProgress: progress => {
                        if(!this.statSaveUI.cont.height) this.statSaveUI.cont.height=1;
                        this.statSaveUI.cont.height = 67 * progress;
                        this.bottomWindow["status"].stat_cont.y = 600 + (80 * progress);
                    },
                    onComplete: null
                });
            }
        }

    }
    static create_bottomwindow(cont, menu) {
        this.bottomWindow[menu] = {};
        if (menu == "status") {
            this.bottomWindow[menu].tap_bg = new WG.Sprite('pattern3.png', {
                parent: cont,
                x: 0,
                y: 0,
                alpha: 1,
            });
            this.bottomWindow[menu].tap_bg.anchor.x = 0;
            this.bottomWindow[menu].tap_bg.anchor.y = 0;
            this.bottomWindow[menu].tap_bg.width = this.UIScreen.w;
            this.bottomWindow[menu].tap_bg.height = 245;

            this.statSaveUI = {};
            this.statSaveUI.cont = new WG.Container({ // 인벤 
                parent: cont,
                x: this.UIScreen.w,
                y: 600
            });
            this.statSaveUI.save = this.createBtn({
                parent: this.statSaveUI.cont,
                x: -130,
                sprite: 'alllevelup_button.png',
                text: Info.lang("save"),
                textFill: 0xffffff,
                callback: () => {
                    for (let row in this.stat) {
                        if (this.stat[row])
                            this.target.add_stat(row, this.stat[row]);
                        this.stat[row] = 0;
                        this.bottomWindow[menu]['_' + row].text = "";
                    }
                    //Data.saveHero(this.target, ["stat"],true);
                    this.refresh_quest();
                    //this.rewrite_UI(["HPMP","status"]);
                    if (this.statSaveUI.cont.visible) {
                        new WG.Timer({
                            duration: 200,
                            delay: 0,
                            easing: WG.Easing.easeOutExpo,
                            onStart: null,
                            onProgress: progress => {
                                this.statSaveUI.cont.height = 67 * (1 - progress) + 1;
                                this.bottomWindow[menu].stat_cont.y = 600 + (80 * (1 - progress));
                            },
                            onComplete: () => {
                                this.statSaveUI.cont.visible = false;
                            }
                        });
                    }
                }
            });
            let emphasis_save = new WG.Sprite('alllevelup_sprite.json', {
                parent: this.statSaveUI.save
            });
            this.statSaveUI.cancel = this.createBtn({
                parent: this.statSaveUI.cont,
                x: -300,
                sprite: 'negative_button.png',
                text: Info.lang("cancel"),
                textFill: 0xffffff,
                callback: () => {
                    for (let row in this.stat) {
                        this.stat[row] = 0;
                        this.bottomWindow[menu]['_' + row].text = "";
                    }
                    this.rewrite_UI(["HPMP", "status"]);
                    if (this.statSaveUI.cont.visible) {
                        new WG.Timer({
                            duration: 200,
                            delay: 0,
                            easing: WG.Easing.easeOutExpo,
                            onStart: null,
                            onProgress: progress => {
                                this.statSaveUI.cont.height = 67 * (1 - progress) + 1;
                                this.bottomWindow[menu].stat_cont.y = 600 + (80 * (1 - progress));
                            },
                            onComplete: () => {
                                this.statSaveUI.cont.height = 1;
                                this.statSaveUI.cont.visible = false;
                            }
                        });
                    }
                }
            });
            this.statSaveUI.cont.visible = false;


            //봉헌
            this.oblation_window();
            this.oblation.level = 100;
            this.oblation.button = this.createBtn({
                parent: cont,
                x: this.UIScreen.w/2-270,
                y:300,
                sprite: 'positive_summon_button.png',
                callback: () => {
                    if(this.target.level>=this.oblation.level)
                        this.oblation.open();
                    else
                        this.alert(1,Info.vText(Info.lang("need_more_level"),{level:this.oblation.level}));
                }
            });
            this.oblation.button.visible=false;//신전임시삭제
            this.oblation.button.sprite.width=84;
            this.oblation.button.sprite.height=84;
            new WG.Sprite('nation_icon_1.png', {
                parent: this.oblation.button
            });
            new WG.Text(Info.lang("oblation"), {
                parent: this.oblation.button,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 24,
                y:25,
                fontWeight:'bold',
                strokeThickness: 3,
                fill: 0xeaca78,
                stroke: 0x2c1408
            });

            if(this.target.level<this.oblation.level)
            {
                this.oblation.button.alpha=0.6;
                this.oblation.lock = new WG.Sprite('lock.png', {
                    parent: this.oblation.button
                });
                this.oblation.lock_text = new WG.Text("lv.100", {
                    parent: this.oblation.button,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 24,
                    fontWeight:'bold',
                    strokeThickness: 3,
                    fill: 0xffffff,
                    stroke: 0x000000
                });
            }
            

            //타이틀
            this.title_window();
            this.title.button = this.createBtn({
                parent: cont,
                x: this.UIScreen.w/2-20,
                y:300,
                sprite: 'positive_long_button.png',
                callback: () => {
                    this.title.create_list();
                    this.title.cont.visible = true;
                    new WG.Action(this.title.cont, {
                        value: "x",
                        to: 0,
                        duration: 250,
                        delay: 0,
                        easing: WG.Easing.easeOutExpo,
                        onComplete: () => {}
                    });
                }
            });
            
            this.title.button_text = new WG.Text(Info.lang("no_title"), {
                parent: this.title.button,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 26,
                fontWeight:'bold',
                strokeThickness: 3,
                fill: 0xffffff
            });
            if(this.target.title.inuse)
            {
                let hero_title = Info.title(this.target.title.inuse);
                this.title.button_text.text = Info.lang(hero_title.name);
                this.title.button_text.fill = hero_title.color;
                this.title.button_text.stroke = hero_title.stroke;
            }

            this.status_reset_button = this.createBtn({
                parent: cont,
                x: this.UIScreen.w/2+240,
                y:300,
                sprite: 'negative_button.png',
                callback: () => {
                    if((this.target.total_stat()-12)<=0)
                    {
                        this.alert(1,Info.lang("dontneedstatusreset"));
                    }
                    else
                    {
                        this.confirm(1, "status_reset_message", Info.lang("reset")+"\n{i-smallicon|gem_icon.png|icon} - "+(this.target.total_stat()-12), ()=>{
                            if(this.target.wealth['gem']>=this.target.total_stat()-12)
                            {

                                network.log("stat_reset","",{gem:this.target.total_stat()-12});


                                this.target.get_wealth('gem',-(this.target.total_stat()-12),false);

                                this.target.stat_reset(false);
                                    
                                this.rewrite_UI(["status"]);
                               //console.log(this.target.total_stat())

                                //Data.saveHero(this.target,["stat","wealth"],true);
                            }
                            
                        }, null,20);
                    }
                }
            });
            this.status_reset_button_text = new WG.Text(Info.lang("reset")+"\n{i-smallicon|gem_icon.png|icon} - "+(this.target.total_stat()-12), {
                parent: this.status_reset_button,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 20,
                fontWeight:'bold',
                align:"center",
                fill: 0xffffff
            });


            let ty = 0;
            let yTerm = 40;
            let xTerm = 30;
            let x = (WG.Screen.gameSize.width) / 2 + xTerm;

            this.bottomWindow[menu].stat_cont = new WG.Container({ // 인벤 
                parent: cont,
                x:0,
                y: 600
            });

            this.bottomWindow[menu].HPText = new WG.Text("HP : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].penetrationText = new WG.Text(Info.lang("penetration") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].penetrationText.anchor.x = 0;
            // this.bottomWindow[menu].avoidText = new WG.Text(Info.lang("avoid") + " : ", {
            //     parent: this.bottomWindow[menu].stat_cont,
            //     fontFamily: 'NotoSansKR-Regular',
            //     x: x,
            //     y: ty,
            //     fontSize: 26,
            //     fill: 0xffffff,
            // });
            // this.bottomWindow[menu].avoidText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].HPText.anchor.x = 0;
            this.bottomWindow[menu].MPText = new WG.Text("MP : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].avoidRateText = new WG.Text(Info.lang("avoidRate") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].avoidRateText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].MPText.anchor.x = 0;
            this.bottomWindow[menu].cexpText = new WG.Text(Info.lang("current_exp") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].PCriticalText = new WG.Text(Info.lang("PCritical") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].PCriticalText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].cexpText.anchor.x = 0;
            this.bottomWindow[menu].rexpText = new WG.Text(Info.lang("remain_exp") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].SCriticalText = new WG.Text(Info.lang("SCritical") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].SCriticalText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].rexpText.anchor.x = 0;
            this.bottomWindow[menu].rhpText = new WG.Text(Info.lang("rec_hp") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].PCriticalRateText = new WG.Text(Info.lang("PCriticalRate") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].PCriticalRateText.anchor.x = 0;
            // this.bottomWindow[menu].criticalText = new WG.Text(Info.lang("critical") + " : ", {
            //     parent: this.bottomWindow[menu].stat_cont,
            //     fontFamily: 'NotoSansKR-Regular',
            //     x: x,
            //     y: ty,
            //     fontSize: 26,
            //     fill: 0xffffff,
            // });
            // this.bottomWindow[menu].criticalText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].rhpText.anchor.x = 0;
            this.bottomWindow[menu].rmpText = new WG.Text(Info.lang("rec_mp") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].SCriticalRateText = new WG.Text(Info.lang("SCriticalRate") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].SCriticalRateText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].rmpText.anchor.x = 0;
            this.bottomWindow[menu].mdmgText = new WG.Text(Info.lang("PDamage") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].absHPText = new WG.Text(Info.lang("absHP") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].absHPText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].mdmgText.anchor.x = 0;
            this.bottomWindow[menu].sdmgText = new WG.Text(Info.lang("SDamage") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].absMPText = new WG.Text(Info.lang("absMP") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].absMPText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].sdmgText.anchor.x = 0;
            this.bottomWindow[menu].defText = new WG.Text(Info.lang("defence") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].RDamageText = new WG.Text(Info.lang("RDamage") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].RDamageText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].defText.anchor.x = 0;
            this.bottomWindow[menu].sdefText = new WG.Text(Info.lang("sDefence") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].rangeText = new WG.Text(Info.lang("range") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].rangeText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].sdefText.anchor.x = 0;
            this.bottomWindow[menu].aspeedText = new WG.Text(Info.lang("attack_speed") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].recCoolText = new WG.Text(Info.lang("recCool") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].recCoolText.anchor.x = 0;
            this.bottomWindow[menu].aspeedText.anchor.x = 0;
            ty += yTerm;
            this.bottomWindow[menu].mspeedText = new WG.Text(Info.lang("move_speed") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: xTerm,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].mspeedText.anchor.x = 0;
            
            //ty += yTerm;
            this.bottomWindow[menu].dropRateText = new WG.Text(Info.lang("dropRate") + " : ", {
                parent: this.bottomWindow[menu].stat_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: x,
                y: ty,
                fontSize: 26,
                fill: 0xffffff,
            });
            this.bottomWindow[menu].dropRateText.anchor.x = 0;


            this.bottomWindow[menu].stat_button_cont = new WG.Container({ // 능력치버튼cont 
                parent: cont,
                x:0,
                y: 410
            });

            let py = 0;
            let pTerm = 100;
            let px = 0;
            let pxTerm = (this.UIScreen.width) / 7;

            px += pxTerm;
            new WG.Text(Info.lang("str"), {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 30,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].rstr = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 8,
                fontSize: 16,
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                align: "center"
            });
            this.bottomWindow[menu].str = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 20,
                fontSize: 44,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu]._str = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 55,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].str_button = this.createBtn({
                parent: this.bottomWindow[menu].stat_button_cont,
                x: px,
                y: py + pTerm,
                sprite: 'plus_button.png',
                callback: (cnt=1) => {
                    this.stat_point("str", cnt);
                    //this.target.add_stat("str");
                }
            });
            px += pxTerm;
            new WG.Text(Info.lang("hea"), {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 30,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].rhea = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 8,
                fontSize: 16,
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                align: "center"
            });
            this.bottomWindow[menu].hea = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 20,
                fontSize: 44,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu]._hea = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 55,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].hea_button = this.createBtn({
                parent: this.bottomWindow[menu].stat_button_cont,
                x: px,
                y: py + pTerm,
                sprite: 'plus_button.png',
                callback: (cnt=1) => {
                    this.stat_point("hea", cnt);
                    //this.target.add_stat("hea");
                }
            });
            px += pxTerm;
            new WG.Text(Info.lang("int"), {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 30,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].rint = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 8,
                fontSize: 16,
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                align: "center"
            });
            this.bottomWindow[menu].int = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 20,
                fontSize: 44,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu]._int = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 55,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].int_button = this.createBtn({
                parent: this.bottomWindow[menu].stat_button_cont,
                x: px,
                y: py + pTerm,
                sprite: 'plus_button.png',
                callback: (cnt=1) => {
                    this.stat_point("int", cnt);
                    //this.target.add_stat("int");
                }
            });
            px += pxTerm;
            new WG.Text(Info.lang("dex"), {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 30,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].rdex = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 8,
                fontSize: 16,
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                align: "center"
            });
            this.bottomWindow[menu].dex = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 20,
                fontSize: 44,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu]._dex = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 55,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].dex_button = this.createBtn({
                parent: this.bottomWindow[menu].stat_button_cont,
                x: px,
                y: py + pTerm,
                sprite: 'plus_button.png',
                callback: (cnt=1) => {
                    this.stat_point("dex", cnt);
                    //this.target.add_stat("dex");
                }
            });
            px += pxTerm;
            new WG.Text(Info.lang("wil"), {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 30,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].rwil = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 8,
                fontSize: 16,
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                align: "center"
            });
            this.bottomWindow[menu].wil = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 20,
                fontSize: 44,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu]._wil = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 55,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].wil_button = this.createBtn({
                parent: this.bottomWindow[menu].stat_button_cont,
                x: px,
                y: py + pTerm,
                sprite: 'plus_button.png',
                callback: (cnt=1) => {
                    this.stat_point("wil", cnt);
                    //this.target.add_stat("wil");
                }
            });
            px += pxTerm;
            new WG.Text(Info.lang("luc"), {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 30,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].rluc = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py - 8,
                fontSize: 16,
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                align: "center"
            });
            this.bottomWindow[menu].luc = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 20,
                fontSize: 44,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu]._luc = new WG.Text("", {
                parent: this.bottomWindow[menu].stat_button_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: px,
                y: py + 55,
                fontSize: 28,
                fill: 0xffffff,
                align: "center"
            });
            this.bottomWindow[menu].luc_button = this.createBtn({
                parent: this.bottomWindow[menu].stat_button_cont,
                x: px,
                y: py + pTerm,
                sprite: 'plus_button.png',
                callback: (cnt=1) => {
                    this.stat_point("luc", cnt);
                    //this.target.add_stat("luc");
                }
            });

            this.bottomWindow[menu].point = new WG.Text(Info.lang("able_point") + " : ", {
                parent: cont,
                fontFamily: 'NotoSansKR-Regular',
                x: this.UIScreen.w - 20,
                y: 210,
                fontSize: 22,
                fontWeight: 'bold',
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                align: "right"
            });
            this.bottomWindow[menu].point.anchor.x = 1;



            //{str:1,hea:1,int:1,dex:1,wil:1,luc:1};

        } else if (menu == "inven") {

            this.bottomWindow[menu].invenCont = new WG.Container({ // 인벤 
                parent: cont
            });
            this.bottomWindow[menu].invenBg = new WG.Sprite('pattern1.png', {
                parent: this.bottomWindow[menu].invenCont,
                width: this.UIScreen.w,
                height: 0,
                alpha: 1,
            });
            this.bottomWindow[menu].invenBg.anchor.x = 0;

            if(this.inventory_type==1)
            {
                this.add_scrolling(this.bottomWindow[menu].invenCont, "vertical", {
                    top: 0,
                    bottom: 50
                }, 2,true);
            }
            else if(this.inventory_type==2){
                this.add_scrolling(this.bottomWindow[menu].invenCont, "vertical", {
                    top: 0,
                    bottom: 50
                }, 2,false,false,()=>{
                    if(this.inventory_type==2) {
                        let list = this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list;
                        for(let x=0;x<list.length;x++)
                        {
                            let visible = true;
                            let by = list[x].button.y+this.bottomWindow['inven'].invenCont.y;
                            if(by<512) visible = false;
                            else if(by>this.UIScreen.h) visible = false;
    
                            if(list[x].button.visible != visible){
                                list[x].button.visible = visible;
                            }
                        }
                    }
                    
                });
            }
            
            this.bottomWindow[menu].inventory = [];
            this.bottomWindow[menu].invenPopup = new WG.Container({ // 인벤 
                parent: cont,
                scale: 0.01,
                zOrder: -9999
            });
            this.bottomWindow[menu].invenPopup.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해


            //인벤탭
            this.bottomWindow[menu].invenTap = {};
            this.bottomWindow[menu].tapFunction = function (tap = null,sub_tap = null) {
                if (!tap) tap = this.name;
                gameUI.inventory_tap = tap;
                
                if(tap=="etc_usable") gameUI.off_new("usable");
                else gameUI.off_new(tap);
                if(tap=="etc_usable") gameUI.off_exclamation("usable");
                else gameUI.off_exclamation(tap);
                //gameUI.bottomWindow['inven'].invenTap[tap].tint = 0x555555;
                for (let row in gameUI.bottomWindow['inven'].invenTap) {
                    if (row != tap)
                        gameUI.bottomWindow['inven'].invenTap[row].sprite.texture = 'normal_button.png';
                    else
                        gameUI.bottomWindow['inven'].invenTap[row].sprite.texture = 'select_button.png';
                }

                let sub_type = Info.item_tree("type",tap);
                gameUI.bottomWindow['inven'].sub_type.reset({
                    list:sub_type,
                    values:sub_type,
                    default:option.get_item_sub_type(tap)
                });
                if(tap=='etc_usable') gameUI.bottomWindow['inven'].sub_type.active = false;
                else gameUI.bottomWindow['inven'].sub_type.active = true;
                // gameUI.bottomWindow['inven'].invenCont.y=0;
                // gameUI.bottomWindow['inven'].invenCont.move_pos.y=0;//스크롤초기화
                //gameUI.bottomWindow['inven'].popupfunction(0);

                if(sub_tap) gameUI.bottomWindow['inven'].sub_type.set(sub_tap);
                
                gameUI.refresh_inventory(false);
            }
            //let tapList = ['all','weapon','auxiliary','cloth','accessory','etc_usable'];
            let tapList = ['weapon', 'auxiliary', 'cloth', 'accessory', 'etc_usable'];
            this.bottomWindow[menu].tap_bg = new WG.Sprite('pattern3.png', {
                parent: cont,
                x: 0,
                y: 0,
                alpha: 1,
            });
            this.bottomWindow[menu].tap_bg.anchor.x = 0;
            this.bottomWindow[menu].tap_bg.anchor.y = 0;
            this.bottomWindow[menu].tap_bg.width = this.UIScreen.w;
            this.bottomWindow[menu].tap_bg.height = 600;

            this.bottomWindow[menu].tap_bg.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

            this.bottomWindow[menu].ulgem_cont = new WG.Container({ // 인벤 
                parent: cont,
                x: this.UIScreen.widthExt/2,
                y: 490
            });

            this.bottomWindow[menu].ugem_label = new WG.Text(Info.lang('ugem'), {
                parent: this.bottomWindow[menu].ulgem_cont,
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                fontSize: 22,
                strokeThickness: 3,
                fill: 0xeaca78,
                stroke: 0x2c1408,
                align: "left"
            });
            this.bottomWindow[menu].ugem_label.anchor.x = 0;
            this.bottomWindow[menu].ugem = {};
            for (let x = 0; x < Info.get_item_max_grade(); x++) {
                new WG.Sprite('ngem_box.png', {
                    parent: this.bottomWindow[menu].ulgem_cont,
                    x: (x % 6 * 2) * 60 + 60,
                    y: Math.floor(x / 6) * 40 + 30,
                    alpha: 1,
                });
                new WG.Sprite('ugem' + (x + 1) + '_icon.png', {
                    parent: this.bottomWindow[menu].ulgem_cont,
                    x: (x % 6 * 2) * 60 + 10,
                    y: Math.floor(x / 6) * 40 + 30,
                    scale: 0.8,
                    alpha: 1,
                });
                this.bottomWindow[menu].ugem[x + 1] = new WG.Text("0", {
                    parent: this.bottomWindow[menu].ulgem_cont,
                    fontFamily: 'NotoSansKR-Regular',
                    x: (x % 6 * 2) * 60 + 110,
                    y: Math.floor(x / 6) * 40 + 30,
                    align: "right",
                    fontSize: 22,
                    fill: 0xffffff
                });
                this.bottomWindow[menu].ugem[x + 1].anchor.x = 1;
            }


            this.bottomWindow[menu].empty = new WG.Text(Info.lang("itsempty"), {
                parent: cont,
                fontFamily: 'NotoSansKR-Regular',
                x: this.UIScreen.w/2,
                y: this.UIScreen.h*0.7,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 30,
                fontWeight: 'bold',
                alpha:0.8,
                align:"center",
                fill: 0xffffff
            });
            this.bottomWindow[menu].empty.visible=false;
            

            // this.bottomWindow[menu].lgem_label = new WG.Text(Info.lang('lgem'), {
            //     parent: this.bottomWindow[menu].ulgem_cont,
            //     fontFamily: 'NotoSansKR-Regular',
            //     x: 370,
            //     fontSize: 22,
            //     strokeThickness: 3,
            //     fill: 0xeaca78,
            //     stroke: 0x2c1408,
            //     align: "left"
            // });
            // this.bottomWindow[menu].lgem_label.anchor.x = 0;
            // this.bottomWindow[menu].lgem = {};
            // for (let x = 0; x < Info.get_item_max_grade(); x++) {
            //     new WG.Sprite('ngem_box.png', {
            //         parent: this.bottomWindow[menu].ulgem_cont,
            //         x: (x % 3 * 2) * 60 + 60 + (WG.Screen.gameSize.width/2),
            //         y: Math.floor(x / 3) * 40 + 30,
            //         alpha: 1,
            //     });
            //     new WG.Sprite('lgem' + (x + 1) + '_icon.png', {
            //         parent: this.bottomWindow[menu].ulgem_cont,
            //         x: (x % 3 * 2) * 60 + 10 + (WG.Screen.gameSize.width/2),
            //         y: Math.floor(x / 3) * 40 + 30,
            //         scale: 0.8,
            //         alpha: 1,
            //     });
            //     this.bottomWindow[menu].lgem[x + 1] = new WG.Text("0", {
            //         parent: this.bottomWindow[menu].ulgem_cont,
            //         fontFamily: 'NotoSansKR-Regular',
            //         x: (x % 3 * 2) * 60 + 110 + (WG.Screen.gameSize.width/2),
            //         y: Math.floor(x / 3) * 40 + 30,
            //         align: "right",
            //         fontSize: 22,
            //         fill: 0xffffff
            //     });
            //     this.bottomWindow[menu].lgem[x + 1].anchor.x = 1;
            // }

            this.bottomWindow[menu].mannequin = new Hero(cont, 150 + this.UIScreen.widthExt/2, 410, {
                mannequin: true
            });
            this.bottomWindow[menu].mannequin.cont.scale = 4;
            this.bottomWindow[menu].mannequin.cont.width = -this.bottomWindow[menu].mannequin.cont.width;

            this.bottomWindow[menu].mannequin.set_look(this.target.look);

            this.bottomWindow[menu].mannequin.set_weapon(this.target.equip.weapon);
            this.bottomWindow[menu].mannequin.set_auxiliary(this.target.equip.auxiliary);
            this.bottomWindow[menu].mannequin.set_cloth(this.target.equip.cloth);


            this.bottomWindow[menu].slot_cont = new WG.Container({ // 인벤 
                parent: cont,
                x: this.UIScreen.widthExt/2,
                y: 240
            });

            let slot_list = ['weapon', 'auxiliary', 'cloth', 'accessory'];
            this.bottomWindow[menu].slot = {};
            for (let x = 0; x < slot_list.length; x++) {
                this.bottomWindow[menu].slot[slot_list[x]] = {};
                let item = Info.item(this.target.equip[slot_list[x]]);
                let img_adj = Info.img_adj_inven(item.img);
                this.bottomWindow[menu].slot[slot_list[x]].label = new WG.Text(Info.lang(slot_list[x]), {
                    parent: this.bottomWindow[menu].slot_cont,
                    fontFamily: 'NotoSansKR-Regular',
                    x: 320 + x % 2 * 120,
                    y: Math.floor(x / 2) * 120,
                    fontSize: 22,
                    strokeThickness: 3,
                    fill: 0xeaca78,
                    stroke: 0x2c1408,
                    align: "left"
                });
                this.bottomWindow[menu].slot[slot_list[x]].label.anchor.x = 0;

                this.bottomWindow[menu].slot[slot_list[x]].select = new WG.Sprite("select_portrait.png", {
                    parent: this.bottomWindow[menu].slot_cont,
                    x: 380 + x % 2 * 120,
                    y: 60 + Math.floor(x / 2) * 120
                });
                this.bottomWindow[menu].slot[slot_list[x]].select.visible = false;

                this.bottomWindow[menu].slot[slot_list[x]].button = this.createBtn({
                    parent: this.bottomWindow[menu].slot_cont,
                    name: slot_list[x],
                    x: 380 + x % 2 * 120,
                    y: 60 + Math.floor(x / 2) * 120,
                    scale: 1,
                    sprite: 'portrait_' + item.grade + '_background.png',
                    textFill: 0xffffff,
                    callback: () => {
                        if(this.target.equip[slot_list[x]])
                        {

                            this.item_popup(this.target.equip[slot_list[x]], "data");
                            let item = Info.item(this.target.equip[slot_list[x]]);
                            this.bottomWindow[menu].tapFunction(slot_list[x],item.sub_type);
                        }
                        else
                            this.bottomWindow[menu].tapFunction(slot_list[x]);
                        
                        for (let row in this.bottomWindow[menu].slot)
                            this.bottomWindow[menu].slot[row].select.visible = false;
                        this.bottomWindow[menu].slot[slot_list[x]].select.visible = true;
                    }
                });
                this.bottomWindow[menu].slot[slot_list[x]].icon = new WG.Sprite(item.img, {
                    parent: this.bottomWindow[menu].slot[slot_list[x]].button,
                    scaleMode: Info.pixel(),
                    scale: img_adj.scale,
                    rotation: img_adj.rotate
                });
                this.bottomWindow[menu].slot[slot_list[x]].icon.anchor.x = img_adj.anchor_x;
                this.bottomWindow[menu].slot[slot_list[x]].icon.anchor.y = img_adj.anchor_y;
                if (slot_list[x] == "auxiliary") this.bottomWindow[menu].slot[slot_list[x]].icon.width = -this.bottomWindow[menu].slot[slot_list[x]].icon.width;

                this.bottomWindow[menu].slot[slot_list[x]].frame = new WG.Sprite('portrait_' + item.grade + '.json', {
                    parent: this.bottomWindow[menu].slot[slot_list[x]].button
                });
            }
            // this.bottomWindow[menu].quick_label = new WG.Text(Info.lang('quickslot'), {
            //     parent: cont,
            //     fontFamily : 'NotoSansKR-Regular',
            //     x:560,
            //     y:250,
            //     fontSize: 22,
            //     strokeThickness: 3,
            //     fill: 0xeaca78,
            //     stroke: 0x2c1408,
            //     align:"left"
            // });
            // this.bottomWindow[menu].quick_label.anchor.x=0;
            for (let x = 0; x < 2; x++) {
                this.bottomWindow[menu].slot[x] = {};
                let item = Info.item(this.item_quick[x]);
                let img_adj = Info.img_adj_inven(item.img);

                this.bottomWindow[menu].slot[x].label = new WG.Text(Info.lang('quickslot' + (x + 1)), {
                    parent: this.bottomWindow[menu].slot_cont,
                    fontFamily: 'NotoSansKR-Regular',
                    x: 560,
                    y: x * 120,
                    fontSize: 22,
                    strokeThickness: 3,
                    fill: 0xeaca78,
                    stroke: 0x2c1408,
                    align: "left",
                    multiStyle: {}
                });
                this.bottomWindow[menu].slot[x].label.anchor.x = 0;

                this.bottomWindow[menu].slot[x].select = new WG.Sprite("select_portrait.png", {
                    parent: this.bottomWindow[menu].slot_cont,
                    x: 620,
                    y: 60 + x * 120,
                });
                this.bottomWindow[menu].slot[x].select.visible = false;

                this.bottomWindow[menu].slot[x].button = this.createBtn({
                    parent: this.bottomWindow[menu].slot_cont,
                    name: x,
                    x: 620,
                    y: 60 + x * 120,
                    scale: 1,
                    sprite: 'portrait_' + item.grade + '_background.png',
                    textFill: 0xffffff,
                    callback: () => {
                        this.bottomWindow[menu].slot[this.quick_selection].label.text = Info.lang('quickslot' + (this.quick_selection + 1));
                        this.bottomWindow[menu].tapFunction("etc_usable");
                        this.quick_selection = x;
                        this.bottomWindow[menu].slot[this.quick_selection].label.text = Info.lang('quickslot' + (this.quick_selection + 1)) + "{i-smallicon|condition_icon_130.png|icon}";

                        for (let row in this.bottomWindow[menu].slot)
                            this.bottomWindow[menu].slot[row].select.visible = false;
                        this.bottomWindow[menu].slot[x].select.visible = true;
                    }
                });
                this.bottomWindow[menu].slot[x].icon = new WG.Sprite(item.img, {
                    parent: this.bottomWindow[menu].slot[x].button,
                    scaleMode: Info.pixel(),
                    scale: img_adj.scale,
                    rotation: img_adj.rotate
                });
                this.bottomWindow[menu].slot[x].icon.anchor.x = img_adj.anchor_x;
                this.bottomWindow[menu].slot[x].icon.anchor.y = img_adj.anchor_y;

                this.bottomWindow[menu].slot[x].frame = new WG.Sprite('portrait_' + item.grade + '.json', {
                    parent: this.bottomWindow[menu].slot[x].button
                });
            }
            this.bottomWindow[menu].slot[this.quick_selection].label.text = Info.lang('quickslot' + (this.quick_selection + 1)) + "{i-smallicon|condition_icon_130.png|icon}";



            //this.bottomWindow[menu].tapFunction("weapon");
            this.bottomWindow[menu].slot["weapon"].select.visible = true;
            this.bottomWindow[menu].invenTapCount = {};
            for (let x = 0; x < tapList.length; x++) {
                let sp = 'normal_button.png';
                //if(tapList[x]=='all') sp = 'positive_button.png';
                if (tapList[x] == 'weapon') sp = 'select_button.png';
                this.bottomWindow[menu].invenTap[tapList[x]] = this.createBtn({
                    parent: cont,
                    name: tapList[x],
                    text: Info.lang(tapList[x]),
                    x: x * 100 + 50 /*+ this.UIScreen.widthExt / 2*/,
                    y: 565,
                    scale: 0.8,
                    fontSize: 24 * Info.langScale(tapList[x]),
                    sprite: sp,
                    textFill: 0xffffff,
                    toggle: false,
                    callback: this.bottomWindow[menu].tapFunction
                });
                this.bottomWindow[menu].invenTap[tapList[x]].text.stroke = 0x000000;
                this.bottomWindow[menu].invenTap[tapList[x]].text.strokeThickness = 3;

                // this.bottomWindow[menu].invenTapCount[tapList[x]] = new WG.Text("0", {
                //     parent: cont,
                //     fontFamily: 'NotoSansKR-Regular',
                //     x: x * 100 + 50,
                //     y: 590,
                //     fontSize: 22,
                //     strokeThickness: 3,
                //     fill: 0xffffff,
                //     stroke: 0x000000,
                //     alpha:0.8,
                //     align: "center"
                // });
            }

            // this.bottomWindow[menu].invenTapCount['all'] = new WG.Text("0", {
            //     parent: cont,
            //     fontFamily: 'NotoSansKR-Regular',
            //     x: this.UIScreen.w - 56,
            //     y: 590,
            //     fontSize: 22,
            //     strokeThickness: 3,
            //     fill: 0xffffff,
            //     stroke: 0x000000,
            //     alpha:0.8,
            //     align: "center"
            // });

            this.bottomWindow[menu].promo_all = this.createBtn({
                parent: cont,
                text: Info.lang("promotion_all"),
                x: 550,
                y: 565,
                scale: 0.8,
                fontSize: 22 * Info.langScale("promotion_all"),
                sprite: "positive_button.png",
                textFill: 0xffffff,
                toggle: false,
                callback: ()=>{
                    this.promotion_item_all();
                }
            });
            this.bottomWindow[menu].promo_all.text.stroke = 0x000000;
            this.bottomWindow[menu].promo_all.text.strokeThickness = 3;

            let sub_type = Info.item_tree("type","weapon");
            this.bottomWindow[menu].sub_type = this.createSbox({
                parent: cont,
                sprite: "positive_button.png",
                fontSize: 24,
                x: this.UIScreen.w - 56,
                y: 565,
                scale:1,
                type:"mid",
                stroke:0x000000,
                strokeThickness:3,
                list: sub_type,
                values: sub_type,
                default: option.get_item_sub_type("weapon")
            }, () => {
                //console.log(this._value);
                option.set_item_sub_type(this.inventory_tap,this.bottomWindow[menu].sub_type._value);
                this.refresh_inventory(false);
                //option.set_quick(this.name, 1, this.value);
            });
            /* 이제 분해는 사용하지 않음.
            this.bottomWindow[menu].alldecomp = this.createBtn({
                parent: cont,
                //name: tapList[x],
                text: Info.lang("alldecomp"),
                x: this.UIScreen.w - 56,
                y: 625,
                scale: 0.8,
                fontSize: 24 * Info.langScale("alldecomp"),
                sprite: "negative_button.png",
                textFill: 0xffffff,
                toggle: false,
                callback: ()=>{
                    this.alldecomp_confirm_popup();
                }
            }); */

            if(this.inventory_type==2) this.inven_init();

        } else if (menu == "skill") { //스킬대격변
 
            this.bottomWindow[menu].skillCont = new WG.Container({ // 스킬 
                parent: cont
            });
            

            this.bottomWindow[menu].tap_bg = new WG.Sprite('pattern3.png', {
                parent: cont,
                x: 0,
                y: 0,
                alpha: 1,
                zOrder: -2
            });
            this.bottomWindow[menu].tap_bg.anchor.x = 0;
            this.bottomWindow[menu].tap_bg.anchor.y = 0;
            this.bottomWindow[menu].tap_bg.width = this.UIScreen.w;
            this.bottomWindow[menu].tap_bg.height = 305;

            this.bottomWindow[menu].tap = "active";
            this.bottomWindow[menu].button_sprite_changer = ()=>{
                this.bottomWindow[menu].active_skill_tap_button.sprite.texture = "normal_long_button.png";
                this.bottomWindow[menu].passive_skill_tap_button.sprite.texture = "normal_long_button.png";
                this.bottomWindow[menu].active_skill_cont.visible=false;
                this.bottomWindow[menu].passive_skill_cont.visible=false;
                this.bottomWindow[menu][this.bottomWindow[menu].tap+"_skill_tap_button"].sprite.texture = "positive_long_button.png";
                
                this.bottomWindow[menu][this.bottomWindow[menu].tap+"_skill_cont"].visible=true;

                if(this.bottomWindow[menu].tap=="active")
                    this.bottomWindow[menu].class_cont.visible=true;
                else
                    this.bottomWindow[menu].class_cont.visible=false;
            };
            this.bottomWindow[menu].active_skill_tap_button = this.createBtn({
                parent: cont,
                sprite: 'positive_long_button.png',
                textFill: 0xffffff,
                text: Info.lang("active_skill"),
                x:this.UIScreen.w/4 * 1,
                y: 270,
                zOrder: -3,
                callback: () => {
                    this.bottomWindow[menu].tap = "active";
                    this.bottomWindow[menu].button_sprite_changer();
                }
            });

            this.bottomWindow[menu].passive_skill_tap_button = this.createBtn({
                parent: cont,
                sprite: 'normal_long_button.png',
                textFill: 0xffffff,
                text: Info.lang("passive_skill"),
                x:this.UIScreen.w/4 * 3,
                y: 270,
                zOrder: -3,
                callback: () => {
                    this.bottomWindow[menu].tap = "passive";
                    this.bottomWindow[menu].button_sprite_changer();
                }
            });


            

            //------------------------------------------------
            //                     액티브
            //------------------------------------------------

            let active_skill = Info.skill_list();
            let sorted_active_skill = {};
            //분류작업
            for(let row in active_skill)
            {
                if(row>=10000) break;
                if(active_skill[row].hero)
                {
                    if(!sorted_active_skill[active_skill[row].grade])
                        sorted_active_skill[active_skill[row].grade]=[];
                    sorted_active_skill[active_skill[row].grade].push(active_skill[row]);
                }
            }

            this.bottomWindow[menu].class_cont = new WG.Container({ // 스킬 
                parent: cont,
                y:305,
                alpha: 1,
                zOrder: -2
            });
            this.bottomWindow[menu].class_bg = new WG.Sprite('pattern3.png', {
                parent: this.bottomWindow[menu].class_cont
            });
            this.bottomWindow[menu].class_bg.anchor.x = 0;
            this.bottomWindow[menu].class_bg.anchor.y = 0;
            this.bottomWindow[menu].class_bg.width = this.UIScreen.w;
            this.bottomWindow[menu].class_bg.height = 140;
            
            this.bottomWindow[menu].active_skill_cont = new WG.Container({ // 스킬 
                parent: this.bottomWindow[menu].skillCont,
                y:305
            });
            this.bottomWindow[menu].active_skill_bg = new WG.Sprite('pattern1.png', {
                parent: this.bottomWindow[menu].active_skill_cont,
                alpha: 1
            });
            //let y=30;
            for(let x=0;x<6;x++)
            {
                let class_icon = new WG.Sprite('skill_'+(x+1)+'00.png', {
                    parent: this.bottomWindow[menu].class_cont,
                    alpha: 1,
                    zOrder: -3
                });
                class_icon.y = 73;
                class_icon.x = (x) * 120 + ((this.UIScreen.w - Math.floor(this.UIScreen.w/120) * 120)/2) + 60;
                class_icon.scale = 0.95;
            }
            

            let y=150;
            this.bottomWindow[menu].skill_button = [];
            
            for(let grade in sorted_active_skill)
            {
                // this.bottomWindow[menu].activeText = new WG.Text(Info.lang("skill_grade_"+grade), {
                //     parent: this.bottomWindow[menu].active_skill_cont,
                //     fontFamily: 'NotoSansKR-Regular',
                //     x: 20,
                //     y: y,
                //     fontSize: 30,
                //     strokeThickness: 3,
                //     fill: 0xeaca78,
                //     stroke: 0x2c1408,
                //     align: "left"
                // });
                // this.bottomWindow[menu].activeText.anchor.x = 0;
                // y+=30;
                let x=0;
                let x_cnt = Math.floor(this.UIScreen.w/120);
                let w_margin = (this.UIScreen.w - x_cnt * 120)/2;
                let sy = [0,0,0,0,0,0];
                for(x=0;x<sorted_active_skill[grade].length;x++)
                {
                    let type = Math.floor(parseInt(sorted_active_skill[grade][x].no)/100);
                    //console.log(sorted_active_skill[grade]);
                    let button = this.active_skill_portrait(this.bottomWindow[menu].active_skill_cont,sorted_active_skill[grade][x].no,0.75);
                    //button.button.x = x%x_cnt * 120 + w_margin + 60;
                    button.button.x = (type-1) * 120 + w_margin + 60;
                    button.button.y = y + sy[type-1] + 60;
                    sy[type-1] += 120;
                    this.bottomWindow[menu].skill_button.push(button);
                }
                y+=Math.floor(x/6) * 120;
            }
            
            this.bottomWindow[menu].active_skill_bg.width = this.UIScreen.w;
            this.bottomWindow[menu].active_skill_bg.height = y;
            this.bottomWindow[menu].active_skill_bg.anchor.x = 0;
            this.bottomWindow[menu].active_skill_bg.anchor.y = 0;
            this.add_scrolling(this.bottomWindow[menu].active_skill_cont, "vertical",{top:305,bottom:130});


            //------------------------------------------------
            //                     패시브
            //------------------------------------------------
            this.bottomWindow[menu].passive_skill_cont = new WG.Container({ // 스킬 
                parent: this.bottomWindow[menu].skillCont
            });
            
            this.skill_tree_window(this.bottomWindow[menu].passive_skill_cont);

            this.bottomWindow[menu].passive_skill_cont.visible=false;

            // let skillCnt = 0;
            // for(let row in this.target.skill_list)
            //     skillCnt += this.target.skill_list[row].level-1;
            // for(let row in this.target.passive)
            //     skillCnt += this.target.passive[row].level;
            // skillCnt -= 6;

            this.skill_reset_button = this.createBtn({
                parent: cont,
                x: this.UIScreen.w - 80,
                y:205,
                sprite: 'negative_button.png',
                zOrder:-999,
                callback: () => {

                    let skillCnt = 0;
                    for(let row in this.target.skill_list)
                        skillCnt += this.target.skill_list[row].level;
                    for(let row in this.target.passive)
                        skillCnt += this.target.passive[row].level;
                    skillCnt -= 6;

                    if (skillCnt <= 0){
                        this.alert(1,Info.lang("dontneedskillreset"));
                    }
                    else{
                        this.confirm(1, "skill_reset_message", Info.lang("reset")+"\n{i-smallicon|gem_icon.png|icon} - 1,500", ()=>{
                            if(this.target.wealth['gem']>=1500)
                            {
                                network.log("stat_reset","",{gem:1500});

                                for(let row in this.target.skill_list){
                                    let level = this.target.skill_list[row].level;
                                    let no = row;
                                    let skill = Info.active(no,true);
                                    //제물돌려주기
                                    for(let x=0;x<skill.offering.learn.length;x++)
                                    {
                                        if(skill.offering.learn[x].type=="item"){
                                            gameManager.player_get_item(skill.offering.learn[x].value,skill.offering.learn[x].cnt,0,false,false);
                                        }
                                    }
                                    for(let l in skill.offering.level){
                                        
                                        if(parseInt(l)<=level){
                                            for(let x=0;x<skill.offering.level[l].length;x++){
                                                if(skill.offering.level[l][x].type=="item"){
                                                    gameManager.player_get_item(skill.offering.level[l][x].value,skill.offering.level[l][x].cnt,0,false,false);
                                                }
                                            }
                                        }
                                    }
                                }

                                this.target.skill_list = {};
                                for(let row in this.target.skill)
                                {
                                    this.target.set_skill(row,0,0,0,false,true);
                                }
                                for(let x=0;x<this.target.auto_skill.length;x++)
                                {
                                    this.skill_button[x].auto_effect.visible = false;
                                    this.target.auto_skill[x]=false;
                                }
                                
                            
                                //this.target.skill_list = {};
                                for(let row in this.target.passive)
                                {
                                    this.target.passive[row].inuse=0;
                                }
                                this.passive_equip.refresh();

                                this.target.passive = {};

                                let skill_tree = Info.skill_tree();
                                for(let row in skill_tree)
                                {
                                    if(skill_tree[row].given)
                                    {
                                        if(!this.target.passive[skill_tree[row].skill_no])
                                        {
                                            this.target.learn_passive(skill_tree[row].skill_no);
                                        }
                                    }
                                }
                                ////Data.saveHero(this.target,["passive"]);
                                
                                
                                
                                this.target.get_wealth('gem',-1500,false);

                                this.refresh_skill();
                                this.refresh_inventory(false);

                                //Data.saveHero(this.target,["skill","skill_list","passive","inventory","wealth"],true);
                            }
                            else
                            {
                                this.alert(1,Info.lang("not_enough_gem"));
                            }
                        }, null,20);
                    }



                }
            });
            this.skill_reset_button_text = new WG.Text(Info.lang("reset")+"\n{i-smallicon|gem_icon.png|icon} - 1,500", {
                parent: this.skill_reset_button,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 20,
                fontWeight:'bold',
                align:"center",
                fill: 0xffffff
            });

        } else if (menu == "dungeon") {
            this.bottomWindow[menu].cont = new WG.Container({ // 스킬 
                parent: cont
            });
            this.bottomWindow[menu].bg = new WG.Sprite('pattern1.png', {
                parent: this.bottomWindow[menu].cont,
                width: this.UIScreen.w,
                height: 0,
                alpha: 1,
            });
            this.bottomWindow[menu].bg.anchor.x = 0;
            this.bottomWindow[menu].bg.anchor.y = 0;
            this.add_scrolling(this.bottomWindow[menu].cont, "vertical", {
                top: 0,
                bottom: 150
            }, 1);

            this.bottomWindow[menu].tap_bg = new WG.Sprite('pattern3.png', {
                parent: cont,
                x: 0,
                y: 0,
                alpha: 1,
                zOrder: -2
            });
            this.bottomWindow[menu].tap_bg.anchor.x = 0;
            this.bottomWindow[menu].tap_bg.anchor.y = 0;
            this.bottomWindow[menu].tap_bg.width = this.UIScreen.w;
            this.bottomWindow[menu].tap_bg.height = 245;
            let dungeon_type_list = ['chaos', 'cow', 'dayweek', 'challenge', 'race' ,'raid','pvp']; //
            let dungeon_open_list = [true,true,false,false,true,false];
            let dungeon_symbol_list = ['box.png', 'exp_icon.png','box.png', 'challenge_icon.png', 'gold_icon.png', 'pvp_icon.png'];
            this.bottomWindow[menu].buttons = {};
            let cnt =0;
            for (let x = 0; x < 6; x++) {
                if(dungeon_open_list[x]) {
                    this.bottomWindow[menu].buttons[dungeon_type_list[x]] = this.createBtn({ //카오스던전
                        parent: this.bottomWindow[menu].cont,
                        x: this.UIScreen.w / 4 * (2 * (cnt % 2) + 1),
                        y: 450 + Math.floor(cnt / 2) * (WG.Screen.gameSize.width/2),
                        sprite: dungeon_type_list[x] + '_button.png',
                        callback: () => {
                            if(dungeon_type_list[x]!='raid')
                            {
                                this.off_exclamation(menu);
                                this.bottomWindow[menu].back.text.text = Info.lang("back");
                                //console.log(dungeon_type_list[x]);
                                this.open_dungeon_detail(cont, dungeon_type_list[x]);
                            }
                            else
                            {
                                this.alert(1,"preparingtoupdate")
                            }
                        }
                    });
                    new WG.Sprite('340frame.png', {
                        parent: this.bottomWindow[menu].buttons[dungeon_type_list[x]],
                        x: 0,
                        y: 0
                    });
                    let text = new WG.Text(Info.lang("dungeon" + (x + 1)), {
                        parent: this.bottomWindow[menu].buttons[dungeon_type_list[x]],
                        fontFamily: 'NotoSansKR-Regular',
                        x: 160,
                        y: 150,
                        fontSize: 30,
                        strokeThickness: 3,
                        fill: 0xeaca78,
                        stroke: 0x2c1408,
                        align: "right"
                    });
                    text.anchor.x = 1;
                    new WG.Sprite(dungeon_symbol_list[x], {
                        parent: this.bottomWindow[menu].buttons[dungeon_type_list[x]],
                        scale:2,
                        x: -130,
                        y: -130
                    });
                    if(dungeon_type_list[x]=='raid')
                    {
                        this.bottomWindow[menu].buttons[dungeon_type_list[x]].alpha=0.6;
                        new WG.Text(Info.lang("preparing"), {
                            parent: this.bottomWindow[menu].buttons[dungeon_type_list[x]],
                            fontFamily: 'NotoSansKR-Regular',
                            fontSize: 60,
                            fontWeight:'bold',
                            strokeThickness: 3,
                            fill: 0xffffff,
                            stroke: 0x000000
                        });
                    }
                    cnt++;
                }
                
            }
            
            this.dd_window = {};
            this.dd_window.visible = false;
            this.dd_window.detail = {};
            //this.dungeon_detail_window(cont);
            this.bottomWindow[menu].bg.height = this.bottomWindow[menu].cont.height;
            this.bottomWindow[menu].bg.width = this.UIScreen.width;


        } else if (menu == "purchase") {
            this.bottomWindow[menu].content_cont = new WG.Container({ //내용 들어갈 컨테이너 
                parent: cont,
                x: 0,
                y: 295,
                zOrder: -1
            });
            this.bottomWindow['purchase'].content = {};

            this.bottomWindow[menu].purchaseTap = {};
            this.bottomWindow[menu].tapFunction = function (_name=null) {
                if(_name) this.name=_name;
                gameUI.bottomWindow['purchase'].tap = this.name;
                gameUI.off_exclamation(this.name);
                gameUI.purchase_tap = this.name;
                gameUI.set_purchase_content(this.name)
                for (let row in gameUI.bottomWindow['purchase'].purchaseTap) {
                    if (row != this.name)
                        gameUI.bottomWindow['purchase'].purchaseTap[row].sprite.texture = 'normal_button.png';
                    else
                        gameUI.bottomWindow['purchase'].purchaseTap[row].sprite.texture = 'positive_button.png';
                }
                //if(this.name != "usable") this.quick_selection=-1;

            }
            let tapList = ['event','gem','populer','special', 'posion', 'mileage','pet'];
            this.bottomWindow[menu].tap = tapList[0];
            this.bottomWindow[menu].tap_bg = new WG.Sprite('pattern3.png', {
                parent: cont,
                x: 0,
                y: 0,
                alpha: 1,
                zOrder: -2
            });
            this.bottomWindow[menu].tap_bg.anchor.x = 0;
            this.bottomWindow[menu].tap_bg.anchor.y = 0;
            this.bottomWindow[menu].tap_bg.width = this.UIScreen.w;
            this.bottomWindow[menu].tap_bg.height = 295;
            for (let x = 0; x < tapList.length; x++) {
                let sp = 'normal_button.png';
                if (tapList[x] == 'event') sp = 'positive_button.png';
                this.bottomWindow[menu].purchaseTap[tapList[x]] = this.createBtn({
                    parent: cont,
                    name: tapList[x],
                    text: Info.lang(tapList[x]),
                    x: x * 100 + 50,
                    y: 265,
                    scale: 0.8,
                    fontSize: 24 * Info.langScale(tapList[x]),
                    fontWeight:'bold',
                    sprite: sp,
                    textFill: 0xffffff,
                    toggle: false,
                    callback: this.bottomWindow[menu].tapFunction
                });
                this.bottomWindow[menu].purchaseTap[tapList[x]].zOrder = -2;
            }
            this.set_purchase_content(this.bottomWindow['purchase'].tap);
        }
        else if (menu == "summon"){

            this.bottomWindow[menu].cont = new WG.Container({ // 스킬 
                parent: cont
            });
            this.bottomWindow[menu].bg = new WG.Sprite('pattern1.png', {
                parent: this.bottomWindow[menu].cont,
                width: this.UIScreen.w,
                height: 0,
                alpha: 1,
            });
            this.bottomWindow[menu].bg.anchor.x = 0;
            this.bottomWindow[menu].bg.anchor.y = 0;
            this.add_scrolling(this.bottomWindow[menu].cont, "vertical", {
                top: 0,
                bottom: 0
            }, 1);

            this.bottomWindow[menu].tap_bg = new WG.Sprite('pattern3.png', {
                parent: cont,
                x: 0,
                y: 0,
                alpha: 1,
                zOrder: -2
            });
            this.bottomWindow[menu].tap_bg.anchor.x = 0;
            this.bottomWindow[menu].tap_bg.anchor.y = 0;
            this.bottomWindow[menu].tap_bg.width = this.UIScreen.w;
            this.bottomWindow[menu].tap_bg.height = 245;

            let fy=250;


            let carpet = new WG.Sprite("merchantcarpet.png", {
                parent: this.bottomWindow[menu].cont,
                x: this.UIScreen.w / 4,
                y: 320 + fy
            });
            let merchant = new WG.Sprite("char220_idle.json", {
                parent: this.bottomWindow[menu].cont,
                scaleMode: Info.pixel(),
                x: this.UIScreen.w / 4,
                y: 320 + fy
            });

            let circle = new WG.Sprite("magic_circled.json", {
                parent: this.bottomWindow[menu].cont,
                scaleMode: Info.pixel(),
                scale: 2,
                x: this.UIScreen.w / 4 - 5,
                y: 530 + fy
            });


            let box = new WG.Sprite("box.png", {
                parent: this.bottomWindow[menu].cont,
                scale: 2,
                x: this.UIScreen.w / 4,
                y: 500 + fy
            });

            // let summon_rate = Info.summon_rate(true);
            // let rate_explain_text = Info.lang("summon_explain")+"\n";

            // for(let x=0;x<5;x++)
            // {
            //     rate_explain_text += Info.vText(Info.lang("nlevel"),{level:x+1})+"\n";
            //     rate_explain_text += Info.vText(Info.lang("summon_explain_1"),summon_rate[x+1])+"\n";
            // }
            

             let summon_explain = new WG.Text(Info.lang("summon_explain"), {
                parent: this.bottomWindow[menu].cont,
                fontFamily: 'NotoSansKR-Regular',
                x: this.UIScreen.w/4,
                y: 650 + fy,
                fontSize: 20,
                fill: 0xffffff,
                alpha: 0.8,
                align: "left",
                fontWeight: 'bold'
            });
            summon_explain.anchor.x = 0.5;
            summon_explain.anchor.y = 0.5;

            this.createBtn({ //왼 버튼
                parent: this.bottomWindow[menu].cont,
                x: this.UIScreen.w/4,
                y: 700 + fy,
                sprite: 'i_button.png',
                callback: () => {
                    this.summon_rate_info_popup();
                }
            });


            let ly = 100 + fy;
            let list = ["weapon","auxiliary","cloth","accessory"];
            let img_list = [524,20024,100824,100024];

            let level_gage = {};
            let portrait = {};

            for(let x=0;x<list.length;x++)
            {
                let title = new WG.Text(Info.lang(list[x]+"_summon"), {
                    parent: this.bottomWindow[menu].cont,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xeaca78,
                    stroke: 0x2c1408,
                    strokeThickness: 4,
                    x: (this.UIScreen.w / 2)+30,
                    y: ly,
                    fontSize: 22,
                    fontWeight: 'bold',
                    align: "left"
                });
                title.anchor.x=0;
                let item = Info.item(img_list[x]);
                let item_img_adj = Info.img_adj_inven(item.img);

                this.bottomWindow[menu].cont['ticket_'+list[x]+'box']= new WG.Sprite('gold_box.png', {
                    parent: this.bottomWindow[menu].cont,
                    x: (this.UIScreen.w / 2)+210 + 50,
                    y: ly,
                });
                this.bottomWindow[menu].cont['ticket_'+list[x]+'icon'] = new WG.Sprite('ticket_'+list[x]+'_icon.png', {
                    parent: this.bottomWindow[menu].cont,
                    x: (this.UIScreen.w / 2)+210,
                    y: ly,
                });
                this.bottomWindow[menu].cont['ticket_'+list[x]+'text'] = new WG.Text(Calc.NumberFormat(this.target.wealth['ticket_'+list[x]]), {
                    parent: this.bottomWindow[menu].cont,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    x: (this.UIScreen.w / 2)+210 + 68,
                    y: ly,
                    fontSize: 20
                })

                level_gage[list[x]] = {};
                level_gage[list[x]].cont = new WG.Container({
                    parent: this.bottomWindow[menu].cont,
                    x: (this.UIScreen.w / 2)+210 + 33,
                    y: ly+34,
                    scale: 0.8
                });
                level_gage[list[x]].gage_box = new WG.Sprite("hero_hp_bar_bg.png", {
                    parent: level_gage[list[x]].cont,
                });
                level_gage[list[x]].gage = new WG.Sprite("hero_mp_bar.png", {
                    parent: level_gage[list[x]].cont,
                    x: -111,
                    tint:0x00ff96
                });
                level_gage[list[x]].gage.anchor.x=0;
                level_gage[list[x]].fix_text = new WG.Text("1", {
                    parent: level_gage[list[x]].cont,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 24,
                    align: "center",
                });
                level_gage[list[x]].level_text = new WG.Text("LEVEL  ", {
                    parent: level_gage[list[x]].cont,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xeaca78,
                    stroke: 0x2c1408,
                    strokeThickness: 4,
                    x:-265,
                    fontSize: 26,
                    fontWeight: 'bold',
                    align: "left",
                });
                level_gage[list[x]].level_text.anchor.x=0;

                portrait[list[x]] = new WG.Sprite("portrait_6_background.png", {
                    parent: this.bottomWindow[menu].cont,
                    x: (this.UIScreen.w / 2) + (this.UIScreen.w / 2)/7 * 1.5,
                    y: ly+100
                });
                let item_img = new WG.Sprite(item.img, {
                    parent: this.bottomWindow[menu].cont,
                    x: (this.UIScreen.w / 2) + (this.UIScreen.w / 2)/7 * 1.5,
                    y: ly+100,
                    scaleMode: Info.pixel()
                });
                item_img.anchor.x = item_img_adj.anchor_x;
                item_img.anchor.y = item_img_adj.anchor_y;
                item_img.scale = item_img_adj.scale;
                item_img.rotation = item_img_adj.rotate;
                if(list[x]=="cloth")
                {
                    let body_img = new WG.Sprite("grey_body_idle.json", { //나중에바디바꿀때확인
                        parent: this.bottomWindow[menu].cont,
                        scale: 1,
                        x: (this.UIScreen.w / 2) + (this.UIScreen.w / 2)/7 * 1.5,
                        y: ly+100,
                        scaleMode: Info.pixel()
                    });
                    body_img.stop = true;
                }
                //item_img.x=(this.UIScreen.w / 2) + (this.UIScreen.w / 2)/7 * 1.5;
                //item_img.y=ly+100;
                let icon = 'gem_icon.png';
                let price = Calc.NumberFormat(Info.summon_price(10));
                
                let summon10_button = this.createBtn({
                    parent: this.bottomWindow[menu].cont,
                    scale: 0.75,
                    x: (this.UIScreen.w / 2) + (this.UIScreen.w / 2)/7 * 3.5,
                    y: ly+100,
                    sprite: 'positive_summon_button.png',
                    callback: () => {
                        this.exe_summon_item(list[x],10,true,()=>{
                            ref_level_gage(list[x]);
                            //ref_gage();
                            this.bottomWindow[menu].cont['ticket_'+list[x]+'text'].text = Calc.NumberFormat(this.target.wealth['ticket_'+list[x]]);

                            let icon = 'gem_icon.png';
                            let price = Calc.NumberFormat(Info.summon_price(10));

                            if(this.target.wealth['ticket_'+list[x]]>10)
                            {
                                icon = 'ticket_'+list[x]+'_icon.png';
                                price = 10;
                            }

                            summon10_text.text = Info.lang("summon_10") + "\n{i-smallIcon|"+icon+"|itemIcon} " + price;
                        });
                        
                        
                    }
                });
                if(this.target.wealth['ticket_'+list[x]]>10)
                {
                    icon = 'ticket_'+list[x]+'_icon.png';
                    price = 10;
                }
                    
                let summon10_text = new WG.Text(Info.lang("summon_10") + "\n{i-smallIcon|"+icon+"|itemIcon} " + price, {
                    parent: summon10_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 20,
                    fontWeight: 'bold',
                    align: "center"
                });

                
                icon = 'gem_icon.png';
                price = Calc.NumberFormat(Info.summon_price(35));

                let summon35_button = this.createBtn({
                    parent: this.bottomWindow[menu].cont,
                    scale: 0.75,
                    x: (this.UIScreen.w / 2) + (this.UIScreen.w / 2)/7 * 5.5,
                    y: ly+100,
                    sprite: 'positive_summon_button.png',
                    callback: () => {
                        this.exe_summon_item(list[x],35,true,()=>{
                            ref_level_gage(list[x]);
                            //ref_gage();
                            this.bottomWindow[menu].cont['ticket_'+list[x]+'text'].text = Calc.NumberFormat(this.target.wealth['ticket_'+list[x]]);

                            let icon = 'gem_icon.png';
                            let price = Calc.NumberFormat(Info.summon_price(35));

                            if(this.target.wealth['ticket_'+list[x]]>35)
                            {
                                icon = 'ticket_'+list[x]+'_icon.png';
                                price = 35;
                            }

                            summon35_text.text = Info.lang("summon_35") + "\n{i-smallIcon|"+icon+"|itemIcon} " + price;
                        });
                    }
                });
                if(this.target.wealth['ticket_'+list[x]]>35)
                {
                    icon = 'ticket_'+list[x]+'_icon.png';
                    price = 35;
                }

                let summon35_text = new WG.Text(Info.lang("summon_35") + "\n{i-smallIcon|"+icon+"|itemIcon} " + price, {
                    parent: summon35_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 20,
                    fontWeight: 'bold',
                    align: "center"
                });
    
                ly += 185;
            }
            let reward_button = {};
            
            let ref_level_gage = (gage_type) => {
                let fix = this.target.wealth[gage_type+'_summon_exp']||0;
                let level = Info.get_level(fix,"shop");
                let rLevel = level;
                let rate = (fix-Info.get_exp(level,"shop"))/(Info.get_exp(level+1,"shop")-Info.get_exp(level,"shop"));
                let gage_text = (fix-Info.get_exp(level,"shop"))+" / "+(Info.get_exp(level+1,"shop")-Info.get_exp(level,"shop"));
                if(level>=Info.get_max_level("shop")){
                    let rexp = Info.shop_repeat_exp();
                    let alevel = Math.floor((fix-Info.get_exp(Info.get_max_level("shop"),"shop"))/rexp);
                    rLevel += alevel;
                    rate = ((fix-Info.get_exp(level,"shop"))%rexp)/rexp
                    gage_text = ((fix-Info.get_exp(level,"shop"))%rexp)+" / "+rexp;
                    level = "MAX";
                }

                let reward_level = this.target.wealth[gage_type+'_summon_reward_level'];

                //console.log(rLevel,reward_level);
                if(rLevel>reward_level)
                {
                    if(!reward_button[gage_type])
                    {
                        let reward_item = Info.item(Info.summon_reward(gage_type,reward_level));
                        reward_button[gage_type] = this.createBtn({
                            parent: this.bottomWindow[menu].cont,
                            x: portrait[gage_type].x,
                            y: portrait[gage_type].y,
                            sprite: "portrait_"+reward_item.grade+"_background.png",
                            callback: () => {
                                
    
                                actionManager.get_item(reward_item.img, reward_button[gage_type].getGlobalPosition(), this.mainMenu['inven'].icon .getGlobalPosition(), 1, 1, () => {

                                    

                                    this.target.get_wealth(gage_type+'_summon_reward_level',1,false);
                                    gameManager.player_get_item(reward_item.no,1,1,0);
                                    actionManager.emphasis(this.mainMenu['inven'].icon);
    
                                    ref_level_gage(gage_type);

                                    gameUI.refresh_inventory(false,false,false,false);
                                    //Data.saveHero(this.target,['inventory','wealth'],true);

                                    network.log("summon_reward",gage_type,{level:this.target.wealth[gage_type+'_summon_reward_level']});
                                });

                                
                                reward_button[gage_type].destroy();
                                reward_button[gage_type]=null;
                            }
                        });
                        new WG.Sprite(reward_item.img, {
                            parent: reward_button[gage_type],
                            scale: 1,
                            scaleMode: Info.pixel()
                        });
                        new WG.Sprite("portrait_"+reward_item.grade+".json", {
                            parent: reward_button[gage_type],
                            scale: 1
                        });
                        new WG.Sprite("n.png", {
                            parent: reward_button[gage_type],
                            scale: 1,
                            x:-40,
                            y:-40
                        });
                    }
                }
                
                if(level_gage[gage_type].fix_text) level_gage[gage_type].fix_text.text = gage_text;
                if(level_gage[gage_type].level_text) level_gage[gage_type].level_text.text = "LEVEL "+level;
                if(level_gage[gage_type].gage) level_gage[gage_type].gage.scale.x=rate;
            }
            for(let row in level_gage)
            {
                ref_level_gage(row);
            }
        }


        this.bottomWindow[menu].back = this.createBtn({ //
            parent: cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            name: menu,
            zOrder: -999,
            y: 145,
            x: this.UIScreen.width + this.UIScreen.widthExt - 80, //(WG.Screen.gameSize.width+(((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width)/2))-35,
            callback: function () {
                if (this.name == "skill") {

                    gameUI.click_main_menu(this.name);
                    
                    /*if (gameUI.st_window.rcont.visible) {
                        this.text.text = Info.lang("close");
                        new WG.Timer({
                            duration: 200,
                            delay: 0,
                            easing: WG.Easing.easeInOutElastic,
                            onStart: null,
                            onProgress: progress => {
                                gameUI.st_window.rcont.scale.x = 1 - progress;
                            },
                            onComplete: () => {
                                gameUI.st_window.rcont.visible = false;
                            }
                        });

                    } else {
                        gameUI.click_main_menu(this.name);
                    }*/
                } else if (this.name == "dungeon") {
                    if (gameUI.dd_window.visible) {
                        this.text.text = Info.lang("close");
                        for (let row in gameUI.dd_window.detail) {
                            if (gameUI.dd_window.detail[row].cont.visible) {
                                new WG.Timer({
                                    duration: 200,
                                    delay: 0,
                                    easing: WG.Easing.easeInOutElastic,
                                    onStart: null,
                                    onProgress: progress => {
                                        gameUI.dd_window.detail[row].cont.scale.x = 1 - progress;
                                    },
                                    onComplete: () => {
                                        gameUI.dd_window.detail[row].cont.visible = false;
                                        gameUI.dd_window.visible = false;
                                    }
                                });
                            }

                        }


                    } else {
                        gameUI.click_main_menu(this.name);
                    }
                } else {
                    gameUI.click_main_menu(this.name);
                }

                // if(gameUI.mainMenu[this.name].switch==1)
                // {
                //     gameUI.mainMenu[this.name].switch=0;

                //     new WG.Action(gameUI.mainMenu[this.name].windowCont, {
                //         value: "x",
                //         to: -(WG.Screen.gameSize.width+(((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width)/2)),
                //         duration:500,
                //         delay: 0,
                //         easing: WG.Easing.easeOutExpo,
                //         onComplete: ()=>{
                //             gameUI.mainMenu[this.name].windowCont.visible=false;
                //             gameUI.mainMenu[this.name].switch=-1;
                //         }
                //     });
                // }
            }
        });

    }

    static inven_init() {
        this.bottomWindow['inven'].content = {};
        let tree = Info.item_tree("type");
        let item_list = Info.item_list();

        let wCount = Math.floor((this.UIScreen.w) / 180);
        let wMargin = (this.UIScreen.w) - (180 * wCount);
        if (wMargin < 0) wMargin = 0;

        for(let type in tree) {
            if(!this.bottomWindow['inven'].content[type])
                this.bottomWindow['inven'].content[type] = {};
            for(let x=0;x<tree[type].length;x++) {
                let sub_type = tree[type][x];
                if(!this.bottomWindow['inven'].content[type][sub_type]) {
                    this.bottomWindow['inven'].content[type][sub_type] = {};
                    this.bottomWindow['inven'].content[type][sub_type].list = [];
                    this.bottomWindow['inven'].content[type][sub_type].cont = new WG.Container({
                        parent: this.bottomWindow["inven"].invenCont
                    });
                    this.bottomWindow['inven'].content[type][sub_type].cont.visible=false;
                }

                for(let no in item_list) {
                    if(item_list[no].type==type||(type == "etc_usable" && item_list[no].auth === undefined)) {
                        let button = false;
                        if(item_list[no].auth!=0) {
                            if(sub_type == "all") {
                                button = true;
                            }
                            else {
                                if(sub_type == item_list[no].sub_type){
                                    button = true;
                                }
                            }
                        }
                        
                        if(button){
                            button = this.inventory_item_button(no,this.bottomWindow['inven'].content[type][sub_type].cont);
                            this.bottomWindow['inven'].content[type][sub_type].list.push(button);
                        }
                    }
                }

                let list = this.bottomWindow['inven'].content[type][sub_type].list;
                for(let i=0;i<list.length;i++) {
                    for(let j=i;j<list.length;j++){
                        if(i!=j){
                            let a = Info.item(list[i].data.no);
                            let b = Info.item(list[j].data.no);
                            if(a.grade == b.grade) {
                                if(sub_type=="all") {
                                    if(a._level<b._level){
                                        let temp = list[i];
                                        list[i] = list[j];
                                        list[j] = temp;
                                    }
                                }
                                else {
                                    if(a._level>b._level){
                                        let temp = list[i];
                                        list[i] = list[j];
                                        list[j] = temp;
                                    }
                                }
                            }
                            else if(a.grade < b.grade) {
                                let temp = list[i];
                                list[i] = list[j];
                                list[j] = temp;
                            }
                        }
                    }
                }

                let cnt = 0;
                for(let i=0;i<list.length;i++){
                    let bx = (cnt % wCount) * 180 + 90 + (wMargin / 2);
                    let by = 700 + (Math.floor(cnt / wCount) * 185);
                    list[i].button.x=bx;
                    list[i].button.y=by;
                    cnt++;
                }
                

                
            }
        }
        //this.inventory_item_button(inventory[row].no,this.bottomWindow["inven"].invenCont)
    }

    static dungeon_detail_close() {
        if (this.dd_window.visible) {
            this.bottomWindow['dungeon'].back.text.text = Info.lang("close");
            for (let row in this.dd_window.detail) {
                if (this.dd_window.detail[row].cont.visible) {
                    new WG.Timer({
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInOutElastic,
                        onStart: null,
                        onProgress: progress => {
                            this.dd_window.detail[row].cont.scale.x = 1 - progress;
                        },
                        onComplete: () => {
                            this.dd_window.detail[row].cont.visible = false;
                            this.dd_window.visible = false;
                        }
                    });
                }
            }
        }
    }

    static promotion_item(item_no,ref=false,alert=1,all=false)
    {
        if(this.target.inventory[item_no])
        {
            if(this.target.inventory[item_no].count>=5)
            {
                let cnt = 1;
                if(all)
                {
                    cnt = Math.floor((this.target.inventory[item_no].count-1)/4);
                }
                item_no = parseInt(item_no);
                let item = Info.item(item_no+1);
                //console.log(item_no+1);
                if(item)
                {
                    if(item.auth!=0)
                    {
                        this.target.prog_quest("item_promotion");
                        gameManager.player_lose_item(item_no,cnt*4,0);
                        gameManager.player_get_item(item_no+1,cnt,alert,0,true);
                        if(ref) this.refresh_inventory(true,true);
                    }
                }
            }
            else
            {
                //this.alert()
            }
        }
    }
    
    static promotion_item_all()
    {
        for(let row in this.target.inventory)
        {
            let item = Info.item(row);
            if(item.type == "weapon" || item.type == "auxiliary" || item.type == "cloth" || item.type == "accessory")
            {
                this.promotion_item(row,false,0,true);
            }
        }
        this.refresh_inventory(true,true);
    }

    static exe_summon_item(type, cnt, effect = true , callback=null) {
        let price = Info.summon_price(cnt);
        if (cnt <= this.target.wealth['ticket_'+type]){
            this.target.get_wealth('ticket_'+type, -cnt);
        }
        else if (price > this.target.wealth.gem) {
            this.alert(1, "not_enough_gem",{deny:true});
            return;
        }
        else this.target.get_wealth("gem", -price);

        

        this.guide_check(this.target.guide[0], 1, "summon");
        //this.target.get_wealth("gem", -price);
        this.target.prog_quest(type+"_summon", cnt);
        if (effect) {
            soundManager.playSound("summon_acc");


            effectManager.playEffect("gatcha_open", this.uppertopleftCont, 2, 0.5, false, true, 1, {
                x: this.UIScreen.width / 2,
                y: this.UIScreen.height / 2,
                zOrder: -9999
            });
            let effect = effectManager.playEffect("summon_effect", this.uppertopleftCont, 2, 0.5, false, true, 1, {
                x: this.UIScreen.width / 2,
                y: this.UIScreen.height / 2,
                zOrder: -9999
            });
            effect.width = this.UIScreen.w;
            effect.height = this.UIScreen.h;
        }


        let pS = 1.6;
        //let iS = 1;
        let wCnt = 10;
        let hTerm = 140;
        if (cnt >= 49) {
            pS = 1.14;
            //iS = 0.5;
            wCnt = 14;
            hTerm = 100;
        }

        this.acc_summon = () => {
            if (!this.acc_summon_timer.summon) {

                //console.log("summon!");
                let summon_acc_cont = new WG.Container({ // 위왼 
                    parent: this.rootCont,
                    x: this.UIScreen.width / 2,
                    y: this.UIScreen.height / 2,
                    scale: 1,
                    alpha: 1,
                    zOrder: -9999
                });

                let acc_list = null;

                //console.log(this.target.wealth.acc_fix);
                //let fix = this.target.wealth.acc_fix||0;
                // if(fix>=1000)
                // {
                //     acc_list = Info.summon_item(type,cnt,true);
                // }
                // else
                // {
                    acc_list = Info.summon_item(type,cnt,Info.get_level(this.target.wealth[type+"_summon_exp"],"shop"));
                    //this.target.get_wealth("acc_fix",cnt);
                //}

                network.log("summon_item",type,{summon_level:Info.get_level(this.target.wealth[type+"_summon_exp"],"shop"),summon_exp:this.target.wealth[type+"_summon_exp"]});

                this.target.get_wealth(type+"_summon_exp",cnt);

                if(callback) callback();


                let close = () =>{
                    if(summon_acc_cont)
                    {
                        this.refresh_inventory();
                        this.dusk_off();
                        summon_acc_cont.destroy();
                        summon_acc_cont=null;

                        //Data.saveHero(this.target,["wealth","inventory"],true);
                        return 1;
                    }
                    else return 0;
                }
                
                //console.log(acc_list);

                let open_cnt = 0;
                let open_delay = 0;
                let acc_cnt = 1;
                let object_list = [];
                let timer_list = [];
                for (let row in acc_list) {
                    let product = acc_list[row];
                    let object = {};

                    //this.target.add_item(product.no);
                    gameManager.player_get_item(product.no, 1, 0,0,false);

                    let img_adj = Info.img_adj_inven(product.img);


                    object = this.item_portrait(summon_acc_cont,product.no,pS,true,1,true)

                    object.x = -this.UIScreen.width / 2 + this.UIScreen.width / wCnt * (acc_cnt % wCnt);

                    object.y = Math.floor(acc_cnt / wCnt) * hTerm;
                    acc_cnt += 2;

                    object.grade = product.grade;
                    object.item_no = product.no;

                    object_list.push(object);



                    timer_list.push(new WG.Timer({
                        duration: 0,
                        delay: open_delay,
                        onStart: null,
                        onComplete: ()=>{
                            object.flip(()=>{
                                open_cnt++;
                                if(open_cnt>=cnt)
                                {
                                    sum_con.visible=true;
                                    close_button.visible=true;
                                    backbutton(close);
                                }
                                if(product.grade>=6&&product._level>=4)
                                    network.bitic({type:2,item_no:product.no});
                            });
                        }
                    }));
                    if(product.grade<=3)
                        open_delay+=100;
                    else if(product.grade<=4)
                        open_delay+=1000;
                    else
                        open_delay+=2000;
                    
                    // if(product.grade>=6)
                    // {
                    //     this.target.wealth.acc_fix=0;
                    //     //Data.saveHero(this.target,["wealth"]);
                    //     if(callback) callback();
                    // }
                    //effectManager.playEffect("portrait_" + product.grade + "_effect", object.cont, pS, 0.5, false, true);
                }

                Data.saveHero(this.target,[],true,true);

                let skip = () => {
                    if(summon_acc_cont)
                    {
                        if(!close_button.visible)
                        {
                            for(let x=0;x<timer_list.length;x++)
                            {
                                timer_list[x].stop();
                                if(object_list[x].timer)
                                    object_list[x].timer.stop();
                                object_list[x].scale.x=1;
                                object_list[x].iopen();
                                object_list[x].open=true;
                                sum_con.visible=true;
                                close_button.visible=true;
                                skip_button.visible=false;
                                if(object_list[x].grade>=6&&object_list[x]._level>=4)
                                {
                                    network.bitic({type:2,item_no:object_list[x].item_no});
                                }
                                backbutton(close);
                            }
                            return 1;
                        }
                        else return 0;
                    }
                    else return 0;
                }
                backbutton(skip);

                let skip_button = this.createBtn({
                    parent: summon_acc_cont,
                    sprite: 'normal_long_button.png',
                    textFill: 0xffffff,
                    text: Info.lang("skip"),
                    y: Math.floor(acc_cnt / wCnt) * hTerm,
                    callback: () => {
                        skip();
                    }
                });

                //this.refresh_inventory();

                let icon = 'gem_icon.png';
                

                if(this.target.wealth['ticket_'+type] >= cnt)
                {
                    icon = 'ticket_'+type+'_icon.png';
                    price = cnt;
                }

                let sum_con = this.createBtn({
                    parent: summon_acc_cont,
                    sprite: 'positive_long_button.png',
                    y: Math.floor(acc_cnt / wCnt) * hTerm,
                    callback: () => {
                        this.dusk_off();
                        summon_acc_cont.destroy();
                        this.exe_summon_item(type,cnt, false,callback);
                    }
                });
                let summon5_text = new WG.Text(Info.lang("summon_continue") + " {i-smallIcon|"+icon+"|itemIcon} " + Calc.NumberFormat(price) + "", {
                    parent: sum_con,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 28,
                    align: "center"
                });
                
                let close_button = this.createBtn({
                    parent: summon_acc_cont,
                    sprite: 'normal_long_button.png',
                    textFill: 0xffffff,
                    text: Info.lang("close"),
                    y: Math.floor(acc_cnt / wCnt) * hTerm + 70,
                    callback: () => {
                        close();
                    }
                });


                let fix = this.target.wealth[type+'_summon_exp']||0;
                let level = Info.get_level(fix,"shop");
                let rate = (fix-Info.get_exp(level,"shop"))/(Info.get_exp(level+1,"shop")-Info.get_exp(level,"shop"));
                let gage_text = (fix-Info.get_exp(level,"shop"))+" / "+(Info.get_exp(level+1,"shop")-Info.get_exp(level,"shop"));

                if(level>=Info.get_max_level("shop")){
                    let rexp = Info.shop_repeat_exp();
                    rate = ((fix-Info.get_exp(level,"shop"))%rexp)/rexp
                    gage_text = ((fix-Info.get_exp(level,"shop"))%rexp)+" / "+rexp;
                    level = "MAX";
                }


                let level_gage = {};
                level_gage.cont = new WG.Container({
                    parent: summon_acc_cont,
                    y: Math.floor(acc_cnt / wCnt) * hTerm + 140,
                    scale: 1
                });
                level_gage.gage_box = new WG.Sprite("hero_hp_bar_bg.png", {
                    parent: level_gage.cont,
                });
                level_gage.gage = new WG.Sprite("hero_mp_bar.png", {
                    parent: level_gage.cont,
                    x: -111,
                    tint:0x00ff96
                });
                level_gage.gage.anchor.x=0;
                level_gage.gage.scale.x = rate;
                level_gage.fix_text = new WG.Text(gage_text, {
                    parent: level_gage.cont,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 24,
                    align: "center",
                });
                level_gage.level_text = new WG.Text("LEVEL "+level, {
                    parent: level_gage.cont,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xeaca78,
                    stroke: 0x2c1408,
                    strokeThickness: 4,
                    x:-265,
                    fontSize: 26,
                    fontWeight: 'bold',
                    align: "left",
                });
                level_gage.level_text.anchor.x=0;

                
                sum_con.visible=false;
                close_button.visible=false;
                summon_acc_cont.y -= (Math.floor(acc_cnt / wCnt) * hTerm + 70) / 2;
                this.acc_summon_timer.summon = true;
            }
        };
        let delay = 1000;
        if (!effect) delay = 0;


        this.acc_summon_timer = new WG.Timer({
            duration: delay,
            delay: 0,
            onComplete: this.acc_summon
        });


        //console.log(this.acc_summon_timer);
        this.acc_summon_timer.summon = false;
        this.dusk_on();
    }
    static on_exclamation(name,scale=1)
    {
        if(!this.excl[name])
        {
            
            let cont = null;
            let x=0;
            let y=0;
            let rotate=0;
            let nope = false;
            if(name.id)
            {
                cont = name;
                name = name.id;
            }
            switch(name)
            {
                case 'novice_posion':
                    this.novice_buy_button=true;
                    //rotate=Math.PI;
                    x=-20;
                    break;
                case 'status':
                    if(this.mainMenu[name].windowCont.visible) nope=true;
                    cont = this.mainMenu['status'].icon;
                    y=20;
                    rotate=Math.PI;
                    break;
                case 'inven':
                    if(this.mainMenu[name].windowCont.visible) nope=true;
                    cont = this.mainMenu['inven'].icon;
                    rotate=Math.PI;
                    y=20;
                    break;
                case 'skill':
                    if(this.mainMenu[name].windowCont.visible) nope=true;
                    cont = this.mainMenu['skill'].icon;
                    y=20;
                    rotate=Math.PI;
                    break;
                case 'skill_tree':
                    cont = this.skill_tree_button;
                    break;
                case 'dungeon':
                    if(this.mainMenu[name].windowCont.visible) nope=true;
                    cont = this.mainMenu['dungeon'].icon;
                    y=20;
                    rotate=Math.PI;
                    break;
                case 'purchase':
                    if(this.mainMenu[name].windowCont.visible) nope=true;
                    cont = this.mainMenu['purchase'].icon;
                    y=20;
                    rotate=Math.PI;
                    break;
                case 'movetonext':
                    cont = this.next_map_button;
                    break;
                case 'passive_tap':
                    cont = this.bottomWindow['skill'].passive_skill_tap_button;
                    break;
                case 'boss':
                    cont = this.boss_summon;
                    break;
                case 'auto':
                    cont = this.auto_button;
                    break;
                case 'title':
                    cont = this.title.button;
                    break;
                case 'oblation':
                    cont = this.oblation.button;
                    break;
                case 'quest':
                    cont = this.quest.icon;
                    scale=0.8;
                    break;
                case 'monster_index':
                    cont = this.monster_index.button;
                    scale=0.8;
                    break;
                case 'monster_index_1':
                    cont = this.monster_index.monster[1].btn;
                    break;
                case 'get_all':
                    cont = this.quest.getall;
                    break;
                case 'pet':
                    cont = this.pet.icon;
                    scale=0.8;
                    break;
                case 'chaos': case 'cow': case 'pvp': case 'race': case 'dayweek': case 'challenge':
                    cont = this.bottomWindow['dungeon'].buttons[name];
                    break;
                case 'event':case 'special':case 'wealth':case 'pass':case 'shop':case 'posion':case 'summon':
                    if(this.bottomWindow['purchase'].purchaseTap[name])
                    {
                        cont = this.bottomWindow['purchase'].purchaseTap[name];
                        scale=0.8;
                    }
                    break;
                case 'weapon':case 'auxiliary':case 'cloth':case 'accessory':
                    if(this.bottomWindow['inven'].invenTap[name])
                    {
                        cont = this.bottomWindow['inven'].invenTap[name];
                        scale=0.8;
                    }
                    break;
                case 'usable':
                    if(this.bottomWindow['inven'].invenTap['etc_usable'])
                    {
                        cont = this.bottomWindow['inven'].invenTap['etc_usable'];
                        scale=0.8;
                        name = 'usable';
                    }
                    break;
            }
            if(cont&&!nope)
            {
                this.excl[name] = new WG.Sprite('finger.png', {
                    parent: cont,
                    x:x,
                    y:y,
                    //tint:0x00ffff,
                    rotation:rotate,
                    alpha:0.7,
                    scale:0.01,
                    zOrder:-9999
                });
                this.excl[name].save_order = cont.zOrder;
                cont.zOrder=-9999;
                this.excl[name].anchor.y=0;
                this.excl[name].emphasis = ()=>{
                    actionManager.touch(this.excl[name]);
                    this.excl[name].timer = new WG.Timer({
                        duration: 1000,
                        delay: 0,
                        onComplete: ()=>{
                            this.excl[name].emphasis();
                        }
                    });
                };
                this.excl[name].timer = new WG.Action(this.excl[name], {
                    value: "scale",
                    to: scale,
                    duration: 1000,
                    delay: 0,
                    easing: WG.Easing.easeOutElastic,
                    onComplete:()=>{
                        this.excl[name].emphasis();
                    }
                });
            }
        }
    }
    static on_new(name)
    {
        if(!this.news[name])
        {
            let cont = null;
            let x=0;
            let y=0;
            let scale=1;

            switch(name)
            {
                case 'status':
                    cont = this.mainMenu['status'].icon;
                    x=40;
                    y=20;
                    break;
                case 'inven':
                    cont = this.mainMenu['inven'].icon;
                    x=40;
                    y=20;
                    break;
                case 'skill':
                    cont = this.mainMenu['skill'].icon;
                    x=40;
                    y=20;
                    break;
                case 'passive':
                    cont = this.bottomWindow['skill'].passive_skill_tap_button
                    x=150;
                    break;
                case 'quest':
                    cont = this.quest.icon;
                    x=15;
                    y=-15;
                    scale=0.8;
                    break;
                case 'pass':
                    cont = this.pass.icon;
                    x=15;
                    y=-15;
                    scale=0.8;
                    break;
                case 'post':
                    cont = this.post.icon;
                    x=15;
                    y=-15;
                    scale=0.8;
                    break;
                case 'monster_index':
                    cont = this.monster_index.button;
                    x=15;
                    y=-15;
                    scale=0.8;
                    break;
                case 'guide':
                    if(this.guide.button)
                    {
                        cont = this.guide.button;
                        x=-138;
                        y=-98;
                        scale=1;
                    }
                    break;
                case 'weapon':case 'auxiliary':case 'cloth':case 'accessory':
                    if(this.bottomWindow['inven'].invenTap[name])
                    {
                        cont = this.bottomWindow['inven'].invenTap[name];
                        x=40;
                        y=-15;
                        scale=0.8;
                    }
                    break;
                case 'usable':
                    if(this.bottomWindow['inven'].invenTap['etc_usable'])
                    {
                        cont = this.bottomWindow['inven'].invenTap['etc_usable'];
                        x=40;
                        y=-15;
                        scale=0.8;
                        name = 'usable';
                    }
                    break;
            }

            if(cont)
            {
                this.news[name] = new WG.Sprite('n.png', {
                    parent: cont,
                    x:x,
                    y:y,
                    scale:0.01
                });
                this.news[name].timer = new WG.Action(this.news[name], {
                    value: "scale",
                    to: scale,
                    duration: 1000,
                    delay: 0,
                    easing: WG.Easing.easeOutElastic
                });
            }
            
        }
    }
    static off_exclamation(name)
    {
        if(this.excl[name])
        {
            if(name=="novice_posion")
            {
                delete this.novice_buy_button;
            }
            else
            {
                this.excl[name]._parent.zOrder = this.excl[name].save_order;
                if(this.excl[name].timer)   this.excl[name].timer.stop();
                this.excl[name].destroy();
                this.excl[name] = null;
                delete this.excl[name];
            }
            
        }
    }
    static off_new(name)
    {
        if(this.news[name])
        {
            if(this.news[name].timer)   this.news[name].timer.stop();
            this.news[name].destroy();
            this.news[name] = null;
            delete this.news[name];
        }
    }

    static paid(shop,cash=false) {
        soundManager.playSound("complete");

        network.log("purchase","paid",{value:shop.id,price_type:shop.price_type});

        for(let x=0;x<shop.product.length;x++){
            if(shop.product[x].type=="wealth" && !cash){
                gameManager.player_get_wealth(shop.product[x].value,shop.product[x].count);
            }
            else if(shop.product[x].type=="item" && !cash){
                gameManager.player_get_item(shop.product[x].value,shop.product[x].count);
            }
            else if(shop.product[x].type=="pet"){
                this.target.add_pet(shop.product[x].value);
                this.refresh_pet();
                //Data.saveHero(this.target, ["pet_list"],true);
            }
            else if(shop.product[x].type=="pass"){
                this.target.pass.buy[shop.product[x].value]=true;
                //Data.saveHero(this.target, ["pass"],true);
            }
            else if(shop.product[x].type=="ad_free"){
                Data.user.ad_free = 1;
                Data.saveUser(["ad_free"]);  //서버에서도 따로 저장해줘야 함
            }
            else if(shop.product[x].type=="title"){
                this.target.add_title(shop.product[x].value);
            }
        }
        if(shop.bonus){
            if(shop.bonus.limit_type){
                if(!this.target.daily_shop[shop.bonus.limit_type][shop.id+'_bonus']) this.target.daily_shop[shop.bonus.limit_type][shop.id+'_bonus']=0;
                if(this.target.daily_shop[shop.bonus.limit_type][shop.id+'_bonus']<shop.bonus.limit){
                    network.bonus(shop.id);
                    this.target.daily_shop[shop.bonus.limit_type][shop.id+'_bonus']++;
                    //Data.saveHero(this.target, ["daily_shop"],true);
                }
            }
        }
        if(shop.daily){
            if(!this.target.daily_shop.term[shop.id])
                this.target.daily_shop.term[shop.id]=0;
            this.target.daily_shop.term[shop.id]+=shop.daily.day;
            network.report_term(shop.id,1);
            //Data.saveHero(this.target, ["daily_shop"],true);
        }
        if(shop.limit_type){//구매제한
            if(!this.target.daily_shop[shop.limit_type][shop.id])
                this.target.daily_shop[shop.limit_type][shop.id]=0;
            this.target.daily_shop[shop.limit_type][shop.id]++;
            //Data.saveHero(this.target, ["daily_shop"],true);
        }

        Data.saveHero(this.target,[],true,true);

        if(this.mainMenu['purchase'].windowCont.visible)
            this.set_purchase_content(this.bottomWindow['purchase'].tap);
        else if(this.event.cont.visible)
            this.set_event_content(this.event.tap);
    }

    static do_buy(shop,callback=null) {
        let product = shop.product[0];
        let confirm = true;

        if(shop.limit_type){
            if(!this.target.daily_shop[shop.limit_type][shop.id])
                this.target.daily_shop[shop.limit_type][shop.id]=0;
            if(this.target.daily_shop[shop.limit_type][shop.id]>=shop.limit){
                confirm=false;
                this.alert(1,"purchase_limited");
            }
        }


        if(confirm){
            
            if(shop.price_type=="cash") {
                network.log("purchase","do_buy",{value:shop.id,price_type:shop.price_type});
                if(product){
                    switch(product.type){
                        case 'item':
                        case 'wealth':
                            this.confirm(2,"withdraw_subscription_1","buy",()=>{
                                Data.buy(Info.product_id(shop.id),true,()=>{
                                    this.paid(shop,true);
                                    if(callback) callback();
                                });
                            },null);
                        break;
                        default:
                            this.confirm(2,"withdraw_subscription_2","buy",()=>{
                                Data.buy(Info.product_id(shop.id),true,()=>{
                                    this.paid(shop,true);
                                    if(callback) callback();
                                });
                            },null);
                    }
                }
                else
                {
                    this.confirm(2,"withdraw_subscription_2","buy",()=>{
                        Data.buy(Info.product_id(shop.id),true,()=>{
                            this.paid(shop,true);
                            if(callback) callback();
                        });
                    },null);
                }
                
            }
            else if(shop.price_type=="ad") {
                network.log("purchase","do_buy",{value:shop.id,price_type:shop.price_type});
                Data.rewardedAd(() => {
                    Data.loadrewarded();
                    this.paid(shop);
                    if(callback) callback();
                });
            }
            else if(product) {
                if(shop.countable){ //그러니까countable이면 무조건 프로덕트가 하나여야 함
                    this.count_confirm(product.type,product.value,shop.price_type,shop.price,product.count);
                }
                else
                {
                    network.log("purchase","do_buy",{value:shop.id,price_type:shop.price_type});
                    if(shop.price_type=="free") {
                        this.paid(shop);
                        if(callback) callback();
                    }
                    else{
                        if(this.target.wealth[shop.price_type]>=shop.price){
                            this.target.get_wealth(shop.price_type,-shop.price);
                            this.paid(shop);
                            if(callback) callback();
                        }
                        else
                        {
                            this.alert(1,"not_enough_"+shop.price_type);
                        }
                    }
                    
                }
            }
            
        }

        
    }

    static make_small(cont,shop) {
        let object = {};
        object.cont = new WG.Container({
            parent: cont,
            scale: 1
        });
        let product = shop.product[0];
        let already_have = false;
        if(product){
            if(product.type == "item")
                object.product = this.item_portrait(object.cont,product.value,2,false,product.count);
            else if(product.type == "wealth")
                object.product = this.custom_portrait(object.cont,shop.img,"{i-smallIcon|"+product.value+"_icon.png|icon} "+Calc.NumberFormat(product.count),shop.grade,"",2,shop.img_scale,1);
            else if(product.type == "pet"){
                object.product = this.pet_portrait(object.cont,product.value,2);
                if(this.target.pet_list[product.value])
                    already_have=true;
            }
            else if(product.type == "title"){
                let title = Info.title(product.value)
                object.product = this.custom_portrait(object.cont,"",Info.lang(title.name),5,Info.lang("title"),2);
                if(this.target.title[product.value])
                    already_have=true;
            }
                
        }

        if(shop.explain){
            new WG.Text(Info.lang(shop.explain), {
                parent: object.cont,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                fontSize: 18,
                x:-65,
                y:-55,
                align: "left",
                fontWeight: 'bold'
            }).anchor.x=0;
        }

        if(shop.limit_type)
        {
            new WG.Text("("+Info.lang("limit_"+shop.limit_type)+" "+(this.target.daily_shop[shop.limit_type][shop.id]||0)+"/"+shop.limit+")", {
                parent: object.cont,
                fontFamily: 'NotoSansKR-Regular',
                y:80,
                fill: 0xffffff,
                fontSize: 18,
                align: "center",
                fontWeight: 'bold'
            });
        } 
        
        object.buy_button = this.createBtn({
            parent: object.cont,
            scale: 1,
            y: 115,
            sprite: 'normal_shop_button.png',
            callback: () => {
                if(!already_have){
                    this.do_buy(shop);
                }
                
            }
        });

        if(product){
            if(product.value == 200301) { //노비스포션킵
                if(this.novice_buy_button){
                    this.on_exclamation(object.buy_button);
                }
            }
        }
        

        let price_text = "";

        if(shop.price_type=="cash")
            price_text = Info.lang("cash")+" "+Calc.NumberFormat(shop.price);
        else if(shop.price_type=="ad")
            price_text = "{i-smallIcon|"+shop.price_type+"_icon.png|itemIcon}";
        else if(shop.price_type=="free")
            price_text = Info.lang("free");
        else
            price_text = "{i-smallIcon|"+shop.price_type+"_icon.png|itemIcon} "+Calc.NumberFormat(shop.price);
        
        if(already_have)
            price_text = Info.lang("inhave");

        object.price = new WG.Text(price_text, {
            parent: object.buy_button,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            fontSize: 18,
            align: "center",
            fontWeight: 'bold'
        });
        

        return object;
    }


    static make_big(cont,shop) {
        let object = {};

        let enable = true;
        object.cont = new WG.Container({
            parent: cont
        });
        let img = "pattern2.png";
        if(shop.img) img = shop.img;
        let product_background = new WG.Sprite(img, {
            parent: object.cont
        });
        product_background.width=700;
        product_background.height=196;
        let color = 0xaaaaaa;
        if(shop.color) color = shop.color;
        product_background.tint = color;

        new WG.Sprite('back_gradation.png', {
            parent: object.cont
        });
        if(!shop.img){
            new WG.Sprite('frame_garnish1.png', {
                parent: object.cont,
                alpha:0.8
            });
        }
        
        new WG.Sprite('frame.png', {
            parent: object.cont
        });
        new WG.Text(Info.lang(shop.name), {
            parent: object.cont,
            fontFamily: 'NotoSansKR-Regular',
            y: -40,
            x: 200,
            fontSize: 24,
            fontWeight: 'bold',
            fill: 0xeaca78,
            align:"center",
            stroke: 0x2c1408,
            strokeThickness: 4
        }).anchor.x=0.5;

        if(shop.explain)
        {
            let explain = new WG.Text(Info.lang(shop.explain), {
                parent: object.cont,
                fontFamily: 'NotoSansKR-Regular',
                y: 0,
                x: -330,
                fontSize: 20,
                fontWeight: 'bold',
                fill: 0xffffff,
                align:"left",
                stroke: 0x000000,
                strokeThickness: 2
            });
            explain.anchor.x=0;
        }
        

        let fy=0;
        if(!shop.daily) fy=40;
        let product_list = shop.product;
        let cnt=0;
        if(product_list.length>5) fy-=40;
        for(let x=0;x<product_list.length;x++)
        {
            let item = null;

            if(product_list[x].type=="wealth"){
                item = this.wealth_portrait(object.cont,product_list[x].value,product_list[x].count,0.9);
                cnt++;
            }
            else if(product_list[x].type=="item"){
                item = this.item_portrait(object.cont,product_list[x].value,0.9,false,product_list[x].count);
                cnt++;
            }

            if(item)
            {
                item.x=-290 + ((cnt-1)%5)*80;
                item.y=-40 + fy + Math.floor((cnt-1)/5)*80;
            }
        }
        if(shop.daily){
            product_list = shop.daily.product;
            let cnt=0;
            for(let x=0;x<product_list.length;x++)
            {
                let item = null;

                if(product_list[x].type=="wealth"){
                    item = this.wealth_portrait(object.cont,product_list[x].value,product_list[x].count,0.9);
                    cnt++;
                }
                else if(product_list[x].type=="item"){
                    item = this.item_portrait(object.cont,product_list[x].value,0.9,false,product_list[x].count);
                    cnt++;
                }

                if(item)
                {
                    item.x=-290 + ((cnt-1)%5)*80;
                    item.y=40;
                }
                
            }
            if(product_list.length>=1)
            {
                new WG.Text(Info.lang("immediately_paid"), {
                    parent: object.cont,
                    fontFamily: 'NotoSansKR-Regular',
                    y: -40,
                    x: -310 + (shop.product.length%5)*80,
                    fontSize: 18,
                    fontWeight: 'bold',
                    fill: 0xffffff,
                    align:"left",
                    stroke: 0x000000,
                    strokeThickness: 3
                }).anchor.x=0;
                new WG.Text(Info.lang("daily_paid")+"("+Info.vText(Info.lang("nday"),{n:shop.daily.day})+")", {
                    parent: object.cont,
                    fontFamily: 'NotoSansKR-Regular',
                    y: 40,
                    x: -310 + (product_list.length%5)*80,
                    fontSize: 18,
                    fontWeight: 'bold',
                    fill: 0xffffff,
                    align:"left",
                    stroke: 0x000000,
                    strokeThickness: 3
                }).anchor.x=0;
            }
        }

        if(shop.rate){
            new WG.Sprite('sales_ribbon.png', {
                parent: object.cont,
                y: 0,
                x: 0
            });
            let sales = new WG.Text(Info.vText(Info.lang("nrate"),{n:(shop.rate*100)}), {
                parent: object.cont,
                fontFamily: 'NotoSansKR-Regular',
                x: 320,
                y: -60,
                fontSize: 20*Info.langScale("nrate"),
                fontWeight: 'bold',
                fill: 0xffffff,
                align:"center",
            });
            sales.anchor.x=0.5;
            sales.anchor.y=0.5;
            sales.rotation=0.8;
        }
        let count_text = "";
        
        if(shop.limit_type)
        {
            count_text = "("+Info.lang("limit_"+shop.limit_type)+" "+(this.target.daily_shop[shop.id]||0)+"/"+shop.limit+")";
        } 

        new WG.Text(Info.lang("do_buy")+count_text, {
            parent: object.cont,
            fontFamily: 'NotoSansKR-Regular',
            y: 5,
            x: 200,
            fontSize: 20,
            fontWeight: 'bold',
            fill: 0xffffff
        });
        object.buy_button = this.createBtn({ //
            parent: object.cont,
            sprite: "alllevelup_button.png",
            y: 45,
            x: 200,
            scale: 1,
            callback: () => {
                if(enable) {
                    this.do_buy(shop);
                }
                else {
                    this.alert(1,"inusing");
                }
                
            }
        });

        let py=0;
        if(shop.sale)
        {
            let price_text = "";
            if(shop.price_type!="cash") price_text = "{i-smallIcon|"+shop.price_type+"_icon.png|itemIcon} "+Calc.NumberFormat(shop.sale);
            else price_text = Info.lang("cash")+" "+Calc.NumberFormat(shop.sale);

            new WG.Text(price_text, {
                parent: object.buy_button,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 18,
                x:30,
                y:-15,
                fill: 0xffffff
            });
            let line = new WG.Sprite('pattern2.png', {
                parent: object.buy_button,
                x:30,
                y: -15
            });
            line.width=90;
            line.height=2;
            py=10;
        }

        let price_text = "";
        if(shop.price_type=="cash")
            price_text = Info.lang("cash")+" "+Calc.NumberFormat(shop.price);
        else if(shop.price_type=="ad")
            price_text = "{i-smallIcon|"+shop.price_type+"_icon.png|itemIcon}";
        else if(shop.price_type=="free")
            price_text = Info.lang("free");
        else
            price_text = "{i-smallIcon|"+shop.price_type+"_icon.png|itemIcon} "+Calc.NumberFormat(shop.price);
        new WG.Text(price_text, {
            parent: object.buy_button,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 28,
            y:py,
            fontWeight: 'bold',
            fill: 0xffffff
        });

        if(shop.daily){
            if(this.target.daily_shop.term[shop.id])
            {
                object.cont.alpha=0.6;
                new WG.Text(Info.vText(Info.lang("remain_nday"),{n:this.target.daily_shop.term[shop.id]}), {
                    parent: object.cont,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 28,
                    fontWeight: 'bold',
                    fill: 0xffffff,
                    stroke: 0x000000,
                    strokeThickness: 3
                });
                enable=false;
            }
        }


        return object;
    }

    static set_event_content(tap){
        for(let row in this.event.content){
            
            this.event.content[tap]['eventbox'].destroy();
            this.event.content[tap]['eventicon'].destroy();
            this.event.content[tap]['eventtext'].destroy();
            delete this.event.content[tap]['eventbox'];
            delete this.event.content[tap]['eventicon'];
            delete this.event.content[tap]['eventtext'];
            this.event.content[row].destroy();
            delete this.event.content[row];
        }

        
        this.target.reset_daily_shop();

        this.event.content[tap] = new WG.Container({
            parent: this.event.content_cont,
            x: 0,
            y: 0
        });

        this.add_scrolling(this.event.content[tap], "vertical",{top:0,bottom:0,left:0,right:0},1,false)
        let purchase_bg = new WG.Sprite('pattern1.png', {
            parent: this.event.content[tap],
            width: this.UIScreen.w,
            height: 0,
        });
        purchase_bg.anchor.x = 0;
        purchase_bg.anchor.y = 0;

        let wealth = null;
        if(tap=="event1") wealth = "relic";
        if(wealth){
            this.event.content[tap]['eventbox'] = new WG.Sprite('gold_box.png', {
                parent: this.event.cont,
                x: this.UIScreen.w - 150 + 50,
                y: 265,
                zOrder:-10
            });
            this.event.content[tap]['eventicon'] = new WG.Sprite(wealth+'_icon.png', {
                parent: this.event.cont,
                x: this.UIScreen.w - 150 + 0,
                y: 265,
                zOrder:-10
            });
            this.event.content[tap]['eventtext'] = new WG.Text(Calc.NumberFormat(this.target.wealth[wealth]), {
                parent: this.event.cont,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                x: this.UIScreen.w - 150 + 68,
                y: 265,
                zOrder:-10,
                fontSize: 20
            })
        }
        let list = Info.shop(tap);

        let py=150;

        for(let section in list){
            let line1 = new WG.Sprite("line.png", {
                parent: this.event.content[tap],
                x: 10,
                y: py-135
            });
            line1.anchor.x=0.5;
            line1.anchor.y=0;
            let text1 = new WG.Text(Info.lang(section), {
                parent: this.event.content[tap],
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                y: py-135,
                fontSize: 28 * Info.langScale(section),
                align: "left",
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                fontWeight: 'bold'
            });
            text1.anchor.x = 0;
            text1.anchor.y = 0;

            let small_count = 0;
            let cnt =0 ;
            for(let x=0;x<list[section].length;x++){
                let shop = list[section][x];

                let show = true;
                let reason = "";
                if(shop.level){
                    if(shop.level>this.target.level) show=false;
                }
                if(shop.max_level){
                    if(shop.max_level<this.target.level) show=false;
                }
                if(shop.limit_type){
                    //console.log(shop.limit_type);
                    if(!this.target.daily_shop[shop.limit_type][shop.id])
                        this.target.daily_shop[shop.limit_type][shop.id]=0;
                    if(this.target.daily_shop[shop.limit_type][shop.id]>=shop.limit){
                        show=false;
                    }
                }
                if(shop.product){
                    if(shop.product[0]){
                        if(shop.product[0].value=="ad_free"){
                            if(Data.user.ad_free)
                                show=false;
                        }
                    }
                }
                
                
                if(shop.show_type=="small")
                {
                    let object = this.make_small(this.event.content[tap],shop);
                    
                
                    if((cnt)%4==0 && cnt!=0) py+=240;

                    object.cont.x = ((cnt%4) * 2 + 1) * 90 + this.UIScreen.widthExt/2;
                    object.cont.y = py;
                    cnt++;
                    
                    if(!show){
                        object.cont.alpha=0.6;
                        object.buy_button.isActive=false;
                    } 
                }
                else if(shop.show_type=="big"){
                    
    
                    let object = this.make_big(this.event.content[tap],shop);
            
                    
                    if(cnt!=0) py+=220;


                    object.cont.x = this.UIScreen.w/2;
                    object.cont.y = py+20;

                    cnt++;
                    if(!show){
                        object.cont.alpha=0.6;
                        object.buy_button.isActive=false;
                    }
                }
                    
                
                
            }
            py+=290;
        }


        //py+=290;




        purchase_bg.width = this.UIScreen.w;
        purchase_bg.height = this.event.content[tap].height + 600;



        
    }
    static set_purchase_content(tap) {
        for (let row in this.bottomWindow['purchase'].content) {
            this.bottomWindow['purchase'].content[row].destroy();
            delete this.bottomWindow['purchase'].content[row];
            /* 상점사용금지
            if (row == "shop") {
                delete this.bottomWindow['purchase'].shop_clock;
            }
            */
            delete this.summon_acc_fix_cont;
        }

        this.target.reset_daily_shop();

        this.bottomWindow['purchase'].content[tap] = new WG.Container({
            parent: this.bottomWindow['purchase'].content_cont,
            x: 0,
            y: 0
        });

        this.add_scrolling(this.bottomWindow['purchase'].content[tap], "vertical",{top:0,bottom:0,left:0,right:0},1,false)
        let purchase_bg = new WG.Sprite('pattern1.png', {
            parent: this.bottomWindow['purchase'].content[tap],
            width: this.UIScreen.w,
            height: 0,
        });
        purchase_bg.anchor.x = 0;
        purchase_bg.anchor.y = 0;

        
         

        

        

        if(tap=="mileage"){
            this.bottomWindow['purchase'].content[tap].mileagebox = new WG.Sprite('gold_box.png', {
                parent: this.bottomWindow['purchase'].content[tap],
                x: this.UIScreen.w - 150 + 50,
                y: 35
            });
            this.bottomWindow['purchase'].content[tap].mileageicon = new WG.Sprite('mileage_icon.png', {
                parent: this.bottomWindow['purchase'].content[tap],
                x: this.UIScreen.w - 150 + 0,
                y: 35
            });
            this.bottomWindow['purchase'].content[tap].mileagetext = new WG.Text(Calc.NumberFormat(this.target.wealth.mileage), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                x: this.UIScreen.w - 150 + 68,
                y: 35,
                fontSize: 20
            })
        }

        let list = Info.shop(tap);

        let py=150;

        for(let section in list){
            let line1 = new WG.Sprite("line.png", {
                parent: this.bottomWindow['purchase'].content[tap],
                x: 10,
                y: py-135
            });
            line1.anchor.x=0.5;
            line1.anchor.y=0;
            let text1 = new WG.Text(Info.lang(section), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                y: py-135,
                fontSize: 28 * Info.langScale(section),
                align: "left",
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                fontWeight: 'bold'
            });
            text1.anchor.x = 0;
            text1.anchor.y = 0;

            let small_count = 0;
            let cnt =0 ;
            for(let x=0;x<list[section].length;x++){
                let shop = list[section][x];

                let show = true;

                if(shop.level){
                    if(shop.level>this.target.level) show=false;
                }
                if(shop.max_level){
                    if(shop.max_level<this.target.level) show=false;
                }
                if(shop.limit_type){
                    //console.log(shop.limit_type);
                    if(!this.target.daily_shop[shop.limit_type][shop.id])
                        this.target.daily_shop[shop.limit_type][shop.id]=0;
                    if(this.target.daily_shop[shop.limit_type][shop.id]>=shop.limit){
                        show=false;
                    }
                }
                if(shop.product){
                    if(shop.product[0]){
                        if(shop.product[0].value=="ad_free"){
                            if(Data.user.ad_free)
                                show=false;
                        }
                    }
                }
                
                
                    if(shop.show_type=="small")
                    {
                        let object = this.make_small(this.bottomWindow['purchase'].content[tap],shop);
                        
                        
            
                        if((cnt)%4==0 && cnt!=0) py+=240;
    
                        object.cont.x = ((cnt%4) * 2 + 1) * 90 + this.UIScreen.widthExt/2;
                        object.cont.y = py;
                        cnt++;
                        if(!show){
                            object.cont.alpha=0.6;
                            object.buy_button.isActive=false;
                        } 
                    }
                    else if(shop.show_type=="big"){
    
                        let object = this.make_big(this.bottomWindow['purchase'].content[tap],shop);
                
                        
                        if(cnt!=0) py+=220;


                        object.cont.x = this.UIScreen.w/2;
                        object.cont.y = py+20;

                    
                        cnt++;
                        if(!show){
                            object.cont.alpha=0.6;
                            object.buy_button.isActive=false;
                        } 
                        
    
                    }
                
            }
            py+=290;
        }


        //py+=290;




        purchase_bg.width = this.bottomWindow['purchase'].content[tap].width;
        purchase_bg.height = this.bottomWindow['purchase'].content[tap].height + 400;


        //상점 대격변
        return;

        if (tap == "shop") {
            
        } else if (tap == "posion") {
            let margin = {
                x: 10,
                y: 10,
                xx: 0
            };
            let widthCnt = 0;
            // let posions = new WG.Text(Info.lang("hp_posion"), {
            //     parent:this.bottomWindow['purchase'].content[tap],
            //     fontFamily : 'NotoSansKR-Regular',
            //     x:10,
            //     y:10,
            //     fontSize: 28,
            //     align:"left",
            //     fill: 0xeaca78,
            //     stroke: 0x2c1408,
            //     strokeThickness: 4,
            //     fontWeight: 'bold'
            // });
            // posions.anchor.x=0;
            // posions.anchor.y=0;
            let posion_list = Info.posion_list();
            let posion_y = 0;
            for (let row in posion_list) {

                let line = new WG.Sprite("line.png", {
                    parent: this.bottomWindow['purchase'].content[tap],
                    x: 10,
                    y: 10 + posion_y
                });
                line.anchor.x=0.5;
                line.anchor.y=0;
                let posions = new WG.Text(Info.lang(row), {
                    parent: this.bottomWindow['purchase'].content[tap],
                    fontFamily: 'NotoSansKR-Regular',
                    x: 10,
                    y: 10 + posion_y,
                    fontSize: 28,
                    align: "left",
                    fill: 0xeaca78,
                    stroke: 0x2c1408,
                    strokeThickness: 4,
                    fontWeight: 'bold'
                });

                posions.anchor.x = 0;
                posions.anchor.y = 0;
                // let posion_scroll = new WG.Container({
                //     parent: this.bottomWindow['purchase'].content[tap],
                //     y:posion_y
                // });
                // this.add_scrolling(posion_scroll,"horizontal")
                for (let x = 0; x < posion_list[row].length; x++) {
                    let product = Info.item(posion_list[row][x].no);
                    let object = {};

                    let img_adj = Info.img_adj_inven(product.img);
                    object.cont = new WG.Container({
                        parent: this.bottomWindow['purchase'].content[tap],
                        scale: 1
                    });
                    object.product = this.item_portrait(object.cont, product.no, 2);

                    let price_text = "";
                    let price_type = "";
                    let price = 0;
                    for (let v in product.price) {
                        price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(product.price[v]) + "\n";
                        price_type=v;
                        price=product.price[v];
                    }

                    object.buy_button = this.createBtn({
                        parent: object.cont,
                        name: x,
                        scale: 1,
                        y: 115,
                        sprite: 'normal_shop_button.png',
                        textFill: 0xffffff,
                        callback: () => {

                            
                        this.count_confirm("item",product.no,price_type,price);
                            //this.try_buy("item", product, object.price, 1, false, false, false);

                        }
                    });
                    
                    object.price = new WG.Text(price_text, {
                        parent: object.buy_button,
                        fontFamily: 'NotoSansKR-Regular',
                        fill: 0xffffff,
                        fontSize: 18,
                        align: "center",
                        fontWeight: 'bold'
                    });



                    object.icon = new WG.Sprite(product.img, {
                        parent: object.product,
                        scale: img_adj.scale / 0.5,
                        rotation: img_adj.rotate,
                        scaleMode: Info.pixel()
                    });
                    object.icon.anchor.x = img_adj.anchor_x;
                    object.icon.anchor.y = img_adj.anchor_y;

                    if (product.type == "auxiliary")
                        object.icon.width = -object.icon.width;
                    object.frame = new WG.Sprite(Info.fGrade(product.grade), {
                        parent: object.product,
                        scale: 2
                    });

                    widthCnt = 4
                    margin.xx = ((this.UIScreen.w) - (object.cont.width * widthCnt + margin.x * (widthCnt - 1))) / 2;
                    object.cont.x = object.cont.width / 2 + object.cont.width * (x % 4) + margin.x * (x % 4) + margin.xx;
                    object.cont.y = object.cont.height / 2 + (Math.floor(x / 4) * 240) + posion_y + 40;


                }
                //posion_y += 253.75;
                 posion_y+=300;
            }
            
        } else if (tap == "summon") {
            



        } else if (tap == "event") {

            
            this.target.reset_daily_shop();

            //if(!this.target.buy["package_01_01"])
            let py=110;
            let package_list = Info.package_list();
            for(let row in package_list)
            {
                if(this.target.level>=package_list[row].alevel)
                {
                    if(!(package_list[row].count&&package_list[row].count<=(this.target.buy[row]||0)) && !(package_list[row].daily&&package_list[row].count<=(this.target.daily_shop[row]||0)))
                    {
                        if(package_list[row].plevel>this.target.level)
                        {
                            make_purchase("",row,py);
                            py+=210;
                        }
                    }
                }
            }
            for(let row in package_list)
            {//구매완료
                if(this.target.level>=package_list[row].alevel)
                {
                    if(package_list[row].count&&package_list[row].count<=(this.target.buy[row]||0) || (package_list[row].daily&&package_list[row].count<=(this.target.daily_shop[row]||0)))
                    {
                        if(package_list[row].dlevel>this.target.level)
                        {
                            make_purchase("",row,py);
                            py+=210;
                        }
                    }
                }
            }
            



            // let object = new WG.Text(Info.lang("prepare"), {
            //     parent: this.bottomWindow['purchase'].content[tap],
            //     fontFamily: 'NotoSansKR-Regular',
            //     x: this.UIScreen.width/2,
            //     y: 200,
            //     fontSize: 30,
            //     strokeThickness: 3,
            //     fill: 0xeaca78,
            //     stroke: 0x2c1408,
            //     align: "left"
            // });
            
            //체험판온리
            if(window.demo)
            {
                object = this.createBtn({ //
                    parent: this.bottomWindow['purchase'].content[tap],
                    sprite: 'positive_long_button.png',
                    text: Info.lang("tumblbug_"),
                    textFill: 0xffffff,
                    fontSize: 24,
                    scale: 1,
                    x: this.UIScreen.width/2,
                    y: 300,
                    callback: () => {
                        window.open("intent://tumblbug.com/hybridhero#Intent;scheme=http;package=com.android.chrome;end",'_blank');
                        
                    }
                });
            }

            

        } else if (tap == "game") {

            
            let py=150;

            let shop_list = Info.game_shop_list();

            let line0 = new WG.Sprite("line.png", {
                parent: this.bottomWindow['purchase'].content[tap],
                x: 10,
                y: 10
            });
            line0.anchor.x=0.5;
            line0.anchor.y=0;
            let text0 = new WG.Text(Info.lang("gem"), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                y: 10,
                fontSize: 28,
                align: "left",
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                fontWeight: 'bold'
            });
            text0.anchor.x = 0;
            text0.anchor.y = 0;

            let list0 = shop_list['gem'];
            for(let x=0;x<6;x++)
            {
                let object = {};
                object.cont = new WG.Container({
                    parent: this.bottomWindow['purchase'].content[tap],
                    scale: 1
                });

                object.product = this.custom_portrait(object.cont,list0[x].icon,"{i-smallIcon|gem_icon.png|icon} "+Calc.NumberFormat(list0[x].gem),x+1,"",2,list0[x].icon_scale,1);

                object.buy_button = this.createBtn({
                    parent: object.cont,
                    name: x,
                    scale: 1,
                    y: 115,
                    sprite: 'normal_shop_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        Data.buy(list0[x].product,true,()=>{
                        });
                    }
                });
                
                object.price = new WG.Text(Info.iap("cash_symbol")+" "+Info.iap(list0[x].product), {
                    parent: object.buy_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 20,
                    align: "center",
                    fontWeight: 'bold'
                });

                object.cont.x = ((x%4) * 2 + 1) * 90 + this.UIScreen.widthExt/2;
                object.cont.y = py + (240*Math.floor(x/4));;
            }


            py+=530;

            let line2 = new WG.Sprite("line.png", {
                parent: this.bottomWindow['purchase'].content[tap],
                x: 10,
                y: py-135
            });
            line2.anchor.x=0.5;
            line2.anchor.y=0;
            let text2 = new WG.Text(Info.lang("growth_support"), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                y: py-135,
                fontSize: 28 * Info.langScale("growth_support"),
                align: "left",
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                fontWeight: 'bold'
            });
            text2.anchor.x = 0;
            text2.anchor.y = 0;
            
            let list2 = [200601,200501,200502,200503];
            let price_list = [1000,1000,5000,9900];
            let price_type_list = ["gem","gem","gem","gem"];
            for(let x=0;x<4;x++)
            {
                let price = price_list[x];
                let price_type = price_type_list[x];
                
                
                let object = {};
                object.cont = new WG.Container({
                    parent: this.bottomWindow['purchase'].content[tap],
                    scale: 1
                });
                object.product = this.item_portrait(object.cont,list2[x],2);
                object.buy_button = this.createBtn({
                    parent: object.cont,
                    name: x,
                    scale: 1,
                    y: 115,
                    sprite: 'normal_shop_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        this.count_confirm("item",list2[x],price_type,price);
                    }
                });

                
                object.price = new WG.Text("{i-smallIcon|"+price_type+"_icon.png|itemIcon} "+Calc.NumberFormat(price), {
                    parent: object.buy_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 18,
                    align: "center",
                    fontWeight: 'bold'
                });

                object.cont.x = ((x%4) * 2 + 1) * 90 + this.UIScreen.widthExt/2;
                object.cont.y = py + (240*Math.floor(x/4));
            }

            
            
        }else if (tap == "mileage") {


            this.bottomWindow['purchase'].content[tap].mileagebox = new WG.Sprite('gold_box.png', {
                parent: this.bottomWindow['purchase'].content[tap],
                x: this.UIScreen.w - 150 + 50,
                y: 35
            });
            this.bottomWindow['purchase'].content[tap].mileageicon = new WG.Sprite('mileage_icon.png', {
                parent: this.bottomWindow['purchase'].content[tap],
                x: this.UIScreen.w - 150 + 0,
                y: 35
            });
            this.bottomWindow['purchase'].content[tap].mileagetext = new WG.Text(Calc.NumberFormat(this.target.wealth.mileage), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                x: this.UIScreen.w - 150 + 68,
                y: 35,
                fontSize: 20
            })
    
            
            let py=150;

            let line1 = new WG.Sprite("line.png", {
                parent: this.bottomWindow['purchase'].content[tap],
                x: 10,
                y: py-135
            });
            line1.anchor.x=0.5;
            line1.anchor.y=0;
            let text1 = new WG.Text(Info.lang("buff_posion"), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                y: py-135,
                fontSize: 28 * Info.langScale("buff_posion"),
                align: "left",
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                fontWeight: 'bold'
            });
            text1.anchor.x = 0;
            text1.anchor.y = 0;
            
            let list1 = [200302,200303,200304];
            let price_list1 = [100,100,100];
            let price_type_list1 = ["mileage","mileage","mileage"];
            for(let x=0;x<3;x++)
            {
                let price = price_list1[x];
                let price_type = price_type_list1[x];
                
                
                let object = {};
                object.cont = new WG.Container({
                    parent: this.bottomWindow['purchase'].content[tap],
                    scale: 1
                });
                object.product = this.item_portrait(object.cont,list1[x],2);
                object.buy_button = this.createBtn({
                    parent: object.cont,
                    name: x,
                    scale: 1,
                    y: 115,
                    sprite: 'normal_shop_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        this.count_confirm("item",list1[x],price_type,price);
                    }
                });

                
                object.price = new WG.Text("{i-smallIcon|"+price_type+"_icon.png|itemIcon} "+Calc.NumberFormat(price), {
                    parent: object.buy_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 18,
                    align: "center",
                    fontWeight: 'bold'
                });

                object.cont.x = ((x%4) * 2 + 1) * 90 + this.UIScreen.widthExt/2;
                object.cont.y = py + (240*Math.floor(x/4));
            }


            py+=290;

            let line2 = new WG.Sprite("line.png", {
                parent: this.bottomWindow['purchase'].content[tap],
                x: 10,
                y: py-135
            });
            line2.anchor.x=0.5;
            line2.anchor.y=0;
            let text2 = new WG.Text(Info.lang("growth_support"), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                y: py-135,
                fontSize: 28 * Info.langScale("growth_support"),
                align: "left",
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                fontWeight: 'bold'
            });
            text2.anchor.x = 0;
            text2.anchor.y = 0;
            
            let list2 = [200601,200501,200502,200503];
            let price_list2 = [100,100,500,990];
            let price_type_list2 = ["mileage","mileage","mileage","mileage"];
            for(let x=0;x<4;x++)
            {
                let price = price_list2[x];
                let price_type = price_type_list2[x];
                
                
                let object = {};
                object.cont = new WG.Container({
                    parent: this.bottomWindow['purchase'].content[tap],
                    scale: 1
                });
                object.product = this.item_portrait(object.cont,list2[x],2);
                object.buy_button = this.createBtn({
                    parent: object.cont,
                    name: x,
                    scale: 1,
                    y: 115,
                    sprite: 'normal_shop_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        this.count_confirm("item",list2[x],price_type,price);
                    }
                });

                
                object.price = new WG.Text("{i-smallIcon|"+price_type+"_icon.png|itemIcon} "+Calc.NumberFormat(price), {
                    parent: object.buy_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 18,
                    align: "center",
                    fontWeight: 'bold'
                });

                object.cont.x = ((x%4) * 2 + 1) * 90 + this.UIScreen.widthExt/2;
                object.cont.y = py + (240*Math.floor(x/4));
            }

            py+=290;

            let line3 = new WG.Sprite("line.png", {
                parent: this.bottomWindow['purchase'].content[tap],
                x: 10,
                y: py-135
            });
            line3.anchor.x=0.5;
            line3.anchor.y=0;
            let text3 = new WG.Text(Info.lang("pet"), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                y: py-135,
                fontSize: 28 * Info.langScale("pet"),
                align: "left",
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                fontWeight: 'bold'
            });
            text3.anchor.x = 0;
            text3.anchor.y = 0;
            
            let list3 = [22,24,25,26];
            let price_list3 = [10000,5000,650,400];
            let price_type_list3 = ["mileage","mileage","mileage","mileage"];
            for(let x=0;x<4;x++)
            {
                let price = price_list3[x];
                let price_type = price_type_list3[x];
                
                
                let object = {};
                object.cont = new WG.Container({
                    parent: this.bottomWindow['purchase'].content[tap],
                    scale: 1
                });
                //object.product = this.item_portrait(object.cont,list3[x],2);
                object.product = this.pet_portrait(object.cont,list3[x],2);
                object.buy_button = this.createBtn({
                    parent: object.cont,
                    name: x,
                    scale: 1,
                    y: 115,
                    sprite: 'normal_shop_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        if(this.target.pet_list[list3[x]])//펫이 있을 경우
                        {
                            object.price.text = Info.lang("inhave");
                            this.alert(1,"already_have",{deny:true})
                        }
                        else 
                        {
                            let pet = Info.pet(list3[x]);
                            this.confirm(2, Info.vText(Info.lang("purchase_something"),{name:Info.lang(pet.name)}), Info.lang("purchase")+"\n{i-smallicon|mileage_icon.png|icon} - "+(price), ()=>{
                            
                                if(this.target.wealth[price_type]>=price)
                                {
                                    this.target.get_wealth(price_type, -price);
                                    this.target.add_pet(list3[x]);
                                    this.refresh_pet();
                                    //Data.saveHero(this.target, ["pet_list"]);
                                    object.price.text = Info.lang("inhave");
                                }
                                else
                                {
                                    this.alert(1,"not_enough_mileage",{deny:true});
                                }
                                
                            }, null,20);
                        }
                        //this.count_confirm("item",list3[x],price_type,price);


                        
                    }
                });

                
                object.price = new WG.Text("{i-smallIcon|"+price_type+"_icon.png|itemIcon} "+Calc.NumberFormat(price), {
                    parent: object.buy_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 18,
                    align: "center",
                    fontWeight: 'bold'
                });

                if(this.target.pet_list[list3[x]])//펫이 있을 경우
                {
                    object.price.text = Info.lang("inhave");
                }

                object.cont.x = ((x%4) * 2 + 1) * 90 + this.UIScreen.widthExt/2;
                object.cont.y = py + (240*Math.floor(x/4));
            }
            
        } else if (tap == "term") {
            let margin = {
                x: 10,
                y: 10,
                xx: 0
            };
            let widthCnt = 0;
            let shop_list = Info.daily_shop_list();
            let posion_list = shop_list.posion;
            let posion_y = 360;
            this.target.reset_daily_shop();

            make_purchase("","package_00_03",110);

            let line1 = new WG.Sprite("line.png", {
                parent: this.bottomWindow['purchase'].content[tap],
                x: 10,
                y: 220
            });
            line1.anchor.x=0.5;
            line1.anchor.y=0;
            let text1 = new WG.Text(Info.lang("buff_posion"), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                y: 220,
                fontSize: 28,
                align: "left",
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                fontWeight: 'bold'
            });
            text1.anchor.x = 0;
            text1.anchor.y = 0;

            for (let x = 0; x < posion_list.length; x++) {
                let product = Info.item(posion_list[x]);

                if(product.no == 200301)
                {//노비스포션스킵
                    if(this.target.level>60)
                        continue;
                }
                let object = {};
                object.cont = new WG.Container({
                    parent: this.bottomWindow['purchase'].content[tap],
                    scale: 1
                });
                object.product = this.item_portrait(object.cont, posion_list[x], 2);

                object.buy_button = this.createBtn({
                    parent: object.cont,
                    name: x,
                    scale: 1,
                    y: 115,
                    sprite: 'normal_shop_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        if(product.no == 200301)
                        {//노비스포션스킵
                            if(this.target.level>60)
                            {
                                this.alert(1,"over60level",{deny:true});
                                return;
                            }
                        }
                        this.try_buy("item", product, object.price, 1, false, true, true);

                    }
                });
                if(product.no == 200301) //노비스포션킵
                    this.novice_buy_button = object.buy_button;
                let price_text = "";
                for (let v in product.price) {
                    let price = product.price[v];
                    if (v == "ad") {
                        if (!this.target.wealth.ad) this.target.wealth.ad = {};
                        if (!this.target.wealth.ad["item_" + product.no]) this.target.wealth.ad["item_" + product.no] = 0;
                        price -= this.target.wealth.ad["item_" + product.no];

                    }
                    if (price <= 0) {
                        price_text += "{i-smallIcon|empty_sprite.png|itemIcon}" + Info.lang("free") + "\n";
                    } else {
                        price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(price) + "\n";
                    }

                }
                if (!this.target.daily_shop["item_" + product.no]) this.target.daily_shop["item_" + product.no] = 0;
                price_text += this.target.daily_shop["item_" + product.no] + "/" + Info.daily_count("item_" + product.no);
                object.price = new WG.Text(price_text, {
                    parent: object.buy_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 18,
                    align: "center",
                    fontWeight: 'bold'
                });

                object.cont.x = (x * 2 + 1) * 90  + this.UIScreen.widthExt/2;
                object.cont.y = posion_y;
            }

            //posion_y+=240;

            let line2 = new WG.Sprite("line.png", {
                parent: this.bottomWindow['purchase'].content[tap],
                x: 10,
                y: 510
            });
            line2.anchor.x=0.5;
            line2.anchor.y=0;
            let text2 = new WG.Text(Info.lang("gold_box"), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                y: 510,
                fontSize: 28,
                align: "left",
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                fontWeight: 'bold'
            });
            text2.anchor.x = 0;
            text2.anchor.y = 0;

            posion_y+=290;
            let gold_list = shop_list.gold;
            for(let x=0;x<gold_list.length;x++)
            {
                let product = gold_list[x];
                let object = {};
                object.cont = new WG.Container({
                    parent: this.bottomWindow['purchase'].content[tap],
                    scale: 1
                });
                object.product = this.custom_portrait(object.cont,gold_list[x].icon,"{i-smallIcon|gold_icon.png|icon} "+Calc.NumberFormat(gold_list[x].gold),x+1,"",2,1,1);

                object.buy_button = this.createBtn({
                    parent: object.cont,
                    name: x,
                    scale: 1,
                    y: 115,
                    sprite: 'normal_shop_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        let prod = {
                            no:product.no,
                            type:"gold",
                            value:gold_list[x].gold,
                            price:{
                                gem:gold_list[x].gem
                            }
                        };
                        this.try_buy("gold", prod, object.price, 1, false, true, true);
                    }
                });

                let price_text = "";
                price_text += "{i-smallIcon|gem_icon.png|itemIcon} " + Calc.NumberFormat(gold_list[x].gem) + "\n";
                
                if (!this.target.daily_shop["item_" + product.no]) this.target.daily_shop["item_" + product.no] = 0;
                price_text += this.target.daily_shop["item_" + product.no] + "/" + Info.daily_count("gold_" + product.no);

                object.price = new WG.Text(price_text, {
                    parent: object.buy_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 18,
                    align: "center",
                    fontWeight: 'bold'
                });

                object.cont.x = (x * 2 + 1) * 90 + this.UIScreen.widthExt/2;
                object.cont.y = posion_y;
            }

            if(this.target.guide[0]==3&&this.target.guide[3]==0)
                this.on_exclamation("novice_posion");
            


            if(window.demo) //체험판 온리 데모 온리
            {
                let line3 = new WG.Sprite("line.png", {
                    parent: this.bottomWindow['purchase'].content[tap],
                    x: 10,
                    y: 800
                });
                line3.anchor.x=0.5;
                line3.anchor.y=0;
                let text3 = new WG.Text(Info.lang("demo_only"), {
                    parent: this.bottomWindow['purchase'].content[tap],
                    fontFamily: 'NotoSansKR-Regular',
                    x: 10,
                    y: 800,
                    fontSize: 28,
                    align: "left",
                    fill: 0xeaca78,
                    stroke: 0x2c1408,
                    strokeThickness: 4,
                    fontWeight: 'bold'
                });
                text3.anchor.x = 0;
                text3.anchor.y = 0;
    
                posion_y+=290;
                let demo_list = shop_list.demo;
                for(let x=0;x<demo_list.length;x++)
                {
                    let product = Info.item(demo_list[x]);

                    let object = {};
                    object.cont = new WG.Container({
                        parent: this.bottomWindow['purchase'].content[tap],
                        scale: 1
                    });
                    object.product = this.item_portrait(object.cont, demo_list[x], 2);

                    object.buy_button = this.createBtn({
                        parent: object.cont,
                        name: x,
                        scale: 1,
                        y: 115,
                        sprite: 'normal_shop_button.png',
                        textFill: 0xffffff,
                        callback: () => {
                            this.try_buy("item", product, object.price, 1, false, true, true);

                        }
                    });
                    let price_text = "";
                    for (let v in product.price) {
                        let price = product.price[v];
                        if (v == "ad") {
                            if (!this.target.wealth.ad) this.target.wealth.ad = {};
                            if (!this.target.wealth.ad["item_" + product.no]) this.target.wealth.ad["item_" + product.no] = 0;
                            price -= this.target.wealth.ad["item_" + product.no];

                        }
                        if (price <= 0) {
                            price_text += "{i-smallIcon|empty_sprite.png|itemIcon}" + Info.lang("free") + "\n";
                        } else {
                            price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(price) + "\n";
                        }

                    }
                    if (!this.target.daily_shop["item_" + product.no]) this.target.daily_shop["item_" + product.no] = 0;
                    price_text += this.target.daily_shop["item_" + product.no] + "/" + Info.daily_count("item_" + product.no);
                    object.price = new WG.Text(price_text, {
                        parent: object.buy_button,
                        fontFamily: 'NotoSansKR-Regular',
                        fill: 0xffffff,
                        fontSize: 18,
                        align: "center",
                        fontWeight: 'bold'
                    });

                    object.cont.x = (x * 2 + 1) * 90  + this.UIScreen.widthExt/2;
                    object.cont.y = posion_y;
                }
            }

        } else if(tap == "wealth"){

            let line1 = new WG.Sprite("line.png", {
                parent: this.bottomWindow['purchase'].content[tap],
                x: 10,
                y: 10
            });
            line1.anchor.x=0.5;
            line1.anchor.y=0;
            let text1 = new WG.Text(Info.lang("ugem"), {
                parent: this.bottomWindow['purchase'].content[tap],
                fontFamily: 'NotoSansKR-Regular',
                x: 10,
                y: 10,
                fontSize: 28,
                align: "left",
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                fontWeight: 'bold'
            });
            text1.anchor.x = 0;
            text1.anchor.y = 0;
            for(let x=1;x<=10;x++)
            {
                let bundle=1;
                let grade = Math.floor(x/2) + 1;//(x%5)+2;
                let price_grade = grade-1;
                let price = 10;
                
                if(x%2){
                    bundle=5;
                    //grade++;
                    price_grade = grade+1;
                    price=1;
                } 
                let object = {};
                object.cont = new WG.Container({
                    parent: this.bottomWindow['purchase'].content[tap],
                    scale: 1
                });
                object.product = this.wealth_portrait(object.cont, "ugem" + grade, 0, 2);
                object.buy_button = this.createBtn({
                    parent: object.cont,
                    name: x,
                    scale: 1,
                    y: 115,
                    sprite: 'normal_shop_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        this.count_confirm("wealth","ugem"+grade,"ugem"+price_grade,price,bundle);
                        //this.try_buy("item", product, object.price, 1, false, true, true);

                    }
                });

                if(bundle!=1)
                {
                    object.bundle = new WG.Text(bundle, {
                        parent: object.product,
                        fontFamily: 'NotoSansKR-Regular',
                        fill: 0xffffff,
                        x:70,
                        y:60,
                        fontSize: 24,
                        align: "right",
                    });
                    object.bundle.anchor.x=1;
                }
                
                
                object.price = new WG.Text("{i-smallIcon|ugem"+price_grade+"_icon.png|itemIcon} "+Calc.NumberFormat(price), {
                    parent: object.buy_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xffffff,
                    fontSize: 18,
                    align: "center",
                    fontWeight: 'bold'
                });

                object.cont.x = (((x-1)%4) * 2 + 1) * 90 + this.UIScreen.widthExt/2;
                object.cont.y = 150 + (240*Math.floor((x-1)/4));
            }
            // for(let x=3;x<=6;x++)
            // {
                
            //     let object = {};
            //     object.cont = new WG.Container({
            //         parent: this.bottomWindow['purchase'].content[tap],
            //         scale: 1
            //     });
            //     object.product = this.wealth_portrait(object.cont, "ugem" + x, 0, 2);
            //     let price = 10 * Math.pow(10,(x-3)) * 100;
            //     object.buy_button = this.createBtn({
            //         parent: object.cont,
            //         name: x,
            //         scale: 1,
            //         y: 115,
            //         sprite: 'normal_shop_button.png',
            //         textFill: 0xffffff,
            //         callback: () => {
            //             this.count_confirm("wealth","ugem"+x,"gold",price);
            //             //this.try_buy("item", product, object.price, 1, false, true, true);

            //         }
            //     });
                
            //     object.price = new WG.Text("{i-smallIcon|gold_icon.png|itemIcon} "+Calc.NumberFormat(price), {
            //         parent: object.buy_button,
            //         fontFamily: 'NotoSansKR-Regular',
            //         fill: 0xffffff,
            //         fontSize: 18,
            //         align: "center",
            //         fontWeight: 'bold'
            //     });

            //     object.cont.x = ((x-3) * 2 + 1) * 90 + this.UIScreen.widthExt/2;
            //     object.cont.y = 150;
            // }
            // let line2 = new WG.Sprite("line.png", {
            //     parent: this.bottomWindow['purchase'].content[tap],
            //     x: 10,
            //     y: 300
            // });
            // line2.anchor.x=0.5;
            // line2.anchor.y=0;
            // let text2 = new WG.Text(Info.lang("lgem"), {
            //     parent: this.bottomWindow['purchase'].content[tap],
            //     fontFamily: 'NotoSansKR-Regular',
            //     x: 10,
            //     y: 300,
            //     fontSize: 28,
            //     align: "left",
            //     fill: 0xeaca78,
            //     stroke: 0x2c1408,
            //     strokeThickness: 4,
            //     fontWeight: 'bold'
            // });
            // text2.anchor.x = 0;
            // text2.anchor.y = 0;
            
        }

        
    }

    static upgrade_confirm(item)
    {
        if (this.upgrade_confirm_window != null) {
            this.upgrade_confirm_window.background.destroy();
            this.upgrade_confirm_window.destroy();
            this.upgrade_confirm_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        let background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: cx,
            y: cy,
            alpha:0.2,
            zOrder: -9999
        });
        background.on('pointerdown', (e) => {
            quit();
        }); 

        this.upgrade_confirm_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });

        this.upgrade_confirm_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        this.upgrade_confirm_window.background = background;

        let quitting = false;
        let quit = ()=>{
            if(this.upgrade_confirm_window)
            {
                if(!quitting)
                {
                    quitting=true;
                    new WG.Action(this.upgrade_confirm_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.upgrade_confirm_window.background.destroy();
                            this.upgrade_confirm_window.destroy();
                            this.upgrade_confirm_window = null;
                        }
                    });
                    return 1;
                }
                else return 0;
            }
            else return 0;
        };
        backbutton(quit);

        new WG.Sprite('450500bg.png', {
            parent: this.upgrade_confirm_window,
            alpha:0.9
        });

        let title = new WG.Text("["+Info.lang("upgrade")+"]", {
            parent: this.upgrade_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            x:210,
            y:-220,
            fill: 0xffffff,
            fontSize: 26,
            align: "right"
        });
        title.anchor.x=1;

        let item_button = this.createBtn({
            parent: this.upgrade_confirm_window,
            scale: 1.5,
            x: 0,
            y: -170,
            sprite: 'portrait_' + item.info.grade + '_background.png',
            textFill: 0xffffff,
            callback: function () {}
        });
        let adj = Info.img_adj_inven(item.info.img);
        let icon = null;
        if (item.info.type == "cloth") {
            adj = Info.img_adj(item.info.img);

            
            if(item.info.body_img)
            {
                let body = new WG.Sprite(item.info.body_img, {
                    parent: item_button,
                    scale: 3,
                    y:30,
                    scaleMode: Info.pixel()
                });
            }
            if(item.info.body_color)
            {
                let body_img = new WG.Sprite(item.info.body_color+"_body_idle.json", {
                    parent: item_button,
                    scale: 3,
                    scaleMode: Info.pixel()
                });
                body_img.stop = true;
            }
            icon = new WG.Sprite(item.info.img, {
                parent: item_button,
                scale: 3 * adj.scale,
                rotation: adj.rotate,
                scaleMode: Info.pixel()
            });
        } else {
            icon = new WG.Sprite(item.info.img, {
                parent: item_button,
                scale: 1.5 * adj.scale,
                rotation: adj.rotate,
                scaleMode: Info.pixel()
            });
        }

        icon.anchor.x = adj.anchor_x;
        icon.anchor.y = adj.anchor_y;


        new WG.Sprite("portrait_" + item.info.grade + ".json", {
            parent: item_button,
            scale: 1.5
        });

        let upgrade = new WG.Text("+" + (item.upgrade+1), {
            parent: item_button,
            fontFamily: 'NotoSansKR-Regular',
            x: 60,
            y: 50,
            fontSize: 24,
            stroke: 0x000000,
            strokeThickness: 3,
            fill: 0xaaaaaa,
            align: "right"
        });
        upgrade.anchor.x = 1;

        let explain = Info.lang("max_level") + " : "+(item.upgrade+1)*10+" {s-green|+ 10}";


        //참을가져옵니다
        explain+="\n["+Info.lang("buffwhenyouhave")+"]";
        let charm = Info.charm(item.info.sub_type,item.info.grade);
        for(let row in charm.primary)
        {
            explain+="\n"+Info.lang(row)+" : +"+(charm.primary[row]+(charm.upgrade[row]||0)*item.upgrade)+" {s-green|+ "+(charm.upgrade[row]||0)+"}";
        }
        
        let explain_text = new WG.Text(explain, {
            parent: this.upgrade_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            x: -200,
            y: -30,
            fontSize: 24,
            fill: 0xffffff,
            align: "left",
            multiStyle: {
                "red": {
                    fill: 0xd61818
                },
                "green": {
                    fill: 0x18d625
                }
            }
        });
        explain_text.anchor.x=0;

        let rate = new WG.Text(Info.lang("success_rate")+" : "+(Info.upgrade_rate(item.upgrade)*100)+"%", {
            parent: this.upgrade_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            x: 200,
            y: 100,
            fontSize: 22,
            fill: 0xd8bc00,
            align: "right"
        });
        rate.anchor.x=1;

        let upgrade_button = this.createBtn({
            parent: this.upgrade_confirm_window,
            x: 0,
            y: 150,
            sprite: 'positive_long_button.png',
            callback: () => {
                if (this.target.wealth.ugem[item.info.grade] >= (item.upgrade+1)*10*(item.info._level||1)) {
                    this.target.get_wealth("ugem", [item.info.grade, -((item.upgrade+1)*10*(item.info._level||1))]);
                    let dice = Math.random();

                    //console.log(dice,Info.upgrade_rate(item.upgrade),item.upgrade)
                        
                    actionManager.upgrade_effect(this.rootCont,cx,cy,1,()=>{
                        if(dice < Info.upgrade_rate(item.upgrade))
                        {
                            this.alert(1,"upgrade_success");
                            //this.target.inventory[item.no].count -= Math.pow(item.upgrade + 1, 2);
                            //item.count -= Math.pow(item.upgrade + 1, 2);
                            this.target.inventory[item.no].upgrade += 1;
                            item.upgrade += 1;
                            //this.target.prog_quest(item.info.type + "_upgrade"); //타입별 업그레이드 적용할 경우
                            this.target.prog_quest("item_upgrade");
                            this.refresh_inventory(false,true);
                            this.item_popup(item.no, "data", "upgrade", true);
                            //Data.saveHero(this.target,["wealth","inventory"],true);
                            if(item.info.grade>=6&&item.upgrade>=10)
                            {
                                network.bitic({type:1,item_no:item.info.no,upgrade:item.upgrade});
                            }
                            this.target.calc_charm_stat();
                            this.rewrite_UI(["HPMP", "status"]);
                            network.log("item","upgrade",{value:item.upgrade,data:item.info.no});
                        }
                        else
                        {
                            this.alert(1,"upgrade_fail");
                            soundManager.playSound("upgrade_fail");
                        }
                    });
                    
                } else {
                    this.alert(1, Info.vText(Info.lang("not_enough_ugem"), {
                        grade: item.info.grade,
                        deny:true
                    }));
                }
                quit();
            }
        });
        let text = new WG.Text(Info.lang("upgrade") + "\n{i-smallIcon|ugem"+item.info.grade+"_icon.png|itemIcon} - "+(item.upgrade+1)*10*(item.info._level||1), {
            parent: upgrade_button,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 22 * Info.langScale("upgrade"),
            fill: 0xffffff,
            align: "center",
            multiStyle: {
                "smallIcon": {
                    scale: 0.8
                }
            }
        });

        let close_button = this.createBtn({
            parent: this.upgrade_confirm_window,
            x: 0,
            y: 210,
            sprite: 'normal_long_button.png',
            text: Info.lang("close"),
            textFill: 0xffffff,
            callback: () => {
                quit();
            }
        });


        this.upgrade_confirm_window.scale.y = 1;
        new WG.Action(this.upgrade_confirm_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }

    static count_confirm(type,value,price_type,price,bundle=1,sell=false,zCallback=null)
    {
        if (this.count_confirm_window != null) {
            this.count_confirm_window.background.destroy();
            this.count_confirm_window.destroy();
            this.count_confirm_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        let background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: cx,
            y: cy,
            alpha:0.2,
            zOrder: -9999
        });
        background.on('pointerdown', (e) => {
            quit();
        }); 

        let grade = 0;
        
        let pt = price_type;

        let name = "";
        if(type=="item")
        {
            name = Info.item(value).name;
        }
        else if(type=="wealth")
        {
            name = value;
        }

        switch(price_type.substr(0,4))
        {
            case 'ugem':case 'lgem':
                grade = parseInt(price_type.substr(-1));
                pt = price_type.substr(0,4);
                break;
        }

        this.count_confirm_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });

        this.count_confirm_window.background = background;

        let quitting = false;
        let quit = ()=>{
            if(this.count_confirm_window)
            {
                if(!quitting)
                {
                    quitting=true;
                    new WG.Action(this.count_confirm_window, {
                        value: "width",
                        to: 0.01,
                        duration:200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: ()=>{
                            this.count_confirm_window.background.destroy();
                            this.count_confirm_window.destroy();
                            this.count_confirm_window=null;
                        }
                    });
                    return 1;
                }
                else return 0;
            }
            else return 0;
        };
        backbutton(quit);

        let count=0;

        this.count_confirm_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        new WG.Sprite('550600bg.png', {
            parent: this.count_confirm_window,
            alpha:0.9
        });

        new WG.Text("["+Info.lang(name)+"]", {
            parent: this.count_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            y:-260,
            fill: 0xffffff,
            fontSize: 26,
            align: "center"
        });

        let product = null;

        if(type=="wealth")
        {
            product = this.wealth_portrait(this.count_confirm_window,value,0,2);
            
        }
        else if(type=="item")
        {
            product = this.item_portrait(this.count_confirm_window, value, 2);
        }
        product.y = -150;

        let bundle_text = new WG.Text(bundle, {
            parent: product,
            fontFamily: 'NotoSansKR-Regular',
            x:70,
            y:60,
            fill: 0xffffff,
            fontSize: 26,
            align: "right"
        });
        bundle_text.anchor.x=1;

        new WG.Sprite('gold_box.png', {
            parent: this.count_confirm_window,
            scale:1.2,
            y:-30
        });
        let count_text = new WG.Text(count, {
            parent: this.count_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            y:-30,
            fill: 0xffffff,
            fontSize: 26,
            align: "center"
        });

        let cText = Info.lang("buy_count");
        if(sell) cText = Info.lang("sell_count");
        new WG.Text(cText, {
            parent: this.count_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            y:5,
            fill: 0xffffff,
            fontSize: 22,
            alpha:0.8,
            align: "center"
        });


        let change_count = (c)=>{
            count_text.text = Calc.NumberFormat(c*bundle);
            price_text.text = "{i-smallIcon|"+price_type+"_icon.png|itemIcon} " + Calc.NumberFormat(c*price);
        };

        this.createBtn({
            parent: this.count_confirm_window,
            x: -190,
            y: 0,
            sprite: 'negative_button.png',
            text: "-1",
            textFill: 0xffffff,
            callback: () => {
                count-=1;
                if(count<=0) count=0;
                change_count(count);
            }
        });
        this.createBtn({
            parent: this.count_confirm_window,
            x: 190,
            y: 0,
            sprite: 'positive_button.png',
            text: "+1",
            textFill: 0xffffff,
            callback: () => {
                count+=1;
                change_count(count);
            }
        });

        this.createBtn({
            parent: this.count_confirm_window,
            x: -190,
            y: 65,
            sprite: 'negative_button.png',
            text: "-100",
            textFill: 0xffffff,
            callback: () => {
                count-=100;
                if(count<=0) count=0;
                change_count(count);
            }
        });
        this.createBtn({
            parent: this.count_confirm_window,
            x: -64,
            y: 65,
            sprite: 'negative_button.png',
            text: "-10",
            textFill: 0xffffff,
            callback: () => {
                count-=10;
                if(count<=0) count=0;
                change_count(count);
            }
        });
        this.createBtn({
            parent: this.count_confirm_window,
            x: 64,
            y: 65,
            sprite: 'positive_button.png',
            text: "+10",
            textFill: 0xffffff,
            callback: () => {
                count+=10;
                change_count(count);
            }
        });
        this.createBtn({
            parent: this.count_confirm_window,
            x: 190,
            y: 65,
            sprite: 'positive_button.png',
            text: "+100",
            textFill: 0xffffff,
            callback: () => {
                count+=100;
                change_count(count);
            }
        });
        
        this.createBtn({
            parent: this.count_confirm_window,
            x: -190,
            y: 130,
            sprite: 'normal_button.png',
            text: "1",
            textFill: 0xffffff,
            callback: () => {
                count=1;
                change_count(count);
            }
        });
        this.createBtn({
            parent: this.count_confirm_window,
            x: 190,
            y: 130,
            sprite: 'positive_button.png',
            text: Info.lang("max"),
            textFill: 0xffffff,
            callback: () => {
                if(sell)
                {
                    if(type=="item")
                    {
                        count = this.target.inventory[value].count;
                    }
                }
                else
                {
                    let wealth = 0;
                    if(grade)
                        wealth = this.target.wealth[pt][grade];
                    else
                        wealth = this.target.wealth[pt];
                    count = Math.floor(wealth/price);
                    if(count<=0) count=0;
                }
                
                change_count(count);
                
            }
        });
        
        new WG.Sprite('line.png', {
            parent: this.count_confirm_window,
            y:180
        });
        let price_text = new WG.Text("{i-smallIcon|"+price_type+"_icon.png|itemIcon} "+price, {
            parent: this.count_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            y:180,
            fill: 0xffffff,
            fontSize: 26,
            align: "center"
        });

        change_count(count);
        let nwText = "";

        if(sell)
        {
            if(type=="item")
            {
                nwText = Info.lang("nowyouhave")+" "+Calc.NumberFormat(this.target.inventory[value].count);
            }
        }
        else
        {
            let now_wealth = 0;
            if(grade)
                now_wealth = this.target.wealth[pt][grade];
            else
                now_wealth = this.target.wealth[pt];

            nwText = Info.lang("nowyouhave")+" {i-smallIcon|"+price_type+"_icon.png|itemIcon} "+Calc.NumberFormat(now_wealth);
        }
        

        let now_wealth_text = new WG.Text(nwText, {
            parent: this.count_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            x:-250,
            y:250,
            fill: 0xffffff,
            fontSize: 22,
            alpha:0.8,
            align: "left"
        });
        now_wealth_text.anchor.x=0;

        let buy_button = this.createBtn({
            parent: this.count_confirm_window,
            x: 64,
            y: 250,
            sprite: (sell)?'negative_button.png':'positive_button.png',
            text: (sell)?Info.lang("sell"):Info.lang("buy"),
            textFill: 0xffffff,
            callback: () => {
                if(count==0)
                {
                    this.alert(1,"needcount",{deny:true});
                    return;
                }
                let wealth = 0;
                if(grade)
                    wealth = this.target.wealth[pt][grade];
                else
                    wealth = this.target.wealth[pt];
                
                let complete = true;

            
                if(!sell&&count*price>wealth)
                {
                    this.alert(1,Info.vText(Info.lang("not_enough_"+pt),{grade:grade}),{deny:true});
                    complete = false;
                }
                if(sell&&type=="item")
                {
                    if(count>this.target.inventory[value].count)
                    {
                        this.alert(1,Info.vText(Info.lang("not_enough_item"),{grade:grade}),{deny:true});
                        complete = false;
                    }
                }

                if(complete)
                {
                    
                    if(sell) 
                    {
                        if(type=="item")
                        {
                            if(count>=this.target.inventory[value].count)
                                if(zCallback) zCallback();
                        }
                        count*=-1;
                    }
                    quit();

                    if(grade)
                    {
                        this.target.get_wealth(pt,[grade,-count*price])
                        if(-count*price>0)
                            this.alert(1,Info.vText(Info.lang("get_"+pt),{grade:grade,count:-count*price}));
                    }
                    else
                    {
                        this.target.get_wealth(pt,-count*price);
                        if(-count*price>0)
                            this.alert(1,Info.vText(Info.lang("get_"+pt),{count:-count*price}));
                    }
                    //지급

                    if(type=="wealth")
                    {
                        
                        switch(value.substr(0,4))
                        {
                            case 'ugem':case 'lgem':
                                grade = parseInt(value.substr(-1));
                                pt = value.substr(0,4);
                                break;
                            default:
                                pt = value;
                        }
                        if(grade) this.target.wealth[pt][grade]+=count*bundle;
                        else this.target.wealth[pt]+=count*bundle;
                        this.alert(1,Info.vText(Info.lang("get_"+pt),{
                            grade:grade,
                            count:count*bundle
                        }))
                    }
                    else if(type=="item")
                    {
                        if(sell) gameManager.player_lose_item(value,(count*-1)*bundle);
                        else gameManager.player_get_item(value,count*bundle);
                    }

                    network.log("purchase","countable",{type:type,value:value,count:count,price:price});
                    
                    this.refresh_inventory(true,true);
                    //Data.saveHero(this.target,["wealth"],true);
                }
            }
        });

        let close_button = this.createBtn({
            parent: this.count_confirm_window,
            x: 190,
            y: 250,
            sprite: 'normal_button.png',
            text: Info.lang("close"),
            textFill: 0xffffff,
            callback: () => {
                quit();
            }
        });

        this.count_confirm_window.scale.y = 1;
        new WG.Action(this.count_confirm_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }

    static try_buy(type, product, buy_text, count = 1, tried = false, daily = false, ref = false, success = null) {
        let price = product.price;
        let sold = "true";
        if (daily) {
            this.target.reset_daily_shop();
            if (!this.target.daily_shop[type + "_" + product.no]) this.target.daily_shop[type + "_" + product.no] = 0;
            if (this.target.daily_shop[type + "_" + product.no] >= Info.daily_count(type + "_" + product.no)) {
                this.alert(1, "daily_enough",{deny:true});
                return;
            }
        }
        for (let row in price) {
            if (row == "ad") {
                if (!this.target.wealth.ad) this.target.wealth.ad = {};
                if (!this.target.wealth.ad[type + "_" + product.no]) this.target.wealth.ad[type + "_" + product.no] = 0;

                if (this.target.wealth.ad[type + "_" + product.no] < price[row] * count)
                    sold = row;
            } else {
                if (this.target.wealth[row] < price[row] * count)
                    sold = row;
            }

        }
        if (sold == "ad") {
            if (!tried) {
                Data.rewardedAd(() => {
                    Data.loadrewarded();
                    soundManager.mute(false);
                    this.target.wealth.ad[type + "_" + product.no] += 1;

                    //Data.saveHero(this.target, ["wealth"],true);

                    if (ref) {
                        let price_text = "";
                        for (let v in product.price) {
                            let price = product.price[v] * count;
                            if (v == "ad") {
                                if (!this.target.wealth.ad) this.target.wealth.ad = {};
                                if (!this.target.wealth.ad[type + "_" + product.no]) this.target.wealth.ad[type + "_" + product.no] = 0;
                                price -= this.target.wealth.ad[type + "_" + product.no];
                            }

                            price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(price) + "\n";
                        }
                        if (daily) {
                            price_text += this.target.daily_shop[type + "_" + product.no] + "/" + Info.daily_count(type + "_" + product.no);
                        }
                        buy_text.text = price_text;
                    }

                    this.try_buy(type, product, buy_text, count, true, daily, ref, success);
                });
            } else {}

        }

        if (sold == "true") {
            for (let row in price) {
                if (row == "ad") {
                    if (!this.target.wealth.ad) this.target.wealth.ad = {};
                    if (!this.target.wealth.ad[type + "_" + product.no]) this.target.wealth.ad[type + "_" + product.no] = 0;
                    this.target.wealth.ad[type + "_" + product.no] -= price[row] * count;
                } else
                    this.target.get_wealth(row, -price[row] * count);
            }

            if (type == "item") {
                gameManager.player_get_item(product.no, count);
                //this.refresh_inventory();
            }
            else if(type == "gold")
            {
                this.target.get_wealth("gold",product.value*count)
            }
            else if(type == "pet")
            {

            }

            if (daily) {
                this.target.daily_shop[type + "_" + product.no] += 1;
                //Data.saveHero(this.target, ["daily_shop"],true);
            }
            if (success) success();
            if (ref) {
                let price_text = "";
                for (let v in product.price) {
                    let price = product.price[v] * count;
                    price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(price) + "\n";
                }
                if (daily) {
                    price_text += this.target.daily_shop[type + "_" + product.no] + "/" + Info.daily_count(type + "_" + product.no);
                }
                buy_text.text = price_text;
            }
            //Data.saveHero(this.target, ["wealth"],true);
        } else if (sold == "gem") {
            this.alert(1, Info.lang("not_enough_gem"),{deny:true});
        } else if (sold == "gold") {
            this.alert(1, Info.lang("not_enough_gold"),{deny:true});
        }
    }

    static create_bottomUI() {
        this.mainMenu = {};
        this.mainMenu['status'] = {};
        this.mainMenu['inven'] = {};
        this.mainMenu['skill'] = {};
        this.mainMenu['dungeon'] = {};
        this.mainMenu['purchase'] = {};
        this.mainMenu['summon'] = {};
        let x = 0;

        this.bottomWindow = {};



        // this.create_bottomwindow();

        for (var row in this.mainMenu) {
            //하단윈도우
            this.mainMenu[row].switch = -1; //-1닫0움1열
            this.mainMenu[row].windowCont = new WG.Container({ // 스텟 
                parent: this.rootCont
            });
            this.mainMenu[row].windowCont.visible = false;
            this.mainMenu[row].windowbg = new WG.Sprite('pattern1.png', {
                parent: this.mainMenu[row].windowCont,
                isTiling: true
                //scale:screeSize/90*(1/WG.Screen.ratio)
            });
            this.mainMenu[row].windowbg.anchor.x = 0;
            this.mainMenu[row].windowbg.anchor.y = 0;

            this.mainMenu[row].windowCont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

            this.create_bottomwindow(this.mainMenu[row].windowCont, row);
        }
        for (var row in this.mainMenu) {
            //하단메뉴
            this.mainMenu[row].cont = new WG.Container({ //  
                parent: this.rootCont
            });
            //this.mainMenu[row].cont.visible=false;
            this.mainMenu[row].bg = new WG.Sprite('main_menubg.png', {
                parent: this.mainMenu[row].cont,
                y: 20
                //scale:screeSize/90*(1/WG.Screen.ratio)
            });
            this.mainMenu[row].bg.anchor.y = 0;

            this.mainMenu[row].icon = this.createBtn({ //
                parent: this.mainMenu[row].cont,
                sprite: 'main_' + row + '.png',
                name: row,
                scale: 0.375,
                y: -10,
                callback: function () {
                    //if(!(this.name=="dungeon"))
                    gameUI.click_main_menu(this.name);
                    if(this.name=='inven')
                    {
                        //gameUI.refresh_inventory();
                        gameUI.off_new(this.name);
                    }

                    gameUI.off_exclamation(this.name);
                    
                    //else
                    //   gameUI.alert(1,"업데이트 예정입니다.");
                }
            });

            this.mainMenu[row].icon.sprite.anchor.y = 0;
            this.mainMenu[row].text = new WG.Text(Info.lang(row), {
                parent: this.mainMenu[row].icon,
                fontFamily: 'NotoSansKR-Regular',
                y: 70,
                //fill: 0xebe394,
                fontSize: 32,
                fontWeight: 'bold',
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 7
            });
            this.mainMenu[row].text.anchor.y = 0;
            x++;
        }
    }
    static create_pvp_icon(cont,mmr,scale=1)
    {
        let icon = new WG.Container({
            parent: cont,
            scale:scale
        });
        let grade = Math.floor(mmr / 1000);
        let stage = Math.floor((mmr - grade * 1000) / 200) + 1;
        let lp = mmr - grade * 1000 - (stage - 1) * 200;
        let lpText = lp + " / 200";
        let textGrade = Info.lang("pvp_grade" + grade) + " " + stage;
        if (mmr >= 6000) {
            grade = 6;
            stage = 5;
            lp = 200;
            lpText = mmr;
            textGrade = Info.lang("pvp_grade6");
        }
        icon.frame = new WG.Sprite('pvp_rank_frame_'+grade+'.png', {
            parent: icon,
            y:50
        });
        icon.stage = new WG.Sprite('pvp_stage_'+stage+'.png', {
            parent: icon
        });
        icon.symbol = new WG.Sprite('pvp_rank_'+grade+'.png', {
            parent: icon,
            y:-50
        });
        return icon;
    }

    static skill_tree_window(cont) {
        this.st_window = {};

        this.st_window.rcont = new WG.Container({
            parent: cont,
            width: (this.UIScreen.w) * 2,
            height: (this.UIScreen.h) * 2
        });
        this.st_window._bg = new WG.Sprite('pattern1.png', {
            parent: this.st_window.rcont,
            alpha: 1
        });
        this.st_window._bg.anchor.x = 0;
        this.st_window._bg.anchor.y = 0;
        this.st_window._bg.width = (this.UIScreen.w);
        this.st_window._bg.height = (this.UIScreen.h);
        this.st_window.cont = new WG.Container({
            parent: this.st_window.rcont,
            width: (this.UIScreen.w) * 2,
            height: (this.UIScreen.h) * 2
        });

        // this.st_window.cont.on('pointerdown', (e) => {
        // });//이벤트가 통과하는 것을 막기 위해
        this.st_window.rcont.visible = true;

        this.st_window.bg = new WG.Sprite('pattern1.png', {
            parent: this.st_window.cont,
            alpha: 1
        });
        this.st_window.bg.width = (this.UIScreen.w) * 3;
        this.st_window.bg.height = (this.UIScreen.h) * 3;
        this.st_window.bg.x = -(this.st_window.bg.width / 3);
        this.st_window.bg.y = -(this.st_window.bg.height / 3);

        this.add_scrolling(this.st_window.cont, "all", {
            top: (this.st_window.bg.height / 3),
            bottom: this.st_window.bg.y,
            left: (this.st_window.bg.width / 3),
            right: this.st_window.bg.x
        },1,true,true);

        this.graphic = new WG.Graphics({
            parent: this.st_window.cont,
            alpha: 0.25
        });

        this.st_window.bg.anchor.x = 0;
        this.st_window.bg.anchor.y = 0;

        this.st_window.skill = {};

        let tree_info = Info.skill_tree();
        let c = {
            x: (this.UIScreen.w) / 2,
            y: (this.UIScreen.h) / 2 + 50
        };
        let term = 65;
        for (let row in tree_info) {
            let skill_info = Info.skill(tree_info[row].skill_no, tree_info[row].type,true);
            this.st_window.skill[row] = {};
            let x = tree_info[row].x * term;
            let y = tree_info[row].y * term * 2;
            this.st_window.skill[row].button = this.createBtn({
                parent: this.st_window.cont,
                sprite: tree_info[row].type + '_' + skill_info.icon + '.png',
                scale: 0.7,
                alpha: 0.5,
                tint: 0x2f2f2f,
                x: c.x + x,
                y: c.y + y,
                callback: () => {
                    if (tree_info[row].type == "active") {
                        if (this.target.skill_list[skill_info.no]) {
                            let skill = Info.clone(this.target.skill_list[skill_info.no]);
                            skill.info = Info.clone(skill_info);
                            this.active_skill_popup(skill, "data");
                        } else {
                            let skill = {};
                            skill.info = Info.clone(skill_info);
                            skill.level = 1;
                            skill.learnable = this.st_window.skill[row].button.learnable;
                            skill.learn = this.st_window.skill[row].button.learn;
                            this.active_skill_popup(skill, "info");
                        }
                    } else if (tree_info[row].type == "passive") {
                        if (this.target.passive[skill_info.no]) {
                            let skill = Info.clone(this.target.passive[skill_info.no]);
                            skill.info = Info.passive(skill_info.no,true);
                            this.passive_skill_popup(skill, "data");
                        } else {
                            let skill = {};
                            skill.info = Info.passive(skill_info.no,true);
                            skill.level = 1;
                            skill.learnable = this.st_window.skill[row].button.learnable;
                            skill.learn = this.st_window.skill[row].button.learn;
                            this.passive_skill_popup(skill, "info");
                        }
                    }

                    // if(this.target.skill_list[skill_info.no])
                    // {
                    //     let skill = Info.clone(this.target.skill_list[skill_info.no]);
                    //     skill.info = Info.clone(skill_info);
                    //     if(tree_info[row].type=="active")
                    //         this.active_skill_popup(skill,"data");
                    //     else if(tree_info[row].type=="passive")
                    //         this.passive_skill_popup(skill,"data");
                    // }
                    // else
                    // {
                    //     let skill = {};
                    //     skill.info = Info.clone(skill_info);
                    //     skill.level=1;
                    //     skill.learnable=this.st_window.skill[row].button.learnable;
                    //     skill.learn=this.st_window.skill[row].button.learn;
                    //     if(tree_info[row].type=="active")
                    //         this.active_skill_popup(skill,"info");
                    //     else if(tree_info[row].type=="passive")
                    //         this.passive_skill_popup(skill,"info");
                    // }

                }
            });
            this.st_window.skill[row].button.sprite.width = 90;
            this.st_window.skill[row].button.sprite.height = 90;
            this.st_window.skill[row].button.learnable = false;
            this.st_window.skill[row].equip = new WG.Sprite('e.png', {
                parent: this.st_window.skill[row].button,
                x:-35,
                y:-35
            });
            this.st_window.skill[row].equip.visible=false;
            
            if (tree_info[row].type == "active") {
                let frame = new WG.Sprite('skill_frame.png', {
                    parent: this.st_window.skill[row].button
                    //parent: this.st_window.cont,
                    //x: c.x + x,
                    //y: c.y + y
                });
                frame.width = 90;
                frame.height = 90;
                let cIcon = new WG.Sprite('skill_' + Math.floor(skill_info.no / 100) + '00.png', {
                    parent: this.st_window.skill[row].button,
                    // parent: this.st_window.cont,
                    // x: c.x+x+32,
                    // y: c.y+y+32
                    y: 32,
                    x: 32
                });
                cIcon.width = 32;
                cIcon.height = 32;
            }
            this.st_window.skill[row].name = new WG.Text(Info.lang(skill_info.name), {
                parent: this.st_window.skill[row].button,
                fontFamily: 'NotoSansKR-Regular',
                y: 65,
                fontSize: 18,
                fontWeight: 'bold',
                stroke: 0x2c1408,
                strokeThickness: 2,
                fill: 0xffffff
            });

            //if(this.target.skill_list[row])//배운스킬이라면0xeaca78
            //    this.graphic.lineStyle(5, 0xeaca78, 3);
            //else
            this.graphic.lineStyle(5, 0xFFFFFF, 3);
            for (let x = 0; x < tree_info[row].relate.length; x++) {
                let rrow = tree_info[row].relate[x];
                this.graphic.moveTo(this.st_window.skill[row].button.x, this.st_window.skill[row].button.y);
                let xx = tree_info[rrow].x * term;
                let yy = tree_info[rrow].y * term * 2;
                this.graphic.lineTo(c.x + xx, c.y + yy);
            }


        }
        this.graphic.closePath();

        this.st_window.remain = new WG.Text(Info.lang("able_point"), {
            // parent: this.st_window.rcont,
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 5,
            y: 305,
            fontSize: 22 * Info.langScale("able_point"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4,
            align: "left",
            zOrder: -3
        });
        this.st_window.remain.anchor.x = 0;
        this.st_window.remain.anchor.y = 0;
        this.st_window.scale = 1;

        this.st_plus = this.createBtn({ //
            parent: this.st_window.rcont,
            sprite: 'plus_button.png',
            x: this.UIScreen.w - 100,
            y: 340,
            callback: () => {
                this.st_window.scale += 0.2;
                this.st_window.cont.scale = this.st_window.scale;
                this.st_window.cont.scroll_scale = this.st_window.scale;
            }
        });
        this.st_minus = this.createBtn({ //
            parent: this.st_window.rcont,
            sprite: 'minus_button.png',
            x: this.UIScreen.w - 35,
            y: 340,
            callback: () => {
                this.st_window.scale -= 0.2;
                this.st_window.cont.scale = this.st_window.scale;
                this.st_window.cont.scroll_scale = this.st_window.scale;
            }
        });

        

        this.passive_equip = {};
        this.passive_equip.cont = new WG.Container({
            parent: cont,
            x: this.UIScreen.w / 2,
            y: this.UIScreen.h - 120
        });

        this.passive_equip.bg = new WG.Sprite('pattern3.png', {
            parent: this.passive_equip.cont,
            alpha: 1
        });
        this.passive_equip.bg.width = this.UIScreen.w;
        this.passive_equip.bg.height = 200;
        this.passive_equip.slot = [];
        for(let x=0;x<9;x++)
        {
            let eCont = new WG.Container({
                parent: this.passive_equip.cont
            });
            eCont.x = -360 + x*80 + 40;
            eCont.y = -30;
            let icon = this.createBtn({ //
                parent: eCont,
                sprite: 'passive_frame.png',
                callback: () => {
                    if(icon.no)
                    {
                        let skill = {};
                        skill.info = Info.skill(icon.no, "passive",true);
                        skill.level = this.target.passive[icon.no].level;
                        this.passive_skill_popup(skill);
                    }
                }
            });
            
            let lock = new WG.Sprite('lock.png', {
                parent: eCont,
                alpha:0.8
            });
            let level = Calc.passive_slot_level(x);
            let lock_text = new WG.Text(Info.vText(Info.lang("nlv"),{level:level}), {
                parent: eCont,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 22 * Info.langScale("nlv"),
                fontWeight: 'bold',
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 4,
                align: "center",
                alpha:0.8
            });
            this.passive_equip.slot[x] = {};
            this.passive_equip.slot[x].cont = eCont;
            this.passive_equip.slot[x].icon = icon;
            this.passive_equip.slot[x].lock = lock;
            this.passive_equip.slot[x].lock_text = lock_text;
        }
        this.passive_equip.refresh = ()=>{
            let passive = [];
            for(let row in this.target.passive)
            {
                if(this.target.passive[row].inuse)
                {
                    passive[this.target.passive[row].inuse-1] = this.target.passive[row];
                }
            }
            for(let x=0;x<9;x++)
            {
                let level = Calc.passive_slot_level(x);
                if(this.target.level >= level)
                {
                    this.passive_equip.slot[x].lock.visible=false;
                    this.passive_equip.slot[x].lock_text.visible=false;
                    this.passive_equip.slot[x].icon.tint = 0xffffff;
                }
                else
                {
                    this.passive_equip.slot[x].lock.visible=true;
                    this.passive_equip.slot[x].lock_text.visible=true;
                    this.passive_equip.slot[x].icon.tint = 0xaaaaaa;
                }
                if(passive[x])
                {
                    let info = Info.passive(passive[x].no,true);
                    this.passive_equip.slot[x].icon.sprite.texture = "passive_"+info.icon+".png";
                    this.passive_equip.slot[x].icon.no = passive[x].no;
                }
                else
                {
                    this.passive_equip.slot[x].icon.sprite.texture = "passive_frame.png";
                    this.passive_equip.slot[x].icon.no = null;
                }
            }
        }
        this.passive_equip.refresh();

        let psl = ["select_filter"];
        psl = psl.concat(Info.passive_stat_list());
        this.st_filter = this.createSbox({
            parent: this.passive_equip.cont,
            sprite: "positive_long_button.png",
            _sprite: "normal_long_button.png",
            fontSize: 28,
            x: 175 - this.UIScreen.w / 2,
            y: -140,
            list: Info.arr_lang(psl),
            values: psl,
            name: "stat_filter",
            default: 0,
            columns:2,
            type:"up",
            scale:0.9,
            zOrder:-99,
        }, () => {
            //console.log(this.st_filter.value);

            this.refresh_skill();
        });

        this.all_unequip_button = this.createBtn({ //
            parent: this.passive_equip.cont,
            sprite: 'normal_button.png',
            x: this.UIScreen.w / 2 - 80,
            y: -100,
            callback: () => {
                for(let row in this.target.passive)
                {
                    if(this.target.passive[row].inuse)
                        this.target.passive[row].inuse=0;
                }
                this.passive_equip.refresh();
                //Data.saveHero(this.target,['passive'],true);
                this.refresh_skill();
                this.rewrite_UI(["HPMP", "status"]);
            }
        });
        new WG.Text(Info.lang("all_unequip"), {
            parent: this.all_unequip_button,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 22 * Info.langScale("all_unequip"),
            fontWeight: 'bold',
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3,
            align: "center"
        });

        new WG.Text(Info.lang("passive_slot"), {
            parent: this.passive_equip.cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: -80,
            fontSize: 22 * Info.langScale("passive_slot"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4,
            align: "center",
            zOrder: -3
        });

    }
    static open_dungeon_detail(cont, type) {
        this.target.reset_daily_wealth(()=>{
            this.dd_window.visible = true;
            for (let row in this.dd_window.detail) {
                this.dd_window.detail[row].cont.visible = false;
            }
            if (type == "chaos") {
                if (this.dd_window.detail[type]) {
                    this.dd_window.detail[type].cont.visible = true;
                    for(let row in this.dd_window.detail[type].list_cont._children)
                    {
                        let button = this.dd_window.detail[type].list_cont._children[row];
                        if(button.step)
                        {
                            if(this.target.chaos>=button.step)
                            {
                                if(button.lock)
                                {
                                    actionManager.emphasis(button);
                                    effectManager.playEffect("skill_19",button,2,0.75);
                                    button.lock.destroy();
                                    button.lock=null;
                                    button.cover.destroy();
                                    button.cover=null;
                                    //button.img.alpha=1;
                                }
                            }
                        }
                    }
                } else {
                    this.dd_window.detail[type] = {};
                    this.dd_window.detail[type].cont = new WG.Container({
                        parent: cont,
                        width: 0,
                        height: 0
                    });
                    this.dd_window.detail[type].cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
    
    
                    this.dd_window.detail[type].bg = new WG.Sprite('pattern1.png', {
                        parent: this.dd_window.detail[type].cont,
                        isTiling: true,
                        x: this.UIScreen.w / 2,
                        y: this.UIScreen.h / 2,
                        alpha: 1
                    });
    
                    this.dd_window.detail[type].list_cont = new WG.Container({
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 300
                    });
                    
                    let map_list = Info.mapList();
                    let button_list = [];
    
                    let cnt = 0;
                    for (let x in map_list) {
                        if (map_list[x].open == 0) continue;
                        if (map_list[x].sub_type != "chaos") continue;
                        if (map_list[x].dificulty != "normal") continue;
    
                        //console.log(x);
                        let dungeon_button = this.createBtn({ //
                            parent: this.dd_window.detail[type].list_cont,
                            sprite: 'map_button.png',
                            x: this.UIScreen.w / 2,
                            y: 330 + 130 * cnt,
                            callback: () => {
                                if(this.target.chaos>=dungeon_button.step)
                                    this.chaos_popup(x);
                                else
                                    this.alert(1, Info.vText(Info.lang("mustclearbefore"), {
                                        deny:true
                                    }));
                            }
                        });
                        dungeon_button.img = new WG.Sprite('mapbutton' + map_list[x].button + '.png', {
                            parent: dungeon_button,
                            alpha: 1
                        });
    
                        let text = new WG.Text(Info.vText(Info.lang("chaos_name"),{n:cnt+1})/*Info.lang(map_list[x].name)*/, {
                            parent: dungeon_button,
                            x: -280,
                            y: -35,
                            fontFamily: 'NotoSansKR-Regular',
                            fontSize: 26 * Info.langScale("nlevel"),
                            align: "left",
                            fontWeight: 'bold',
                            fill: 0xeaca78,
                            stroke: 0x2c1408,
                            strokeThickness: 4
                        });
                        text.anchor.x = 0;
    
                        if(this.target.chaos >= cnt)
                        {
                            let noraml_dolpa_text = new WG.Text(Info.lang("normal_dolpa_reward"), {
                                parent: dungeon_button,
                                x: -280,
                                y: -5,
                                fontFamily: 'NotoSansKR-Regular',
                                fontSize: 18 * Info.langScale("normal_dolpa_reward"),
                                fill: 0xffffff,
                                align: "left",
                                fontWeight: 'bold',
                                stroke: 0x000000,
                                strokeThickness: 2
                            });
                            noraml_dolpa_text.anchor.x = 0;
                            if(this.target.chaos != cnt) noraml_dolpa_text.alpha=0.3;
                        }
    
                        if(this.target.chaos_hard >= cnt)
                        {
                            let hard_dolpa_text = new WG.Text(Info.lang("hard_dolpa_reward"), {
                                parent: dungeon_button,
                                x: -280,
                                y: 20,
                                fontFamily: 'NotoSansKR-Regular',
                                fontSize: 18 * Info.langScale("hard_dolpa_reward"),
                                fill: 0xffffff,
                                align: "left",
                                fontWeight: 'bold',
                                stroke: 0x000000,
                                strokeThickness: 2
                            });
                            hard_dolpa_text.anchor.x = 0;
                            if(this.target.chaos_hard != cnt) hard_dolpa_text.alpha=0.3;
                        }
    
                        let monster_text = "";
    
                        for(let m=0;m<map_list[x].monster.length;m++)
                        {
                            let mon = map_list[x].monster[m];
                            let monster = Info.monster(mon.no);
                            monster_text += "\nlv. "+mon.level+Info.lang(monster.name);
                        }
    
                        text = new WG.Text("["+Info.lang("monster_appear")+"]"+monster_text/*Info.lang(map_list[x].name)*/, {
                            parent: dungeon_button,
                            x: 280,
                            y: -50,
                            fontFamily: 'NotoSansKR-Regular',
                            fontSize: 18,
                            fill: 0xffffff,
                            align: "right",
                            fontWeight: 'bold',
                            stroke: 0x000000,
                            strokeThickness: 3
                        });
                        text.anchor.x = 1;
                        text.anchor.y = 0;
    
                        dungeon_button.step = cnt;
    
                        // text = new WG.Text(Info.lang("limit_level") + " : " + (map_list[x].level), {
                        //     parent: dungeon_button,
                        //     x: 280,
                        //     y: 40,
                        //     fontFamily: 'NotoSansKR-Regular',
                        //     fontSize: 22 * Info.langScale("limit_level"),
                        //     fill: 0xffffff,
                        //     align: "right",
                        //     stroke: 0x000000,
                        //     strokeThickness: 3
                        // });
                        // text.anchor.x = 1;
    
                        if(this.target.chaos<cnt)
                        {
                            dungeon_button.cover = new WG.Sprite('pattern1.png', {
                                parent: dungeon_button,
                                isTiling:true,
                                width:600,
                                height:120,
                                alpha: 0.6
                            });
                            dungeon_button.lock = new WG.Sprite('menu_lock.png', {
                                parent: dungeon_button,
                                width:600,
                                height:120,
                                alpha: 1
                            });
                        }
                        
                        button_list.push(dungeon_button);
                        cnt++;
                    }
    
    
                    this.infinite_scroll(this.dd_window.detail[type].list_cont,button_list,130,8,120*this.target.chaos);
                    //this.dd_window.detail[type].list_cont.scroll_y = 120*this.target.chaos;
                    //this.dd_window.detail[type].list_cont.ref();
                    
    
                    this.dd_window.detail[type].bg.width = this.UIScreen.w;
                    this.dd_window.detail[type].bg.height = this.UIScreen.h;
    
                    
    
                }
            } else if (type == "cow") {
                //this.target.reset_daily_wealth();
                if (this.dd_window.detail[type]) {
                    this.dd_window.detail[type].cont.visible = true;
                    this.dd_window.detail[type].explain.text = "\n" + Info.lang("bought_ticket") + " : " + this.target.wealth.cow + "\n" + Info.lang("free_ticket") + " : " + this.target.daily_wealth.cow + "/2\n{i-smallIcon|cow_icon.png|itemIcon} : " + (this.target.daily_wealth.cow + this.target.wealth.cow) + "\n{s-gray|" + Info.lang("cow_explain") + "}";
                } else {
                    this.dd_window.detail[type] = {};
                    this.dd_window.detail[type].cont = new WG.Container({
                        parent: cont,
                        width: 0,
                        height: 0
                    });
                    this.dd_window.detail[type].cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
                    this.dd_window.detail[type].bg = new WG.Sprite('pattern1.png', {
                        parent: this.dd_window.detail[type].cont,
                        isTiling: true,
                        x: this.UIScreen.w / 2,
                        y: this.UIScreen.h / 2,
                        alpha: 1
                    });
    
                    let image = new WG.Sprite('99_8.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 480
                    });
                    image.width = 400;
                    image.height = 400;
    
                    new WG.Sprite('icon_boss.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 750
                    });
    
                    new WG.Text(Info.lang("cow_level"), {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 22,
                        x: this.UIScreen.w / 2,
                        y: 800,
                        align: "center",
                        fontWeight: 'bold',
                        fill: 0xeaca78,
                        stroke: 0x2c1408,
                        strokeThickness: 4
                    });
    
                    this.dd_window.detail[type].cow_level = new WG.Text(option.get_cow_level(), {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 30,
                        x: this.UIScreen.w / 2,
                        y: 850,
                        fill: 0xffffff,
                        fontWeight:"bold",
                        align: "center"
                    });
                    this.dd_window.detail[type].down = this.createBtn({ //
                        parent: this.dd_window.detail[type].cont,
                        sprite: 'back_button.png',
                        x: this.UIScreen.w / 2 - 100,
                        y: 850,
                        callback: (cnt=1) => {
                            option.set_cow_level(option.get_cow_level() - cnt);
                            this.dd_window.detail[type].cow_level.text = option.get_cow_level();
                            let level = option.get_cow_level()*5-2;
                            this.dd_window.detail[type].rec_level.text = Info.lang("rec_level")+" : "+(level-2)+" ~ "+(level+2);
                        }
                    });
                    this.dd_window.detail[type].up = this.createBtn({ //
                        parent: this.dd_window.detail[type].cont,
                        sprite: 'forward_button.png',
                        x: this.UIScreen.w / 2 + 100,
                        y: 850,
                        callback: (cnt=1) => {
                            let cow_level = option.get_cow_level() + cnt;
                            //console.log(this.target.cow_level,cow_level);
                            if(this.target.cow_level<cow_level) {
                                cow_level = this.target.cow_level;
                                this.alert(1,"mustclearnow");
                            }
                            option.set_cow_level(cow_level);
                            this.dd_window.detail[type].cow_level.text = cow_level;
                            let level = cow_level*5-2;
                            this.dd_window.detail[type].rec_level.text = Info.lang("rec_level")+" : "+(level-2)+" ~ "+(level+2);
                        }
                    });
    
                    this.dd_window.detail[type].rec_level = new WG.Text(Info.lang("rec_level")+" : "+(option.get_cow_level()*5-2-2)+" ~ "+(option.get_cow_level()*5-2+2), {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 26,
                        x: this.UIScreen.w / 2,
                        y: 900,
                        fill: 0xffffff,
                        fontWeight:"bold",
                        alpha:0.8,
                        align: "center"
                    });
    
                    let set = () => {
                        let cow_level = option.get_cow_level();
                        //console.log(this.target.cow_level,cow_level);
                        if(this.target.cow_level<cow_level) {
                            cow_level = this.target.cow_level;
                        }
                        option.set_cow_level(cow_level);
                        this.dd_window.detail[type].cow_level.text = cow_level;
                        let level = cow_level*5-2;
                        this.dd_window.detail[type].rec_level.text = Info.lang("rec_level")+" : "+(level-2)+" ~ "+(level+2);
                    }
                    set();
                    
    
                    let explain_cont = new WG.Container({
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w - 30,
                        y: 930
                    });
                    this.dd_window.detail[type].explain = this.cow_explain(explain_cont);
    
                    let enter_button = this.createBtn({ //
                        parent: this.dd_window.detail[type].cont,
                        sprite: 'positive_long_button.png',
                        x: this.UIScreen.w / 2,
                        y: 1100,
                        callback: () => {
                            gameManager.map_change(10101,{},()=>{
                                this.click_main_menu("dungeon");
                            });
                        }
                    });
    
    
                    let text = new WG.Text(Info.lang("enter") + "\n{i-smallIcon|cow_icon.png|itemIcon} - 1", {
                        parent: enter_button,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 22 * Info.langScale("enter"),
                        fill: 0xffffff,
                        align: "center",
                        multiStyle: {
                            "smallIcon": {
                                scale: 0.7
                            }
                        }
                    });
    
                    this.dd_window.detail[type].bg.width = this.UIScreen.w;
                    this.dd_window.detail[type].bg.height = this.dd_window.detail[type].cont.height + 600;
                }
            } else if (type == "pvp") {
    
                //this.target.reset_daily_wealth();
                if (this.dd_window.detail[type]) {
                    this.dd_window.detail[type].cont.visible = true;
                    this.dd_window.detail[type].explain.text = "\n" + Info.lang("bought_ticket") + " : " + this.target.wealth.pvp + "\n" + Info.lang("free_ticket") + " : " + this.target.daily_wealth.pvp + "/5\n{i-smallIcon|pvp_icon.png|itemIcon} : " + (this.target.daily_wealth.pvp + this.target.wealth.pvp) + "\n{s-gray|" + Info.lang("pvp_explain") + "}";
    
                    let mmr = this.target.pvp_mmr;
                    let grade = Math.floor(mmr / 1000);
                    let stage = Math.floor((mmr - grade * 1000) / 200) + 1;
                    let lp = mmr - grade * 1000 - (stage - 1) * 200;
                    let lpText = lp + " / 200";
                    let textGrade = Info.lang("pvp_grade" + grade) + " " + stage;
                    if (mmr >= 6000) {
                        grade = 6;
                        stage = 5;
                        lp = 200;
                        lpText = mmr;
                        textGrade = Info.lang("pvp_grade6");
                    }
    
    
                    this.dd_window.detail[type].pvp_rank_frame.texture = 'pvp_rank_frame_' + grade + '.png';
                    this.dd_window.detail[type].pvp_stage.texture = 'pvp_stage_' + stage + '.png';
                    this.dd_window.detail[type].pvp_rank.texture = 'pvp_rank_' + grade + '.png';
    
                    let text_color = Info.pGrade(grade);
    
                    this.dd_window.detail[type].pvp_lp_bar.width = 0;
    
                    new WG.Action(this.dd_window.detail[type].pvp_lp_bar, {
                        value: "width",
                        to: 222 * (lp / 200),
                        delay: 200,
                        duration: 200,
                        easing: WG.Easing.easeOutExpo
                    });
    
                    this.dd_window.detail[type].pvp_lp_text.text = lpText;
                    this.dd_window.detail[type].pvp_lp_text.fill = text_color[0];
                    this.dd_window.detail[type].pvp_lp_text.stroke = text_color[1];
    
                    this.dd_window.detail[type].pvp_rank_text.text = textGrade;
                    this.dd_window.detail[type].pvp_rank_text.fill = text_color[0];
                    this.dd_window.detail[type].pvp_rank_text.stroke = text_color[1];
                } else {
                    this.dd_window.detail[type] = {};
                    this.dd_window.detail[type].cont = new WG.Container({
                        parent: cont,
                        width: 0,
                        height: 0
                    });
                    this.dd_window.detail[type].cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
                    this.dd_window.detail[type].bg = new WG.Sprite('pattern1.png', {
                        parent: this.dd_window.detail[type].cont,
                        isTiling: true,
                        x: this.UIScreen.w / 2,
                        y: this.UIScreen.h / 2,
                        alpha: 1
                    });
    
                    new WG.Sprite('popup_title_1.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 350
                    });
    
                    new WG.Text(Info.lang("dungeon3"), {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 22,
                        x: this.UIScreen.w / 2,
                        y: (WG.Screen.gameSize.width/2),
                        align: "center",
                        fontWeight: 'bold',
                        fill: 0xeaca78,
                        stroke: 0x2c1408,
                        strokeThickness: 4
                    });
    
                    let mmr = this.target.pvp_mmr;
                    let grade = Math.floor(mmr / 1000);
                    let stage = Math.floor((mmr - grade * 1000) / 200) + 1;
                    let lp = mmr - grade * 1000 - (stage - 1) * 200;
                    let lpText = lp + " / 200";
                    let textGrade = Info.lang("pvp_grade" + grade) + " " + stage;
                    if (mmr >= 6000) {
                        grade = 6;
                        stage = 5;
                        lp = 200;
                        lpText = mmr;
                        textGrade = Info.lang("pvp_grade6");
                    }
    
                    this.dd_window.detail[type].pvp_rank_frame = new WG.Sprite('pvp_rank_frame_' + grade + '.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 600
                    });
                    this.dd_window.detail[type].pvp_stage = new WG.Sprite('pvp_stage_' + stage + '.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 540
                    });
                    this.dd_window.detail[type].pvp_rank = new WG.Sprite('pvp_rank_' + grade + '.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 490
                    });
    
                    let text_color = Info.pGrade(grade);
    
    
                    this.dd_window.detail[type].pvp_lp_bar_bg = new WG.Sprite('hero_hp_bar_bg.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 670
                    });
                    this.dd_window.detail[type].pvp_lp_bar = new WG.Sprite('lp_bar.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2 - 111,
                        y: 670
                    });
                    this.dd_window.detail[type].pvp_lp_bar.anchor.x = 0;
                    this.dd_window.detail[type].pvp_lp_bar.width = 0;
                    new WG.Action(this.dd_window.detail[type].pvp_lp_bar, {
                        value: "width",
                        to: 222 * (lp / 200),
                        delay: 200,
                        duration: 200,
                        easing: WG.Easing.easeOutExpo
                    });
                    this.dd_window.detail[type].pvp_lp_text = new WG.Text(lpText, {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 710,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 26,
                        fill: text_color[0],
                        stroke: text_color[1],
                        strokeThickness: 4,
                        align: "center"
                    });
    
                    this.dd_window.detail[type].pvp_rank_text = new WG.Text(textGrade, {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 750,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 26,
                        fill: text_color[0],
                        stroke: text_color[1],
                        strokeThickness: 4,
                        align: "center"
                    });
    
                    let explain_cont = new WG.Container({
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w - 30,
                        y: 900
                    });
                    this.dd_window.detail[type].explain = this.pvp_explain(explain_cont);
    
                    let enter_button = this.createBtn({ //
                        parent: this.dd_window.detail[type].cont,
                        sprite: 'positive_long_button.png',
                        x: this.UIScreen.w / 2,
                        y: 1100,
                        callback: () => {
                            let pass = false;
                            if (this.target.daily_wealth.pvp > 0) {
                                //this.target.daily_wealth.pvp-=1;
                                ////Data.saveHero(this.target,["daily_wealth"]);
                                pass = true;
                            } else if (this.target.wealth.pvp > 0) {
                                //this.target.wealth.pvp-=1;
                                ////Data.saveHero(this.target,["wealth"]);
                                pass = true;
                            }
                            if (pass) {
                                //this.loading_screen;
                                network.into_pvp_queue(this.target.pvp_mmr, this.target.level);
                                this.pvp_wait_text2 = new WG.Text(Info.lang("pvp_tip"), {
                                    parent: this.loading_screen,
                                    x: this.UIScreen.w / 2,
                                    y: this.UIScreen.h * 0.4,
                                    fontFamily: 'NotoSansKR-Regular',
                                    fontSize: 26,
                                    fill: 0xaaaaaa,
                                    align: "center"
                                });
                                this.pvp_wait_text = new WG.Text(Info.lang("wait_match"), {
                                    parent: this.loading_screen,
                                    x: this.UIScreen.w / 2,
                                    y: this.UIScreen.h * 0.7,
                                    fontFamily: 'NotoSansKR-Regular',
                                    fontSize: 26,
                                    fill: 0xaaaaaa,
                                    align: "center"
                                });
                                this.pvp_cancel_button = this.createBtn({ //
                                    parent: this.loading_screen,
                                    sprite: 'normal_long_button.png',
                                    text: Info.lang("cancel"),
                                    textFill: 0xffffff,
                                    x: this.UIScreen.w / 2,
                                    y: this.UIScreen.h * 0.8,
                                    callback: () => {
                                        this.pvp_cancel_button.destroy();
                                        this.pvp_wait_text.destroy();
                                        this.pvp_wait_text = null;
                                        this.pvp_wait_text2.destroy();
                                        this.pvp_wait_text2 = null;
                                        network.out_pvp_queue();
                                        gameUI.load(false);
                                    }
                                });
    
                                gameUI.load(true, () => {
                                    //gameManager.map_change(10101);
                                    //gameUI.load(false);
                                });
                                /*this.dungeon_start_time=0;
                                option.set_dungeon_start_time(0);
                                if(Map.info.type!="dungeon")
                                    this.target.beforeMap = Map.info.no;
                                gameUI.load(true,()=>{
                                    gameManager.map_change(10101);
                                    gameUI.load(false);
                                });
                                this.click_main_menu("dungeon");*/
    
                            } else {
                                this.alert(1, Info.lang("not_enough_pvp"),{deny:true});
                            }
                        }
                    });
    
    
                    let text = new WG.Text(Info.lang("enter") + "\n{i-smallIcon|pvp_icon.png|itemIcon} - 1", {
                        parent: enter_button,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 22 * Info.langScale("enter"),
                        fill: 0xffffff,
                        align: "center",
                        multiStyle: {
                            "smallIcon": {
                                scale: 0.7
                            }
                        }
                    });
    
                    this.dd_window.detail[type].bg.width = this.UIScreen.w;
                    this.dd_window.detail[type].bg.height = this.dd_window.detail[type].cont.height + 600;
                }
            } else if (type == "race") {
                //this.target.reset_daily_wealth();
                if (this.dd_window.detail[type]) {
                    this.dd_window.detail[type].cont.visible = true;
    
                    this.dd_window.detail[type].explain.text = "\n" + Info.lang("bought_race_ticket") + " : " + this.target.wealth.race + "\n" + Info.lang("free_race_ticket") + " : " + this.target.daily_wealth.race + "/2\n{i-smallIcon|race_icon.png|itemIcon} : " + (this.target.daily_wealth.race + this.target.wealth.race) + "\n{s-gray|" + Info.lang("race_explain") + "}";
    
                } else {
                    this.dd_window.detail[type] = {};
                    this.dd_window.detail[type].cont = new WG.Container({
                        parent: cont,
                        width: 0,
                        height: 0
                    });
                    this.dd_window.detail[type].cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
                    this.dd_window.detail[type].bg = new WG.Sprite('pattern1.png', {
                        parent: this.dd_window.detail[type].cont,
                        isTiling: true,
                        x: this.UIScreen.w / 2,
                        y: this.UIScreen.h / 2,
                        alpha: 1
                    });
    
                    let image = new WG.Sprite('101_9.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 580
                    });
                    image.scale=0.8;
                    // image.width=400;
                    // image.height=400;
    
                    new WG.Sprite('popup_title_1.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 300
                    });
    
                    new WG.Text(Info.lang("dungeon5"), {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 22,
                        x: this.UIScreen.w / 2,
                        y: 310,
                        align: "center",
                        fontWeight: 'bold',
                        fill: 0xeaca78,
                        stroke: 0x2c1408,
                        strokeThickness: 4
                    });
    
                    this.dd_window.detail[type].explain = this.race_explain(this.dd_window.detail[type].cont);
                    this.dd_window.detail[type].explain.x = this.UIScreen.w / 2 + 300;
                    this.dd_window.detail[type].explain.y=920;
    
                    let explain = new WG.Text(Info.lang("race_explain"), {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        x: this.UIScreen.w / 2,
                        y: 850,
                        fontSize: 20,
                        fill: 0xaaaaaa,
                        align: "center"
                    });
                    //explain.anchor.x=1;
                    explain.anchor.y = 0;
    
                    let enter_button = this.createBtn({ //
                        parent: this.dd_window.detail[type].cont,
                        sprite: 'positive_long_button.png',
                        x: this.UIScreen.w / 2,
                        y: 1100,
                        callback: () => {
    
                            // if (Map.info.type != "dungeon")
                            //     this.target.beforeMap = Map.info.no;
                            // gameUI.load(true, () => {
                            //     gameManager.map_change(10102);
                            //     gameUI.load(false);
                            // });
                            // this.click_main_menu("dungeon");
    
                            gameManager.map_change(10102,{},()=>{
                                this.click_main_menu("dungeon");
                            });
                        }
                    });
    
                    let text = new WG.Text(Info.lang("enter"), {
                        parent: enter_button,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 22 * Info.langScale("enter"),
                        fill: 0xffffff,
                        align: "center",
                        multiStyle: {
                            "smallIcon": {
                                scale: 0.7
                            }
                        }
                    });
    
    
    
                    this.dd_window.detail[type].bg.width = this.UIScreen.w;
                    this.dd_window.detail[type].bg.height = this.dd_window.detail[type].cont.height + 600;
                }
            } else if (type == "challenge") {
                //this.target.reset_daily_wealth();
                if (this.dd_window.detail[type]) {
                    this.dd_window.detail[type].cont.visible = true;
                    this.dd_window.detail[type].explain.text = "\n" + Info.lang("bought_ticket") + " : " + this.target.wealth.challenge + "\n" + Info.lang("free_ticket") + " : " + this.target.daily_wealth.challenge + "/2\n{i-smallIcon|challenge_icon.png|itemIcon} : " + (this.target.daily_wealth.challenge + this.target.wealth.challenge) + "\n{s-gray|" + Info.lang("challenge_explain") + "}";
                    this.dd_window.detail[type].best.text = Info.lang("best_score")+"\n"+Calc.NumberFormat(this.target.challenge);
                } else {
                    this.dd_window.detail[type] = {};
                    this.dd_window.detail[type].cont = new WG.Container({
                        parent: cont,
                        width: 0,
                        height: 0
                    });
                    this.dd_window.detail[type].cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
                    this.dd_window.detail[type].bg = new WG.Sprite('pattern1.png', {
                        parent: this.dd_window.detail[type].cont,
                        isTiling: true,
                        x: this.UIScreen.w / 2,
                        y: this.UIScreen.h / 2,
                        alpha: 1
                    });
    
                    // let image = new WG.Sprite('100_4.png', {
                    //     parent: this.dd_window.detail[type].cont,
                    //     x: this.UIScreen.w / 2,
                    //     y: 550
                    // });
                    // image.width=450;
                    // image.height=450;
    
                    new WG.Sprite('boss_back.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 450
                    });
    
                    new WG.Text(Info.lang("dungeon4"), {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 28,
                        x: this.UIScreen.w / 2,
                        y: 380,
                        align: "center",
                        fontWeight: 'bold',
                        fill: 0xeaca78,
                        stroke: 0x2c1408,
                        strokeThickness: 4
                    });
    
                    this.dd_window.detail[type].best = new WG.Text(Info.lang("best_score")+"\n"+Calc.NumberFormat(this.target.challenge), {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 32,
                        x: this.UIScreen.w / 2,
                        y: 670,
                        align: "center",
                        fontWeight: 'bold',
                        fill: 0xeaca78,
                        stroke: 0x2c1408,
                        strokeThickness: 4
                    });
    
                    this.dd_window.detail[type].explain = this.challenge_explain(this.dd_window.detail[type].cont);
                    this.dd_window.detail[type].explain.x = this.UIScreen.w / 2 + 300;
                    this.dd_window.detail[type].explain.y=860;
    
                    // let explain = new WG.Text(Info.lang("race_explain"), {
                    //     parent: this.dd_window.detail[type].cont,
                    //     fontFamily: 'NotoSansKR-Regular',
                    //     x: this.UIScreen.w / 2,
                    //     y: 970,
                    //     fontSize: 20,
                    //     fill: 0xaaaaaa,
                    //     align: "center"
                    // });
                    //explain.anchor.x=1;
                    //explain.anchor.y = 0;
    
                    new WG.Text(Info.lang("challenge_explain2"), {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        x: this.UIScreen.w / 2,
                        y: 750,
                        fontSize: 20,
                        fill: 0xaaaaaa,
                        align: "center"
                    });
    
                    this.createBtn({ //
                        parent: this.dd_window.detail[type].cont,
                        sprite: 'normal_long_button.png',
                        text:Info.lang("reward_info"),
                        textFill:0xffffff,
                        x: this.UIScreen.w / 2,
                        y: 800,
                        callback: () => {
    
                            this.challenge_reward_info_popup();
                        }
                    });
    
                    let enter_button = this.createBtn({ //
                        parent: this.dd_window.detail[type].cont,
                        sprite: 'positive_long_button.png',
                        x: this.UIScreen.w / 2,
                        y: 1050,
                        callback: () => {
    
                            // let pass = false;
                            // if (this.target.daily_wealth.challenge > 0) {
                            //     this.target.daily_wealth.challenge -= 1;
                            //     //Data.saveHero(this.target, ["daily_wealth"]);
                            //     pass = true;
                            // } else if (this.target.wealth.challenge > 0) {
                            //     this.target.wealth.challenge -= 1;
                            //     //Data.saveHero(this.target, ["wealth"]);
                            //     pass = true;
                            // }
                            // if (pass) {
                            //     network.log("challenge","start",{data:null});
                            //     this.dungeon_start_time = 0;
                            //     option.set_dungeon_start_time(0);
                            //     if (Map.info.type != "dungeon")
                            //         this.target.beforeMap = Map.info.no;
                            //     gameUI.load(true, () => {
                                    
                            //         if (this.target.death||this.target.hp<=0)
                            //             this.target.rebirth();
                            //         gameUI.load(false);
                            //     });
    
    
                            // } else {
                            //     this.alert(1, Info.lang("not_enough_challenge"),{deny:true});
                            // }
    
                            gameManager.map_change(10104,{},()=>{
    
                                this.dungeon_detail_close();
                                this.click_main_menu("dungeon");
                            });
    
                        }
                    });
    
                    let text = new WG.Text(Info.lang("enter"), {
                        parent: enter_button,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 22 * Info.langScale("enter"),
                        fill: 0xffffff,
                        align: "center",
                        multiStyle: {
                            "smallIcon": {
                                scale: 0.7
                            }
                        }
                    });
    
    
    
                    this.dd_window.detail[type].bg.width = this.UIScreen.w;
                    this.dd_window.detail[type].bg.height = this.dd_window.detail[type].cont.height + 600;
                }
            } else if (type == "dayweek") {
                //this.target.reset_daily_wealth();
                if (this.dd_window.detail[type]) {
                    this.dd_window.detail[type].cont.visible = true;
                    this.dd_window.detail[type].explain.text = "\n" + Info.lang("bought_ticket") + " : " + this.target.wealth.dayweek + "\n" + Info.lang("free_ticket") + " : " + this.target.daily_wealth.dayweek + "/2\n{i-smallIcon|dayweek_icon.png|itemIcon} : " + (this.target.daily_wealth.dayweek + this.target.wealth.dayweek) + "\n{s-gray|" + Info.lang("dayweek_explain") + "}";
                    //this.dd_window.detail[type].best.text = Info.lang("best_score")+"\n"+Calc.NumberFormat(this.target.dayweek);
                } else {
                    this.dd_window.detail[type] = {};
                    this.dd_window.detail[type].cont = new WG.Container({
                        parent: cont,
                        width: 0,
                        height: 0
                    });
                    this.dd_window.detail[type].cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
                    this.dd_window.detail[type].bg = new WG.Sprite('pattern1.png', {
                        parent: this.dd_window.detail[type].cont,
                        isTiling: true,
                        x: this.UIScreen.w / 2,
                        y: this.UIScreen.h / 2,
                        alpha: 1
                    });
    
                    // let image = new WG.Sprite('100_4.png', {
                    //     parent: this.dd_window.detail[type].cont,
                    //     x: this.UIScreen.w / 2,
                    //     y: 550
                    // });
                    // image.width=450;
                    // image.height=450;
    
                    new WG.Sprite('boss_back.png', {
                        parent: this.dd_window.detail[type].cont,
                        x: this.UIScreen.w / 2,
                        y: 450,
                        tint:0xac80d9
                    });
    
                    new WG.Text(Info.lang("dungeon3")+"\n("+Info.lang("day"+network.date().getDay())+
                    ")", {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 28,
                        x: this.UIScreen.w / 2,
                        y: 380,
                        align: "center",
                        fontWeight: 'bold',
                        fill: 0xeaca78,
                        stroke: 0x2c1408,
                        strokeThickness: 4
                    });
    
                    this.dd_window.detail[type].best = new WG.Text(Info.lang("dayweek"+network.date().getDay()+"_reward"), {
                        parent: this.dd_window.detail[type].cont,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 32,
                        x: this.UIScreen.w / 2,
                        y: 780,
                        align: "center",
                        fontWeight: 'bold',
                        fill: 0xffffff,
                        stroke: 0x000000,
                        strokeThickness: 4
                    });
    
                    this.dd_window.detail[type].condition = this.dayweek_condition(this.dd_window.detail[type].cont);
                    this.dd_window.detail[type].condition.x = this.UIScreen.w / 2 - 300;
                    this.dd_window.detail[type].condition.y=600;
    
                    this.dd_window.detail[type].explain = this.dayweek_explain(this.dd_window.detail[type].cont);
                    this.dd_window.detail[type].explain.x = this.UIScreen.w / 2 + 300;
                    this.dd_window.detail[type].explain.y=850;
    
                    // let explain = new WG.Text(Info.lang("race_explain"), {
                    //     parent: this.dd_window.detail[type].cont,
                    //     fontFamily: 'NotoSansKR-Regular',
                    //     x: this.UIScreen.w / 2,
                    //     y: 970,
                    //     fontSize: 20,
                    //     fill: 0xaaaaaa,
                    //     align: "center"
                    // });
                    //explain.anchor.x=1;
                    //explain.anchor.y = 0;
    
                    let enter_button = this.createBtn({ //
                        parent: this.dd_window.detail[type].cont,
                        sprite: 'positive_long_button.png',
                        x: this.UIScreen.w / 2,
                        y: 1050,
                        callback: () => {
    
                            // let pass = false;
                            // if (this.target.daily_wealth.dayweek > 0) {
                            //     this.target.daily_wealth.dayweek -= 1;
                            //     //Data.saveHero(this.target, ["daily_wealth"]);
                            //     pass = true;
                            // } else if (this.target.wealth.dayweek > 0) {
                            //     this.target.wealth.dayweek -= 1;
                            //     //Data.saveHero(this.target, ["wealth"]);
                            //     pass = true;
                            // }
                            // if (pass) {
                            //     network.log("dayweek","start",{data:null});
                            //     this.dungeon_start_time = 0;
                            //     option.set_dungeon_start_time(0);
                            //     if (Map.info.type != "dungeon")
                            //         this.target.beforeMap = Map.info.no;
                            //     gameUI.load(true, () => {
                            //         gameManager.map_change(10200+network.date().getDay());
                            //         if (this.target.death||this.target.hp<=0)
                            //             this.target.rebirth();
                            //         gameUI.load(false);
                            //     });
    
                            //     this.dungeon_detail_close();
                            //     this.click_main_menu("dungeon");
    
                            // } else {
                            //     this.alert(1, Info.lang("not_enough_dayweek"),{deny:true});
                            // }
    
    
                            gameManager.map_change(10200+network.date().getDay(),{},()=>{
                                this.dungeon_detail_close();
                                this.click_main_menu("dungeon");
                            });
    
    
                        }
                    });
    
                    let text = new WG.Text(Info.lang("enter"), {
                        parent: enter_button,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 22 * Info.langScale("enter"),
                        fill: 0xffffff,
                        align: "center",
                        multiStyle: {
                            "smallIcon": {
                                scale: 0.7
                            }
                        }
                    });
    
    
    
                    this.dd_window.detail[type].bg.width = this.UIScreen.w;
                    this.dd_window.detail[type].bg.height = this.dd_window.detail[type].cont.height + 600;
                }
            }
            this.dd_window.detail[type].cont.scale.x = 0.01;
            this.dd_window.detail[type].cont.visible = true;
            new WG.Timer({
                duration: 200,
                delay: 0,
                easing: WG.Easing.easeInOutElastic,
                onStart: null,
                onProgress: progress => {
                    this.dd_window.detail[type].cont.scale.x = progress;
                },
                onComplete: null
            });
        })
        
    }
    // static dungeon_detail_window(cont)
    // {
    //     this.dd_window = {};

    //     this.dd_window.rcont = new WG.Container({  
    //         parent: cont,
    //         width:(this.UIScreen.w)*2,
    //         height:(this.UIScreen.h)*2
    //     });
    //     this.dd_window._bg = new WG.Sprite('pattern1.png', {
    //         parent: this.dd_window.rcont,
    //         alpha:1
    //     });
    //     this.dd_window._bg.anchor.x=0;
    //     this.dd_window._bg.anchor.y=0;
    //     this.dd_window._bg.width=(this.UIScreen.w);
    //     this.dd_window._bg.height=(this.UIScreen.h);
    //     this.dd_window.cont = new WG.Container({  
    //         parent: this.dd_window.rcont,
    //         width:this.UIScreen.w,
    //         height:this.UIScreen.h
    //     });

    //     // this.dd_window.cont.on('pointerdown', (e) => {
    //     // });//이벤트가 통과하는 것을 막기 위해
    //     this.dd_window.rcont.visible=false;

    //     this.dd_window.bg = new WG.Sprite('pattern1.png', {
    //         parent: this.dd_window.cont,
    //         alpha:1
    //     });
    //     this.dd_window.bg.width=this.UIScreen.w;
    //     this.dd_window.bg.height=this.UIScreen.h;
    //     this.dd_window.bg.x=0;
    //     this.dd_window.bg.y=0;

    //     this.add_scrolling(this.dd_window.cont,"vertical",{top:0,bottom:0});


    //     this.dd_window.bg.anchor.x=0;
    //     this.dd_window.bg.anchor.y=0;

    //     this.dd_window.detail = {};

    // }

    static onoff_main_menu(name,tap=null,forced=null) {
        if(forced=="open")
        {
            if(gameUI.mainMenu[name].windowCont.visible) return;
        }
        else if(forced=="close")
        {
            if(!gameUI.mainMenu[name].windowCont.visible) return;
        }
        if (gameUI.mainMenu[name].switch == -1) {
            gameUI.mainMenu[name].switch = 0;
            gameUI.mainMenu[name].windowCont.visible = true;
            this.mainMenu[name].bg.tint = 0x00ff00;
            if(name=="skill")
            {
                for(let x=0;x<this.bottomWindow['skill'].skill_button.length;x++)
                    this.bottomWindow['skill'].skill_button[x].refresh();
                
                
            }
            else if(name=="dungeon")
            {
                if (this.dd_window.visible) {
                    this.bottomWindow['dungeon'].back.text.text = Info.lang("close");
                    this.dd_window.visible = false;
                    for (let row in this.dd_window.detail) 
                        this.dd_window.detail[row].cont.visible = false;
                }
            }
            else if(name=="purchase")
            {
                if(tap) this.bottomWindow["purchase"].tapFunction(tap);
                else this.bottomWindow["purchase"].tapFunction("gem");
            }
            new WG.Action(gameUI.mainMenu[name].windowCont, {
                value: "x",
                to: 0 - gameUI.UIScreen.widthExt / 2,
                delay: 0,
                duration: 250,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {
                    //if (name == "inven") this.child_ref(this.bottomWindow["inven"].invenCont, new Date().getTime());
                    gameUI.mainMenu[name].switch = 1;
                    
                }
            });
        } else if (gameUI.mainMenu[name].switch == 1) {
            gameUI.mainMenu[name].switch = 0;
            this.mainMenu[name].bg.tint = 0xffffff;


            if(name=="skill")
            {
                this.st_filter.set(0)
                
            }

            new WG.Action(gameUI.mainMenu[name].windowCont, {
                value: "x",
                //to: -(WG.Screen.gameSize.width+(((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width)/2)),
                to: 0 - gameUI.mainMenu[name].windowCont.width - gameUI.UIScreen.widthExt / 2,
                duration: 250,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {
                    gameUI.mainMenu[name].windowCont.visible = false;
                    gameUI.mainMenu[name].switch = -1;
                }
            });
        }
    }
    static click_sub_menu(name,callback=null){
        if (Map.info.sub_type == "pvp") {
            this.alert(1, "nothere",{deny:true});
            return;
        }
        if(!this.target.playable) {
            this.alert(1,"notnow");
            return;
        }

        if(name=="pet") this.refresh_pet();
        switch(name)
        {
            case 'move':
            case 'quest':
            case 'pet':
            case 'pass':
            case 'rank':
            case 'post':
            case 'event':
            case 'monster_index':
            case 'decomposition_item':
                this[name].cont.visible = true;
                new WG.Action(this[name].cont, {
                    value: "x",
                    to: 0,
                    duration: 250,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {}
                });
                break;
            case 'exchange_item':
                this.target.reset_daily_wealth(()=>{
                    
                });
                this.exchange_item.wealth_explain.text = Info.lang("exchange_ticket") + "{i-smallIcon|exchange_icon.png|itemIcon} : " + this.target.daily_wealth.exchange + "/2\n{s-gray|" + Info.lang("exchange_explain") + "}";

                this[name].cont.visible = true;
                new WG.Action(this[name].cont, {
                    value: "x",
                    to: 0,
                    duration: 250,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {}
                });
                break;
        }
        if(callback) callback();
    }
    static click_main_menu(name,tap=null,forced,callback=null) {
        if(this.target.playable)
        {
            if (Map.info.sub_type == "pvp") {
                this.alert(1, "nothere",{deny:true});
                return;
            }
            for (let _name in gameUI.mainMenu) {
                if (gameUI.mainMenu[_name].switch == 1)
                    gameUI.onoff_main_menu(_name,tap,forced);
            }
            this.onoff_main_menu(name,tap,forced);
            if(name=="skill")
            {
                if(tap)
                {
                    this.bottomWindow['skill'].tap = tap;
                    this.bottomWindow['skill'].button_sprite_changer();
                }
            }
            if(callback) callback();
        }
        else
        {
            this.alert(1,"notnow");
        }
    }

    static create_uppertopUI() {
        

        this.exp_bar = new WG.Sprite('exp_bar.png', {
            parent: this.uppertopleftCont,
            x: 7,
            y: 22,
            zOrder: -1030
        });
        this.exp_bar.anchor.x = 0;
        this.expbox = new WG.Sprite('gold_box.png', {
            parent: this.uppertopleftCont,
            x: 80,
            y: 22,
            zOrder: -1030
        });
        this.expicon = new WG.Sprite('exp_icon.png', {
            parent: this.uppertopleftCont,
            x: 30,
            y: 22,
            zOrder: -1030
        });

        this.exptext = new WG.Text(this.exp, {
            parent: this.uppertopleftCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: 98,
            y: 22,
            fontSize: 20,
            zOrder: -1030
        });
        //let lv = Info.get_level(this.target.exp);
        this.lvText = new WG.Text('LV. 0', {
            parent: this.uppertopleftCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: 5,
            y: 195,
            fontSize: 20,
            align: "left",
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        this.lvText.anchor.x = 0;

        this.combatText = new WG.Text(Info.lang('combat') + " : ", {
            parent: this.uppertopleftCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: 5,
            y: 225,
            fontSize: 20,
            align: "left",
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        this.combatText.anchor.x = 0;

        this.goldbox = new WG.Sprite('gold_box.png', {
            parent: this.uppertopleftCont,
            x: 240,
            y: 22,
            zOrder: -1030
        });
        this.goldicon = new WG.Sprite('gold_icon.png', {
            parent: this.uppertopleftCont,
            x: 190,
            y: 22,
            zOrder: -1030
        });
        this.goldtext = new WG.Text(Calc.NumberFormat(this.gold), {
            parent: this.uppertopleftCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: 258,
            y: 22,
            fontSize: 20,
            zOrder: -1030
        })

        this.gembox = new WG.Sprite('gold_box.png', {
            parent: this.uppertopleftCont,
            x: 400,
            y: 22,
            zOrder: -1030
        });
        this.gemicon = new WG.Sprite('gem_icon.png', {
            parent: this.uppertopleftCont,
            x: 350,
            y: 22,
            zOrder: -1030
        });
        this.gemtext = new WG.Text(Calc.NumberFormat(this.gem), {
            parent: this.uppertopleftCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: 418,
            y: 22,
            fontSize: 20,
            zOrder: -1030
        });

        //채팅
        this.chat_window();




        let ox = (this.UIScreen.width) / 2;
        let oy = (this.UIScreen.height) / 2;
        this.option = {}

        this.option.background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: ox,
            y: oy,
            alpha:0.2,
            zOrder: -9999
        });
        this.option.background.visible = false;
        this.option.background.on('pointerdown', (e) => {
            this.option.quit();
        }); 

        this.option.windowCont = new WG.Container({ // 위왼 
            parent: this.rootCont,
            x: ox,
            y: oy,
            width: 0,
            zOrder: -9999
        });
        this.option.windowCont.on('pointerdown', (e) => {
        });//이벤트가 통과하는 것을 막기 위해
        // this.option.windowCont.anchor.x=0.5;
        // this.option.windowCont.anchor.y=0.5;
        this.option.bg = new WG.Sprite('option_bg.png', {
            parent: this.option.windowCont,
            alpha:0.9
        });

        this.option.quitting = false;
        this.option.quit = ()=>{
            if(!this.option.quitting)
            {
                this.option.quitting = true;
                new WG.Action(this.option.windowCont, {
                    value: "width",
                    to: 0.01,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {
                        this.option.windowCont.visible = false;
                        this.option.background.visible = false;
                        this.option.quitting = false;
                    }
                });
            }
        };

        // this.option.quitbutton = this.createBtn({ //
        //     parent: this.option.windowCont,
        //     sprite: 'x_button.png',
        //     scale: 1,
        //     x: 165,
        //     y: -115,
        //     callback: () => {
        //         this.option.quit();
        //     }
        // });

        new WG.Text(Info.lang("option"), {
            parent: this.option.windowCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: 0,
            y: -270,
            fontSize: 24,
            align: "center",
            fontWeight: 'bold'
        });

        this.option.sfxText = new WG.Text(Info.lang("sfx"), {
            parent: this.option.windowCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: -180,
            y: -200,
            fontSize: 26,
            align: "left",
            fontWeight: 'bold'
        });
        this.option.sfxText.anchor.x = 0;
        this.option.sfxmute = this.createToggleBtn({ //
            parent: this.option.windowCont,
            sprite: 'mute_button.png',
            scale: 1,
            toggle: !option.data.sfx.on,
            x: -70,
            y: -200,
            callback: () => {
                option.data.sfx.on = !option.data.sfx.on;
                option.save();
                if (option.data.sfx.on) this.option.sfxslider.tint = 0xffffff;
                else this.option.sfxslider.tint = 0xa1a1a1;
            }
        });
        this.option.sfxslider = new WG.Container({
            parent: this.option.windowCont,
            x: -35,
            y: -200,
        });
        this.option.sfxsliderback = new WG.Sprite('slider_background.png', {
            parent: this.option.sfxslider
        });
        this.option.sfxsliderfore = new WG.Sprite('slider_foreground.png', {
            parent: this.option.sfxslider
        });
        this.option.sfxsliderback.anchor.x = 0;
        this.option.sfxsliderfore.anchor.x = 0;

        this.option.sfxsliderhandle = new WG.Sprite('slider_handle.png', {
            parent: this.option.sfxslider
        });
        this.option.sfxsliderhandle.x = this.option.sfxsliderback.width * option.data.sfx.vol;
        this.option.sfxvol = this.option.sfxsliderhandle.x;
        this.option.sfxsliderx = 0;
        this.option.sfxslideron = false;

        this.option.sfxslider.on('pointerdown', (e) => {
            this.option.sfxsliderx = e.data.global.x;
            this.option.sfxslideron = true;
        });
        this.option.sfxslider.on('pointerup', (e) => {
            this.option.sfxslideron = false;
            this.option.sfxvol = this.option.sfxvol + e.data.global.x - this.option.sfxsliderx;
        });
        this.option.sfxslider.on('pointerupoutside', (e) => {
            this.option.sfxslideron = false;
            this.option.sfxvol = this.option.sfxvol + e.data.global.x - this.option.sfxsliderx;
        });
        this.option.sfxslider.on('pointermove', (e) => {
            if (this.option.sfxslideron) {

                if (this.option.sfxvol + e.data.global.x - this.option.sfxsliderx < 0)
                    this.option.sfxsliderhandle.x = 0;
                else if (this.option.sfxvol + e.data.global.x - this.option.sfxsliderx > this.option.sfxsliderback.width)
                    this.option.sfxsliderhandle.x = this.option.sfxsliderback.width;
                else
                    this.option.sfxsliderhandle.x = this.option.sfxvol + e.data.global.x - this.option.sfxsliderx;

                option.data.sfx.vol = Math.round(this.option.sfxsliderhandle.x / this.option.sfxsliderback.width * 100) / 100;
                option.save();
            }

        });
        if (!option.data.sfx.on) this.option.sfxslider.tint = 0xa1a1a1;

        this.option.bgmText = new WG.Text(Info.lang("bgm"), {
            parent: this.option.windowCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: -180,
            y: -150,
            fontSize: 26 * Info.langScale("bgm"),
            align: "left",
            fontWeight: 'bold'
        });
        this.option.bgmText.anchor.x = 0;
        this.option.bgmmute = this.createToggleBtn({ //
            parent: this.option.windowCont,
            sprite: 'mute_button.png',
            scale: 1,
            toggle: !option.data.bgm.on,
            x: -70,
            y: -150,
            callback: () => {
                option.data.bgm.on = !option.data.bgm.on;
                WG.Sound.bgm.setMute(!option.data.bgm.on);
                option.save();
                if (option.data.bgm.on) this.option.bgmslider.tint = 0xffffff;
                else this.option.bgmslider.tint = 0xa1a1a1;
            }
        });
        this.option.bgmslider = new WG.Container({
            parent: this.option.windowCont,
            x: -35,
            y: -150,
        });
        this.option.bgmsliderback = new WG.Sprite('slider_background.png', {
            parent: this.option.bgmslider
        });
        this.option.bgmsliderfore = new WG.Sprite('slider_foreground.png', {
            parent: this.option.bgmslider
        });
        this.option.bgmsliderback.anchor.x = 0;
        this.option.bgmsliderfore.anchor.x = 0;

        this.option.bgmsliderhandle = new WG.Sprite('slider_handle.png', {
            parent: this.option.bgmslider
        });
        this.option.bgmsliderhandle.x = this.option.bgmsliderback.width * option.data.bgm.vol;
        this.option.bgmvol = this.option.bgmsliderhandle.x;
        this.option.bgmsliderx = 0;
        this.option.bgmslideron = false;

        this.option.bgmslider.on('pointerdown', (e) => {
            this.option.bgmsliderx = e.data.global.x;
            this.option.bgmslideron = true;
        });
        this.option.bgmslider.on('pointerup', (e) => {
            this.option.bgmslideron = false;
            this.option.bgmvol = this.option.bgmvol + e.data.global.x - this.option.bgmsliderx;
        });
        this.option.bgmslider.on('pointerupoutside', (e) => {
            this.option.bgmslideron = false;
            this.option.bgmvol = this.option.bgmvol + e.data.global.x - this.option.bgmsliderx;
        });
        this.option.bgmslider.on('pointermove', (e) => {
            if (this.option.bgmslideron) {

                if (this.option.bgmvol + e.data.global.x - this.option.bgmsliderx < 0)
                    this.option.bgmsliderhandle.x = 0;
                else if (this.option.bgmvol + e.data.global.x - this.option.bgmsliderx > this.option.bgmsliderback.width)
                    this.option.bgmsliderhandle.x = this.option.bgmsliderback.width;
                else
                    this.option.bgmsliderhandle.x = this.option.bgmvol + e.data.global.x - this.option.bgmsliderx;
                option.data.bgm.vol = Math.round(this.option.bgmsliderhandle.x / this.option.bgmsliderback.width * 100) / 100;
                option.save();
            }

        });
        if (!option.data.bgm.on) this.option.bgmslider.tint = 0xa1a1a1;


        this.option.dtText = new WG.Text(Info.lang("dt"), {
            parent: this.option.windowCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: -180,
            y: -100,
            fontSize: 26 * Info.langScale("dt"),
            align: "left",
            fontWeight: 'bold'
        });
        this.option.dtText.anchor.x = 0;
        this.option.dtmute = this.createToggleBtn({ //
            parent: this.option.windowCont,
            sprite: 'check_button.png',
            scale: 1,
            toggle: !option.data.damageText,
            x: 30,
            y: -100,
            callback: () => {
                option.data.damageText = !option.data.damageText;
                option.save();
            }
        });

        // this.option.seText = new WG.Text(Info.lang("se"), {
        //     parent: this.option.windowCont,
        //     fontFamily: 'NotoSansKR-Regular',
        //     fill: 0xffffff,
        //     x: -180,
        //     y: -50,
        //     fontSize: 26 * Info.langScale("se"),
        //     align: "left",
        //     fontWeight: 'bold'
        // });
        // this.option.seText.anchor.x = 0;
        // this.option.semute = this.createToggleBtn({ //
        //     parent: this.option.windowCont,
        //     sprite: 'check_button.png',
        //     scale: 1,
        //     toggle: !option.data.skillEffect,
        //     x: 30,
        //     y: -50,
        //     callback: () => {
        //         option.data.skillEffect = !option.data.skillEffect;
        //         option.save();
        //     }
        // });

        let slot_label = new WG.Text(Info.lang("auto_quick_slot"), {
            parent: this.option.windowCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xaaaaaa,
            x: -190,
            y: 0,
            fontSize: 18,
            align: "left",
            fontWeight: 'bold'
        });
        slot_label.anchor.x = 0;

        let slot_cont = new WG.Container({
            parent: this.option.windowCont,
            x: -190,
            y: 0,
            zOrder: -99,
            alpha: 1
        });
        
        let posion = ['200010', '200110'];
        let type_value = ["hp","mp"];
        let type = ["HP","MP"];
        let quick = option.get_auto_quick();
        for (let x = 0; x < 2; x++) {
            let item = Info.item(posion[x]);
            let bg = new WG.Sprite("portrait_" + item.grade + "_background.png", {
                parent: slot_cont,
                scale: 0.8,
                x: 50,
                y: 50 + (x * 75)
            });
            let icon = new WG.Sprite(item.img, {
                parent: slot_cont,
                scale: 0.8,
                scaleMode: Info.pixel(),
                x: 50,
                y: 50 + (x * 75)
            });
            let frame = new WG.Sprite("portrait_" + item.grade + ".json", {
                parent: slot_cont,
                scale: 0.8,
                x: 50,
                y: 50 + (x * 75)
            });
            let con = option.get_quick(type_value[x]);
            let con1 = new WG.Text(Info.lang(type[x]), {
                parent: slot_cont,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                x: 160,
                y: 50 + (x * 75),
                fontSize: 24,
                align: "left",
                fontWeight: 'bold'
            });
            let con2 = this.createSbox({
                parent: slot_cont,
                sprite: "normal_button.png",
                fontSize: 22,
                x: 300,
                y: 50 + (x * 75),
                list: ["70%_", "50%_", "30%_", "10%_"],
                values: [0.7, 0.5, 0.3, 0.1],
                name: type_value[x],
                default: con,
                zOrder: -99 + x
            }, function () {
                option.set_quick(this.name, this.value);
            });
        }



        this.option.ci = new WG.Sprite('ci.png', {
            parent: this.option.windowCont,
            x: 197,
            y: 299
        });
        this.option.ci.anchor.x = 1;
        this.option.ci.anchor.y = 1;
        this.option.copyright = new WG.Text(Info.lang("copyright"), {
            parent: this.option.windowCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xa8a8a8a8,
            x: 150,
            y: 280,
            fontSize: 14 * Info.langScale("copyright"),
            align: "right"
        });
        this.option.copyright.anchor.x = 1;

        this.option.uid = new WG.Text("UID:" + network.uid, {
            parent: this.option.windowCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xaaaaaa,
            x: -190,
            y: 255,
            fontSize: 14,
            align: "left"
        });
        this.option.uid.anchor.x = 0;

        let version = new WG.Text("V." + Info.client().version, {
            parent: this.option.windowCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xaaaaaa,
            x: 190,
            y: 255,
            fontSize: 14,
            align: "right"
        });
        version.anchor.x = 1;

        // this.option.uid = new WG.Text("temp", {
        //     parent: this.option.windowCont,
        //     fontFamily: 'NotoSansKR-Regular',
        //     fill: 0xaaaaaa,
        //     x: -190,
        //     y: 90,
        //     fontSize: 14,
        //     align: "left"
        // });
        // this.option.uid.anchor.x = 0;

        let coupon_button = this.createBtn({ //
            parent: this.option.windowCont,
            sprite: 'normal_button.png',
            scale: 1,
            text:Info.lang("coupon"),
            textFill:0xffffff,
            x: 135,
            y: 210,
            callback: () => {
                this.click_sub_menu("coupon",()=>{
                    this.coupon_window();
                });
            }
        });

        this.option.save = this.createBtn({ //
            parent: this.option.windowCont,
            sprite: 'positive_button.png',
            scale: 1,
            text:Info.lang("save"),
            textFill:0xffffff,
            x: 0,
            y: 210,
            callback: () => {
                this.alert(1,"saved");
                Data.saveHero(this.target,[],true,true);
            }
        });

        this.option.interlock = this.createBtn({ //
            parent: this.option.windowCont,
            sprite: 'normal_button.png',
            scale: 1,
            x: -135,
            y: 210,
            callback: () => {
                if(window.uid)
                {
                    mainUI.network_load(true,"conn_gs");
                    network.interlock();
                    network.log("interlock","googld",{uid:window.uid});
                }
                else
                {
                    this.confirm(1,"interlock_fail","delete",()=>{
                        //console.log("interlockfail")
                        // if(WG.isAndroid){
                        //     WG.Native._native._send("GooglePlay", "signInSilently").then((data)=>{
                        //         console.log(data);
                        //     });
                        // }
                    },null,22,true);
                }
            }
        });
        //{i-smallicon|google_icon.png}
        new WG.Text("{i-smallicon|google_icon.png} 연동", {
            parent: this.option.interlock,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            fontSize: 24,
            fontWeight:'bold'
        });
        if(window.uid == network.uid)
            this.option.interlock.visible=false;

        // this.createBtn({ //
        //     parent: this.option.windowCont,
        //     sprite: 'normal_button.png',
        //     text: Info.lang("credit_name"),
        //     textFill: 0xffffff,
        //     fontSize: 18,
        //     fontWeight:'bold',
        //     scale: 1,
        //     x: 135,
        //     y: 60,
        //     callback: () => {
        //         if (Map.info.sub_type == "pvp") {
        //             this.alert(1, "nothere",{deny:true});
        //             return;
        //         }
        //         this.option.quit();
        //         // gameUI.load(true, () => {
        //         //     gameManager.map_change(3);
        //         //     gameUI.load(false);
        //         // });
        //     }
        // });


        this.option.windowCont.visible = false;

        this.option.button = this.createBtn({ //
            parent: this.topleftCont,
            sprite: 'icon_option.png',
            scale: 0.3,
            y: 270,
            x: 110,
            callback: () => {

                this.click_sub_menu("option",()=>{
                    if (this.option.windowCont.visible) {
                        this.option.quit();
                    } else {
                        this.option.background.visible = true;
                        this.option.windowCont.visible = true;
                        this.option.windowCont.width = 0.01;
                        new WG.Action(this.option.windowCont, {
                            value: "width",
                            to: this.option.bg.width,
                            duration: 200,
                            delay: 0,
                            easing: WG.Easing.easeOutExpo,
                            onComplete: () => {}
                        });
                    }
                });


            }
        });

        this.option.text = new WG.Text(Info.lang("option"), {
            parent: this.option.button,
            fontFamily: 'NotoSansKR-Regular',
            y: 20,
            fontSize: 18 * Info.langScale("option"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });

        // this.event = {};
        // this.event.button = this.createBtn({ //
        //     parent: this.topleftCont,
        //     sprite: 'icon_coupon.png',
        //     scale: 0.3,
        //     y: 414,
        //     x: 110,
        //     callback: () => {
        //         this.click_sub_menu("coupon",()=>{
        //             //this.event_window();
        //         });
        //     }
        // });

        // this.event.text = new WG.Text(Info.lang("event_"), {
        //     parent: this.event.button,
        //     fontFamily: 'NotoSansKR-Regular',
        //     y: 20,
        //     fontSize: 18 * Info.langScale("coupon"),
        //     fontWeight: 'bold',
        //     fill: 0xeaca78,
        //     stroke: 0x2c1408,
        //     strokeThickness: 4
        // });


        this.view_off = this.createBtn({ //
            parent: this.topleftCont,
            sprite: 'view_off.png',
            scale: 0.3,
            y: 270,
            x: 180,
            callback: () => {
                this.click_sub_menu("view_off",()=>{
                    this.go_view_off();
                });
            }
        });
        let view_off_text = new WG.Text(Info.lang("view_off"), {
            parent: this.view_off,
            fontFamily: 'NotoSansKR-Regular',
            y: 20,
            fontSize: 16 * Info.langScale("view_off"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });



        //soundManager.playTest();

        /*
        혹시 필요할지 모르니
        gameUI.gembox.scale=1.2;
        new WG.Action(gameUI.gembox, {
            value: "scale",
            to: 1,
            duration: 300,
            delay: 0,
            easing: WG.Easing.easeOutBounce
        });
        */
    }

    static go_view_off()
    {
        //this.rootCont.visible = false;
        //gameManager.rootCont.visible = false;
        soundManager.mute(true);
        option.data.sfx.on=false;
        let view_off_blank = new WG.Container({ // 게임 씬 UI루트 컨테이너
            parent: WG.Stage,
            x: 0,
            y: 0,
            mode: WG.Types.CoordinateMode.DEFAULT
        });

        let cnt = 0;
        let before = new Date().getTime();

        let view_off_bg = new WG.Sprite('pattern1.png', {
            parent: view_off_blank,
            alpha: 1,
            x: this.UIScreen.width / 2,
            y: this.UIScreen.height / 2,
            isTiling: true
        });
        view_off_bg.width = this.UIScreen.w;
        view_off_bg.height = this.UIScreen.h;
        let view_off_explain = new WG.Text(Info.lang("view_off_explain"), {
            parent: view_off_blank,
            fontFamily: 'NotoSansKR-Regular',
            x: this.UIScreen.width / 2,
            y: this.UIScreen.height / 2,
            align:"center",
            fontSize: 30 * Info.langScale("view_off_explain"),
            alpha:0.8,
            fill: 0xffffff
        });

        view_off_blank.on('pointerdown', (e) => {
            let now = new Date().getTime();
            this.afk_start = new Date().realTime();
            if(before+1000>now)
            {
                cnt++;
            }
            else
            {
                cnt=1;
                before = new Date().getTime();
            }
            if(cnt>=3)
            {
                //this.rootCont.visible = true;
                //gameManager.rootCont.visible = true;
                soundManager.mute(false);     
                option.data.sfx.on=true;
                view_off_blank.destroy();
            }
        });

    }
    
    static get_quest_reward(no) {
        if (this.target.quest[no]) {

            let quest = this.target.quest[no];
            let info = Info.quest(no);

            let reward = {};
            if (quest.now <= quest.progress.length) {
                for (let y = quest.now; y <= quest.level; y++) {
                    if (quest.progress[y] >= quest.value[y]) {
                        for (let row in info.reward[quest.now]) {
                            if (!reward[row]) reward[row] = info.reward[y][row];
                            else {
                                if(row=="title") reward[row] = reward[row].concat(info.reward[y][row]);
                                else reward[row] += info.reward[y][row];
                            }
                        }
                        this.target.quest[no].now = y + 1;
                    }
                }
            }
            return reward;
        }
        return {};
    }
    static get_quest_reward_all() {
        let quest_list = Info.questList();
        let reward = {};
        for (let q in quest_list) {
            if (this.target.quest[q]) {
                let quest = this.target.quest[q];
                let info = quest_list[q];
                if (quest.now <= quest.progress.length) {
                    for (let y = quest.now; y <= quest.level; y++) {
                        if (quest.progress[y] >= quest.value[y]) {
                            for (let row in info.reward[quest.now]) {
                                if (!reward[row]) reward[row] = info.reward[y][row];
                                else {
                                    if(row=="title") reward[row] = reward[row].concat(info.reward[y][row]);
                                    else reward[row] += info.reward[y][row];
                                } 
                            }
                            this.target.quest[q].now = y + 1;
                        }
                    }
                }
                for (let row in this.target.quest[q].reward) {
                    if (!reward[row]) reward[row] = this.target.quest[q].reward[row];
                    else {
                        if(row=="title") reward[row] = reward[row].concat(this.target.quest[q].reward[row]);
                        else reward[row] += this.target.quest[q].reward[row];
                    }
                }
                this.target.quest[q].reward = {};
            }
        }

        return reward;
    }
    static refresh_skill_slot()
    {
        for (let x = 0; x < 4; x++) {
            let level = Calc.active_slot_level(x);
            if(level <= this.target.level){
                this.skill_button[x].lock.visible=false;
                this.skill_button[x].lock_text.visible=false;
            } else {
                this.skill_button[x].lock.visible=true;
                this.skill_button[x].lock_text.visible=true;
            }
            
        }
    }
    static afk_term()
    {
        
        let now = new Date().realTime();
        let term = now - this.afk_start;
        //console.log(term);
        return term;
        
    }
    static refresh_chat() {
        let cnt = 16;
        let sno = ((network.chat_no + 100) - cnt) % 100;
        if (!this.chat.on) {
            sno = (sno + (cnt - 2)) % 100;
            cnt = 2;
        }

        let content = "";
        for (let x = 0; x < cnt; x++) {
            if (network.chat_list[((sno + x) % 100)]) {
                content += network.chat_list[((sno + x) % 100)].name + " : " + network.chat_list[((sno + x) % 100)].content + "\n";
            }
        }
        this.chat.content.text = content;
    }
    static chat_window() {
        this.chat = {};
        this.chat.on = false;
        this.chat.cont = new WG.Container({
            parent: this.uppertopleftCont,
            x: 0,
            y: 45
        });
        this.chat.bg = new WG.Sprite('pattern1.png', {
            parent: this.chat.cont,
            alpha: 0.6,
            isTiling: true
        });
        this.chat.content = new WG.Text("", {
            parent: this.chat.cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 10,
            y: 3,
            //fill: 0xebe394,
            fontSize: 22,
            fill: 0xffffff,
            alpha: 0.8
        });
        this.chat.down = new WG.Sprite('down_ui.png', {
            x: this.UIScreen.width - 80,
            y: 30,
            parent: this.chat.cont,
            scale: 0.6,
            alpha: 0.6
        });
        this.chat.input = new WG.Input({
            // 기본적으로 Container의 option을 따라감 (x, y, parent 등)
            x: 304 ,
            y: 473.5,
            parent: this.chat.cont,
            // 아래부터는 Input 전용 옵션
            image: 'chat_input.png', // image: 필수 옵션. 백그라운드로 사용할 이미지
            color: 0xffffff // 입력될 텍스트의 색상
        });
        //this.chat.input.visible=false;
        this.chat.input.textObject.fontSize = 26;
        this.chat.input.sprite.alpha = 0.8;
        this.chat.postbutton = this.createBtn({ //
            parent: this.chat.cont,
            sprite: 'normal_button.png',
            x: 664 ,
            y: -100 - this.UIScreen.heightExt,
            textFill: 0xffffff,
            fontSize: 22 * Info.langScale("post"),
            text: Info.lang("post"),
            callback: () => {
                if(this.chat.input.text!="")
                {
                    let msg = this.chat.input.text;
                    if(!gameManager.cheat(msg)){
                        msg = Info.wordchk1(msg);
                        network.chat(msg);
                    }
                    //this.chat.input.focus=false;
                    this.chat.input._dom.value = "";
                    this.chat.input.textObject.text = "";
                    this.chat.input._cursorPosition=0;
                    //this.chat.input._text.text="";
                }
            }
        });
        this.chat.input.y = -100 - this.UIScreen.heightExt;
        //this.chat.postbutton.anchor.x=0;
        let close = () => {
            if (this.chat.on) {
                new WG.Timer({
                    duration: 300,
                    delay: 0,
                    easing: WG.Easing.easeInQuart,
                    onStart: null,
                    onProgress: progress => {
                        this.chat.bg.height = 60+(1-progress)*440;
                        this.chat.input.y = -100 - this.UIScreen.heightExt;
                        this.chat.postbutton.y = -100 - this.UIScreen.heightExt;
                    },
                    onComplete: ()=>{
                        this.chat.on = false;
                        this.refresh_chat();
                    }
                });

                new WG.Action(this.chat.bg, {
                    value: "height",
                    to: 60,
                    duration: 300,
                    easing: WG.Easing.easeInQuart,
                    onComplete: () => {
                        this.chat.on = false;
                        this.refresh_chat();
                        
                        
                    }
                });
                new WG.Action(this.chat.down, {
                    value: "rotation",
                    to: 0,
                    duration: 1000,
                    easing: WG.Easing.easeOutElastic
                });
                return 1;
            }
            else return 0;
        };

        this.chat.bg.callback = () =>{
            if (this.chat.on) {
                close();
            } else {
                new WG.Action(this.chat.bg, {
                    value: "height",
                    to: 500,
                    duration: 300,
                    easing: WG.Easing.easeInQuart,
                    onComplete: () => {
                        this.chat.on = true;
                        this.chat.input.y = 473.5;
                        this.chat.postbutton.y = 473.5;
                        this.refresh_chat();
                    }
                });
                new WG.Action(this.chat.down, {
                    value: "rotation",
                    to: Math.PI,
                    duration: 1000,
                    easing: WG.Easing.easeOutElastic
                });
                backbutton(close);
            }
        }
        this.chat.bg.on('pointerdown', this.chat.bg.callback); //이벤트가 통과하는 것을 막기 위해
        this.chat.content.anchor.x = 0;
        this.chat.content.anchor.y = 0;
        this.chat.bg.anchor.x = 0;
        this.chat.bg.anchor.y = 0;
        this.chat.bg.width = this.UIScreen.width;
        this.chat.bg.height = 60;
    }
    static refresh_pet() {
        if (this.pet) {
            for (let row in this.pet.list) {
                if (this.target.pet_list[row]) {
                    this.pet.list[row].price.visible = false;
                    this.pet.list[row].use.visible = true;
                    if (this.target.pet) {
                        if (this.target.pet.info.no == row)
                            this.pet.list[row].use.text = Info.lang("inuse");
                        else
                            this.pet.list[row].use.text = Info.lang("use");
                    } else
                        this.pet.list[row].use.text = Info.lang("use");
                } else {
                    let info = Info.pet(row);
                    if(!info.open) continue;
                    this.pet.list[row].price.visible = true;
                    this.pet.list[row].use.visible = false;
                    if(this.pet.list[row].ad)
                    {
                        
                        let price_text = "";
                        for (let v in info.price) {
                            if (v == "free")
                                price_text += Info.lang("free");
                            else if (v == "cash")
                                price_text += Info.lang("cash") + " " + Info.product_price(info.price[v]);
                            else if (v == "ad"){
                                price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(info.price[v] - (this.target.wealth.ad["pet"+row]||0));
                            }else
                                price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(info.price[v]);
                            break;
                        }
                        this.pet.list[row].price.text = price_text;
                    }
                }
            }
            
            this.rewrite_UI(["HPMP","status"]);
        }

    }
    static auto_glow_function() {
        if (this.auto_effect.visible) {
            if (this.auto_glow_timer) this.auto_glow_timer.stop();
            this.auto_glow_timer = new WG.Action(this.auto_effect, {
                value: "alpha",
                to: 0,
                duration: 500,
                delay: 0,
                easing: WG.Easing.easeOutCubic,
                onComplete: () => {
                    this.auto_glow_timer = new WG.Action(this.auto_effect, {
                        value: "alpha",
                        to: 0.6,
                        duration: 500,
                        delay: 0,
                        easing: WG.Easing.easeOutCubic,
                        onComplete: () => {
                            this.auto_glow_function();
                        }
                    });
                }
            });
        }
    }
    static glow_function() {
        this.guide.glowTimer = new WG.Action(this.guide.glow, {
            value: "alpha",
            to: 0,
            duration: 500,
            delay: 0,
            easing: WG.Easing.easeOutCubic,
            onComplete: () => {
                this.guide.glowTimer = new WG.Action(this.guide.glow, {
                    value: "alpha",
                    to: 0.6,
                    duration: 500,
                    delay: 0,
                    easing: WG.Easing.easeOutCubic,
                    onComplete: () => {
                        this.glow_function();
                    }
                });
            }
        });

    }
    static guide_on() {
        this.guide.glowTimer.resume();
        this.guide.button.visible=true;
        this.move.info.y = 410;
    }
    static guide_off() {
        this.guide.glowTimer.pause();
        this.guide.button.visible=false;
        this.move.info.y = 315;
    }
    static guide_quest_window() {
        this.guide = {};
        this.guide.no = -1;
        this.guide.cnt=0;
        this.guide.inMini = false;
        if (this.target.guide[0] != -1) {
            this.move.info.y = 515;
            this.guide.button = this.createBtn({ //
                parent: this.uppertoprightCont,
                sprite: 'guide_quest_frame.png',
                scale: 1,
                y: 410,
                x: -150,
                zOrder: -1020,
                callback: () => {
                    if(!this.guide.inMini)
                    {
                        if (this.target.guide[this.guide.no] >= Info.gLim(this.guide.no)) {
                            this.target.guide[this.guide.no] = -1;
                            this.guide_reward(this.guide.no);
                            let guide = Info.guide();
                            if (this.guide.no >= guide.length) {
                                this.target.guide[0] = -1;
                                this.guide_off();
                            }
                            //Data.saveHero(this.target, ["guide"],true);
                        }
                    }
                    else
                        this.guide.inMini = false;
                }
            });
            this.guide.mini = false;
            this.guide.mini_button = this.createBtn({ //
                parent: this.guide.button,
                sprite: 'minus_button.png',
                scale: 0.8,
                y: -80,
                x: 120,
                callback: () => {
                        this.guide.inMini = true;
                        if(this.guide.mini)
                        {
                            this.guide.button.sprite.y=0;
                            this.guide.glow.y=0;
                            this.guide.button.sprite.texture = 'guide_quest_frame.png';
                            this.guide.mini_button.sprite.texture = 'minus_button.png';
                            this.guide.glow.texture = 'guide_glow.png';
                            this.guide.mini = false;
                            this.guide.quest.visible=true;
                            this.guide.prog.visible=true;
                            this.guide.reward.visible=true;
                        }
                        else
                        {
                            this.guide.button.sprite.y=-80;
                            this.guide.glow.y=-80;
                            this.guide.button.sprite.texture = 'guide_quest_frame_mini.png';
                            this.guide.mini_button.sprite.texture = 'plus_button.png';
                            this.guide.glow.texture = 'guide_glow_mini.png';
                            this.guide.mini = true;
                            this.guide.quest.visible=false;
                            this.guide.prog.visible=false;
                            this.guide.reward.visible=false;
                        }
                }
            });


            this.add_movable(this.guide.button);
            this.guide.glow = new WG.Sprite('guide_glow.png', {
                parent: this.guide.button,
                alpha: 0.6
            });
            this.guide.title = new WG.Text("quest", {
                parent: this.guide.button,
                fontFamily: 'NotoSansKR-Regular',
                x: -130,
                y: -90,
                align: "left",
                fontSize: 19,
                fill: 0xaaaaaa
            });
            this.guide.title.anchor.x = 0;
            this.guide.title.anchor.y = 0;
            this.guide.quest = new WG.Text("quest", {
                parent: this.guide.button,
                fontFamily: 'NotoSansKR-Regular',
                x: -130,
                y: -60,
                align: "left",
                fontSize: 22,
                fill: 0xffffff,
                multiStyle:{
                    yellow: {
                        fill: 0xeaca78
                    },
                    grade1 :{ fill: Info.cGrade(1)},
                    grade2 :{ fill: Info.cGrade(2)},
                    grade3 :{ fill: Info.cGrade(3)},
                    grade4 :{ fill: Info.cGrade(4)},
                    grade5 :{ fill: Info.cGrade(5)},
                    grade6 :{ fill: Info.cGrade(6)}
                }
            });
            this.guide.quest.anchor.x = 0;
            this.guide.quest.anchor.y = 0;
            this.guide.prog = new WG.Text("prog", {
                parent: this.guide.button,
                fontFamily: 'NotoSansKR-Regular',
                x: -130,
                y: 90,
                align: "left",
                fontSize: 22,
                fill: 0xffffff
            });
            this.guide.prog.anchor.x = 0;
            this.guide.prog.anchor.y = 1;
            this.guide.reward = new WG.Text(Info.vText(Info.lang("guide9_reward")), {
                parent: this.guide.button,
                fontFamily: 'NotoSansKR-Regular',
                x: 130,
                y: 90,
                align: "right",
                fontSize: 18,
                fill: 0xaaaaaa
            });
            this.glow_function();
            this.guide.glow.visible = false;
            this.guide.reward.anchor.x = 1;
            this.guide.reward.anchor.y = 1;
            this.guide.button.sprite.alpha = 1;
        }

    }
    static pass_window() {
        
        this.target.reset_daily_pass();
        let tapList = ['daily_pass', 'growth_pass_01', 'growth_pass_02', 'growth_pass_03'];//,'event_pass'];
        let productList = {
            daily_pass : 'com.daerisoft.jcrpg.pass1', 
            growth_pass_01 : 'com.daerisoft.jcrpg.pass2.1', 
            growth_pass_02 : 'com.daerisoft.jcrpg.pass2.2', 
            growth_pass_03 : 'com.daerisoft.jcrpg.pass2.3'
        };
        let tapButton = [];
        this.pass = {};
        this.pass.switch = 0;
        this.pass.icon = this.createBtn({ //
            parent: this.topleftCont,
            sprite: 'icon_pass.png',
            scale: 0.3,
            y: 342,
            x: 110,
            zOrder: -1020,
            callback: () => {
                
                this.click_sub_menu("pass",()=>{
                    this.pass.listCont.destroy();
                    for (let y = 0; y < tapList.length; y++) {
                        tapButton[y].sprite.texture = 'normal_button.png';
                    }
                    tapButton[0].sprite.texture = 'positive_button.png';
                    tapFunction(tapList[0]);
                });
                //tapFunction('daily_pass');
            }
        });
        this.pass.text = new WG.Text(Info.lang("mission_pass"), {
            parent: this.pass.icon,
            fontFamily: 'NotoSansKR-Regular',
            y: 20,
            //fill: 0xebe394,
            fontSize: 16 * Info.langScale("mission_pass"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        this.pass.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.pass.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.pass.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.pass.cont,
            isTiling: true
        });

        this.pass.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.pass.cont,
            x: 0,
            y: 0,
            alpha: 1,
            zOrder: -1
        });
        this.pass.tap_bg.anchor.x = 0;
        this.pass.tap_bg.anchor.y = 0;
        this.pass.tap_bg.width = this.UIScreen.w;
        this.pass.tap_bg.height = 295;

        let giveReward = (tap, row, pass_list, pre = 'fre') => {
            //let pass_list = Info.pass_list(tap);
            let reward = pass_list[row][pre] || [];
            for (let x = 0; x < reward.length; x++) {
                if (reward[x][0] == "item") {
                    gameManager.player_get_item(reward[x][1], reward[x][2],1,0)
                    gameUI.refresh_inventory(false,false,false,false);
                    //Data.saveHero(this.target,['inventory'],true);
                } else {
                    switch (reward[x][0]) {
                        case 'lgem':
                        case 'ugem':
                            this.target.get_wealth(reward[x][0], [reward[x][1], reward[x][2]],false);
                            break;
                        case 'title':
                            this.target.add_title(reward[x][2],false);
                            break;
                        default:
                            this.target.get_wealth(reward[x][0], reward[x][2],false);
                            break;
                    }
                    if(reward[x][0]!="title")
                    {
                        this.alert(1, Info.vText(Info.lang("get_" + reward[x][0]), {
                            grade: reward[x][1],
                            count: reward[x][2]
                        }));
                        //Data.saveHero(this.target,['wealth'],true);
                    }
                    else{
                        //Data.saveHero(this.target,['title'],true);
                    }
                    
                }
            }
            //Data.saveHero(this.target,['pass'],true);
        }

        let conditionCheck = (tap, row) => {
            switch (tap) {
                case 'growth_pass_01':case 'growth_pass_02':case 'growth_pass_03':case 'growth_pass_04':
                    if (this.target.level >= row)
                        return true;
                    else
                        return false;
                case 'daily_pass':
                    if (this.target.pass.daily.daily_pass >= row)
                        return true;
                    else
                        return false;
                case 'event_pass':
                    if (this.target.wealth.relic >= row)
                        return true;
                    else
                        return false;
            }
        }

        let getProg = (tap) => {
            switch (tap) {
                case 'growth_pass_01':case 'growth_pass_02':case 'growth_pass_03':case 'growth_pass_04':
                    return this.target.level;
                case 'daily_pass':
                    return this.target.pass.daily.daily_pass;
                case 'event_pass':
                    return this.target.wealth.relic||0;
            }
        }

        let getRemainHeight = (tap, now, next) => {
            now = parseInt(now);
            if(next==0) return 0;
            let max = next - now;
            let rate = 0;
            switch (tap) {
                case 'growth_pass_01':case 'growth_pass_02':case 'growth_pass_03':case 'growth_pass_04':
                    rate = (this.target.level - now) / max;
                    break;
                case 'daily_pass':
                    rate = (this.target.pass.daily.daily_pass - now) / max;
                    break;
            }
            //console.log(this.target.level,now,next);
            //console.log(rate);
            return rate;
        }


        let tapFunction = (tap, scroll_y = 0) => {
            if (this.pass.listCont) {
                this.pass.listCont.destroy();
            }
            //if(this.target.pass.daily.day<)
            this.target.reset_daily_pass();
            
            this.pass.listCont = new WG.Container({ //  
                parent: this.pass.cont,
                x: this.UIScreen.widthExt/2,
                y: scroll_y
            });
            this.pass.listBg = new WG.Sprite('pattern1.png', {
                parent: this.pass.listCont,
                isTiling: true
                //scale:screeSize/90*(1/WG.Screen.ratio)
            });

            if(tap=="daily_pass"){
                //console.log(tap);
                this.target.reset_daily_shop();
                if(this.target.daily_shop.term[productList[tap]]) {
                    new WG.Text(Info.vText(Info.lang("remain_nday"),{n:this.target.daily_shop.term[productList[tap]]}), {
                        parent: this.pass.listCont,
                        fontFamily: 'NotoSansKR-Regular',
                        x: this.UIScreen.width*0.98,
                        y: 340,
                        fontSize: 24,
                        strokeThickness: 3,
                        fill: 0xffffff,
                        stroke: 0x000000,
                        align: "right"
                    }).anchor.x=1;
                }else
                {
                    if(this.target.pass.buy.daily_pass){
                        this.target.pass.buy.daily_pass=false;
                        //Data.saveHero(this.target,["pass"],true);
                    }
                }
            }

            
            let pass_list = Info.pass_list(tap);

            let product_name = tap;
            let pass_name = tap;

            //if(tap=="daily_pass") product_name = "ad_free";
            if(tap=="growth_pass")
            {
                if(!this.target.pass.growth) this.target.pass.growth=0;
                let now_list = pass_list[this.target.pass.growth];

                if(now_list)
                {
                    
                    product_name = tap+(this.target.pass.growth+1);
                    pass_name = tap+(this.target.pass.growth+1);

                    if(Object.keys(this.target.pass.growth_pass.fre).length==Object.keys(now_list).length)
                    {
                        
                        if(Object.keys(this.target.pass.growth_pass.pre).length==Object.keys(now_list).length||!this.target.pass.buy[tap+(this.target.pass.growth+1)])
                        {
                            this.target.pass.growth++;
                            product_name = tap+(this.target.pass.growth+1);
                            pass_name = tap+(this.target.pass.growth+1);
                            pass_list = pass_list[this.target.pass.growth];
                            this.target.pass.growth_pass.fre = {};
                            this.target.pass.growth_pass.pre = {};
                        }
                        else pass_list = now_list;
                    }
                    else pass_list = now_list;
                }
                else pass_list = now_list;
            }
            if(tap=="event_pass")
            {
                if(!this.target.pass.event) 
                {
                    this.target.pass.event = {
                        day:Calc.dayStamp(),
                        no:0
                    };
                    //Data.saveHero(this.target,["pass"],true);
                }
                let birth_day = this.target.pass.event.day;
                let now_day = Calc.dayStamp();
                let day = now_day - birth_day;

                if(day>15)
                {
                    this.target.pass.event.no++;
                    if(!pass_list[(this.target.pass.event.no)]) this.target.pass.event.no = 0;
                    this.target.pass.event.day = Calc.dayStamp();
                    this.target.pass[tap] = {fre:{},pre:{}};
                    this.target.wealth.relic=0;
                    //Data.saveHero(this.target,["pass","wealth"],true);
                }

                pass_name = tap+(this.target.pass.event.no+1);
                product_name = tap+(this.target.pass.event.no+1);
                pass_list = pass_list[(this.target.pass.event.no)];

                if(!this.target.pass[tap])
                {
                    this.target.pass[tap] = {fre:{},pre:{}};
                    //Data.saveHero(this.target,["pass"],true);
                }

            }

            if(!pass_list)
            {
                let object = new WG.Text(Info.lang("prepare"), {
                    parent: this.pass.listCont,
                    fontFamily: 'NotoSansKR-Regular',
                    x: this.UIScreen.width/2,
                    y: 400,
                    fontSize: 30,
                    strokeThickness: 3,
                    fill: 0xeaca78,
                    stroke: 0x2c1408,
                    align: "left"
                });
            }
            else
            {
                let now = 0;
                let next = 0;
                let push = 0;
                let price = 0;
                
                
                
                
                let make_purchase = (type,product)=>{
                    let button_img = "event_pass1.png";
                    
                    let purchase_button = this.createBtn({ //
                        parent: this.pass.listCont,
                        sprite: button_img,
                        scale: 1,
                        x: this.UIScreen.width * 0.5,
                        y: 400,
                        callback: () => {
                            // if(product=="ad_free")
                            // {
                            //     Data.buy("ad_free",true,()=>{
                            //         tapFunction(type);
                            //         //Data.saveHero(this.target, ["pass"]);
                            //     });
                            // }
                            // else
                            // {
                                let shop = Info.product(productList[product]);
                                this.do_buy(shop,()=>{
                                    tapFunction(type);
                                })
                                // Data.buy(product,true,()=>{
                                //     this.target.pass.buy[product]=true;
                                //     tapFunction(type);
                                //     //Data.saveHero(this.target, ["pass"]);
                                // });
                            //}
                        }
                    });
                    purchase_button.sprite.width=700;
                    purchase_button.sprite.height=196;
                    if(type=="daily_pass")
                    {
                        purchase_button.sprite.texture = "daily_pass.png";
                        //price = Info.product_price()
                    }
                    else if(type=="growth_pass")
                    {
                        purchase_button.sprite.texture = "growth_pass.png";
                        //price = "cash_11";
                    }
                    else if(type=="event_pass")
                    {
                        purchase_button.sprite.texture = product_name+".png";
                    }
                    else
                    {
                        purchase_button.sprite.texture = "growth_pass.png";
                    }

                    let pid = Info.get_pid_for_pass(product_name);
                    if(pid) price = Info.product_price(pid);


                    new WG.Sprite('back_gradation.png', {
                        parent: purchase_button
                    });
                    new WG.Sprite('frame.png', {
                        parent: purchase_button
                    });
                    new WG.Text(Info.lang(product_name), {
                        parent: purchase_button,
                        fontFamily: 'NotoSansKR-Regular',
                        y: -60,
                        x: -300,
                        fontSize: 28,
                        fontWeight: 'bold',
                        fill: 0xeaca78,
                        stroke: 0x2c1408,
                        strokeThickness: 4
                    }).anchor.x=0;

                    let explain = new WG.Text(Info.lang(product_name+"_explain"), {
                        parent: purchase_button,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 20,
                        x: -310,
                        fontSize: 24,
                        fontWeight: 'bold',
                        fill: 0xffffff,
                        alpha:0.8
                    });
                    explain.anchor.x=0;
                    // new WG.Sprite('positive_button.png', {
                    //     parent: purchase_button,
                    //     y: 35,
                    //     x: 250
                    // });
                    new WG.Text(Info.lang("do_buy"), {
                        parent: purchase_button,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 10,
                        x: 260,
                        fontSize: 26,
                        fill: 0xffffff,
                    });
                    new WG.Text(Info.iap("cash_symbol") + " " + Calc.NumberFormat(price), {
                        parent: purchase_button,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 50,
                        x: 260,
                        fontSize: 28,
                        fontWeight: 'bold',
                        fill: 0xffffff,
                    });
                    push=200;
                };

                // if(tap=="daily_pass")
                // {
                //     if(!Data.user.ad_free) make_purchase(tap,product_name);
                // }
                if(!this.target.pass.buy[product_name])
                {
                    make_purchase(tap,product_name);
                }

                let gage_bg = new WG.Sprite('pattern2.png', {
                    parent: this.pass.listCont,
                    x: this.UIScreen.width / 2,
                    y: 298 + push,
                    tint: 0xaaaaaa,
                    alpha: 0.8,
                    isTiling: true
                    //scale:screeSize/90*(1/WG.Screen.ratio)
                });
                gage_bg.anchor.y = 0;
                gage_bg.width = 10;

                this.pass.gage = new WG.Sprite('33cccc.png', {
                    parent: this.pass.listCont,
                    x: this.UIScreen.width / 2,
                    y: 298 + push,
                    isTiling: true
                    //scale:screeSize/90*(1/WG.Screen.ratio)
                });
                this.pass.gage.anchor.y = 0;
                this.pass.gage.width = 10;

                new WG.Text(Info.lang("goal_" + tap)+" : "+getProg(tap), {
                    parent: this.pass.listCont,
                    fontFamily: 'NotoSansKR-Regular',
                    y: 333 + push,
                    x: this.UIScreen.width / 2,
                    //fill: 0xebe394,
                    fontSize: 24,
                    fontWeight: 'bold',
                    fill: 0xeaca78,
                    stroke: 0x2c1408,
                    strokeThickness: 4
                });

                if(tap=="event_pass")
                {
                    let birth_day = this.target.pass.event.day;
                    let now_day = Calc.dayStamp();
                    let day = now_day - birth_day;
                    let remain = new WG.Text(Info.vText(Info.lang("remain_to_end_day"),{day:15-day}), {
                        parent: this.pass.listCont,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 333 + push,
                        x: this.UIScreen.width -30,
                        //fill: 0xebe394,
                        fontSize: 24,
                        fontWeight: 'bold',
                        align:"right",
                        fill: 0xffffff,
                        stroke: 0x2c1408,
                        strokeThickness: 4
                    });
                    remain.anchor.x=1;
                }

                
                

                
                let cnt = 1;
                let prog = 0;
                for (let row in pass_list) {
                    let sp = '300100normal_button.png';
                    let on=false;
                    let active = 0xffffff;

                    if (conditionCheck(tap, row)) {
                        sp = '300100positive_button.png';
                        on = true;
                        prog++;
                        now = row;
                    } else {
                        if (next == 0) next = row;
                    }

                    //pass_list[row]
                    // let fre_cover = new WG.Sprite('pattern1.png', {
                    //     parent: this.pass.listCont,
                    //     x: this.UIScreen.width * 0.23,
                    //     y: 300 + 120 * cnt,
                    //     zOrder: -999,
                    //     isTiling: true
                    //     //scale:screeSize/90*(1/WG.Screen.ratio)
                    // });
                    // fre_cover.width = 300;
                    // fre_cover.height = 100;
                    // fre_cover.visible = false;

                    let fre_button = this.createBtn({ //
                        parent: this.pass.listCont,
                        sprite: sp,
                        scale: 1,
                        tint: active,
                        x: this.UIScreen.width * 0.23,
                        y: 298 + 120 * cnt + push,
                        callback: () => {
                            this.target.reset_daily_pass();
                            if (this.target.pass[tap]['fre'][row]) { //이미 받았는지 확인
                                return;
                            }
                            if (conditionCheck(tap, row)) {
                                giveReward(tap, row,pass_list, 'fre');
                                this.target.pass[tap]['fre'][row] = 1;
                                //Data.saveHero(this.target, ["pass"],true);
                                fre_button.visible = false;
                            }
                            else
                            {
                                this.alert(1, "didntgetgoal",{deny:true});
                            }
                            //tapFunction(tap,this.pass.listCont.y);
                        }
                    });
                    
                    //console.log(product_name);
                    if (this.target.pass[tap]['fre'][row])
                        fre_button.visible = false;
                    


                    if (!this.target.pass.buy[product_name]) {
                        sp = '300100negative_button.png';
                    }

                    for (let x = 0; x < pass_list[row].fre.length; x++) {
                        // let fre_reward = this.reward_portrait(this.pass.listCont,pass_list[row].fre[x],1);
                        // fre_reward.x = this.UIScreen.width*0.23 - ((pass_list[row].fre.length-1)*100/2) + (x*100);
                        // fre_reward.y = 300 + 120 * cnt;

                        let fre_reward = this.reward_portrait(fre_button, pass_list[row].fre[x], 1);
                        fre_reward.x = (x * 100) - ((pass_list[row].fre.length - 1) * 100 / 2);
                        fre_reward.tint = active;
                        fre_reward.defaultTint = active;
                    }


                    active = 0xffffff;


                    let pre_button = this.createBtn({ //
                        parent: this.pass.listCont,
                        sprite: sp,
                        scale: 1,
                        tint: active,
                        x: this.UIScreen.width * 0.77,
                        y: 298 + 120 * cnt + push,
                        callback: () => {
                            let confirm = false;
                            this.target.reset_daily_pass();
                            
                            if (conditionCheck(tap, row)) {
                                confirm = true;
                            }
                            else
                            {
                                this.alert(1, "didntgetgoal",{deny:true});
                                confirm = false;
                            }

                            //if(tap!="daily_pass"){
                                if (!this.target.pass.buy[product_name]) {
                                    this.alert(1, "buy_" + product_name,{deny:true});
                                    confirm = false;
                                }
                            //}
                            
                            if (this.target.pass[tap]['pre'][row]) { //이미 받았는지 확인
                                confirm = false;
                            }

                            if(confirm)
                            {
                                // if(tap=="daily_pass"){
                                //     Data.rewardedAd(() => {
                                //         Data.loadrewarded();
                                //         soundManager.mute(false);
                                //         giveReward(tap, row,pass_list, 'pre');
                                //         this.target.pass[tap]['pre'][row] = 1;
                                //         //Data.saveHero(this.target, ["pass"]);
                                //         pre_button.visible = false;
                                //     });
                                // }
                                // else
                                // {
                                    giveReward(tap, row,pass_list, 'pre');
                                    this.target.pass[tap]['pre'][row] = 1;
                                    //Data.saveHero(this.target, ["pass"]);
                                    pre_button.visible = false;
                                //}


                                
                            }
                            //tapFunction(tap,this.pass.listCont.y);
                        }
                    });
                    if (this.target.pass[tap]['pre'][row])
                        pre_button.visible = false;
                    for (let x = 0; x < pass_list[row].pre.length; x++) {
                        // let pre_reward = this.reward_portrait(this.pass.listCont,pass_list[row].pre[x],1);
                        // pre_reward.x = this.UIScreen.width*0.77 - ((pass_list[row].pre.length-1)*100/2) + (x*100);
                        // pre_reward.y = 300 + 120 * cnt;

                        let pre_reward = this.reward_portrait(pre_button, pass_list[row].pre[x], 1);
                        pre_reward.x = (x * 100) - ((pass_list[row].pre.length - 1) * 100 / 2);
                        pre_reward.tint = active;
                        pre_reward.defaultTint = active;

                        // if(tap=="daily_pass")
                        // {
                        //     let ad_icon = new WG.Sprite('ad_icon.png', {
                        //         parent: pre_button,
                        //         x: -125,
                        //         y: -30
                        //     });
                        // }
                        
                    }

                    let idx = new WG.Text(row, {
                        parent: this.pass.listCont,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 298 + 120 * cnt++ + push,
                        x: this.UIScreen.width / 2,
                        //fill: 0xebe394,
                        fontSize: 24,
                        fontWeight: 'bold',
                        fill: 0xffffff,
                        alpha:0.8
                    });
                    if(on)
                    {
                        idx.fill = 0xeaca78;
                        idx.stroke = 0x2c1408;
                        idx.strokeThickness = 4;
                    }
                }
                this.pass.listBg.width = this.UIScreen.w;
                this.pass.listBg.height = this.pass.listCont.height;
                this.pass.listBg.anchor.x = 0;
                this.pass.listBg.anchor.y = 0;


                this.pass.gage.height = prog * 120 + getRemainHeight(tap, now, next) * 120;
                gage_bg.height = (cnt - 1) * 120;

                this.add_scrolling(this.pass.listCont, 'vertical', {
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0
                }, 1, false);
                this.pass.listCont.y = scroll_y;
                this.pass.listCont.move_pos.y = this.pass.listCont.y;
                this.pass.listCont.scrollMoveY = 0;
                //gameUI.child_ref(this.pass.listCont,new Date().getTime());

            }
        };


        for (let x = 0; x < tapList.length; x++) {
            let sp = 'normal_button.png';
            if (tapList[x] == 'daily_pass') sp = 'positive_button.png';
            tapButton.push(this.createBtn({
                parent: this.pass.cont,
                name: tapList[x],
                text: Info.lang(tapList[x]),
                x: x * 100 + 50,
                y: 265,
                scale: 0.8,
                fontSize: 18 * Info.langScale(tapList[x]),
                fontWeight:'bold',
                sprite: sp,
                textFill: 0xffffff,
                zOrder: -10,
                toggle: false,
                callback: () => {
                    this.pass.listCont.destroy();
                    for (let y = 0; y < tapList.length; y++) {
                        tapButton[y].sprite.texture = 'normal_button.png';
                    }
                    tapButton[x].sprite.texture = 'positive_button.png';
                    tapFunction(tapList[x]);
                }
            }));
            //this.bottomWindow[menu].purchaseTap[tapList[x]].zOrder=-2;
        }

        tapFunction('daily_pass');

        this.pass.back = this.createBtn({ //
            parent: this.pass.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            x: this.UIScreen.w - 80,
            zOrder: -10,
            callback: () => {
                this.off_sub_menu('pass');
            }
        });





        this.pass.windowbg.width = this.UIScreen.w;
        this.pass.windowbg.height = this.UIScreen.h;
        this.pass.windowbg.anchor.x = 0;
        this.pass.windowbg.anchor.y = 0;
        this.pass.cont.visible = false;

        //this.refresh_pet();
    }
    static oblation_window(){
        this.oblation = {};
        this.oblation.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.oblation.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.oblation.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.oblation.cont,
            isTiling: true
        });

        

        this.oblation.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.oblation.cont,
            x: 0,
            y: 0,
            alpha: 1,
            zOrder: -1
        });
        this.oblation.tap_bg.anchor.x = 0;
        this.oblation.tap_bg.anchor.y = 0;
        this.oblation.tap_bg.width = this.UIScreen.w;
        this.oblation.tap_bg.height = 245;

        let close = ()=>{
            new WG.Action(this.oblation.cont, {
                value: "x",
                to: 0 - this.UIScreen.w, 
                duration: 250,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {
                    this.oblation.cont.visible = false;

                }
            });
        };

        this.oblation.open = () => {
            //this.oblation.create_list();
            this.oblation.cont.visible = true;
            new WG.Action(this.oblation.cont, {
                value: "x",
                to: 0,
                duration: 250,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {}
            });
        }
        

        this.oblation.back = this.createBtn({ //
            parent: this.oblation.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            x: this.UIScreen.w - 80,
            zOrder: -10,
            callback: () => {
                close();
            }
        });

        this.oblation.create_list = ()=>{
            

            
        }

        this.oblation.listCont = new WG.Container({ //  
            parent: this.oblation.cont,
            x:0,
            y:0
        });
        this.oblation.listBg = new WG.Sprite('pattern1.png', {
            parent: this.oblation.listCont,
            isTiling:true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });
        this.oblation.listBg.anchor.x=0;
        this.oblation.listBg.anchor.y=0;

        new WG.Sprite('nation_1.png', {
            parent: this.oblation.listCont,
            x: this.UIScreen.w/2,
            y:330,
            alpha:0.8
        });
        new WG.Text(Info.lang("oblation_explain"), {
            parent: this.oblation.listCont,
            x: this.UIScreen.w/2,
            y:350,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 24 * Info.langScale("oblation_explain"),
            fill: 0xffffff,
            align:"center",
            stroke: 0x000000,
            strokeThickness: 3
        });

        let stat_list = ['str','hea','int','dex','wil','luc'];
        let effect_list = ['skill_69','skill_112','skill_108','skill_113','skill_125','skill_132'];
        let effect_y = [60,50,60,50,60,60];
        this.oblation.btn = [];
        for(let x=0;x<6;x++)
        {
            let cont = new WG.Container({ //  
                parent: this.oblation.listCont,
                y: x*140 + 480,
                x: this.UIScreen.w/2
            });
            let face = new WG.Sprite('obl_face_'+(x+1)+'.png', {
                parent: cont,
                x:-230
            });
            let back = new WG.Sprite('list_background.png', {
                parent: cont
            });

            let bar_bg = new WG.Sprite('hero_hp_bar_bg_.png', {
                parent: cont,
                x:-150,
                y:20
            });
            bar_bg.anchor.x=0;
            let bar = new WG.Sprite('just_bar_.png', {
                parent: cont,
                x:-147,
                y:20,
                tint:0xcb4dff
            });
            bar.anchor.x=0;
            bar.width = 274 * (this.target.stat.obl[stat_list[x]] - Math.floor(this.target.stat.obl[stat_list[x]]));

            let rate = new WG.Text(Math.round((this.target.stat.obl[stat_list[x]] - Math.floor(this.target.stat.obl[stat_list[x]]))*100)+"/100", {
                parent: cont,
                x:-10,
                y:20,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 24 * Info.langScale(stat_list[x]),
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3
            });

            

            let stat = new WG.Text(Info.lang(stat_list[x])+" : +"+Math.floor(this.target.stat.obl[stat_list[x]])+"%\n"+Info.lang("now_"+stat_list[x])+" : "+this.target.get_variable(stat_list[x]), {
                parent: cont,
                x: 135,
                y:-25,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 20 * Info.langScale(stat_list[x]),
                align:"right",
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3
            });
            stat.anchor.x=1;

            let title = new WG.Text(Info.lang("obl_name_"+(x+1)), {
                parent: cont,
                x:-150,
                y:-25,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 30 * Info.langScale("obl_name_"+(x+1)),
                fontWeight: 'bold',
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 3
            });
            title.anchor.x=0;

            this.oblation.btn[x] = this.createBtn({ //
                parent: cont,
                sprite: 'positive_shop_button.png',
                scale: 1,
                y: 10,
                x: 230,
                callback: () => {
                    
                    let price = Math.round(this.target.stat.obl[stat_list[x]]*10000+100);
                    if(this.target.wealth.gold >= price)
                    {
                        this.target.stat.obl[stat_list[x]] += 0.01;
                        this.target.stat.obl[stat_list[x]] = Math.round(this.target.stat.obl[stat_list[x]]*100)/100;
                        
                        bar.width = 274 * (this.target.stat.obl[stat_list[x]] - Math.floor(this.target.stat.obl[stat_list[x]]));
                        this.oblation.btn[x].text.text = Calc.NumberFormat(Math.round(this.target.stat.obl[stat_list[x]]*10000+100));
                        rate.text = Math.round((this.target.stat.obl[stat_list[x]] - Math.floor(this.target.stat.obl[stat_list[x]]))*100)+"/100";
                        if(Math.round(this.target.stat.obl[stat_list[x]]*10000+100)>1000000)
                        {
                            
                            if(this.oblation.btn[x].text.fontSize!=18)
                                this.oblation.btn[x].text.fontSize=18;
                        }
                        if(Number.isInteger(this.target.stat.obl[stat_list[x]]))
                        {
                            //(name,cont,scale=1,anchory=1,loop=false,sound=true,flip=1,opt={}
                            this.target.variable_stat();
                            stat.text = Info.lang(stat_list[x])+" : +"+Math.floor(this.target.stat.obl[stat_list[x]])+"%\n"+Info.lang("now_"+stat_list[x])+" : "+this.target.get_variable(stat_list[x]);
                            effectManager.playEffect(effect_list[x],cont,2,1,false,true,1,{x:-250,y:effect_y[x]});
                            actionManager.emphasis(cont);
                        }
                        this.target.get_wealth("gold", -price);
                    }
                    else
                    {
                        soundManager.playSound("deny");
                    }
                },
                after_callback: () => {
                    //Data.saveHero(this.target,['stat'],true); 
                    this.rewrite_UI(["HPMP", "status"]);
                }
            });
            this.oblation.btn[x].stat = stat;
            this.oblation.btn[x].face = face;
            new WG.Sprite('gold_icon.png', {
                parent: this.oblation.btn[x],
                x:-40
            });
            this.oblation.btn[x].text = new WG.Text(Calc.NumberFormat(Math.round(this.target.stat.obl[stat_list[x]]*10000+100)), {
                parent: this.oblation.btn[x],
                fontFamily: 'NotoSansKR-Regular',
                x:-20,
                fontSize: 22,
                fontWeight: 'bold',
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3
            });
            this.oblation.btn[x].text.anchor.x=0;
            if(Math.round(this.target.stat.obl[stat_list[x]]*10000+100)>1000000)
            {
                if(this.oblation.btn[x].text.fontSize!=18)
                    this.oblation.btn[x].text.fontSize=18;
            }
        }
        

        this.add_scrolling(this.oblation.listCont);
        this.oblation.listBg.width=this.UIScreen.w;
        this.oblation.listBg.height=this.oblation.listCont.height;
        



        this.oblation.windowbg.width = this.UIScreen.w;
        this.oblation.windowbg.height = this.UIScreen.h;
        this.oblation.windowbg.anchor.x = 0;
        this.oblation.windowbg.anchor.y = 0;
        this.oblation.cont.visible = false;
    }
    static title_window(){
        this.title = {};
        this.title.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.title.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.title.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.title.cont,
            isTiling: true
        });

        

        this.title.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.title.cont,
            x: 0,
            y: 0,
            alpha: 1,
            zOrder: -1
        });
        this.title.tap_bg.anchor.x = 0;
        this.title.tap_bg.anchor.y = 0;
        this.title.tap_bg.width = this.UIScreen.w;
        this.title.tap_bg.height = 245;

        // let close = ()=>{
        //     new WG.Action(this.title.cont, {
        //         value: "x",
        //         to: 0 - this.UIScreen.w, 
        //         duration: 250,
        //         delay: 0,
        //         easing: WG.Easing.easeOutExpo,
        //         onComplete: () => {
        //             this.title.cont.visible = false;

        //         }
        //     });
        // };

        this.title.back = this.createBtn({ //
            parent: this.title.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            x: this.UIScreen.w - 80,
            zOrder: -10,
            callback: () => {
                //close();
                this.off_sub_menu("title")
            }
        });

        this.title.create_list = ()=>{
            if(this.title.listCont)
                this.title.listCont.destroy();

            this.title.listCont = new WG.Container({ //  
                parent: this.title.cont,
                x:0,
                y:0
            });
            this.title.listBg = new WG.Sprite('pattern1.png', {
                parent: this.title.listCont,
                isTiling:true
                //scale:screeSize/90*(1/WG.Screen.ratio)
            });
            this.title.listBg.anchor.x=0;
            this.title.listBg.anchor.y=0;

            let title_list = Info.title_list();

            let x=0;
            let create_title_content = (cont,title_info)=>{
                let title = new WG.Text(Info.lang(title_info.name), {
                    parent: cont,
                    x:0,
                    y:-25,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 30,
                    fontWeight: 'bold',
                    fill: title_info.color,
                    stroke: title_info.stroke,
                    strokeThickness: 3
                });

                if(title_info.gain)
                {
                    let gain = new WG.Text(Info.lang("gain")+" : "+Info.lang(title_info.gain), {
                        parent: cont,
                        x:310,
                        y:-30,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 18,
                        fontWeight: 'bold',
                        alpha:0.8,
                        fill:0xffffff,
                        align:"right"
                    });
                    gain.anchor.x=1;
                }

                let explain = "";
                let cnt=0;
                for(let stat in title_info.stat)
                {
                    if(cnt%3==0&&cnt) explain += "\n";
                    cnt++;
                    explain += Info.lang(stat)+" + "+Calc.stat_write(stat,title_info.stat[stat])+" ";
                }
                cnt=0;
                for(let stat in title_info._stat)
                {
                    if(cnt%3==0&&cnt) explain += "\n";
                    cnt++;
                    explain += Info.lang(stat)+" "+Info.lang('plus')+" "+Math.floor(title_info._stat[stat]*100)+"% ";
                }
                let buff_on_use = new WG.Text("["+Info.lang("buff_on_use")+"]", {
                    parent: cont,
                    x:-310,
                    y:-10,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 18,
                    fontWeight: 'bold',
                    alpha:0.8,
                    fill:0xaaaaaa,
                    align:"right"
                });
                buff_on_use.anchor.x=0;

                let stat_color = 0xaaaaaa;
                if(this.target.title['inuse']==title_info.no)
                    stat_color=0xffffff;
                let stat = new WG.Text(explain, {
                    parent: cont,
                    x:-315,
                    y:0,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 20,
                    fontWeight: 'bold',
                    align:"left",
                    alpha:0.8,
                    fill: stat_color
                });
                stat.anchor.x=0;
                stat.anchor.y=0;

                //보유효과
                if(title_info.always)
                {
                    let buffwhenyouhave = new WG.Text("["+Info.lang("buffwhenyouhave")+"]", {
                        parent: cont,
                        x:310,
                        y:-10,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 18,
                        fontWeight: 'bold',
                        alpha:0.8,
                        fill:0xaaaaaa,
                        align:"right"
                    });
                    buffwhenyouhave.anchor.x=1;

                    let aExplain = "";
                    let aCnt=0;
                    for(let stat in title_info.always.stat)
                    {
                        if(aCnt%3==0&&aCnt) aExplain += "\n";
                        aCnt++;
                        aExplain += Info.lang(stat)+" + "+Calc.stat_write(stat,title_info.always.stat[stat])+" ";
                    }
                    aCnt=0;
                    for(let stat in title_info.always._stat)
                    {
                        if(aCnt%3==0&&aCnt) aExplain += "\n";
                        aCnt++;
                        aExplain += Info.lang(stat)+" "+Info.lang('plus')+" "+Math.floor(title_info.always._stat[stat]*100)+"% ";
                    }

                    let aStat = new WG.Text(aExplain, {
                        parent: cont,
                        x:315,
                        y:0,
                        fontFamily: 'NotoSansKR-Regular',
                        fontSize: 20,
                        fontWeight: 'bold',
                        align:"right",
                        alpha:0.8,
                        fill: 0xffffff
                    });
                    aStat.anchor.x=1;
                    aStat.anchor.y=0;
                }
                
            }
            for(let row in this.target.title)
            {
                if(row=="inuse") continue;
                if(!title_list[row]) continue;
                let cont = this.createBtn({ //
                    parent: this.title.listCont,
                    sprite: 'list_background.png',
                    scale: 1,
                    y: x*135 + 330,
                    x: this.UIScreen.w/2,
                    zOrder: -10,
                    callback: () => {
                        this.alert(1,"titlechange");
                        soundManager.playSound("equip");
                        this.target.set_title(row);
                        //Data.saveHero(this.target,["title"],true);
                        close();
                    }
                });
                create_title_content(cont,title_list[row]);
                if(row==this.target.title['inuse'])
                {
                    let equip = new WG.Sprite('e.png', {
                        parent: cont,
                        x:-330,
                        y:-60
                    });
                }
                x++;
            }
            for(let row in title_list)
            {
                if(row==0) continue;
                if(this.target.title[row]) continue;
                if(!title_list[row].gain) continue;
                let cont = this.createBtn({ //
                    parent: this.title.listCont,
                    sprite: 'list_background.png',
                    scale: 1,
                    y: x*135 + 330,
                    x: this.UIScreen.w/2,
                    zOrder: -10,
                    callback: () => {
                        this.alert(1,"youdonthavethistitle",{deny:true});
                    }
                });
                create_title_content(cont,title_list[row]);
                let lock = new WG.Sprite('menu_lock.png', {
                    parent: cont
                });
                lock.width = 671;
                cont.alpha=0.6;
                x++;
            }
            this.add_scrolling(this.title.listCont);
            this.title.listBg.width=this.UIScreen.w;
            this.title.listBg.height=this.title.listCont.height;
        }
        



        this.title.windowbg.width = this.UIScreen.w;
        this.title.windowbg.height = this.UIScreen.h;
        this.title.windowbg.anchor.x = 0;
        this.title.windowbg.anchor.y = 0;
        this.title.cont.visible = false;
    }
    static rank_window() {
        //도전의 땅 랭킹 임시 삭제
        let tapList = ['prog', /*'challenge','pvp'*/];
        let tapButton = [];
        this.rank = {};
        this.rank.switch = 0;
        let create_list = (data)=>{
            //console.log(data);
            if(this.rank.listCont)
                this.rank.listCont.destroy();

            //console.log(data);
            let hero = data.list;
            this.rank.listCont = new WG.Container({ //  
                parent: this.rank.cont,
                x:0,
                y:0
            });
            this.rank.listBg = new WG.Sprite('pattern1.png', {
                parent: this.rank.listCont,
                isTiling:true
                //scale:screeSize/90*(1/WG.Screen.ratio)
            });
            this.rank.listBg.anchor.x=0;
            this.rank.listBg.anchor.y=0;
            for(let x=0;x<hero.length;x++)
            {
                let cont = this.createBtn({ //
                    parent: this.rank.listCont,
                    sprite: 'list_background.png',
                    scale: 1,
                    y: x*135 + 380,
                    x: this.UIScreen.w/2,
                    zOrder: -10,
                    callback: () => {
                        
                    }
                });


                let color = Info.pGrade(5-Math.floor(x/10));

            
                let fill = color[0];
                let stroke = color[1]; 

                new WG.Text(x+1, {
                    parent: cont,
                    x:-300,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 30,
                    fontWeight: 'bold',
                    fill: fill,
                    stroke: stroke,
                    strokeThickness: 3
                });

                let prog = new WG.Text(Info.lang(Info.map(hero[x].best).name), {
                    parent: cont,
                    fontFamily: 'NotoSansKR-Regular',
                    x:-270,
                    y:-20,
                    fontSize: 20,
                    fontWeight: 'bold',
                    fill: fill,
                    stroke: stroke,
                    strokeThickness: 3,
                    align:"left"
                });
                prog.anchor.x=0;

                let level = new WG.Text(Info.get_level(hero[x].exp)+Info.lang("level"), {
                    parent: cont,
                    fontFamily: 'NotoSansKR-Regular',
                    x:-270,
                    y:20,
                    fontSize: 28,
                    fontWeight: 'bold',
                    fill: 0xffffff,
                    alpha:0.8,
                    align:"left"
                });
                level.anchor.x=0;

                let name = new WG.Text(hero[x].name, {
                    parent: cont,
                    fontFamily: 'NotoSansKR-Regular',
                    x:-70,
                    fontSize: 28,
                    fontWeight: 'bold',
                    fill: fill,
                    stroke: stroke,
                    strokeThickness: 3,
                    align:"left"
                });
                name.anchor.x=0;
                name.anchor.y=0.5;

                let hero_title = JSON.parse(hero[x].title||'{"inuse":0}');
                if(hero_title.inuse)
                {
                    let title_info = Info.title(hero_title.inuse);
                    if(title_info)
                    {
                        let title = new WG.Text(Info.lang(title_info.name), {
                            parent: cont,
                            fontFamily: 'NotoSansKR-Regular',
                            x:-70,
                            y:-20,
                            fontSize: 18,
                            fontWeight: 'bold',
                            fill: title_info.color,
                            stroke: title_info.stroke,
                            strokeThickness: 3,
                            align:"left"
                        });
                        title.anchor.x=0;
                        name.y=20;
                    }
                    
                }
                

                let mannequin = this.fixed_mannequin(cont,{
                    scale:3,
                    look:JSON.parse(hero[x].look),
                    equip:JSON.parse(hero[x].equip)
                });
                mannequin.x=160;
                mannequin.y=40;


                //도전의 땅 랭킹 임시 삭제
                
                // new WG.Text(Info.lang("challenge"), {
                //     parent: cont,
                //     fontFamily: 'NotoSansKR-Regular',
                //     x:260,
                //     y:-10,
                //     fontSize: 18,
                //     fill: 0xffffff,
                //     alpha:0.8,
                //     align:"center"
                // });
                // let challenge = new WG.Text(Calc.NumberFormat(hero[x].challenge), {
                //     parent: cont,
                //     fontFamily: 'NotoSansKR-Regular',
                //     x:260,
                //     y:10,
                //     fontSize: 22,
                //     fill: 0xffffff,
                //     alpha:0.8,
                //     align:"center"
                // });
                // let pvp = this.create_pvp_icon(cont,hero[x].pvp_mmr,0.5);
                // pvp.x=260;
                // pvp.y=-10;
                // new WG.Text(Info.lang("pvp_grade"), {
                //     parent: cont,
                //     fontFamily: 'NotoSansKR-Regular',
                //     x:260,
                //     y:40,
                //     fontSize: 18,
                //     fill: 0xffffff,
                //     alpha:0.8,
                //     align:"center"
                // });
            }
            this.add_scrolling(this.rank.listCont);
            this.rank.listBg.width=this.UIScreen.w;
            this.rank.listBg.height=this.rank.listCont.height;
        };
        this.rank.icon = this.createBtn({ //
            parent: this.topleftCont,
            sprite: 'icon_rank.json',
            scale: 0.5,
            y: 342,
            x: 180,
            zOrder: -1020,
            callback: () => {
                this.click_sub_menu("rank",()=>{
                    network.get_rank("prog",(data)=>{
                        create_list(data);
                    })
                    
                    for (let y = 0; y < tapList.length; y++) {
                        tapButton[y].sprite.texture = 'normal_button.png';
                    }
                    tapButton[0].sprite.texture = 'positive_button.png';
                });
                
            }
        });
        this.rank.text = new WG.Text(Info.lang("ranking"), {
            parent: this.rank.icon,
            fontFamily: 'NotoSansKR-Regular',
            y: 20,
            //fill: 0xebe394,
            fontSize: 18 * Info.langScale("ranking"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        this.rank.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.rank.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.rank.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.rank.cont,
            isTiling: true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });

        


        //this.rank.list = {};

        //let pet_list = Info.pet_list();


        this.rank.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.rank.cont,
            x: 0,
            y: 0,
            alpha: 1,
            zOrder: -1
        });
        this.rank.tap_bg.anchor.x = 0;
        this.rank.tap_bg.anchor.y = 0;
        this.rank.tap_bg.width = this.UIScreen.w;
        this.rank.tap_bg.height = 295;

        let explain = new WG.Text(Info.lang("rank_explain"), {
            parent: this.rank.cont,
            fontFamily: 'NotoSansKR-Regular',
            x: this.UIScreen.w-15,
            y: 270,
            align:"right",
            fontSize: 22 * Info.langScale("rank_explain"),
            fill: 0xffffff,
            alpha:0.8,
            zOrder:-10
        });
        explain.anchor.x=1;


        for (let x = 0; x < tapList.length; x++) {
            let sp = 'normal_button.png';
            if (tapList[x] == 'level') sp = 'positive_button.png';
            let text = tapList[x];
            if(tapList[x] == 'prog') text = "ranking";
            tapButton.push(this.createBtn({
                parent: this.rank.cont,
                name: tapList[x],
                text: Info.lang(text),
                x: x * 100 + 50 + this.UIScreen.widthExt / 2,
                y: 265,
                scale: 0.8,
                fontSize: 21 * Info.langScale(text),
                sprite: sp,
                textFill: 0xffffff,
                zOrder: -10,
                toggle: false,
                callback: () => {
                    this.rank.listCont.destroy();
                    for (let y = 0; y < tapList.length; y++) {
                        tapButton[y].sprite.texture = 'normal_button.png';
                    }
                    tapButton[x].sprite.texture = 'positive_button.png';

                    network.get_rank(tapList[x],(data)=>{
                        create_list(data);
                    })
                }
            }));
            //this.bottomWindow[menu].purchaseTap[tapList[x]].zOrder=-2;
        }


        this.rank.back = this.createBtn({ //
            parent: this.rank.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            x: this.UIScreen.w - 80,
            zOrder: -10,
            callback: () => {
                this.off_sub_menu('rank');
            }
        });



        this.rank.windowbg.width = this.UIScreen.w;
        this.rank.windowbg.height = this.UIScreen.h;
        this.rank.windowbg.anchor.x = 0;
        this.rank.windowbg.anchor.y = 0;
        this.rank.cont.visible = false;

        //this.refresh_pet();
    }

    static post_take(data)
    {
        let take_post = (post)=>{
            
            let content = JSON.parse(post.content);
            network.log("post","take",content);
            for(let x=0;x<content.length;x++)
            {
                //console.log(content[x]);
                if(isNaN(content[x].type))
                {
                    if(content[x].type=="pet")
                    {
                        this.target.add_pet(content[x].cnt);
                        this.remake_pet();
                    }
                    else
                    {
                        let value = content[x].cnt;
                        let type = content[x].type.substr(0,4);
                        if(type!='ugem'&&type!='lgem') type=content[x].type;
                        //if(content[x].type=="chaos") type = "chaos";
                        let grade = 0;
                        switch(type)
                        {
                            case 'ugem':case 'lgem':
                                grade = parseInt(content[x].type.substr(-1));
                                value = [grade,content[x].cnt];
                                break;
                        }
                        this.target.get_wealth(type,value,false);
                        
                        let vt = {};
                        if(grade)
                        {
                            vt.grade = value[0]
                            vt.count = Calc.NumberFormat(value[1]);
                        }
                        else
                            vt.count = Calc.NumberFormat(value);
                        
                        gameUI.alert(1,Info.vText(Info.lang("get_"+type),vt));
                    }
                }
                else
                {
                    gameManager.player_get_item(content[x].type,content[x].cnt,1,0);
                }
            }
        }
        for(let row in data){
            take_post(data[row]);
        }
        // if(data.no=="all")
        // {
        //     //console.log(data.changed,this.post_data.length)
        //     if(data.changed==this.post_data.length)
        //     {
        //         for(let x=0;x<this.post_data.length;x++)
        //         {
        //             take_post(x--);
        //         }
        //     }
        // }
        // else
        // {
        //     for(let x=0;x<this.post_data.length;x++)
        //     {
        //         if(this.post_data[x].no==data.no)
        //         {
        //             take_post(x--);
        //             break;
        //         }
        //     }
        // }
        this.refresh_inventory();
        //Data.saveHero(this.target,["wealth","invnetory"],true);
        Data.saveHero(this.target,[],true,true);
        network.post_list();
    }

    static post_load(post_data)
    {
        if(this.post.listCont)
        {
            this.post.listCont.destroy();
            this.post.listCont = null;
        }
        this.post.listCont = new WG.Container({ //  
            parent: this.post.cont,
            x: 0,
            y: 0
        });
        this.post.listBg = new WG.Sprite('pattern1.png', {
            parent: this.post.listCont,
            isTiling: true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });

        if(this.post_data.length < post_data.length)
        {//여기서 우편 N
            this.on_new("post");
        }
        this.post_data=post_data;

        for(let x=0;x<post_data.length;x++)
        {
            //post_data[x]
            let cont = this.createBtn({ //
                parent: this.post.listCont,
                sprite: 'list_background.png',
                scale: 1,
                y: x*135 + 330,
                x: this.UIScreen.w/2,
                zOrder: -10,
                callback: () => {
                    network.take_post(post_data[x].no);
                }
            });

            let title = new WG.Text(Info.lang(post_data[x].title), {
                parent: cont,
                x:-300,
                y:-30,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 24,
                fontWeight: 'bold',
                align:"left",
                fill: 0xffffff
            });
            title.anchor.x=0;

            if(post_data[x].sender)
            {
                let sender = new WG.Text(Info.lang(post_data[x].sender), {
                    parent: cont,
                    x:-300,
                    y:5,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 24,
                    fontWeight: 'bold',
                    align:"left",
                    fill: 0xffffff,
                    alpha:0.7
                });
                sender.anchor.x=0;
            }
            let end_time_text = Info.lang("end_time")+" : ";
            if(post_data[x].end_time)
            {
                end_time_text += Calc.timeToRemainStr(new Date(post_data[x].end_time).realTime() - new Date().realTime(),true)+" "+Info.lang('remain');
            }
            else
                end_time_text += Info.lang("nolimit");
            let end_time = new WG.Text(end_time_text, {
                parent: cont,
                x:-300,
                y:35,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 24,
                fontWeight: 'bold',
                align:"left",
                fill: 0xffffff,
                alpha:0.7
            });
            end_time.anchor.x=0;
            //console.log(post_data[x].content);
            let content = JSON.parse(post_data[x].content);
            for(let y=0;y<content.length;y++)
            {
                let product = null;
                if(isNaN(content[y].type))
                {
                    if(content[y].type=="pet") product = this.pet_portrait(cont,content[y].cnt,0.75);
                    else product = this.wealth_portrait(cont,content[y].type,content[y].cnt,0.75); 
                }
                else
                    product = this.item_portrait(cont,content[y].type,0.75,false,content[y].cnt);
                product.x=350-((product.width+10)*(content.length-y));
            }
        }

        if(post_data.length==0)
        {
            new WG.Text(Info.lang("itsempty"), {
                parent: this.post.listCont,
                x: this.UIScreen.w/2,
                y: 600,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 30,
                fontWeight: 'bold',
                alpha:0.8,
                align:"center",
                fill: 0xffffff
            });
        }

        this.add_scrolling(this.post.listCont);

        this.post.listBg.width = this.UIScreen.w;
        this.post.listBg.height = this.post.listCont.height;
        this.post.listBg.anchor.x = 0;
        this.post.listBg.anchor.y = 0;
    }
    static post_window(){
        this.post = {};
        this.post.switch = 0;
        this.post.icon = this.createBtn({ //
            parent: this.topleftCont,
            sprite: 'icon_post.png',
            scale: 0.30,
            y: 414,
            x: 40,
            zOrder: -1020,
            callback: () => {
                this.click_sub_menu("post",()=>{
                    this.off_new("post");
                    this.off_exclamation('post');
                    network.post_list();
                });
            }
        });

        this.post.text = new WG.Text(Info.lang("post_"), {
            parent: this.post.icon,
            fontFamily: 'NotoSansKR-Regular',
            y: 20,
            //fill: 0xebe394,
            fontSize: 18 * Info.langScale("post_"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        this.post.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.post.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.post.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.post.cont,
            isTiling: true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });

        

        this.post.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.post.cont,
            x: 0,
            y: 0,
            alpha: 1,
            zOrder:-9999,
        });
        this.post.tap_bg.anchor.x = 0;
        this.post.tap_bg.anchor.y = 0;
        this.post.tap_bg.width = this.UIScreen.w;
        this.post.tap_bg.height = 245;

        this.post.back = this.createBtn({ //
            parent: this.post.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            zOrder:-9999,
            y: 145,
            x: this.UIScreen.w - 80,
            callback: () => {
                this.off_sub_menu('post');
            }
        });

        this.post.getall = this.createBtn({ //
            parent: this.post.cont,
            sprite: 'positive_button.png',
            text: Info.lang("getall"),
            fontSize: 24 * Info.langScale("getall"),
            textFill: 0xffffff,
            scale: 1,
            zOrder:-9999,
            y: 205,
            x: this.UIScreen.w - 80,
            callback: () => {
                network.take_post("all");
            }
        });
        


        this.post.windowbg.width = this.UIScreen.w;
        this.post.windowbg.height = this.UIScreen.h;
        this.post.windowbg.anchor.x = 0;
        this.post.windowbg.anchor.y = 0;
        this.post.cont.visible = false;
    }
    static pet_window() {
        this.pet = {};
        this.pet.switch = 0;
        this.pet.icon = this.createBtn({ //
            parent: this.topleftCont,
            sprite: 'icon_empty.png',
            scale: 0.30,
            y: 342,
            x: 40,
            zOrder: -1020,
            callback: () => {
                this.click_sub_menu("pet",()=>{
                    this.off_exclamation('pet');
                });
            }
        });
        let pet_icon = 'empty_sprite.json';
        if (this.target.pet) {
            pet_icon = this.target.pet.info.img + "_idle.json";
        }
        this.pet.nowicon = new WG.Sprite(pet_icon, {
            parent: this.pet.icon,
            scale: 0.6,
            scaleMode: Info.pixel()
        });
        this.pet.text = new WG.Text(Info.lang("pet"), {
            parent: this.pet.icon,
            fontFamily: 'NotoSansKR-Regular',
            y: 20,
            //fill: 0xebe394,
            fontSize: 18 * Info.langScale("pet"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        this.pet.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.pet.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.pet.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.pet.cont,
            isTiling: true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });

        this.pet.listCont = new WG.Container({ //  
            parent: this.pet.cont,
            x: this.UIScreen.widthExt/2,
            y: 0
        });
        this.pet.listBg = new WG.Sprite('pattern1.png', {
            parent: this.pet.listCont,
            isTiling: true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });


        this.pet.list = {};

        let pet_list = Info.pet_list();

        let cnt = 1;
        for (let row in pet_list) {
            let info = pet_list[row];
            if(!info.open) {//마일리지라거나안판다거나..
                if(!this.target.pet_list[row])
                continue;//보유하고있지않다면넘기기(임시)
            }

            let pet = this.pet_portrait(this.pet.listCont,info.no,2,true);

            

            pet.buy_button = this.createBtn({
                parent: pet,
                name: row,
                scale: 1,
                y: 115,
                sprite: 'normal_shop_button.png',
                textFill: 0xffffff,
                callback: function () {
                    if (gameUI.target.pet_list[this.name]) {
                        gameUI.target.set_pet(this.name)
                    } else { //펫 구매
                        //let price = gameUI.target.shop.list[this.name].price;
                        let info = Info.pet(this.name);
                        let price = info.price;
                        let sold = "true";
                        for (let row in price) {
                            //임시로 구매와 광고는 넘어감
                            if (row == "ad") {
                                Data.rewardedAd(() => {
                                    Data.loadrewarded();

                                    if(gameUI.target.wealth.ad["pet"+this.name])
                                        gameUI.target.wealth.ad["pet"+this.name]++;
                                    else
                                        gameUI.target.wealth.ad["pet"+this.name]=1;

                                    if(gameUI.target.wealth.ad["pet"+this.name]>=price[row])
                                    {

                                        gameUI.target.add_pet(this.name);

                                        
                                        //Data.saveHero(gameUI.target, ["pet_list"],true);
                                        delete gameUI.target.wealth.ad["pet"+this.name];
                                    }
                                    gameUI.refresh_pet();
                                    //Data.saveHero(gameUI.target, ["wealth"],true);

                                });
                                
                                sold = "ad";
                                break;
                            }
                            if (row == "cash") {
                                Data.buy(Info.product_id(price[row]),true,()=>{
                                    gameUI.target.add_pet(this.name);
                                    gameUI.refresh_pet();
                                    //Data.saveHero(gameUI.target, ["pet_list"],true);
                                    Data.saveHero(this.target,[],true,true);
                                });

                                sold = "cash";
                                break;
                            }
                            if (gameUI.target.wealth[row] < price[row])
                                sold = row;
                        }
                        if (sold == "true") {
                            for (let row in price) {
                                if (row == "ad" || row == "cash") continue;
                                gameUI.target.get_wealth(row, -price[row]);
                            }
                            gameUI.target.add_pet(this.name);

                            gameUI.refresh_pet();
                            //Data.saveHero(gameUI.target, ["pet_list"],true);
                        } else if (sold == "gem") {
                            gameUI.alert(1, Info.lang("not_enough_gem"),{deny:true});
                        } else if (sold == "gold") {
                            gameUI.alert(1, Info.lang("not_enough_gold"),{deny:true});
                        }
                    }
                }
            });

            let price_text = "";
            for (let v in info.price) {
                if (v == "free")
                    price_text += Info.lang("free");
                else if (v == "cash")
                    price_text += Info.lang("cash") + " " + Calc.NumberFormat(Info.product_price(info.price[v]));
                else if (v == "ad"){
                    pet.ad=true;
                    price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(info.price[v] - (this.target.wealth.ad["pet"+row]||0));
                }else
                    price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(info.price[v]);
                break;
            }
            pet.price = new WG.Text(price_text, {
                parent: pet.buy_button,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                fontSize: 18,
                align: "center",
                fontWeight: 'bold'
            });

            pet.use = new WG.Text(Info.lang("use"), {
                parent: pet.buy_button,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                fontSize: 24 * Info.langScale("use"),
                align: "center",
                fontWeight: 'bold'
            });
            pet.use.visible = false;

            

            //위치잡기
            pet.x = (this.UIScreen.width / 8) * (cnt % 8);
            pet.y = 240 * Math.floor(cnt / 8) + 340;
            cnt += 2;

            this.pet.list[row] = pet;
        }


        this.pet.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.pet.cont,
            x: 0,
            y: 0,
            alpha: 1,
            zOrder:-999
        });
        this.pet.tap_bg.anchor.x = 0;
        this.pet.tap_bg.anchor.y = 0;
        this.pet.tap_bg.width = this.UIScreen.w;
        this.pet.tap_bg.height = 245;

        this.pet.back = this.createBtn({ //
            parent: this.pet.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            x: this.UIScreen.w - 80,
            zOrder:-999,
            callback: () => {
                this.off_sub_menu('pet');
            }
        });

        this.add_scrolling(this.pet.listCont);

        this.pet.listBg.width = this.UIScreen.w;
        this.pet.listBg.height = this.pet.listCont.height;
        this.pet.listBg.anchor.x = 0;
        this.pet.listBg.anchor.y = 0;


        this.pet.windowbg.width = this.UIScreen.w;
        this.pet.windowbg.height = this.UIScreen.h;
        this.pet.windowbg.anchor.x = 0;
        this.pet.windowbg.anchor.y = 0;
        this.pet.cont.visible = false;

        //this.refresh_pet();
    }
    static remake_pet()
    {
        let reopen = this.pet.cont.visible;
        if(this.pet.listCont) this.pet.listCont.destroy();
        this.pet.listCont = new WG.Container({ //  
            parent: this.pet.cont,
            x: this.UIScreen.widthExt/2,
            y: 0
        });
        this.pet.listBg = new WG.Sprite('pattern1.png', {
            parent: this.pet.listCont,
            isTiling: true
        });


        this.pet.list = {};

        let pet_list = Info.pet_list();

        let cnt = 1;
        for (let row in pet_list) {
            let info = pet_list[row];
            if(!info.open) {//마일리지라거나안판다거나..
                if(!this.target.pet_list[row])
                continue;//보유하고있지않다면넘기기(임시)
            }

            let pet = this.pet_portrait(this.pet.listCont,info.no,2,true);


            pet.buy_button = this.createBtn({
                parent: pet,
                name: row,
                scale: 1,
                y: 115,
                sprite: 'normal_shop_button.png',
                textFill: 0xffffff,
                callback: function () {
                    if (gameUI.target.pet_list[this.name]) {
                        gameUI.target.set_pet(this.name)
                    } else { //펫 구매
                        //let price = gameUI.target.shop.list[this.name].price;
                        let info = Info.pet(this.name);
                        let price = info.price;
                        let sold = "true";
                        for (let row in price) {
                            //임시로 구매와 광고는 넘어감
                            if (row == "ad") {
                                Data.rewardedAd(() => {
                                    Data.loadrewarded();

                                    if(gameUI.target.wealth.ad["pet"+this.name])
                                        gameUI.target.wealth.ad["pet"+this.name]++;
                                    else
                                        gameUI.target.wealth.ad["pet"+this.name]=1;

                                    if(gameUI.target.wealth.ad["pet"+this.name]>=price[row])
                                    {

                                        gameUI.target.add_pet(this.name);

                                        
                                        //Data.saveHero(gameUI.target, ["pet_list"],true);
                                        delete gameUI.target.wealth.ad["pet"+this.name];
                                    }
                                    gameUI.refresh_pet();
                                    //Data.saveHero(gameUI.target, ["wealth"],true);

                                });
                                
                                sold = "ad";
                                break;
                            }
                            if (row == "cash") {
                                Data.buy(Info.product_id(price[row]),true,()=>{
                                    gameUI.target.add_pet(this.name);
                                    gameUI.refresh_pet();
                                    //Data.saveHero(gameUI.target, ["pet_list"],true);
                                });
                                Data.saveHero(this.target,[],true,true);
                                sold = "cash";
                                break;
                            }
                            if (gameUI.target.wealth[row] < price[row])
                                sold = row;
                        }
                        if (sold == "true") {
                            for (let row in price) {
                                if (row == "ad" || row == "cash") continue;
                                gameUI.target.get_wealth(row, -price[row]);
                            }
                            gameUI.target.add_pet(this.name);

                            gameUI.refresh_pet();
                            //Data.saveHero(gameUI.target, ["pet_list"],true);
                        } else if (sold == "gem") {
                            gameUI.alert(1, Info.lang("not_enough_gem"),{deny:true});
                        } else if (sold == "gold") {
                            gameUI.alert(1, Info.lang("not_enough_gold"),{deny:true});
                        }
                    }
                }
            });

            let price_text = "";
            for (let v in info.price) {
                if (v == "free")
                    price_text += Info.lang("free");
                else if (v == "cash")
                    price_text += Info.lang("cash") + " " + Calc.NumberFormat(Info.product_price(info.price[v]));
                else if (v == "ad"){
                    pet.ad=true;
                    price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(info.price[v] - (this.target.wealth.ad["pet"+row]||0));
                }else
                    price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(info.price[v]);
                break;
            }
            pet.price = new WG.Text(price_text, {
                parent: pet.buy_button,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                fontSize: 18,
                align: "center",
                fontWeight: 'bold'
            });

            pet.use = new WG.Text(Info.lang("use"), {
                parent: pet.buy_button,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                fontSize: 24 * Info.langScale("use"),
                align: "center",
                fontWeight: 'bold'
            });
            pet.use.visible = false;


            //위치잡기
            pet.x = (this.UIScreen.width / 8) * (cnt % 8);
            pet.y = 240 * Math.floor(cnt / 8) + 340;
            cnt += 2;

            this.pet.list[row] = pet;
        }

        this.add_scrolling(this.pet.listCont);

        this.pet.listBg.width = this.UIScreen.w;
        this.pet.listBg.height = this.pet.listCont.height;
        this.pet.listBg.anchor.x = 0;
        this.pet.listBg.anchor.y = 0;


        this.pet.windowbg.width = this.UIScreen.w;
        this.pet.windowbg.height = this.UIScreen.h;
        this.pet.windowbg.anchor.x = 0;
        this.pet.windowbg.anchor.y = 0;
        this.pet.cont.visible = false;

        this.refresh_pet();

        if(reopen) this.click_sub_menu("pet");
    }
    static quest_window() {
        this.quest = {};
        this.quest.tap = "echo";
        this.quest.switch = 0;
        this.quest.icon = this.createBtn({ //
            parent: this.topleftCont,
            sprite: 'quest.png',
            scale: 0.30,
            y: 270,
            x: 40,
            zOrder: -1020,
            callback: () => {
                this.click_sub_menu("quest",()=>{
                    this.off_exclamation('quest');
                    this.off_new('quest');
                });
            }
        });
        this.quest.text = new WG.Text(Info.lang("quest"), {
            parent: this.quest.icon,
            fontFamily: 'NotoSansKR-Regular',
            y: 20,
            //fill: 0xebe394,
            fontSize: 18 * Info.langScale("quest"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        this.quest.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.quest.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.quest.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.quest.cont,
            isTiling: true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });


        this.quest.listCont = new WG.Container({ //  
            parent: this.quest.cont,
            x: this.UIScreen.widthExt/2,
            y: 0
        });
        this.quest.listBg = new WG.Sprite('pattern1.png', {
            parent: this.quest.listCont,
            isTiling: true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });

        this.quest.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.quest.cont,
            x: 0,
            y: 0,
            alpha: 1,
        });
        this.quest.tap_bg.anchor.x = 0;
        this.quest.tap_bg.anchor.y = 0;
        this.quest.tap_bg.width = this.UIScreen.w;
        this.quest.tap_bg.height = 295;

        let tap_list = ["echo","daily","achievement"];
        let tap_button_list = [];
        for(let x=0;x<tap_list.length;x++)
        {
            let tap_name = tap_list[x];
            let sp = "normal_button.png";
            if(x==0) sp = "positive_button.png";
            tap_button_list.push(this.createBtn({
                parent: this.quest.cont,
                name: tap_list[x],
                text: Info.lang(tap_list[x]),
                x: x * 100 + 50,
                y: 265,
                scale: 0.8,
                fontSize: 24 * Info.langScale(tap_list[x]),
                fontWeight:'bold',
                sprite: sp,
                textFill: 0xffffff,
                toggle: false,
                callback: ()=>{
                    this.refresh_quest(0,tap_name);
                    for(let y=0;y<tap_button_list.length;y++)
                    {
                        tap_button_list[y].sprite.texture = "normal_button.png";
                    }
                    tap_button_list[x].sprite.texture = "positive_button.png";
                }
            }));
        }
        

        this.quest.getall = this.createBtn({ //
            parent: this.quest.cont,
            sprite: 'positive_button.png',
            text: Info.lang("getall"),
            fontSize: 24 * Info.langScale("getall"),
            textFill: 0xffffff,
            scale: 1,
            y: 205,
            x: this.UIScreen.w - 80,
            callback: () => {
                this.off_exclamation('get_all');
                let reward = this.get_quest_reward_all();
                for (let r in reward) {
                    if(r!="title")
                    {
                        if(!(r=="gem"||r=="gold"))
                        {
                            gameUI.target.get_wealth(r, reward[r]);
                            gameUI.alert(1,Info.vText(Info.lang("get_"+r),{count:reward[r]}));
                        }
                        else
                        {
                            actionManager.get_wealth(r, {
                                y: 180,
                                x: this.UIScreen.w - 80
                            }, this[r + 'icon'].getGlobalPosition(), 5, 2.5, () => {
                                this.target.get_wealth(r, reward[r])
                            })
                        }


                        
                    }
                    else
                    {
                        for(let x=0;x<reward[r].length;x++)
                            this.target.add_title(reward[r][x]);
                    }

                }
                this.refresh_quest(1);
                //Data.saveHero(this.target,["wealth","quest"],true);
            }
        });

        this.quest.list = {};
        let questList = Info.questList();
        let x = 0;
        for (var row in questList) {
            if (row == "object") continue; //목적값패스
            this.quest.list[row] = {};
            this.quest.list[row].cont = new WG.Container({ //  
                parent: this.quest.listCont,
                x: this.UIScreen.width / 2,
                y: x * 135 + 320
            });
            this.quest.list[row].cont.scrolling = true;
            let gPos = this.quest.list[row].cont.getGlobalPosition();
            if (gPos.y > this.UIScreen.h) {
                this.quest.list[row].cont.visible = false;
            }
            this.quest.list[row].bg = new WG.Sprite('list_background.png', {
                parent: this.quest.list[row].cont,
                x: 0,
                y: 0
            });
            this.quest.list[row].bg.anchor.y = 0;
            this.quest.list[row].name = new WG.Text(Info.lang(questList[row].name), {
                parent: this.quest.list[row].cont,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                y: 30,
                x: -320,
                fontSize: 26 * Info.langScale(questList[row].name),
                fontWeight: 'bold',
                align: "left"
            });
            this.quest.list[row].name.anchor.x = 0;

            this.quest.list[row].object = new WG.Text("100/100", {
                parent: this.quest.list[row].cont,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 22,
                fill: 0x777777,
                y: 60,
                x: -320,
                fontWeight: 'bold',
                align: "left"
            });
            this.quest.list[row].object.anchor.x = 0;

            this.quest.list[row].type = new WG.Text(Info.lang(questList[row].type), {
                parent: this.quest.list[row].cont,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 22,
                fill: 0x777777,
                y: 60,
                x: -45,
                alpha:0.8,
                fontWeight: 'bold',
                align: "right"
            });
            this.quest.list[row].type.anchor.x = 1;
            if(questList[row].type=="achievement")
                this.quest.list[row].type.fill=0xdd42f5;
            else if(questList[row].type=="daily")
                this.quest.list[row].type.fill=0x4287f5;


            this.quest.list[row].reward = new WG.Text("", {
                parent: this.quest.list[row].cont,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 22,
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                x: -20,
                y: 62.5,
                align: "left",
                multiStyle: {
                    "yellow": {
                        fill: 0xeaca78
                    },
                    "small": {
                        fontSize: 16
                    },
                    "smallIcon": {
                        anchor: {
                            x: 0,
                            y: -0.1
                        }
                    }
                }
            });
            this.quest.list[row].reward.anchor.x = 0;

            this.quest.list[row].getreward = new WG.Text("", {
                parent: this.quest.list[row].cont,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 20,
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                x: 200,
                y: 36,
                align: "left",
                multiStyle: {
                    "yellow": {
                        fill: 0xeaca78
                    },
                    "small": {
                        fontSize: 16
                    },
                    "smallIcon": {
                        anchor: {
                            x: 0,
                            y: -0.1
                        }
                    }
                }
            });
            this.quest.list[row].getreward.anchor.x = 0;

            this.quest.list[row].getrewardbutton = this.createBtn({ //
                parent: this.quest.list[row].cont,
                sprite: 'positive_button.png',
                text: Info.lang("get"),
                fontSize: 24,
                textFill: 0xffffff,
                scale: 1,
                name: row,
                x: 240,
                y: 86,
                callback: function () {
                    let reward = {};
                    let nr = gameUI.get_quest_reward(this.name);
                    let br = gameUI.target.quest[this.name].reward;
                    for (let r in nr) {
                        if (reward[r]) {
                            if(r=="title") reward[r] = reward[r].concat(nr[r])
                            else reward[r] += nr[r];
                        }
                        else reward[r] = nr[r];
                    }
                    for (let r in br) {
                        if (reward[r]) {
                            if(r=="title") reward[r] = reward[r].concat(br[r]);
                            else reward[r] += br[r];
                        }
                        else reward[r] = br[r];
                    }
                    for (let r in reward) {
                        if(r!="title")
                        {
                            if(!(r=="gem"||r=="gold"))
                            {
                                gameUI.target.get_wealth(r, reward[r]);
                                gameUI.alert(1,Info.vText(Info.lang("get_"+r),{count:reward[r]}));
                            }
                            else
                            {
                                actionManager.get_wealth(r, gameUI.quest.list[this.name].getrewardbutton.getGlobalPosition(), gameUI[r + 'icon'].getGlobalPosition(), 5, 2.5, () => {
                                    gameUI.target.get_wealth(r, reward[r]);
                                });
                            }
                            
                        }
                        else
                        {
                            for(let x=0;x<reward[r].length;x++)
                                gameUI.target.add_title(reward[r][x]);
                        }
                    }
                    gameUI.target.quest[this.name].reward = {};
                    gameUI.refresh_quest(1);
                    //Data.saveHero(gameUI.target,["wealth","quest"],true);
                }
            });

            this.quest.list[row].progress_bg = new WG.Sprite('progress_bg.png', {
                parent: this.quest.list[row].cont,
                x: -320,
                y: 90
            });
            this.quest.list[row].progress_bg.anchor.x = 0;
            this.quest.list[row].progress_bar = new WG.Sprite('progress_bar.png', {
                parent: this.quest.list[row].cont,
                x: -317.5,
                y: 90
            });
            this.quest.list[row].progress_bar.anchor.x = 0;

            this.quest.list[row].level = -1;
            x++;
        }

        this.quest.back = this.createBtn({ //
            parent: this.quest.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            x: this.UIScreen.w - 80,
            callback: () => {
                this.off_sub_menu('quest');
            }
        });
        this.add_scrolling(this.quest.listCont);

        this.quest.listBg.width = this.UIScreen.w;
        this.quest.listBg.height = this.quest.listCont.height;
        this.quest.listBg.anchor.x = 0;
        this.quest.listBg.anchor.y = 0;

        this.quest.windowbg.width = this.UIScreen.w;
        this.quest.windowbg.height = this.UIScreen.h;
        this.quest.windowbg.anchor.x = 0;
        this.quest.windowbg.anchor.y = 0;
        this.quest.cont.visible = false;


    }

    static off_sub_menu(name) {
        switch(name){
            case 'decomposition_item':
            case 'pass':
                this.off_new(name);
                break;
            case 'exchange_item':
                this.off_new(name);
                this.exchange_item.sublistCont.destroy();
                this.exchange_item.sublistCont = null;
                sublistinit();
                this.exchange_item.set_list();
                break;
        }
        new WG.Action(this[name].cont, {
            value: "x",
            to: 0 - this.UIScreen.w, //0-(((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width)/2)-WG.Screen.gameSize.width,
            duration: 250,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {
                this[name].cont.visible = false;
            }
        });
    }

    static refresh_quest(forced = 0,tap=null,obj=null) {
        let quest = [];
        let quest_info = Info.questList();
        let today = Calc.getToday(new Date().realTime() + 21600000);

        if(tap) this.quest.tap=tap;
        
        this.quest.listBg.height = 0;
        let ref = {};
        
        for (let r in this.target.quest) //배열화 완료된 것은 뒤로
        {
            //console.log(quest_info[r],r);
            if(!quest_info[r]){
                delete this.target.quest[r];
                continue;
            }
            if(quest_info[r].type=="echo"){
                if (this.target.quest[r].level <= this.target.quest[r].value.length && this.target.quest[r].value[this.target.quest[r].level] <= this.target.quest[r].progress[this.target.quest[r].level]) {//반복퀘스트 완료시

                    let reward = this.get_quest_reward(r);
                    for (let row in reward) {
                        if (this.target.quest[r].reward[row]) this.target.quest[r].reward[row] += reward[row];
                        else this.target.quest[r].reward[row] = reward[row];
                    }
                    this.target.quest[r].level = 0;
                    this.target.quest[r].progress = quest_info[r].progress;
                    this.target.quest[r].value = quest_info[r].value;
                    this.target.quest[r].now = 0;
                    this.target.quest[r].birth = today;
                    //ref[r] = true;

                    //quest.push(this.target.quest[r]);
                }
            }
            if (this.target.quest[r].birth < today) { //지난 퀘스트 보상 관련
                if (quest_info[r].type == "daily") {
                    let reward = this.get_quest_reward(r);
                    for (let row in reward) {
                        if (this.target.quest[r].reward[row]) this.target.quest[r].reward[row] += reward[row];
                        else this.target.quest[r].reward[row] = reward[row];
                    }
                    this.target.quest[r].level = 0;
                    this.target.quest[r].progress = quest_info[r].progress;
                    this.target.quest[r].value = quest_info[r].value;
                    this.target.quest[r].now = 0;
                    this.target.quest[r].birth = today;
                }
            }
            if (this.target.quest[r].now <= this.target.quest[r].level)
            {
                quest.push(this.target.quest[r]);
                if (this.target.quest[r].now < this.target.quest[r].level)
                {
                    this.on_new('quest');
                }
            }
            if (Object.keys(this.target.quest[r].reward).length != 0) 
                this.on_new('quest');
                
        }


        for (let y = 0; y < quest.length; y++) {
            for (let x = 0; x < y; x++) {
                let yp = quest[y].progress[quest[y].level] / quest[y].value[quest[y].level];
                let xp = quest[x].progress[quest[x].level] / quest[x].value[quest[x].level];
                let swap = () => {
                    if (Object.keys(quest[x].reward).length == 0) {
                        let temp = quest[x];
                        quest[x] = quest[y];
                        quest[y] = temp;
                    }
                }
                if (Object.keys(quest[x].reward).length == 0 && Object.keys(quest[y].reward).length != 0) {
                    swap();
                } else if (quest[x].level < quest[y].level) {
                    swap();
                } else if (xp < yp && quest[x].level == quest[y].level) {
                    swap();
                }
            }
        }

        for (let r in this.target.quest) //배열화 완료된 것은 뒤로
        {
            if (this.target.quest[r].now > this.target.quest[r].level)
                quest.push(this.target.quest[r]);
        }
        //console.log(quest);
        let cnt = 0;
        for (let x = 0; x < quest.length; x++) {
            if(quest_info[quest[x].no].type==this.quest.tap)
            {
                //console.log(this.target.quest[quest[x].no]);
                this.quest.list[quest[x].no].cont.visible=true;            
                this.quest.list[quest[x].no].cont.y = cnt * 135 + 320; //위치변경
                let per = quest[x].progress[quest[x].level] / quest[x].value[quest[x].level];
                this.quest.list[quest[x].no].progress_bar.width = per * 271;

                let confirm = false;
                if(obj==null) confirm = true;
                else{//목적에 해당하는 퀘스트만 새로고침
                    let list = quest_info.object[obj]||[];
                    for(let qn = 0; qn < list.length; qn++)
                    {
                        if(quest[x].no==list[qn]){
                            confirm=true;
                            break;
                        }
                    }
                }

                if(confirm)
                {
                    if (this.quest.list[quest[x].no].level != quest[x].level) {
                        let reward_txt = "";
    
                        if (quest[x].level <= quest[x].progress.length) {
                            for (let row in quest_info[quest[x].no].reward[quest[x].level]) {
                                if(row!="title")
                                    reward_txt += "{i-smallIcon|" + row + "_icon.png|itemIcon} " + Calc.NumberFormat(quest_info[quest[x].no].reward[quest[x].level][row]) + "\n";
                                else
                                    reward_txt += Info.lang("get_title") + "\n";
                            }
    
                            this.quest.list[quest[x].no].reward.text = Info.lang("now_reward") + "\n" + reward_txt;
                        }
                    }
    
                    if (this.quest.list[quest[x].no].progress != quest[x].progress[quest[x].level] || this.quest.list[quest[x].no].now != quest[x].now || this.quest.list[quest[x].no].level != quest[x].level || forced || ref[quest[x].no]) {
                        this.quest.list[quest[x].no].object.text = quest[x].progress[quest[x].level] + "/" + quest[x].value[quest[x].level] + " (" + Info.vText(Info.lang("step"), {
                            level: quest[x].level + 1
                        }) + ")";
                        let get_reward_txt = "";
                        let reward = {};
                        if (quest[x].level <= quest[x].value.length && quest[x].value[quest[x].level] <= quest[x].progress[quest[x].level]) {
                            this.quest.list[quest[x].no].reward.text = Info.lang("complete");
                        }
                        if (quest[x].now < quest[x].progress.length) {
    
                            for (let y = quest[x].now; y <= quest[x].level; y++) {
                                if (quest[x].progress[y] >= quest[x].value[y]) {
                                    for (let row in quest_info[quest[x].no].reward[quest[x].now]) {
                                        if(quest_info[quest[x].no].reward[y])
                                        {
                                            if (!reward[row]) reward[row] = quest_info[quest[x].no].reward[y][row];
                                            else reward[row] += quest_info[quest[x].no].reward[y][row]||0;
                                        }
                                    }
                                }
                            }
                        } else {
                            get_reward_txt = "{s-yellow|" + Info.lang("complete") + "}";
    
                        }
    
                        let isreward = false;
                        
                        for (let row in this.target.quest[quest[x].no].reward) { //지난 리워드 포함
                            if (reward[row]) reward[row] += this.target.quest[quest[x].no].reward[row];
                            else reward[row] = this.target.quest[quest[x].no].reward[row];
                        }
                        for (let row in reward) {
                            isreward = true;
                            if(row!="title")
                                get_reward_txt += "{i-smallIcon|" + row + "_icon.png|itemIcon} {s-yellow|" + Calc.NumberFormat(reward[row]) + "}\n";
                            else
                                get_reward_txt += Info.lang("title") + "\n";
                        }
                        if (isreward) {
                            this.quest.list[quest[x].no].getrewardbutton.tint = 0xffffff;
                            this.quest.list[quest[x].no].getrewardbutton.defaultTint = 0xffffff;
                        } else {
                            this.quest.list[quest[x].no].getrewardbutton.tint = 0x777777;
                            this.quest.list[quest[x].no].getrewardbutton.defaultTint = 0x777777;
                        }
    
                        if (this.quest.list[quest[x].no].getreward.text != get_reward_txt)
                            this.quest.list[quest[x].no].getreward.text = get_reward_txt;
                        this.quest.list[quest[x].no].progress = quest[x].progress[quest[x].level]
                        this.quest.list[quest[x].no].now = quest[x].now;
                        this.quest.list[quest[x].no].level = quest[x].level;
                    } 
                }

                
                cnt++;
            }
            else
            {
                this.quest.list[quest[x].no].cont.visible=false;            
                this.quest.list[quest[x].no].cont.y = 0; //위치변경
            }
        }

        let check = false;
        for (let row in this.quest.list) {
            if (!this.target.quest[row]) {
                let info = quest_info[row];
                this.target.quest[row] = {
                    no: row,
                    level: 0,
                    progress: info.progress,
                    value: info.value,
                    now: 0,
                    reward: {},
                    birth: today
                };
                check = true;
            }
        }

        if (check)
            this.refresh_quest();


        //Data.saveHero(this.target, ["quest"],true);
        this.child_ref(this.quest.listCont,new Date().getTime());

        
        this.quest.listBg.height = this.quest.listCont.height;
    }

    static reposition_move() {
        let cnt = 0;
        let groupCnt = 0;
        //let town_cnt = 0;
        for (let row in this.move.groupList) {
            //console.log(row);
            //let map = Info.map(row);
            this.move.groupList[row].cont.y = 320 + groupCnt++ * 73 + (cnt) * 130 + this.move.mapList.count * 130 - 10 ;
            if (this.move.groupList[row].on) {
                new WG.Action(this.move.groupList[row].down, {
                    value: "rotation",
                    to: Math.PI,
                    duration: 800,
                    delay: 0,
                    easing: WG.Easing.easeOutElastic
                });
                for (let map in this.move.groupList[row].cont._children) {
                    if (this.move.groupList[row].cont._children[map].map)
                        this.move.groupList[row].cont._children[map].visible = true;
                }
                cnt += this.move.groupList[row].count;
            } else {
                if (this.move.groupList[row].down.rotation != 0) {
                    new WG.Action(this.move.groupList[row].down, {
                        value: "rotation",
                        to: 0,
                        duration: 800,
                        delay: 0,
                        easing: WG.Easing.easeOutElastic
                    });
                }
                for (let map in this.move.groupList[row].cont._children) {
                    if (this.move.groupList[row].cont._children[map].map)
                        this.move.groupList[row].cont._children[map].visible = false;
                }
            }
            
            //if(map.type=="town") town_cnt++;
        }
        this.move.mapListBg.height = this.move.mapListCont.height;
    }
    static move_window() {
        this.move = {};
        this.move.switch = 0;
        this.race = {};
        this.race.icon = this.createBtn({ //
            parent: this.toprightCont,
            sprite: 'race.png',
            scale: 0.3,
            y: 270,
            x: -180,
            zOrder: -1020,
            callback: () => {
                //this.click_sub_menu("move")
                gameManager.map_change(10102,{},()=>{
                    //this.click_main_menu("dungeon");
                });
            }
        });
        this.race.text = new WG.Text(Info.lang("race"), {
            parent: this.race.icon,
            fontFamily: 'NotoSansKR-Regular',
            y: 15,
            //fill: 0xebe394,
            fontSize: 16 * Info.langScale("race"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        this.race.alarm = new WG.Container({ //  
            parent: this.race.icon,
            x: 0,
            y: 15
        });

        new WG.Sprite('gold_box.png', {
            parent: this.race.alarm,
            tint:0xaaaaff,
            scale:1.7
        });
        this.race.alarm_text = new WG.Text(Info.lang("past_move"), {
            parent: this.race.alarm,
            fontFamily: 'NotoSansKR-Regular',
            //fill: 0xebe394,
            fontSize: 17 * Info.langScale("past_move"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        this.race.alert = (text) => {
            this.race.alarm_text.text = text;
            new WG.Action(this.race.alarm, {
                value: "scale",
                to: 1,
                duration: 300,
                delay: 0,
                easing: WG.Easing.easeOutBack,
                onComplete: ()=>{
                    
                }
            });
            new WG.Action(this.race.alarm, {
                value: "x",
                to: -120,
                duration: 300,
                delay: 0,
                easing: WG.Easing.easeOutBack,
                onComplete: ()=>{
                    new WG.Action(this.race.alarm, {
                        value: "scale",
                        to: 0.01,
                        duration: 300,
                        delay: 3000,
                        onComplete: ()=>{
                        }
                    });
                    new WG.Action(this.race.alarm, {
                        value: "x",
                        to: 0,
                        duration: 300,
                        delay: 3000,
                        onComplete: ()=>{
                            
                        }
                    });
                }
            });
            
        };
        this.race.alarm.scale=0.01;


        this.move.icon = this.createBtn({ //
            parent: this.toprightCont,
            sprite: 'move.png',
            scale: 0.3,
            y: 270,
            x: -40,
            zOrder: -1020,
            callback: () => {
                this.click_sub_menu("move")
                
            }
        });
        this.move.text = new WG.Text(Info.lang("past_move"), {
            parent: this.move.icon,
            fontFamily: 'NotoSansKR-Regular',
            y: 15,
            //fill: 0xebe394,
            fontSize: 16 * Info.langScale("past_move"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        this.move.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.move.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.move.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.move.cont,
            isTiling: true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });
        //맵과좌표정보
        this.move.info = new WG.Text("", {
            parent: this.toprightCont,
            fontFamily: 'NotoSansKR-Regular',
            y: 315,
            x: -10,
            fontSize: 12,
            fontWeight: 'bold',
            align: 'right',
            fill: 0x7b7b7b,
            stroke: 0x000000,
            strokeThickness: 1
        });
        this.move.info.anchor.x = 1;
        this.move.info.anchor.y = 0;

        this.fps_text = new WG.Text("60", {
            parent: this.uppertoprightCont,
            fontFamily: 'NotoSansKR-Regular',
            y: 10,
            x: -10,
            fontSize: 18,
            fontWeight: 'bold',
            align: 'right',
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3,
            zOrder: -9999
        });
        this.fps_text.anchor.x = 1;
        this.fps_text.anchor.y = 0;
        this.fps_text.visible=false;

        this.move.mapListCont = new WG.Container({ //  
            parent: this.move.cont,
            x: this.UIScreen.widthExt/2,
            y: 0
        });
        this.move.town_bg = new WG.Sprite('pattern3.png', {
            parent: this.move.cont,
            x: 0,
            y: 245,
            alpha: 1,
        });
        this.move.town_bg.anchor.x = 0;
        this.move.town_bg.anchor.y = 0;
        this.move.town_bg.width = this.UIScreen.w;
        this.move.town_bg.height = 150;

        this.move.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.move.cont,
            x: 0,
            y: 0,
            alpha: 1,
        });
        this.move.tap_bg.anchor.x = 0;
        this.move.tap_bg.anchor.y = 0;
        this.move.tap_bg.width = this.UIScreen.w;
        this.move.tap_bg.height = 245;

        this.move.mapListBg = new WG.Sprite('pattern1.png', {
            parent: this.move.mapListCont,
            isTiling: true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });

        this.move.back = this.createBtn({ //
            parent: this.move.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            callback: () => {
                this.off_sub_menu('move');
            }
        });

        this.add_scrolling(this.move.mapListCont);

        //let town_cnt=0;

        //이동 윈도우 내용 넣기
        this.move.mapList = {};
        this.move.groupList = {};
        let mapList = Info.mapList();
        this.move.mapList.count = 0;
        let last_group=2;
        for (var row in mapList) {
            if (row == 0) continue; //기본값패스
            if (mapList[row].type == "dungeon") continue; //던전패스
            if (mapList[row].open == 0) continue; //닫힘패스

            this.move.mapList[row] = {};
            if (mapList[row].group) {
                if (!this.move.groupList[mapList[row].group]) {
                    this.move.groupList[mapList[row].group] = {};
                    if (!this.move.groupList[mapList[row].group].count)
                        this.move.groupList[mapList[row].group].count = 0;
                    if (!this.move.groupList[mapList[row].group].cont) {
                        this.move.groupList[mapList[row].group].cont = new WG.Container({
                            parent: this.move.mapListCont,
                            y: 320 + (mapList[row].group - 1) * 73 + this.move.mapList.count * 130 - 30,
                            x: this.UIScreen.width / 2,
                            zOrder: -1010
                        });
                        this.move.groupList[mapList[row].group].text = new WG.Text(Info.lang("group" + mapList[row].group + "_name"), {
                            parent: this.move.groupList[mapList[row].group].cont,
                            fontFamily: 'NotoSansKR-Regular',
                            //fill: 0xebe394,
                            fontSize: 30 * Info.langScale(mapList[row].name),
                            fontWeight: 'bold',
                            fill: 0xeaca78,
                            stroke: 0x2c1408,
                            strokeThickness: 4
                        });
                        this.move.groupList[mapList[row].group].down = new WG.Sprite('down_ui.png', {
                            parent: this.move.groupList[mapList[row].group].cont,
                            scale: 0.6,
                            alpha: 0.6,
                            x: 280
                        });
                        this.move.groupList[mapList[row].group].on = false;

                        this.move.groupList[mapList[row].group].open = new WG.Sprite('stage_open.json', {
                            parent: this.move.groupList[mapList[row].group].cont,
                            scale: 1,
                            alpha: 0.8,
                            x: -280,
                            y: -15
                        });
                        this.move.groupList[mapList[row].group].open.visible=false;
                    }
                    if (!this.move.groupList[mapList[row].group].button) {
                        this.move.groupList[mapList[row].group].button = this.createBtn({ //
                            parent: this.move.groupList[mapList[row].group].cont,
                            sprite: 'group_background.png',
                            scale: 1,
                            alpha: 0.6,
                            name: mapList[row].group,
                            callback: function () {
                                // for (let row in gameUI.move.groupList) {
                                //     if (row != this.name)
                                //         gameUI.move.groupList[row].on = false;
                                //     else {
                                //         if (gameUI.move.groupList[this.name].on)
                                //             gameUI.move.groupList[this.name].on = false;
                                //         else
                                //             gameUI.move.groupList[this.name].on = true;
                                //     }
                                // }
                                // //gameUI.move.groupList[this.name].on=true;
                                // gameUI.reposition_move();
                                this.open();
                            }
                        });
                        let group = mapList[row].group;
                        this.move.groupList[group].button.open = (rep=true) => {
                            for (let row in this.move.groupList) {
                                if (row != group)
                                    this.move.groupList[row].on = false;
                                else {
                                    if (this.move.groupList[group].on)
                                        this.move.groupList[group].on = false;
                                    else
                                        this.move.groupList[group].on = true;
                                }
                            }
                            if(rep) this.reposition_move();
                        }
                    }
                }
            }


            let p = this.move.mapListCont;
            let cnt = 0;
            if (this.move.groupList[mapList[row].group]) {
                p = this.move.groupList[mapList[row].group].cont;
                cnt = this.move.groupList[mapList[row].group].count++;
            } else
                cnt = this.move.mapList.count++;

            if(mapList[row].type=="town") p = this.move.cont;

            this.move.mapList[row].button = this.createBtn({ //
                parent: p,
                sprite: 'map_button.png',
                scale: 1,
                y: 320 + cnt * 130,
                name: row,
                x: this.UIScreen.width / 2,
                zOrder:-99,
                callback: function () {
                    if (!gameUI.target.progress[this.name]) {
                        let previous = Info.map(Info.map(this.name).previous);
                        gameUI.alert(1, Info.lang("youneedbeforeclear") + "(" + Info.lang(previous.name) + ")",{deny:true});
                    } else {
                        // gameUI.load(true, () => {
                            
                        //     gameUI.load(false);
                        // });

                        gameManager.map_change(this.name,{},()=>{
                            new WG.Action(gameUI.move.cont, {
                                value: "x",
                                to: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width,
                                duration: 250,
                                delay: 0,
                                easing: WG.Easing.easeOutExpo,
                                onComplete: () => {
                                    gameUI.move.cont.visible = false;
    
    
                                }
                            });
                        });
                        
                    }
                }
            });
            this.move.mapList[row].button.map = true;
            if (p != this.move.mapListCont && mapList[row].type!="town") {
                this.move.mapList[row].button.visible = false;
                this.move.mapList[row].button.y = (cnt + 1) * 130 - 30;
                this.move.mapList[row].button.x = 0;
            }

            this.move.mapList[row].button.scrolling = true;
            let gPos = this.move.mapList[row].button.getGlobalPosition();
            if (gPos.y > this.UIScreen.h) {
                this.move.mapList[row].button.visible = false;
            }
            //mapList[row].img+'.png'
            this.move.mapList[row].img = new WG.Sprite('mapbutton' + mapList[row].button + '.png', {
                parent: this.move.mapList[row].button,
                isTiling: true,
                scale: 1,
                width: 594,
                height: 114
            });
            //this.move.mapList[row].img.tileX=-100;
            //this.move.mapList[row].img.tileY=-300;
            

            let monster_info = "[" + Info.lang("monster_appear") + "]\n";
            let boss_info = "";
            let mon_cnt = 0;
            for (let mon in mapList[row].monster) {
                let monster = Info.monster(mapList[row].monster[mon].no);
                monster_info += " lv." + monster.level + " " + Info.lang(monster.name)+"\n";
                mon_cnt++;
            }
            if (mon_cnt == 0) monster_info = "";
            
            this.move.mapList[row].monster_info = new WG.Text(monster_info, {
                parent: this.move.mapList[row].button,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 2,
                y: -58,
                x: -290,
                fontSize: 16,
                align: "left"
            });
            this.move.mapList[row].monster_info.anchor.x = 0;
            this.move.mapList[row].monster_info.anchor.y = 0;

            boss_info = "\n" + Info.lang("boss") + " :";
            mon_cnt = 0;
            for (let mon in mapList[row].boss) {
                if (mon_cnt != 0) boss_info += ",";
                let monster = Info.monster(mapList[row].boss[mon].no);
                boss_info += " lv." + monster.level + " " + Info.lang(monster.name);
                mon_cnt++;
            }
            if (mon_cnt == 0) boss_info = "";

            this.move.mapList[row].boss_info = new WG.Text(boss_info, {
                parent: this.move.mapList[row].button,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 2,
                y: 30,
                x: 0,
                fontSize: 16,
                align: "center"
            });
            //this.move.mapList[row].boss_info.anchor.x = 0;

            let item_info = "";
            let item_cnt = 0;
            if(mapList[row].reward)
            {
                if(mapList[row].reward.drop)
                {
                    item_info = "["+Info.lang("item_drop")+"]\n";
                    for(let x=0;x<mapList[row].reward.drop.length;x++)
                    {
                        if(mapList[row].reward.drop[x].type=="item")
                        {
                            //console.log(mapList[row].reward.drop[x].value);
                            let item = Info.item(mapList[row].reward.drop[x].value);
                            item_info += "{s-grade"+item.grade+"|"+Info.lang(item.name)+"}\n";
                            item_cnt++;
                        }
                    }
                }
            }
            this.move.mapList[row].item_info = new WG.Text(item_info, {
                parent: this.move.mapList[row].button,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 2,
                y: -58,
                x: 290,
                fontSize: 16,
                align: "right",
                multiStyle:{
                    grade1 :{ fill: Info.cGrade(1)},
                    grade2 :{ fill: Info.cGrade(2)},
                    grade3 :{ fill: Info.cGrade(3)},
                    grade4 :{ fill: Info.cGrade(4)},
                    grade5 :{ fill: Info.cGrade(5)},
                    grade6 :{ fill: Info.cGrade(6)}
                }
            });
            this.move.mapList[row].item_info.anchor.x = 1;
            this.move.mapList[row].item_info.anchor.y = 0;


            this.move.mapList[row].name = new WG.Text(Info.lang(mapList[row].name), {
                parent: this.move.mapList[row].button,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4,
                y: -30,
                x: 0,
                fontSize: 26 * Info.langScale(mapList[row].name),
                fontWeight: 'bold',
                align: "center"
            });

            if (!this.target.progress[row])
                this.move.mapList[row].button.alpha = 0.25;
            else
            {
                last_group = mapList[row].group;
                if(this.move.groupList[mapList[row].group])
                    if(!this.move.groupList[mapList[row].group].open.visible)
                        this.move.groupList[mapList[row].group].open.visible=true;
            }
                
            //if(mapList[row].type=="town") town_cnt++;
            //x++;
        }

        this.move.groupList[last_group].on = true; //맨처음
        this.reposition_move();
        //이동창크기맞추기(스크롤링)
        this.move.mapListBg.width = this.UIScreen.w; //(((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width)/2)+WG.Screen.gameSize.width;
        this.move.mapListBg.height = this.move.mapListCont.height;
        this.move.mapListBg.anchor.x = 0;
        this.move.mapListBg.anchor.y = 0;

        this.move.windowbg.anchor.x = 0;
        this.move.windowbg.anchor.y = 0;
        this.move.cont.visible = false;

    }

    static create_topUI() {

        //this.hero_hp_bar_cont.x = 0-(widthExt/2)+145;
        //this.hero_hp_bar_cont.y = 0-(heightExt/2)+80;

        this.quest_window();
        this.pet_window();
        this.post_window();
        this.pass_window();
        this.monster_index_window();
        this.event_window();
        this.exchange_item_window();
        this.decomposition_item_window();
        this.rank_window();

        

        this.move_window();

        this.hero_hp_bar = new WG.Sprite('hero_hp_bar.png', {
            parent: this.uppertopleftCont,
            x: 8,
            y: 125
        });
        this.hero_barrier_bar = new WG.Sprite('hero_barrier_bar.png', {
            parent: this.uppertopleftCont,
            x: 8,
            y: 125
        });
        this.hero_hp_bar_bg = new WG.Sprite('hero_hp_bar_bg.png', {
            parent: this.uppertopleftCont,
            x: 119,
            y: 125
        });
        this.hero_hp_text = new WG.Text('', {
            parent: this.uppertopleftCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: 119,
            y: 125,
            fontSize: 20
        });
        this.hero_hp_bar.anchor.x = 0;
        this.hero_barrier_bar.anchor.x = 0;
        this.hero_barrier_bar.width = 0;

        this.hero_mp_bar = new WG.Sprite('hero_mp_bar.png', {
            parent: this.uppertopleftCont,
            x: 8,
            y: 160
        });
        this.hero_mp_bar_bg = new WG.Sprite('hero_hp_bar_bg.png', {
            parent: this.uppertopleftCont,
            x: 119,
            y: 160
        });
        this.hero_mp_text = new WG.Text('', {
            parent: this.uppertopleftCont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: 119,
            y: 160,
            fontSize: 20
        });
        this.hero_mp_bar.anchor.x = 0;

        this.buff_cont = new WG.Container({ // 위왼 
            parent: this.uppertopleftCont,
            x: 248,
            y: 137,
            alpha: 0.8
        });
        this.buff = {};
        // this.temp = new WG.Sprite('active_176.png', {
        //     parent: this.buff_cont,
        //     scale:0.4
        // });
        // this.temp.anchor.x=0;

        this.minimap_cont = new WG.Container({ //  
            parent: this.toprightCont,
            x: -110,
            y: 210,
            alpha: 0.5,
            zOrder: -1010
        });
        this.minimap_bg = new WG.Sprite('minimap_bg.png', {
            parent: this.minimap_cont,
            x: 0,
            y: 0
        });
        new WG.Sprite('dot.png', {
            parent: this.minimap_cont,
            x: 0,
            y: 0,
            tint: 0x00ff00,
            scale: 2
        });
        //this.minimap_bg.anchor.x=1;
        //this.minimap_bg.anchor.y=0;
        // this.mini_gold = new WG.Sprite('gold_ahng.png', {
        //     parent: this.minimap_cont,
        //     x: -80,
        //     y: 80,
        //     tint: 0xffffff,
        //     scale: 1.5
        // });
        //this.mini_gold.visible=false;

        //체험판온리
        if(window.demo)
        {
            let demo_text = new WG.Text(Info.lang("demo_text2"), {
                parent: this.minimap_cont,
                fontFamily: 'NotoSansKR-Regular',
                y: -100,
                x: -100,
                //fill: 0xebe394,
                fontSize: 16*Info.langScale("demo_text2"),
                fontWeight: 'bold',
                align: 'left',
                fill: 0xff0000
            });
            demo_text.anchor.x = 0;
            demo_text.anchor.y = 0;
        }

        this.guide_quest_window();

    }

    static gameUIPositionSet() //UI의 위치를 잡아주는 함수입죠
    {
        let width = this.UIScreen.width;
        let widthExt = this.UIScreen.widthExt;
        let height = this.UIScreen.height;
        let heightExt = this.UIScreen.heightExt;

        this.alert_frame.x = -this.UIScreen.widthExt/2;
        this.alert_frame.y = -this.UIScreen.heightExt/2;
        this.alert_frame.width = this.UIScreen.w;
        this.alert_frame.height = this.UIScreen.h;


        let x = 0;
        for (var row in this.mainMenu) {
            //하단 메뉴
            this.mainMenu[row].cont.x = 0 - (widthExt / 2) + ((width + widthExt) / 6 * x) + ((width + widthExt) / 12);
            this.mainMenu[row].cont.y = height + (heightExt / 2) - 100;
            this.mainMenu[row].bg.scale = ((width + widthExt) / 6) / 90;

            x++;


            //하단 윈도우
            this.mainMenu[row].windowbg.width = width + widthExt;
            this.mainMenu[row].windowbg.height = height + heightExt;
            if (this.mainMenu[row].switch == 1) { //create_bottomUI
                this.mainMenu[row].windowCont.x = 0 - (widthExt / 2);
                this.mainMenu[row].windowCont.y = 0 - (heightExt / 2);
            } else if (this.mainMenu[row].switch == -1) {
                this.mainMenu[row].windowCont.x = 0 - (width + (widthExt / 2));
                this.mainMenu[row].windowCont.y = 0 - (heightExt / 2);
            }
        }


        //조이스틱        
        this.joystick_cont.x = 0 - (widthExt / 2) + 180;
        this.joystick_cont.y = height + (heightExt / 2) - 280;

        //이동윈도우
        this.move.windowbg.width = width + widthExt;
        this.move.windowbg.height = height + heightExt;
        //이동윈도우백버튼
        this.move.back.x = width + widthExt - 100;


        //채팅창
        this.chat.cont.x = this.UIScreen.widthExt/2;

        //상태창
        this.bottomWindow['status'].tap_bg.width = this.UIScreen.w;
        this.oblation.button.x = this.UIScreen.w/2-270;
        this.title.button.x = this.UIScreen.w/2-20;
        this.status_reset_button.x = this.UIScreen.w/2+240;
        this.bottomWindow['status'].stat_cont.x = this.UIScreen.widthExt/2;
        this.bottomWindow['status'].stat_button_cont.x = this.UIScreen.widthExt/2;
        this.bottomWindow['status'].point.x = this.UIScreen.w-20;
        this.bottomWindow['status'].back.x = this.UIScreen.w - 80;
        this.statSaveUI.cont.x = (this.UIScreen.widthExt/2)+WG.Screen.gameSize.width;

        //타이틀창
        this.title.tap_bg.width = this.UIScreen.w;
        if(this.title.listBg) this.title.listBg.width = this.UIScreen.w;
        this.title.back.x = this.UIScreen.w - 80;

        //인벤창
        this.bottomWindow['inven'].tap_bg.width = this.UIScreen.w;
        this.bottomWindow['inven'].ulgem_cont.x = this.UIScreen.widthExt/2;
        this.bottomWindow['inven'].mannequin.cont.x = 150 + this.UIScreen.widthExt/2;
        this.bottomWindow['inven'].slot_cont.x = this.UIScreen.widthExt/2;
        //this.bottomWindow['inven'].invenTapCount['all'].x = this.UIScreen.w - 56;
        //this.bottomWindow['inven'].alldecomp.x = this.UIScreen.w - 56;
        this.bottomWindow['inven'].sub_type.x = this.UIScreen.w - 56;
        this.bottomWindow['inven'].back.x = this.UIScreen.w - 80;

        //스킬창
        this.bottomWindow['skill'].back.x = this.UIScreen.w - 80;
        this.st_plus.x = this.UIScreen.w - 100;
        this.st_minus.x = this.UIScreen.w - 35;
        this.st_window._bg.width = (this.UIScreen.w);
        this.st_window._bg.height = (this.UIScreen.h);

        this.bottomWindow['skill'].tap_bg.width = this.UIScreen.w;
        this.bottomWindow['skill'].active_skill_tap_button.x = this.UIScreen.w/4 * 1;
        this.bottomWindow['skill'].passive_skill_tap_button.x = this.UIScreen.w/4 * 3;

        this.passive_equip.cont.x = this.UIScreen.w / 2;
        this.passive_equip.cont.y = this.UIScreen.h - 120;
        this.passive_equip.bg.width = this.UIScreen.w;
        
        this.bottomWindow['skill'].tap_bg.width = this.UIScreen.w;
        
        this.skill_reset_button.x = this.UIScreen.w - 80,
        //this.skill_tree_button.x = this.UIScreen.w - 100;
        

        //던전창
        this.bottomWindow['dungeon'].tap_bg.width = this.UIScreen.w;
        this.bottomWindow['dungeon'].back.x = this.UIScreen.w - 80;
        let dungeon_type_list =  ['chaos', 'cow', 'dayweek', 'challenge', 'race', 'raid' ,'pvp'];
        let dungeon_open_list = [true,true,false,false,true,false];

        //구매창
        this.bottomWindow['purchase'].tap_bg.width = this.UIScreen.w;
        this.bottomWindow['purchase'].back.x = this.UIScreen.w - 80;

        //퀘스트창
        this.quest.back.x = this.UIScreen.w - 80;
        this.quest.tap_bg.width = this.UIScreen.w;
        this.quest.getall.x = this.UIScreen.w - 80;
        this.quest.listCont.x = this.UIScreen.widthExt/2;
        this.quest.windowbg.width = this.UIScreen.w;
        
        //펫창
        this.pet.windowbg.width = this.UIScreen.w;
        this.pet.listCont.x = this.UIScreen.widthExt/2;
        this.pet.tap_bg.width = this.UIScreen.w;
        this.pet.back.x = this.UIScreen.w - 80;

        //패스창
        this.pass.windowbg.width = this.UIScreen.w;
        this.pass.tap_bg.width = this.UIScreen.w;
        this.pass.back.x = this.UIScreen.w - 80;
        this.pass.listCont.x = this.UIScreen.widthExt/2;

        //랭킹창
        this.rank.back.x = this.UIScreen.w - 80;
        this.rank.tap_bg.width = this.UIScreen.w;
        this.rank.windowbg.width = this.UIScreen.w;

        //우편창
        this.post.tap_bg.width = this.UIScreen.w;
        this.post.back.x = this.UIScreen.w - 80;
        this.post.getall.x = this.UIScreen.w - 80;
        this.post.windowbg.width = this.UIScreen.w;

        //빠른이동창
        this.move.tap_bg.width = this.UIScreen.w;
        this.move.back.x = this.UIScreen.w - 80;
        this.move.mapListCont.x = this.UIScreen.widthExt/2;

        let cnt=0;
        for (let x = 0; x < 5; x++) {
            if(dungeon_open_list[x]){
                this.bottomWindow['dungeon'].buttons[dungeon_type_list[x]].x = this.UIScreen.width / 4 * (2 * (cnt % 2) + 1) + this.UIScreen.widthExt/2;
                this.bottomWindow['dungeon'].buttons[dungeon_type_list[x]].y = 450 + Math.floor(cnt / 2) * (WG.Screen.gameSize.width/2);
                if(this.dd_window.detail[dungeon_type_list[x]])
                    this.dd_window.detail[dungeon_type_list[x]].bg.width = this.UIScreen.w;
                cnt++;
            }

            
        }

        //프로그레스바
        this.progress_bg.x = -(this.UIScreen.w) / 2;
        this.progress_bg.y = 220;
        this.progress_bar.x = -(this.UIScreen.w) / 2 - 135.5;
        this.progress_bar.y = 220;
        this.progress_text.x = -(this.UIScreen.w) / 2;
        this.progress_text.y = 250;

    }
    static refresh_skill() {//스킬대격변

        for(let x=0;x<this.bottomWindow["skill"].skill_button.length;x++)
        {
            this.bottomWindow["skill"].skill_button[x].refresh();
        }
        //let skillCnt = Object.keys(this.target.passive).length - 6;
        let remain_point = this.target.get_skill_point();
        this.st_window.remain.text = Info.lang("able_point") + " : " + remain_point + "\n" + Info.lang("next_point") + " : " + (Math.floor(Info.get_level(this.target.exp) / this.skill_learn_term) + 1) * this.skill_learn_term;
        let tree_info = Info.skill_tree();
        this.graphic.clear();


        if (remain_point > 0) {
            this.on_new("passive");
            this.on_new('skill');
        } else {
            this.off_new("passive");
            this.off_new('skill');
        }
        let c = {
            x: (this.UIScreen.w) / 2,
            y: (this.UIScreen.h) / 2 + 50
        };
        let term = 65;
        
        let passive_cnt = Object.keys(this.target.passive).length;

        for (let row in tree_info) {
            let skill_info = Info.skill(tree_info[row].skill_no, tree_info[row].type,true);

            this.graphic.lineStyle(5, 0xaaaaaa, 0.75);
            /*if (tree_info[row].type == "active") {
                if (this.target.skill_list[skill_info.no]) //배운스킬이라면0xeaca78
                {
                    this.st_window.skill[row].button.defaultTint = 0xffffff;
                    this.st_window.skill[row].button.tint = 0xffffff;
                    this.st_window.skill[row].name.fill = 0xeaca78;
                    this.st_window.skill[row].button.learnable = false;
                    this.st_window.skill[row].button.learn = true;
                    this.graphic.lineStyle(5, 0x00ff00, 0.75);
                } else if (skillCnt == 0 && skill_info.grade == 1) {
                    this.st_window.skill[row].button.defaultTint = 0xaaaaaa;
                    this.st_window.skill[row].button.tint = 0xaaaaaa;
                    this.st_window.skill[row].button.learnable = true;
                    this.st_window.skill[row].button.learn = false;
                } else {
                    this.st_window.skill[row].button.defaultTint = 0x2f2f2f;
                    this.st_window.skill[row].button.tint = 0x2f2f2f;
                    this.st_window.skill[row].name.fill = 0xffffff;
                    this.st_window.skill[row].button.learnable = false;
                    this.st_window.skill[row].button.learn = false;
                }
            } else */if (tree_info[row].type == "passive") {
                let notlearn = false;
                if (this.target.passive[skill_info.no]) {
                    if(this.target.passive[skill_info.no].inuse)
                        this.st_window.skill[row].equip.visible=true;
                    else
                        this.st_window.skill[row].equip.visible=false;

                    this.st_window.skill[row].button.defaultTint = 0xffffff;
                    this.st_window.skill[row].button.tint = 0xffffff;
                    this.st_window.skill[row].name.fill = 0xeaca78;
                    this.st_window.skill[row].button.learnable = false;
                    this.st_window.skill[row].button.learn = true;
                    this.graphic.lineStyle(5, 0x00ff00, 0.75);
                } else if(tree_info[row].given) {
                    if(passive_cnt==0)
                    {
                        this.st_window.skill[row].button.defaultTint = 0xaaaaaa;
                        this.st_window.skill[row].button.tint = 0xaaaaaa;
                        this.st_window.skill[row].button.learnable = true;
                        this.st_window.skill[row].button.learn = false;
                        this.st_window.skill[row].equip.visible=false;
                    }
                    else notlearn = true;
                } else notlearn = true;

                if(notlearn){
                    this.st_window.skill[row].button.defaultTint = 0x2f2f2f;
                    this.st_window.skill[row].button.tint = 0x2f2f2f;
                    this.st_window.skill[row].name.fill = 0xffffff;
                    this.st_window.skill[row].button.learnable = false;
                    this.st_window.skill[row].button.learn = false;
                    this.st_window.skill[row].equip.visible=false;
                }


                
                
            }


            for (let x = 0; x < tree_info[row].relate.length; x++) {
                let rrow = tree_info[row].relate[x];
                this.graphic.moveTo(this.st_window.skill[row].button.x, this.st_window.skill[row].button.y);

                let xx = tree_info[rrow].x * term;
                let yy = tree_info[rrow].y * term * 2;
                this.graphic.lineTo(c.x + xx, c.y + yy);

                //라인 그으면서 확인
                /*if (tree_info[row].type == "active") {
                    if (!this.target.skill_list[tree_info[row].skill_no]) { //배우지 않았는데
                        if (tree_info[rrow].type == "active") {
                            if (this.target.skill_list[tree_info[rrow].skill_no]) //주변에 배운 스킬이 있다면
                            {
                                this.st_window.skill[row].button.defaultTint = 0x999999;
                                this.st_window.skill[row].button.tint = 0x999999;
                                this.st_window.skill[row].button.learnable = true;
                                this.st_window.skill[row].button.learn = false;
                            }
                        } else if (tree_info[rrow].type == "passive") {
                            if (this.target.passive[tree_info[rrow].skill_no]) //주변에 배운 스킬이 있다면
                            {
                                this.st_window.skill[row].button.defaultTint = 0x999999;
                                this.st_window.skill[row].button.tint = 0x999999;
                                this.st_window.skill[row].button.learnable = true;
                                this.st_window.skill[row].button.learn = false;
                            }
                        }
                    }
                } else */if (tree_info[row].type == "passive") {
                    if (!this.target.passive[tree_info[row].skill_no]) { //배우지 않았는데
                        if (tree_info[rrow].type == "active") {
                            if (this.target.skill_list[tree_info[rrow].skill_no]) //주변에 배운 스킬이 있다면
                            {
                                this.st_window.skill[row].button.defaultTint = 0x999999;
                                this.st_window.skill[row].button.tint = 0x999999;
                                this.st_window.skill[row].button.learnable = true;
                                this.st_window.skill[row].button.learn = false;
                            }
                        } else if (tree_info[rrow].type == "passive") {
                            if (this.target.passive[tree_info[rrow].skill_no]) //주변에 배운 스킬이 있다면
                            {
                                this.st_window.skill[row].button.defaultTint = 0x999999;
                                this.st_window.skill[row].button.tint = 0x999999;
                                this.st_window.skill[row].button.learnable = true;
                                this.st_window.skill[row].button.learn = false;
                            }
                        }
                    }
                }


                if(this.st_filter._value)
                {//패시브만 적용
                    let list = [];
                    let passive = skill_info;
    
                    for(let s in passive.stat)
                    {
                        if(passive.stat[s][0] + passive.stat[s][1] * passive.max_level > 0)
                            list.push(s); 
                    }
                    for(let s in passive._stat)
                    {
                        if(passive._stat[s][0] + passive._stat[s][1] * passive.max_level > 0)
                            list.push(s); 
                    }
                    for(let x=0;x<list.length;x++)
                    {
                        if(list[x]==this.st_filter.value){
                            this.st_window.skill[row].button.defaultTint = 0x00ff00;
                            this.st_window.skill[row].button.tint = 0x00ff00;
                            this.st_window.skill[row].name.fill = 0xaaffaa;
                            break;
                        }
                    }
                }

            }

        }

        this.graphic.closePath();


        // let resetSkillCnt=0;
        // for(let row in this.target.skill_list)
        //     resetSkillCnt += this.target.skill_list[row].level-1
        // for(let row in this.target.passive)
        //     resetSkillCnt += this.target.passive[row].level;
        // resetSkillCnt -= 6;
        // this.skill_reset_button_text.text = Info.lang("reset")+"\n{i-smallicon|gem_icon.png|icon} - "+((resetSkillCnt)*100);


        return ;
        
    }
    static refresh_ugem() {
        for (let x = 0; x < Info.get_item_max_grade(); x++) {
            let fontsize = 22;
            this.bottomWindow['inven'].ugem[x + 1].text = Calc.NumberFormat(this.target.wealth.ugem[x + 1]);
            if (this.target.wealth.ugem[x + 1] < 1000000) fontsize = 22;
            else if (this.target.wealth.ugem[x + 1] < 10000000) fontsize = 20;
            else if (this.target.wealth.ugem[x + 1] < 100000000) fontsize = 18;
            else if (this.target.wealth.ugem[x + 1] < 1000000000) fontsize = 16;
            else if (this.target.wealth.ugem[x + 1] < 10000000000) fontsize = 14;
            else fontsize = 10;
            if (this.bottomWindow['inven'].ugem[x + 1].fontSize != fontsize)
                this.bottomWindow['inven'].ugem[x + 1].fontSize = fontsize;
        }
    }
    // static refresh_lgem() {
    //     for (let x = 0; x < Info.get_item_max_grade(); x++) {
    //         let fontsize = 22;
    //         this.bottomWindow['inven'].lgem[x + 1].text = Calc.NumberFormat(this.target.wealth.lgem[x + 1]);
    //         if (this.target.wealth.lgem[x + 1] < 1000000) fontsize = 22;
    //         else if (this.target.wealth.lgem[x + 1] < 10000000) fontsize = 20;
    //         else if (this.target.wealth.lgem[x + 1] < 100000000) fontsize = 18;
    //         else if (this.target.wealth.lgem[x + 1] < 1000000000) fontsize = 16;
    //         else if (this.target.wealth.lgem[x + 1] < 10000000000) fontsize = 14;
    //         else fontsize = 10;
    //         if (this.bottomWindow['inven'].lgem[x + 1].fontSize != fontsize)
    //             this.bottomWindow['inven'].lgem[x + 1].fontSize = fontsize;
    //     }
    // }
    static inventory_item_button(no=null,cont,newicon=true,show="data"){
        if(!no) return null;
        if(!this.target.inventory[no])
        {
            show="info";
        }
        //    console.log(this.target.inventory);
        let item = Info.item(no);

            let UIitem = {};
            UIitem.show = show;
            if(this.target.inventory[no])
            {
                UIitem.data = Info.clone(this.target.inventory[no]);
            }
            else
            {
                UIitem.data = {
                    no:no,
                    count:0,
                    type:item.type,
                    upgrade:0,
                    level:0
                }
            }
            

            //this.bottomWindow["inven"].inventory.push(UIitem);

            
            let img_adj = Info.img_adj_inven(item.img);

            UIitem.data.grade = item.grade;
            UIitem.data._level = item._level;

            UIitem.button = this.createBtn({
                parent: cont,
                name: UIitem.data,
                scale: 2,
                sprite: 'portrait_' + item.grade + '_background.png',
                textFill: 0xffffff,
                callback: function () {
                    let item = Info.clone(this.name);
                    item.info = Info.item(item.no);
                    item.equip = this._equip;
                    gameUI.item_popup(item.no, UIitem.show);
                }
            });
            UIitem.button._equip = false;


            if (item.type == "cloth") {
                img_adj = Info.img_adj(item.img);
                if(item.body_color)
                {
                    UIitem.body = new WG.Sprite(item.body_color+"_body_idle.json", { 
                        parent: UIitem.button,
                        scale: 4,
                        scaleMode: Info.pixel()
                    });
                    UIitem.body.stop = true;
                }
                if(item.body_img)
                {
                    let body_img_adj = Info.img_adj(item.body_img);
                    UIitem.body_img = new WG.Sprite(item.body_img, { 
                        parent: UIitem.button,
                        y:40,
                        scale: 4*body_img_adj.scale,
                        scaleMode: Info.pixel()
                    });
                    UIitem.body_img.anchor.x = body_img_adj.anchor_x;
                    UIitem.body_img.anchor.y = body_img_adj.anchor_y;
                }
                
                UIitem.icon = new WG.Sprite(item.img, {
                    parent: UIitem.button,
                    scaleMode: Info.pixel(),
                    rotation: img_adj.rotate,
                    scale: img_adj.scale / 0.25
                });
            } else {
                //console.log(item);
                UIitem.icon = new WG.Sprite(item.img, {
                    parent: UIitem.button,
                    scaleMode: Info.pixel(),
                    rotation: img_adj.rotate,
                    scale: img_adj.scale / 0.5
                });
            }



            UIitem.icon.anchor.x = img_adj.anchor_x;
            UIitem.icon.anchor.y = img_adj.anchor_y;




            if (item.type == "auxiliary")
                UIitem.icon.width = -UIitem.icon.width;
            UIitem.frame = new WG.Sprite(Info.fGrade(item.grade), {
                parent: UIitem.button,
                scale: 2
            });
            for(let sx=0;sx<item.grade;sx++)
            {
                new WG.Sprite("star"+item.grade+".png", {
                    parent: UIitem.button,
                    x:(0 - ((item.grade-1)*10)/2 + (sx*10)) * 2,
                    y:-40 * 2,
                    //tint:Info.cGrade(product.grade),
                    zOrder:-1
                });
            }
            UIitem.count = new WG.Text(UIitem.data.count, {
                parent: UIitem.button,
                fontFamily: 'NotoSansKR-Regular',
                x: -65,
                y: 58,
                stroke: 0x000000,
                strokeThickness: 3,
                fontSize: 22,
                fill: 0xaaaaaa,
                aling: "left",
                fontWeight: 'bold'
            });
            UIitem.count.anchor.x = 0;

            if (item.type != "usable") {
                UIitem.upgrade = new WG.Text("+" + UIitem.data.upgrade, {
                    parent: UIitem.button,
                    fontFamily: 'NotoSansKR-Regular',
                    x: 65,
                    y: 58,
                    stroke: 0x000000,
                    strokeThickness: 3,
                    fontSize: 22,
                    fill: Info.uGrade(UIitem.data.upgrade),
                    aling: "right",
                    fontWeight: 'bold'
                });
                UIitem.upgrade.anchor.x = 1;

                // new WG.Sprite("upgrade_slider_back.png", {
                //     parent: UIitem.button,
                //     y: 90
                // });
                // UIitem.uSlider = new WG.Sprite("upgrade_slider_fore.png", {
                //     parent: UIitem.button,
                //     y: 90,
                //     x: -60
                // });
                // UIitem.uSlider.width = 0;
                // UIitem.uSlider.anchor.x = 0;

                let count = 0;
                if(this.target.inventory[no]) count = this.target.inventory[no].count;

                if(count<=0)
                {
                    UIitem.notown = new WG.Text(Info.lang("notown"), {
                        parent: UIitem.button,
                        fontFamily: 'NotoSansKR-Regular',
                        fill:0xffffff,
                        stroke: 0x000000,
                        strokeThickness: 3,
                        fontSize: 22 * Info.langScale("notwon"),
                        fontWeight: 'bold'
                    });
                    UIitem.button.alpha = 0.5;
                    newicon=false;
                }
                else
                {
                    UIitem.count.text = count - 1 + "/4";

                    if(count - 1 >= 4)
                        UIitem.count.fill = 0x00ff00;
                    else
                        UIitem.count.fill = 0xaaaaaa;
                }
            }
            UIitem.type = new WG.Text(Info.lang(item.type), {
                parent: UIitem.button,
                fontFamily: 'NotoSansKR-Regular',
                x: -65,
                y: -58,
                stroke: 0x000000,
                strokeThickness: 3,
                fontSize: 18 * Info.langScale(item.type),
                fill: Info.itGrade(item.type),
                align: "left",
                fontWeight: 'bold'
            });
            UIitem.type.anchor.x = 0;

            if (item._level) {
                UIitem._level = new WG.Text(Info.vText(Info.lang("nstep"), {
                    step: item._level
                }), {
                    parent: UIitem.button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xaaaaaa,
                    fontSize: 18 * Info.langScale("nstep"),
                    x: 65,
                    y: -58,
                    stroke: 0x000000,
                    strokeThickness: 3,
                    align: "right",
                    fontWeight: 'bold'
                });
                UIitem._level.anchor.x = 1;
                UIitem.level = new WG.Text(Info.vText(Info.lang("nlv"), {
                    level: UIitem.data.level||0
                }), {
                    parent: UIitem.button,
                    fontFamily: 'NotoSansKR-Regular',
                    fill: 0xaaaaaa,
                    fontSize: 18 * Info.langScale("nlv"),
                    x: 65,
                    y: -38,
                    stroke: 0x000000,
                    strokeThickness: 3,
                    align: "right",
                    fontWeight: 'bold'
                });
                UIitem.level.anchor.x = 1;
            }

            UIitem.equip = new WG.Sprite('n.png', {
                parent: UIitem.button,
                x: -65,
                y: -65
            });
            UIitem.equip.visible=false;
            if(!newicon)
            {
                UIitem.equip.visible=false;
            }
            UIitem.ref = (see=true) =>{
                let item_no = item.no;
                if(this.target.inventory[item_no]){ //보유중
                    if(UIitem.notown)
                    {
                        UIitem.notown.destroy();
                        UIitem.notown=null;
                        UIitem.button.alpha = 1;
                        UIitem.equip.visible=true;
                    }
                    else
                    {
                        if(see){
                            if(UIitem.equip.visible) UIitem.equip.visible=false;
                        }
                        
                    }
                    if(UIitem.data.count != this.target.inventory[item_no].count || UIitem.data.level != this.target.inventory[item_no].level || UIitem.data.upgrade != this.target.inventory[item_no].upgrade)
                    {
                        //console.log("how many");
                        UIitem.data = Info.clone(this.target.inventory[item_no]);
                        if(UIitem.level){
                            UIitem.level.text = Info.vText(Info.lang("nlv"), {
                                level: UIitem.data.level||0
                            });
                        }
                        
                        if(UIitem.data.type=="usable")
                            UIitem.count.text = UIitem.data.count;
                        else{
                            UIitem.count.text = UIitem.data.count - 1 + "/4";
                            if(UIitem.data.count - 1 >= 4)
                                UIitem.count.fill = 0x00ff00;
                            else
                                UIitem.count.fill = 0xaaaaaa;
                        }
                            
                        UIitem.show = "data";
                    }
                    for (let row in this.target.equip) {
                        if(item_no == this.target.equip[row])
                        {
                            UIitem.equip.texture = "e.png";
                            UIitem.equip.visible = true;
                            break;
                        }
                    }
                }
            }
            

            return UIitem;
        
        //return null;
    }
    static refresh_inventory(save = true,maintain=false, init=false,see=true) {
        
        let x;
        //인벤배경크기맞추기
        //console.log("ref_inven");
        let inven_height = 0;
        this.bottomWindow["inven"].invenBg.width = this.UIScreen.w;
        
        this.refresh_ugem();
        this.target.variable_stat();
        this.rewrite_UI(["HPMP", "status"]);
        //this.refresh_lgem();
        //console.log(inventory);

        if(this.bottomWindow['inven'].sub_type.value=="all")
        {//전체필터일경우n제거
            for(let y=0;y<this.bottomWindow['inven'].sub_type.values.length;y++)
                this.bottomWindow['inven'].sub_type.off_new(this.bottomWindow['inven'].sub_type.values[y]);
        }


       



        if(this.inventory_type==2) {
            for(let type in this.bottomWindow['inven'].content)
            {
                for(let sub_type in this.bottomWindow['inven'].content[type]){
                    if(this.bottomWindow['inven'].content[type][sub_type].cont.visible)
                    this.bottomWindow['inven'].content[type][sub_type].cont.visible=false;
                }
            }
            this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].cont.visible=true;
            let cnt = 0;
            if(this.bottomWindow['inven'].sub_type.value=="all")
            {//올인 경우
                let wCount = Math.floor((this.UIScreen.w) / 180);
                let wMargin = (this.UIScreen.w) - (180 * wCount);
                if (wMargin < 0) wMargin = 0;
                for(let x=0;x<this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list.length;x++){
                    let item_no = this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].data.no;
                    let have = false;
    
                    if(this.target.inventory[item_no]){
                        if(this.target.inventory[item_no].count>0){
                            have=true;
                        }
                    }
                    
                    if(have)
                    {
                        if(!this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].button.visible)
                            this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].button.visible=true;
                        this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].ref(see);
    
                        let bx = (cnt % wCount) * 180 + 90 + (wMargin / 2);
                        let by = 700 + (Math.floor(cnt / wCount) * 185);
                        this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].button.x=bx;
                        this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].button.y=by;
    
                        inven_height = this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].button.y;
                        cnt++;
                    }
                    else {
                        this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].button.x=0;
                        this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].button.y=0;
                        if(this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].button.visible)
                            this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].button.visible=false;
                    }
                }
            }
            else
            {
                for(let x=0;x<this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list.length;x++){
                    this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].ref(see);
                    inven_height = this.bottomWindow['inven'].content[this.inventory_tap][this.bottomWindow['inven'].sub_type.value].list[x].button.y;
                    cnt++;
                }
            }
    
            inven_height += 185;
            if(!maintain) this.bottomWindow["inven"].invenCont.set_pos(null,0);
            this.bottomWindow["inven"].invenBg.height = inven_height * 2;
    
            this.bottomWindow["inven"].invenCont.pointupcallback();
    
            

            if(cnt==0)
                this.bottomWindow["inven"].empty.visible=true;
            else
                this.bottomWindow["inven"].empty.visible=false;
        }//인벤 대격변
        else if(this.inventory_type==1)
        {
            let inventory = {};
            if(init)
                inventory = this.target.categorized_inventory("all","all",1);
            else
                inventory = this.target.categorized_inventory(this.inventory_tap,this.bottomWindow['inven'].sub_type.value,1);

            if(Object.keys(inventory).length==0)
                this.bottomWindow["inven"].empty.visible=true;
            else
                this.bottomWindow["inven"].empty.visible=false;
            for (let row in inventory) {
                //console.log(row);
                let chk = false;
                for (x = 0; x < this.bottomWindow["inven"].inventory.length; x++) {
                    if (this.bottomWindow["inven"].inventory[x]['data'].no == inventory[row].no) {
                        chk = true;
                        break;
                    }
                }
                //console.log(row, chk);
                if (chk) {
                    if (inventory[row].count <= 0) { //없으면 미소유 표기
                        // let uiitem = this.inventory_item_button(inventory[row].no,this.bottomWindow["inven"].invenCont);
                        // if(uiitem) this.bottomWindow["inven"].inventory.push(uiitem);
                        // = 
                    } else {
                        if(this.bottomWindow['inven'].inventory[x].notown)
                        {
                            this.bottomWindow['inven'].inventory[x].show = "data";
                            this.bottomWindow['inven'].inventory[x].button.alpha=1;
                            this.bottomWindow['inven'].inventory[x].notown.destroy();
                            this.bottomWindow['inven'].inventory[x].notown=null;
                            delete this.bottomWindow['inven'].inventory[x].notown;
                        }
                        if (inventory[row].type != "usable") {
                            this.bottomWindow["inven"].inventory[x].count.text = inventory[row].count - 1 + "/4";
                            if(inventory[row].count - 1 >= 4)
                                this.bottomWindow["inven"].inventory[x].count.fill = 0x00ff00;
                            else
                                this.bottomWindow["inven"].inventory[x].count.fill = 0xaaaaaa;
                            
                            // let gage = (inventory[row].count - 1) / Math.pow(inventory[row].upgrade + 1, 2);
                            // if (gage > 1) gage = 1;
                            // else if (gage < 0) gage = 0;
                            //this.bottomWindow["inven"].inventory[x].uSlider.width = 120 * gage;
                        } else {
                            this.bottomWindow["inven"].inventory[x].count.text = inventory[row].count;
                        }
                        this.bottomWindow["inven"].inventory[x].data.count = inventory[row].count;

                        if (this.bottomWindow["inven"].inventory[x].level)
                            this.bottomWindow["inven"].inventory[x].level.text = Info.vText(Info.lang("nlv"),{level:inventory[row].level});

                        this.bottomWindow["inven"].inventory[x].data.upgrade = inventory[row].upgrade;
                        if (this.bottomWindow["inven"].inventory[x].upgrade)
                        {
                            this.bottomWindow["inven"].inventory[x].upgrade.text = "+" + inventory[row].upgrade;
                            this.bottomWindow["inven"].inventory[x].upgrade.fill = Info.uGrade(inventory[row].upgrade);
                        }
                            

                    }
                } else {
                    //if (inventory[row].count > 0) {

                        let uiitem = this.inventory_item_button(inventory[row].no,this.bottomWindow["inven"].invenCont);
                        if(uiitem) this.bottomWindow["inven"].inventory.push(uiitem);

                        
                    //}
                }
            }
            let cnt = 0;
            //console.log(this.bottomWindow["inven"].inventory[23]);

            //정렬하기
            for (x = 0; x < this.bottomWindow["inven"].inventory.length; x++) {
                for (let y = x; y < this.bottomWindow["inven"].inventory.length; y++) {
                    if(x!=y)
                    {
                        let swap=false;
                        if(this.bottomWindow["inven"].inventory[x]['data'].grade<this.bottomWindow["inven"].inventory[y]['data'].grade)
                            swap = true;
                        else if(this.bottomWindow["inven"].inventory[x]['data'].grade==this.bottomWindow["inven"].inventory[y]['data'].grade)
                        {
                            if(this.bottomWindow['inven'].sub_type.value=="all"){
                                if(this.bottomWindow["inven"].inventory[x]['data']._level<this.bottomWindow["inven"].inventory[y]['data']._level)
                                swap = true;
                            }
                            else{
                                if(this.bottomWindow["inven"].inventory[x]['data']._level>this.bottomWindow["inven"].inventory[y]['data']._level)
                                    swap = true;
                            }
                        }
                            

                        if(swap)
                        {
                            let temp = this.bottomWindow["inven"].inventory[x];
                            this.bottomWindow["inven"].inventory[x] = this.bottomWindow["inven"].inventory[y];
                            this.bottomWindow["inven"].inventory[y] = temp;
                        }
                    }
                }
            }

            
            for (x = 0; x < this.bottomWindow["inven"].inventory.length; x++) {
                //console.log(this.bottomWindow["inven"].inventory[x]['data'].no)
                let chk = false;
                for (let row in inventory) {
                    if (this.bottomWindow["inven"].inventory[x]['data'].no == inventory[row].no) {
                        
                        if (!inventory[row])
                            chk = false;
                        else
                            chk = true;
                        break;
                    }
                }
                //if(this.bottomWindow['inven'].sub_type.value!="all") chk=true;

                if (!chk) {
                    //지우지 말기
                    // this.bottomWindow["inven"].inventory[x].button.visible=false;
                    // this.bottomWindow["inven"].inventory[x].button.x=0;
                    // this.bottomWindow["inven"].inventory[x].button.y=0;
                    //지우기
                    delete this.bottomWindow["inven"].inventory[x].data;
                    this.bottomWindow["inven"].inventory[x].button.destroy();
                    delete this.bottomWindow["inven"].inventory[x].button;
                    delete this.bottomWindow["inven"].inventory.splice(x, 1)[0];
                    x--;
                } else {
                    
                    let wCount = Math.floor((this.UIScreen.w) / 180);
                    let wMargin = (this.UIScreen.w) - (180 * wCount);
                    if (wMargin < 0) wMargin = 0;
                    let bx = (cnt % wCount) * 180 + 90 + (wMargin / 2);
                    let by = 700 + (Math.floor(cnt / wCount) * 185);
                    this.bottomWindow["inven"].inventory[x].button.x = bx;
                    this.bottomWindow["inven"].inventory[x].button.y = by;
                    let item = Info.item(this.bottomWindow["inven"].inventory[x].data.no);
                    //this.bottomWindow["inven"].inventory[x]._equip = false;
                    
                    let alert = 'empty_sprite.png';
                    if(this.target.inventory[item.no])
                    {
                        if(this.target.inventory[item.no].new)
                        {
                            delete this.target.inventory[item.no].new;
                            alert = 'n.png';
                            //this.bottomWindow["inven"].inventory[x].button._equip = true;
                        }
                        else
                        {
                            this.bottomWindow["inven"].inventory[x].button._equip = false;
                        }
                        if (typeof this.target.equip[item.type] != 'undefined') {
                            if (this.target.equip[item.type] == item.no) {
                                
                                alert = 'e.png';
                                this.bottomWindow["inven"].inventory[x].button._equip = true;
                            }
                        }
        
                        this.bottomWindow["inven"].inventory[x].equip.texture = alert;
                        this.bottomWindow["inven"].inventory[x].equip.visible = true; 
                    }
                    
                    cnt++;
                    inven_height = by + 185;
                }


            }
            this.bottomWindow["inven"].invenBg.height = inven_height * 2;
            //this.bottomWindow["inven"].invenBg.height = this.bottomWindow["inven"].invenCont.height


            // let tapCount = {};
            // let fullCount = 0;
            // for(let row in this.target.inventory)
            // {
            //     if(this.target.inventory[row].count>0)
            //     {
            //         fullCount++;
            //         let type = this.target.inventory[row].type;
            //         if(type=="usable")
            //         {
            //             type="etc_usable";
            //         }
            //         if(!tapCount[type]) tapCount[type] = 1;
            //         else tapCount[type]++;
            //     }
            //     else
            //     {
            //         delete this.target.inventory[row];
            //     }
            // }
            // for(let row in tapCount)
            //     this.bottomWindow['inven'].invenTapCount[row].text = tapCount[row];
            // this.bottomWindow['inven'].invenTapCount['all'].text = fullCount+"/"+this.target.wealth.inven;



            // if(fullCount>=this.target.wealth.inven) 
            // {
            //     this.bottomWindow['inven'].invenTapCount['all'].fill = 0xff0000;
            //     if(!this.target.buff['heavy']) this.target.add_buff('heavy',9999999999);
            // }
            // else 
            // {
            //     this.bottomWindow['inven'].invenTapCount['all'].fill = 0xffffff;
            //     if(this.target.buff['heavy']) this.target.buff['heavy']=0;
            // }


            this.bottomWindow['inven'].mannequin.set_weapon(0);
            this.bottomWindow['inven'].mannequin.set_auxiliary(0);
            this.bottomWindow['inven'].mannequin.set_cloth(0);
            this.bottomWindow['inven'].mannequin.set_weapon(this.target.equip.weapon);
            this.bottomWindow['inven'].mannequin.set_auxiliary(this.target.equip.auxiliary);
            this.bottomWindow['inven'].mannequin.set_cloth(this.target.equip.cloth);

            for (let row in this.target.equip) {
                let item = Info.item(this.target.equip[row]);
                let img_adj = Info.img_adj_inven(item.img);
                this.bottomWindow['inven'].slot[row].icon.texture = item.img;
                this.bottomWindow['inven'].slot[row].icon.scale = img_adj.scale;
                this.bottomWindow['inven'].slot[row].icon.rotation = img_adj.rotate;
                this.bottomWindow['inven'].slot[row].icon.anchor.x = img_adj.anchor_x;
                this.bottomWindow['inven'].slot[row].icon.anchor.y = img_adj.anchor_y;
                this.bottomWindow['inven'].slot[row].button.sprite.texture = 'portrait_' + item.grade + '_background.png';
                this.bottomWindow['inven'].slot[row].frame.texture = 'portrait_' + item.grade + '.json';
                this.bottomWindow['inven'].slot[row].frame.speed = 1000;
                if (row == "auxiliary") this.bottomWindow['inven'].slot[row].icon.width = -this.bottomWindow['inven'].slot[row].icon.width;
            }

            if(cnt==0)
                this.bottomWindow["inven"].empty.visible=true;
            else
                this.bottomWindow["inven"].empty.visible=false;
            if(!maintain){
                this.bottomWindow['inven'].invenCont.move_pos.y = 0;
                this.bottomWindow['inven'].invenCont.y = 0;
                this.child_ref(this.bottomWindow["inven"].invenCont, new Date().getTime());
            }
        }


        

        

        this.bottomWindow['inven'].mannequin.set_weapon(0);
        this.bottomWindow['inven'].mannequin.set_auxiliary(0);
        this.bottomWindow['inven'].mannequin.set_cloth(0);
        this.bottomWindow['inven'].mannequin.set_weapon(this.target.equip.weapon);
        this.bottomWindow['inven'].mannequin.set_auxiliary(this.target.equip.auxiliary);
        this.bottomWindow['inven'].mannequin.set_cloth(this.target.equip.cloth);

        for (let row in this.target.equip) {
            let item = Info.item(this.target.equip[row]);
            let img_adj = Info.img_adj_inven(item.img);
            this.bottomWindow['inven'].slot[row].icon.texture = item.img;
            this.bottomWindow['inven'].slot[row].icon.scale = img_adj.scale;
            this.bottomWindow['inven'].slot[row].icon.rotation = img_adj.rotate;
            this.bottomWindow['inven'].slot[row].icon.anchor.x = img_adj.anchor_x;
            this.bottomWindow['inven'].slot[row].icon.anchor.y = img_adj.anchor_y;
            this.bottomWindow['inven'].slot[row].button.sprite.texture = 'portrait_' + item.grade + '_background.png';
            this.bottomWindow['inven'].slot[row].frame.texture = 'portrait_' + item.grade + '.json';
            this.bottomWindow['inven'].slot[row].frame.speed = 1000;
            if (row == "auxiliary") this.bottomWindow['inven'].slot[row].icon.width = -this.bottomWindow['inven'].slot[row].icon.width;
        }

        
        
        
        
        //console.log(inventory);


        //if (save) //Data.saveHero(this.target, ["inventory"]);
    }

    static daily_reward_popup()
    {
        network.get_server_time((stime)=>{
            let birth = Calc.dayStamp(new Date(this.target.birth_time));
            let today = Calc.dayStamp(new Date(stime));
            let day = today - birth + 1;
    
            if(!this.target.pass.daily_reward)
            {
                this.target.pass.daily_reward = {fre:{},pre:{},prog:0,day:0};
            }
    
            if(this.target.pass.daily_reward.day < day)
            {
                this.target.pass.daily_reward.day = day;
                this.target.pass.daily_reward.prog++;
            }
            else return;
    
            let prog = this.target.pass.daily_reward.prog;
            if(this.target.pass.daily_reward.fre[prog]) return;
            
            if(prog<=28)
            {
                
    
                if (this.daily_reward_window != null) {
                    this.daily_reward_window.destroy();
                    this.daily_reward_window = null;
                }
                this.daily_reward=false;
    
                let cx = (this.UIScreen.width) / 2;
                let cy = (this.UIScreen.height) / 2;
    
                this.daily_reward_window = new WG.Container({
                    parent: this.rootCont,
                    x: cx,
                    y: cy,
                    scale: 0.01,
                    alpha: 1,
                    zOrder: -9999
                });
                this.daily_reward_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
    
                new WG.Sprite('700910bg.png', {
                    parent: this.daily_reward_window,
                    alpha:0.9
                });
    
                new WG.Sprite('popup_title_1.png', {
                    parent: this.daily_reward_window,
                    x: 0,
                    y: -455
                });
                new WG.Text(Info.lang("daily_reward"), {
                    parent: this.daily_reward_window,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 30,
                    x: 5,
                    y: -455,
                    align: "center",
                    fontWeight: 'bold',
                    fill: 0xeaca78,
                    stroke: 0x2c1408,
                    strokeThickness: 4
                });
                
                new WG.Text(prog+Info.lang("_day"), {
                    parent: this.daily_reward_window,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 24,
                    x: 0,
                    y: -380,
                    align: "center",
                    fontWeight: 'bold',
                    fill: 0x00aa00
                });
    
                let list = Info.pass_list("daily_reward");
    
                let cnt = 0;
                let day = 1;
                let rewards = {};
                for(let row in list)
                {
                    let type = list[row].fre[0][0];
                    let count = list[row].fre[0][2];
                    let reward = this.wealth_portrait(this.daily_reward_window,type,count,1);
                    reward.x = 48*(cnt%14+1)-350 + 14;
                    reward.y = Math.floor(cnt/14)*130-300;
    
                    let color = 0xffffff;
                    if(day == prog) color = 0x00aa00;
    
                    new WG.Text(day+Info.lang("day"), {
                        parent: reward,
                        fontFamily: 'NotoSansKR-Regular',
                        y:60,
                        fill: color,
                        fontWeight:"bold",
                        fontSize: 18,
                        align: "center",
                        alpha:0.8
                    });
    
                    if(this.target.pass.daily_reward.fre[row])
                    {
                        new WG.Sprite('stamp.png', {
                            parent: reward,
                            alpha:0.8
                        });
                    }
                    rewards[row] = reward;
    
                    day++;
                    cnt+=2;
                }
    
                backbutton(()=>{
                    if(this.daily_reward_window)
                    {
                        this.alert(1,"selectdailyreward");
                        return -1;
                    }
                    else return 0;
                });
    
                
                let button1 = this.createBtn({ //버튼1
                    parent: this.daily_reward_window,
                    x: 0,
                    y: 325,
                    text: Info.lang("attendance"),
                    fontSize: 20 * Info.langScale("attendance"),
                    sprite: 'normal_long_button.png',
                    textFill: 0xffffff,
                    fontWeight:"bold",
                    callback: () => {
                        if(!this.daily_reward)
                        {
                            this.daily_reward=true;
    
                            soundManager.playSound("complete");
                            let stamp = new WG.Sprite('stamp.png', {
                                parent: rewards[prog],
                                alpha:0.8,
                                scale:0.01
                            });
    
                            new WG.Action(stamp, {
                                value: "scale",
                                to: 1,
                                duration: 600,
                                delay: 0,
                                easing: WG.Easing.easeOutElastic,
                                onComplete: () => {
                                    new WG.Action(this.daily_reward_window, {
                                        value: "width",
                                        to: 0.01,
                                        duration: 200,
                                        delay: 0,
                                        easing: WG.Easing.easeInExpo,
                                        onComplete: () => {
                                            if(!this.target.pass.daily_reward.fre[prog])
                                            {
                                                this.target.pass.daily_reward.fre[prog]=1;
                                                let reward = list[prog].fre;
                                                for (let x = 0; x < reward.length; x++) {
                                                    if (reward[x][0] == "item") {
                                                        gameManager.player_get_item(reward[x][1], reward[x][2])
                                                    } else {
                                                        switch (reward[x][0]) {
                                                            case 'lgem':
                                                            case 'ugem':
                                                                this.target.get_wealth(reward[x][0], [reward[x][1], reward[x][2]]);
                                                                break;
                                                            case 'title':
                                                                this.target.add_title(reward[x][2]);
                                                                break;
                                                            default:
                                                                this.target.get_wealth(reward[x][0], reward[x][2]);
                                                                break;
                                                        }
                                                        if(reward[x][0]!="title")
                                                        this.alert(1, Info.vText(Info.lang("get_" + reward[x][0]), {
                                                            grade: reward[x][1],
                                                            count: reward[x][2]
                                                        }));
                                                    }
                                                }
                                                //Data.saveHero(this.target,["pass"],true);
                                                network.log("daily_reward","reward",{prog:prog,reward:reward});
                                                this.daily_reward_window.destroy();
                                                this.daily_reward_window=null;
                                            }
                                        }
                                    });
                                }
                            });
    
                            
                        }
                    }
                });
                
                if(this.target.pass.daily_reward.fre[prog]) 
                {
                    button1.alpha=0.6;
                }
    
    
                this.daily_reward_window.scale.y = 1;
                new WG.Action(this.daily_reward_window, {
                    value: "scale",
                    to: 1,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {
    
                    }
                });
            }
        });
        
    }
    static offline_reward_popup()
    {
        let real_now = network.date().realTime();
        if(real_now-this.target.login_time>=1800000)
        {
            let time = Math.floor((real_now - this.target.login_time)/1800000);
            if(time>24) time=24;
            let exp = this.target.min_exp * 8 * time;
            let gold = Math.floor(Math.pow(Info.get_level(this.target.exp),1/2) * 2400 * time);

            if (this.offline_reward_window != null) {
                this.offline_reward_window.destroy();
                this.offline_reward_window = null;
            }
    
            let cx = (this.UIScreen.width) / 2;
            let cy = (this.UIScreen.height) / 2;
    
            this.offline_reward_window = new WG.Container({
                parent: this.rootCont,
                x: cx,
                y: cy,
                scale: 0.01,
                alpha: 1,
                zOrder: -9999
            });
            this.offline_reward=false;
            this.offline_reward_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
    
            new WG.Sprite('450500bg.png', {
                parent: this.offline_reward_window,
                alpha:0.9
            });

            backbutton(()=>{
                if(this.offline_reward_window)
                {
                    this.alert(1,"selectofflinereward");
                    return -1;
                }
                else return 0;
            });
    
            this.createBtn({ //버튼1
                parent: this.offline_reward_window,
                x: 0,
                y: 150,
                text: Info.lang("get"),
                fontSize: 20 * Info.langScale("get"),
                sprite: 'normal_long_button.png',
                textFill: 0xffffff,
                fontWeight:"bold",
                callback: () => {
                    if(!this.offline_reward)
                    {
                        this.offline_reward=true;
                        new WG.Action(this.offline_reward_window, {
                            value: "width",
                            to: 0.01,
                            duration: 200,
                            delay: 0,
                            easing: WG.Easing.easeInExpo,
                            onComplete: () => {
                                this.alert(1,Info.vText(Info.lang("get_gold"),{count:Calc.NumberFormat(gold)}));
                                this.alert(1,Info.vText(Info.lang("get_exp"),{count:Calc.NumberFormat(exp)}));
                                this.target.get_wealth("gold",gold);
                                this.target.get_exp(exp);
                                this.offline_reward_window.destroy();
                                this.offline_reward_window = null;
                                this.target.login_time=real_now;

                                //Data.saveHero(this.target,['exp','wealth'],true)
                                network.log("offline_reward","reward",{exp:exp,gold:gold});
                            }
                        });
                    }
                    
                }
            });
            // let button2 = this.createBtn({ //버튼2
            //     parent: this.offline_reward_window,
            //     x: 0,
            //     y: 200,
            //     sprite: 'positive_long_button.png',
            //     textFill: 0xffffff,
            //     callback: () => {
            //         if(!this.offline_reward)
            //         {
                        
            //             Data.rewardedAd(() => {
            //                 Data.loadrewarded();
            //                 this.offline_reward=true;
            //                 gold*=2;
            //                 exp*=2;

            //                 new WG.Action(this.offline_reward_window, {
            //                     value: "width",
            //                     to: 0.01,
            //                     duration: 200,
            //                     delay: 0,
            //                     easing: WG.Easing.easeInExpo,
            //                     onComplete: () => {
            //                         this.alert(1,Info.vText(Info.lang("get_gold"),{count:Calc.NumberFormat(gold)}));
            //                         this.alert(1,Info.vText(Info.lang("get_exp"),{count:Calc.NumberFormat(exp)}));
            //                         this.target.get_wealth("gold",gold);
            //                         this.target.get_exp(exp);
            //                         this.offline_reward_window.destroy();
            //                         this.offline_reward_window = null;
            //                         this.target.login_time=real_now;
            //                     }
            //                 });
            //             });
            //         }
                    
            //     }
            // });
            // new WG.Text("{i-smallIcon|ad_icon.png|itemIcon} "+Info.lang("ad_and_get_double"), {
            //     parent: button2,
            //     fontFamily: 'NotoSansKR-Regular',
            //     fill: 0xffffff,
            //     fontWeight:"bold",
            //     fontSize: 18 * Info.langScale("ad_and_get_double"),
            //     align: "center"
            // });
    
            new WG.Sprite('bitic_icon.png', {
                parent: this.offline_reward_window,
                y: -220
            });
            //console.log(gold,exp);
            new WG.Text(Info.vText(Info.lang("offline_reward"),{gold:Calc.NumberFormat(gold),exp:Calc.NumberFormat(exp),time:time}), {
                parent: this.offline_reward_window,
                fontFamily: 'NotoSansKR-Regular',
                y: -25,
                fontSize: 22 * Info.langScale("offline_reward"),
                fill: 0xffffff,
                align: "center",
                stroke: 0x000000,
                strokeThickness: 3,
                multiStyle:{
                    "green":{
                        fill:0x2acc2a
                    }
                }
            });
    
    
    
            this.offline_reward_window.scale.y = 1;
            new WG.Action(this.offline_reward_window, {
                value: "scale",
                to: 1,
                duration: 200,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {
    
                }
            });
        }
    }

    static load(on, callback = function () {}) {
        if (on) {
            this.isLoad = 0;
            new WG.Action(this.loading_screen, {
                value: "y",
                to: -(100 + this.UIScreen.heightExt / 2),
                duration: 500,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {
                    this.isLoad = 1;
                    callback();
                }
            });
        } else {
            this.isLoad = 0;
            new WG.Action(this.loading_screen, {
                value: "y",
                to: (this.UIScreen.h + 200),
                duration: 500,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {
                    this.loading_screen.y = -(this.UIScreen.height + (this.UIScreen.heightExt * 2) + 200);
                    this.isLoad = -1;
                    callback();
                }
            });
        }
    }

    static width() {
        return this.UIScreen.w;
    }
    static height() {
        return this.UIScreen.h;
    }
    static guide_reward(no) {
        
        network.log("guide","reward",{value:no});

        let guide = Info.get_guide(no);
        let pre_guide = Info.get_guide(no+1);

        if(guide)
        {//앞의 가이드가 존재하다면
            for(let row in guide.exclamation)
            {
                this.off_exclamation(guide.exclamation[row]);
            }
            for(let row in guide.reward)
            {
                switch(guide.reward[row].type)
                {
                    case 'gem':
                        actionManager.get_wealth("gem", this.guide.button.getGlobalPosition(), this['gemicon'].getGlobalPosition(), 5, 2.5, () => {
                            this.target.get_wealth("gem", guide.reward[row].value);
                        });
                        break;
                    case 'gold':
                        actionManager.get_wealth("gold", this.guide.button.getGlobalPosition(), this['goldicon'].getGlobalPosition(), 5, 2.5, () => {
                            this.target.get_wealth("gold", guide.reward[row].value);
                        });
                        break;
                    case 'chaos':
                        this.target.get_wealth("chaos", guide.reward[row].value);
                        this.alert(1, Info.vText(Info.lang("get_chaos"), {
                            count: guide.reward[row].value
                        }));
                        break;
                    case 'cow':
                        this.target.get_wealth("cow", guide.reward[row].value);
                        this.alert(1, Info.vText(Info.lang("get_cow"), {
                            count: guide.reward[row].value
                        }));
                        break;
                    case 'dayweek':
                        this.target.get_wealth("dayweek", guide.reward[row].value);
                        this.alert(1, Info.vText(Info.lang("get_dayweek"), {
                            count: guide.reward[row].value
                        }));
                        break;
                    case 'challenge':
                        this.target.get_wealth("challenge", guide.reward[row].value);
                        this.alert(1, Info.vText(Info.lang("get_challenge"), {
                            count: guide.reward[row].value
                        }));
                        break;
                    case 'exp':  
                        actionManager.get_wealth("exp", this.guide.button.getGlobalPosition(), this['expicon'].getGlobalPosition(), 5, 2.5, () => {
                            this.target.get_exp(guide.reward[row].value);
                        })
                        break;
                    case 'exp_percent':  
                        actionManager.get_wealth("exp", this.guide.button.getGlobalPosition(), this['expicon'].getGlobalPosition(), 5, 2.5, () => {
                            this.target.get_exp(guide.reward[row].value,0,"percent");
                        })
                        break;
                    case 'levelup':  
                        actionManager.get_wealth("exp", this.guide.button.getGlobalPosition(), this['expicon'].getGlobalPosition(), 5, 2.5, () => {
                            this.target.get_exp(guide.reward[row].value,0,"level");
                        })
                        break;
                    case 'ugem':
                        this.target.get_wealth("ugem", guide.reward[row].value);
                        this.alert(1, Info.vText(Info.lang("get_ugem"), {
                            grade: guide.reward[row].value[0],
                            count: guide.reward[row].value[1]
                        }));
                        break;
                    case 'item':
                        gameManager.player_get_item(guide.reward[row].value, guide.reward[row].cnt);
                        break;
                    case 'ticket_weapon':
                        this.target.get_wealth("ticket_weapon", guide.reward[row].value);
                        this.alert(1, Info.vText(Info.lang("get_ticket_weapon"), {
                            count: guide.reward[row].value
                        }));
                        break;
                }
            }
        }

        if(pre_guide)
        {
            //console.log(pre_guide);
            for(let row in pre_guide.exclamation)
            {
                this.on_exclamation(pre_guide.exclamation[row]);
            }
            if(pre_guide.event)
            {
                switch(pre_guide.event)
                {
                    case 1:
                        let now_map = Info.map(this.nowMap());
                        if(now_map.type=="town")
                        {
                            for(let row in this.mainMenu)
                            {
                                if(this.mainMenu[row].windowCont.visible)
                                    this.click_main_menu(row);
                            }
                        
                            let map = Info.map(101);
                            this.alert(4,Info.vText(Info.lang("map_open"),{name:map.name}));
                            Camera.set_target(gameManager.gate[0]);
                            gameManager.gate[0].gate_open();
                            new WG.Timer({
                                duration: 3000,
                                delay: 0,
                                onStart: null,
                                onProgress: null,
                                onComplete: ()=>{
                                    Camera.set_target(this.target);
                                }
                            });
                        }
                        break;
                }
            }
        }

        return ;
    }
    static guide_check(no, cnt = 0, type = "none") {
    
        let guide = Info.get_guide(no);
        if(guide)
        {
            //console.log(no,guide);
            if(!this.target.guide[no]) this.target.guide[no]=0;
            switch(guide.object) {
                case '':
                    return 1;
                case 'equip_item':
                    if (this.target.equip.weapon && this.target.equip.auxiliary && this.target.equip.cloth)
                        return 1;
                    else return 0;
                case 'buy_novice_posion':
                    if(this.target.level >= 60) return 1;
                    if (this.target.daily_shop.daily.novice_product){
                        this.off_exclamation("novice_posion");
                        return 1;
                    }
                    else return 0;
                case 'use_novice_posion':
                    if(this.target.level >= 60) return 1;
                    if (this.target.buff['novice']) return 1;
                    else return 0;
                case 'pass_map':
                    if(Map.info.type=="field"){
                        if(this.target.map > guide.target) return 1;
                    }
                    return 0;
                case 'use_pet':
                    if (this.target.pet)
                        return 1;
                    else return 0;
                case 'monster_hunt':
                    if (type == "monster")
                        this.target.guide[no] += cnt;
                    return this.target.guide[no];
                case 'monster_index':
                    if(this.target.monster_index[guide.target])
                        return this.target.monster_index[guide.target].level;
                    else
                        return 0;
                case 'progress':
                    if (this.target.progress[guide.target]) return 1;
                    else return 0;
                case 'level':
                    return this.target.level;   
                case 'stat':
                    if(guide.target=="all")
                    {
                        let obj = 0;
                        for(let row in this.target.stat){
                            if(row!="obl")
                            {
                                obj += this.target.stat[row];
                            }
                        }
                        return obj;
                    }
                    else
                        return this.target.stat[guide.target];   
                case 'skill_learn': 
                    if (this.target.skill[0]) return 1;
                    else return -2;
                case 'skill_levelup':
                    for(let row in this.target.skill_list)
                    {
                        if(this.target.skill_list[row].level>=2)
                            return 1;
                    }
                    return 0;
                case 'oblation':
                    if (this.target.guide[no] == 0) {
                        for(let row in this.target.stat.obl)
                        {
                            if(this.target.stat.obl[row]>0)
                                return 1;
                        }
                    }
                    return -2;
                case 'use_passive':
                    for(let row in this.target.passive)
                    {
                        if(this.target.passive[row].inuse)
                            return 1;
                    }
                    return 0;
                case 'passive_levelup':
                    for(let row in this.target.passive)
                    {
                        if(this.target.passive[row].level>=2)
                            return 1;
                    }
                    return 0;
                case 'item_levelup':
                    let best = 0;
                    if (this.target.guide[no] < 10) {
                        for (let row in this.target.inventory) {
                            if (this.target.inventory[row].level > best) {
                                best = this.target.inventory[row].level;
                            }
                        }
                        return best;
                    }
                    return -2;
                case 'item_upgrade':
                    if (this.target.guide[no] == 0) {
                        for (let row in this.target.inventory) {
                            if (this.target.inventory[row].upgrade > 0) {
                                return 1;
                            }
                        }
                    }
                    return -2;
                case 'quick_slot':
                    if (this.target.guide[no] == 0) {
                        for (let x = 0; x < this.item_quick.length; x++) {
                            if (this.item_quick[x]) {
                                return 1;
                            }
                        }
                    }
                    return -2;
                case 'summon':
                    if (type == "summon")
                        this.target.guide[no] += cnt;
                    return -2;
                case 'use_title':
                    if(this.target.title.inuse) return 1;
                    else return 0;
                case 'enter':
                    if (this.target.guide[no] == 0) {
                        if (Map.info.sub_type == guide.target) {
                            return 1;
                        }
                    }
                    return -2;
                case 'stat_reset':
                    if (this.target.guide[no] == 0) {
                        let stat = this.target.stat;
                        let total = stat.str + stat.hea + stat.int + stat.dex + stat.wil + stat.luc;
                        if(total<=20) return 1;
                        else return 0;
                    }
                    return -2;
                case 'buff_posion3':
                    let pcnt = 0;
                    let plist = [200301,200302,200303,200304];
                    for(let x=0;x<plist.length;x++)
                    {
                        if(this.target.inventory[plist[x]])
                            pcnt++;
                        
                    }
                    return pcnt;
                case 'buff3':
                    let bcnt = 0;
                    let blist = ["novice","exp","speed","power"];
                    for(let x=0;x<blist.length;x++)
                    {
                        if (this.target.buff[blist[x]])
                            bcnt++;
                    }
                    return bcnt;
                case 'use_item_all':
                    if (this.target.inventory[guide.target]) return 0;
                    else return 1;
                case 'quest_all':
                    if (this.target.guide[no] == 0) {
                        for (let row in this.target.quest) {
                            if (this.target.quest[row].now > 0) {
                                return 1;
                            }
                        }
                    }
                    return -2;
                default:
                    return 0;
            }
        }
        else return 0;
    
    }

    static update() {
        let now = new Date().getTime();
        let real_now = new Date().realTime();
        this.UI_update(now);

        
        //console.log(this.afk_term());
        if(this.afk_term()>=1000)//자동 절전모드
        {
            gameManager.community_move_tick = real_now+200;
        //     if(this.rootCont.visible) this.go_view_off();
        }

        if (this.target.guide[0] != -1) {
            let guide = Info.guide();
            if(!this.guide.button.visible)
                this.guide_on();
            for (let g = 0; g < guide.length; g++){
                let x=g+1;
                //console.log("guide : "+x);
                if (!this.target.guide[x]) this.target.guide[x]=0;
                if (this.target.guide[x] != -1) {
                    let cnt = this.guide_check(x);
                    if (this.guide.no != x) {
                        //console.log("guide!")
                        this.guide.cnt=0;
                        this.guide.title.text = Info.lang("guide_quest") + "[" + (x) + "/" + (guide.length) + "]";
                        this.guide.quest.text = Info.lang("guide" + x + "_quest");
                        if (this.target.guide[x] >= Info.gLim(x))
                        {
                            this.on_new("guide");
                            this.guide.prog.text = "(" + Info.lang("complete") + ")";
                        }
                        else
                        {
                            this.off_new("guide");
                            this.guide.prog.text = "(" + this.target.guide[x] + "/" + Info.gLim(x) + ")";
                        }
                        
                        let reward_text = Info.get_guide_reward_text(x);
                        this.guide.reward.text = Info.lang("reward") + "\n" + reward_text[0];
                        //console.log(reward_text);
                        if(reward_text[1]>=4) this.guide.reward.scale=0.8;
                        else this.guide.reward.scale=1;
                        //this.guide.reward.text = Info.lang("reward") + "\n" + Info.vText(Info.lang("guide" + x + "_reward"));
                        this.guide.no = x;
                        this.target.guide[0] = x;
                    } else if (this.guide.cnt != cnt) {
                        if (cnt != -2) {
                            this.target.guide[x] = cnt;
                        }
                        this.guide.cnt = this.target.guide[x];
                        //console.log("guide!")
                        //this.guide.quest.text = Info.lang("guide"+x+"_quest")+"\n("+this.target.guide[x]+"/"+Info.gLim(x)+")";
                        //this.guide.quest.text = Info.lang("guide" + x + "_quest");
                        if (this.target.guide[x] >= Info.gLim(x))
                        {
                            this.on_new("guide");
                            this.guide.prog.text = "(" + Info.lang("complete") + ")";
                        }
                        else
                        {
                            this.off_new("guide");
                            this.guide.prog.text = "(" + this.target.guide[x] + "/" + Info.gLim(x) + ")";
                        }

                    }

                    if (this.target.guide[x] >= Info.gLim(x))
                        this.guide.glow.visible = true;
                    else
                        this.guide.glow.visible = false;

                    break;
                }
            }
            
        }
        else{
            if(this.guide.button){
                if(this.guide.button.visible)
                    this.guide_off();
            }
            
        }


        if(!this.inBitic)
        {
            if(this.bitic_queue[0])
            {
                soundManager.playSound("bitic"+this.bitic_queue[0].type);
                this.bitic_alert(this.bitic_queue[0].text,this.bitic_queue[0].opt);
                network.add_chat({
                    name:"<SYSTEM>",
                    content:this.bitic_queue[0].lText
                });
                delete this.bitic_queue.splice(0, 1)[0];
            }
        }
        


        if (this.dungeon_counter.visible) {
            if (this.dungeon_start_time) {
                if (this.dungeon_counter_time + 500 <= real_now) {
                    let ref = true;
                    if (gameManager.boss) {
                        if (gameManager.boss.hp <= 0) ref = false;
                    }
                    if (ref) {
                        if (!this.dungeon_result_window) {
                            let remain = this.dungeon_start_time + 180000 - real_now;

                            if (Map.info.sub_type == "chaos") {
                                this.dungeon_counter.text = Info.lang("remain_time") + " : " + Math.floor(remain / 1000) + "\n" + Info.lang("monster_count") + " : " + gameManager.monster_list.length + "/100";

                                if (remain <= 0)
                                    this.chaos_result_popup("defeat", "time_out");
                                else if (gameManager.monster_list.length >= 100)
                                    this.chaos_result_popup("defeat", "tomanymonster");
                            } else if (Map.info.sub_type == "cow") {
                                this.dungeon_counter.text = Info.lang("remain_time") + " : " + Math.floor(remain / 1000) + "\n" + Info.lang("kill_monster") + " : " + option.get_reach(10101) + "\n" + Info.lang("got_exp") + " : " + Calc.NumberFormat(this.map_exp);

                                if (remain <= 0)
                                    this.cow_result_popup();
                            } else if (Map.info.sub_type == "race") {
                                if (network.serverTime().getUTCMinutes() != 0) {
                                    let m = (59 - network.serverTime().getUTCMinutes());
                                    let s = (59 - network.serverTime().getUTCSeconds());
                                    if (m < 10) m = "0" + m;
                                    if (s < 10) s = "0" + s;
                                    this.dungeon_counter.text = Info.lang("next_race_time") + "\n" + m + ":" + s;
                                }
                            }
                            else if(Map.info.sub_type == "challenge")
                            {
                                if(gameManager.monster_list[0])
                                {
                                    this.dungeon_counter.text = Info.lang("remain_time") + " : " + Math.floor(remain / 1000) + "\n" + Info.lang("got_score") + " : " + Calc.NumberFormat(Math.floor((gameManager.monster_list[0].stack||0)/1000));
                                }
                                

                                if (remain <= 0)
                                    this.challenge_result_popup();
                            }
                            else if(Map.info.sub_type == "dayweek")
                            {
                                this.dungeon_counter.text = Info.lang("remain_time") + " : " + Math.floor(remain / 1000);

                                if (remain <= 0)
                                    this.dayweek_result_popup("victory");
                                    //this.dayweek_result_popup("defeat", "time_out");
                            }


                            this.dungeon_counter_time = real_now;
                        } else {
                            if (Map.info.sub_type == "race") {
                                if (network.serverTime().getUTCMinutes() == 0 || (network.serverTime().getUTCMinutes() == 59 && network.serverTime().getUTCSeconds() > 50)) {

                                    this.racer_data = null;
                                    this.dividend = null;
                                    this._dividend = 0;
                                    new WG.Action(this.dungeon_result_window, {
                                        value: "width",
                                        to: 0.01,
                                        duration: 200,
                                        delay: 0,
                                        easing: WG.Easing.easeInExpo,
                                        onComplete: () => {
                                            this.dungeon_result_window.destroy();
                                            this.dungeon_result_window = null;
                                        }
                                    });

                                }
                            }
                        }
                    }

                }
            }

        }

        //인벤마네킹업데이트
        this.bottomWindow['inven'].mannequin.update();

        //보스 게이지
        if (this.boss_gage_cont) {
            if (gameManager.boss) {
                
                let hp = gameManager.boss.hp;
                let maxhp = gameManager.boss.get_variable("MAXHP");
                this.boss_gage_hp.text = hp + "/" + maxhp;
                //console.log(this.boss_gage_hp.text);
                let cnt = 0;
                for (let x = 0; x < 10; x++) {
                    let w = ((hp / maxhp) - (x / 10)) / (1 / 10);
                    if (w > 1) w = 1;
                    if (w < 0) w = 0;
                    else cnt++;
                    this.boss_gage[x].width = 222 * w;
                }
                this.boss_gage_cnt.text = "x" + (cnt);

                if(this.boss_dir_cont)
                {
                    let dir = Calc.getDirection(Camera.target,gameManager.boss,0);
                    let max_dist = this.UIScreen.w/2;
                    if(this.UIScreen.h/2 < max_dist) max_dist = this.UIScreen.h/2;
                    max_dist -= 60;
                    let dist = Calc.getDistance(Camera.target,gameManager.boss,max_dist);
                    let vec = Calc.vSubLength(gameManager.boss,Camera.target,dist);

                    this.boss_dir_cont.x=vec.x-Camera.target.x+(this.UIScreen.w/2);
                    this.boss_dir_cont.y=vec.y-Camera.target.y+(this.UIScreen.h/2);
                    this.boss_dir_cont.rotation = dir;
                    this.boss_dir_cont.children[0].rotation = -dir;
                }
                
            } else {
                this.destroy_boss_gage();
            }
        }

        //플레이타임구하기
        if(now>=this.minute_counter+60000)
        {
            this.target.prog_quest("play_time");
            this.minute_counter=now;
        }


        //버튼자동누르기지원되는

        //스텟버튼자동누르기
        let stat_list = ['str','hea','int','dex','wil','luc'];
        let btn_list = [];
        for(let x=0;x<stat_list.length;x++)
        {
            btn_list.push(this.bottomWindow['status'][stat_list[x]+'_button']);
            btn_list.push(this.oblation.btn[x]);
        }
        if(this.dd_window.detail['cow']) {
            btn_list.push(this.dd_window.detail['cow'].up);
            btn_list.push(this.dd_window.detail['cow'].down);
        }
        if(this.pet_info_window){
            if(this.pet_info_window.levelup_button)
                btn_list.push(this.pet_info_window.levelup_button);
        }
            
        //console.log(btn_list);
        for(let x=0;x<btn_list.length;x++)
        {
            if(btn_list[x].btnPush)
            {
                if(btn_list[x].push_time)
                {
                    if(now>=btn_list[x].push_time+5000)
                    {
                        btn_list[x].callback(50);
                        soundManager.playSound("button");
                    }
                    else if(now>=btn_list[x].push_time+1600)
                    {
                        btn_list[x].callback(5);
                        soundManager.playSound("button");
                    }
                    else if(now>=btn_list[x].push_time+200)
                    {
                        btn_list[x].event();
                    }
                }
                else
                    btn_list[x].push_time=now;
            }
            else
            {
                if(btn_list[x].push_time)
                    btn_list[x].push_time=null;
            }
        }
        //카우레벨


        //상점용 (사용 금지)
        /*if (this.bottomWindow['purchase'].shop_clock) {
            this.bottomWindow['purchase'].shop_clock.text = Info.lang("shop_reset_time") + " : " + Info.msDateformat(this.target.shop.time - real_now);
            if (this.target.shop.time < real_now) {
                this.set_purchase_content("shop");
            }
        }*/

        //타겟효과
        if (this.target.target != null) {
            this._target.visible = true;
            this._target.x = this.target.target.cont.x;
            this._target.y = this.target.target.cont.y;
            let dist = Calc.getDistance(this.target, this.target.target);
            this._target_text.text = Math.round(dist / 50 * 10) / 10 + "M";
            //this._target.zOrder = this.target.target.cont.y;
        } else {
            this._target.visible = false;
        }



        //레벨구해놓기 
        this.level = Info.get_level(this.exp);



        //프로그레스바
        let map = Info.map(Map.getMap());
        if (map.reach) { //보스가 있을 경우에만

            if(!this.target.progress[map.no].clear)
            {
                if(option.get_reach(map.no) > map.reach)
                    option.set_reach(map.no,map.reach);
                if (this.progress_bar.width === NaN) this.progress_bar.width = 0;
                let width_interval = 271 * (option.get_reach(map.no) / map.reach) - this.progress_bar.width;
                this.progress_bar.width += width_interval / 2;
                this.progress_text.text = Info.lang("reach_text") + (map.reach - option.get_reach(map.no));

                if (option.get_reach(map.no) >= map.reach && this.boss_summon.visible == false && this.target.progress[map.no].boss == 0) {
                    if (map.type == "dungeon") {
                        gameManager.boss_appear();
                    } else {
                        //console.log("boss_ready");
                        actionManager.boss_ready(this.rootCont);
                        this.boss_summon.visible = true;
                        this.progress_text.visible = false;
                        this.boss_summon.scale = 0.01;
                        new WG.Action(this.boss_summon, {
                            value: "scale",
                            to: 1,
                            duration: 400,
                            easing: WG.Easing.easeInOutElastic
                        });
                    }

                }
            }

        } else {
            this.progress_bg.visible = false;
            this.progress_bar.visible = false;
            this.progress_text.visible = false;
            this.boss_icon.visible = false;
            this.boss_text.visible = false;
        }
        //프로그레스바

        //쿨타임 시작
        for (let x = 0; x < 4; x++) { //스킬
            let number = x + ((this.skill_slot.value-1)*this.skill_slot_count);
            if (this.target.skill[number]) {
                if (this.target.skill[number].useTime) {
                    if (now >= this.target.skill[number].coolTime) {
                        this.skill_button[x].coolCover.height = 0;
                        this.skill_button[x].coolText.visible = false;
                        this.target.skill[number].useTime = 0;
                        this.target.skill[number].coolTime = 0;
                    } else {
                        this.skill_button[x].coolCover.height = 84 * ((this.target.skill[number].coolTime - now) / (this.target.skill[number].coolTime - this.target.skill[number].useTime));
                        let restTime = (this.target.skill[number].coolTime - now) / 1000;
                        this.skill_button[x].coolText.text = restTime.toFixed(2);
                        this.skill_button[x].coolText.visible = true;
                    }

                }
            }
        }
        for (let x = 0; x < 2; x++) { //아이템
            if (this.item_quick[x]) {
                //console.log(this.item_quick[x]);
                let item = Info.item(this.item_quick[x]);
                if (this.target.inventory[item.no]) {
                    this.quick_button[x].count.text = this.target.inventory[item.no].count;
                    if (this.usable_time[item.no]) {

                        let cooltime = item.stat.cooltime || 0;
                        if (now >= this.usable_time[item.no] + cooltime) {
                            this.quick_button[x].coolCover.height = 0;
                            this.quick_button[x].coolText.visible = false;
                            this.usable_time[item.no] = 0;

                        } else {
                            this.quick_button[x].coolCover.height = 74 * ((this.usable_time[item.no] + cooltime - now) / (cooltime));
                            let restTime = (this.usable_time[item.no] + cooltime - now) / 1000;
                            this.quick_button[x].coolText.text = restTime.toFixed(2);
                            this.quick_button[x].coolText.visible = true;
                        }

                    }
                } else {
                    this.quick_button[x].count.text = 0;
                    //this.set_quick(x,0);
                    //option.set_item_quick(x, 0);
                }

            }
        }
        //쿨타임 끝



        //미니맵시작
        if (this.isLoad == -1) //로딩중이아닐때만
        {
            let x = 0;
            for (x = 0; x < gameManager.monster_list.length; x++) {
                let row = gameManager.monster_list[x].cont.id;
                if (typeof this.minimap_dots[row] == 'undefined') {
                    if (gameManager.monster_list[x].hp > 0) {
                        if (gameManager.monster_list[x] == gameManager.boss) {
                            this.minimap_dots[row] = new WG.Sprite('icon_boss.png', {
                                parent: this.minimap_cont,
                                x: 0,
                                y: 0,
                                scale: 0.5
                            });
                        } else {
                            if(gameManager.monster_list[x].sub_type == "gold")
                            {
                                this.minimap_dots[row] = new WG.Sprite('char221_walk.json', {
                                    parent: this.minimap_cont,
                                    scaleMode:Info.pixel(),
                                    x: 0,
                                    y: 0,
                                    scale: 1
                                });
                            }
                            else
                            {
                                this.minimap_dots[row] = new WG.Sprite('dot.png', {
                                    parent: this.minimap_cont,
                                    x: 0,
                                    y: 0,
                                    scale: 2
                                });
                                if (gameManager.monster_list[x].type == "monster") {
                                    this.minimap_dots[row].tint = 0xff0000;
                                }
                            }
                            
                        }
                        this.minimap_dots[row].pName = row;
                    }

                } else {
                    let uiwidth = (this.UIScreen.w) / 2;
                    let uiheight = (this.UIScreen.h) / 2;
                    let max = (uiwidth < uiheight) ? uiheight * 2 : uiwidth * 2;
                    this.minimap_dots[row].x = (gameManager.monster_list[x].cont.x * (uiwidth * 2 / this.UIScreen.width) - uiwidth) / max * 200;
                    this.minimap_dots[row].y = (gameManager.monster_list[x].cont.y * (uiheight * 2 / this.UIScreen.height) - uiheight) / max * 200;
                    if (this.minimap_dots[row].x >= -100 && this.minimap_dots[row].x <= 100 && this.minimap_dots[row].y >= -100 && this.minimap_dots[row].y <= 100)
                        this.minimap_dots[row].alpha = 1;
                    else
                        this.minimap_dots[row].alpha = 0;

                    if (gameManager.monster_list[x].hp <= 0 || gameManager.monster_list[x].destroy) {
                        this.minimap_dots[row].destroy();
                        delete this.minimap_dots[row];
                    }
                }
            }
        }

        //맵과좌표 (일단 좌표만)
        if (real_now - this.secondCheck >= 1000) {//초당 1회

            if(Map.info.sub_type == "challenge")
            {
                if(gameManager.monster_list[0])
                {
                    gameManager.monster_list[0].level+=1;
                    gameManager.monster_list[0].stat.str = Math.floor(gameManager.monster_list[0].stat.str*1.05);
                    //gameManager.monster_list[0].stat.dex = Math.floor(gameManager.monster_list[0].stat.dex*1.05);
                    gameManager.monster_list[0].stat.int = Math.floor(gameManager.monster_list[0].stat.int*1.05);
                    gameManager.monster_list[0].stat.hea = Math.floor(gameManager.monster_list[0].stat.hea*1.05);
                    gameManager.monster_list[0].stat.wil = Math.floor(gameManager.monster_list[0].stat.wil*1.05);
                    //gameManager.monster_list[0].stat.luc = Math.floor(gameManager.monster_list[0].stat.luc*1.05);
                    
                    gameManager.monster_list[0].lvtext.text = 'lv.'+gameManager.monster_list[0].level+" "+gameManager.monster_list[0].name;
                }
            }

            //UI타겟의데일리정보초기화를위해
            //this.target.reset_daily_wealth();
            //this.target.reset_daily_pass();
            //this.target.reset_daily_wealth();

            //강조가 필요한 것(보스소환, 타겟)
            if(this.boss_summon)
            {
                if(this.boss_summon.visible)
                    actionManager.emphasis(this.boss_summon);
            }
            if(this.boss_dir_cont)
            {
                actionManager.emphasis(this.boss_dir_cont);
            }
            if(this._target)
            {
                if(this._target.visible)
                    actionManager.emphasis(this._target)
            }
            if(this.summon_acc_fix_cont)
            {
                if(this.summon_acc_fix_cont.full)
                    actionManager.emphasis(this.summon_acc_fix_cont);
            }

            if (this.pvp_wait_text) {
                if (!this.pvp_wait_cnt) this.pvp_wait_cnt = 0;
                this.pvp_wait_text.text += ".";
                this.pvp_wait_cnt++;
                if (this.pvp_wait_cnt > 3) {
                    this.pvp_wait_cnt = 0;
                    this.pvp_wait_text.text = Info.lang("wait_match");
                }
            }

            let buff_cnt = 1;
            for (let row in this.target.buff) {
                let remain = this.target.buff[row] - real_now;
                if (row == "novice") {
                    if (this.target.level > 60) remain = 0;
                }
                if (remain <= 0) {
                    this.target.del_buff(row);
                    this.rewrite_UI(["HPMP", "status"]);
                    if (this.buff[row]) {
                        this.buff[row].icon.destroy();
                        this.buff[row].exp_bg.destroy();
                        this.buff[row].explain.destroy();
                    }
                    delete this.buff[row];
                } else {
                    if (this.buff[row]) {
                        this.buff[row].text.text = Calc.timeToRemain(remain);
                        this.buff[row].icon.x = buff_cnt * 26 - 5;
                        this.buff[row].exp_bg.x = buff_cnt * 26 - 5;
                        this.buff[row].explain.x = buff_cnt * 26 - 5;
                    } else {
                        let buff = Info.buff(row);
                        if (buff) {
                            this.rewrite_UI(["HPMP", "status"]);
                            this.buff[row] = {};
                            this.buff[row].icon = this.createBtn({ //버튼1
                                parent: this.buff_cont,
                                x: buff_cnt * 26 - 5,
                                scale: buff.scale,
                                sprite: buff.img,
                                pointerdown: () => {
                                    this.buff[row].exp_bg.visible = true;
                                    this.buff[row].explain.visible = true;
                                },
                                pointerupoutside: () => {
                                    this.buff[row].exp_bg.visible = false;
                                    this.buff[row].explain.visible = false;
                                },
                                callback: () => {
                                    this.buff[row].exp_bg.visible = false;
                                    this.buff[row].explain.visible = false;
                                }
                            });
                            this.buff[row].text = new WG.Text(Calc.timeToRemain(remain), {
                                parent: this.buff[row].icon,
                                fontFamily: 'NotoSansKR-Regular',
                                y: 40,
                                fontSize: 20,
                                fill: 0xffffff,
                            });
                            this.buff[row].exp_bg = new WG.Sprite('pattern1.png', {
                                parent: this.buff_cont,
                                isTiling: true,
                                x: buff_cnt * 26 - 5,
                                y: 50
                            });
                            this.buff[row].explain = new WG.Text("[" + Info.lang(buff.name) + "]\n" + Info.lang(buff.explain), {
                                parent: this.buff_cont,
                                fontFamily: 'NotoSansKR-Regular',
                                x: buff_cnt * 26 - 5,
                                y: 50,
                                fontSize: 20,
                                align: "left",
                                fill: 0xffffff,
                            });
                            this.buff[row].explain.anchor.y = 0;
                            this.buff[row].exp_bg.anchor.y = 0;
                            this.buff[row].exp_bg.width = this.buff[row].explain.width;
                            this.buff[row].exp_bg.height = this.buff[row].explain.height;

                            this.buff[row].exp_bg.visible = false;
                            this.buff[row].explain.visible = false;
                        }

                    }
                }
                buff_cnt += 2;
            }

            this.secondCheck = real_now;
            if (this.cFps > 60) this.cFps = 60;
            this.fps = this.cFps;
            this.cFps = 1;
        } else {
            this.cFps++;
        }

        this.move.info.text = Map.getMapName() + "\n" + Math.floor(this.target.x) + "," + Math.floor(this.target.y) + "\nfps:" + this.fps;

        if(this.fps_text.visible) this.fps_text.text = this.fps;
        //미니맵종료

        // if(this.auto)
        // {//자동스킬
        //     if(this.target.target)
        //     {
        //         if(!this.target.using_skill)
        //         {
        //             for(let x=0;x<this.target.skill.length;x++)
        //             {
        //                 let skill_number = (this.skill_priority+x)%this.target.skill.length;
        //                 if(this.skill_button[skill_number].auto)
        //                 {
        //                     this.target.use_skill(skill_number);
        //                     break;
        //                 }
        //             }
        //             this.skill_priority++;
        //         }
        //     }
        // }

        if (typeof this.target !== 'undefined') {


            //다음맵자동이동
            if(this.auto_next_map)
            {
                if(gameManager.gate[1])
                {
                    let jDir = {
                        x:gameManager.gate[1].x - this.target.x,
                        y:gameManager.gate[1].y - this.target.y
                    };

                    this.target.mDir = jDir;
                }
                
            }
            else if (!this.joystic_on) {
                this.target.mDir.x = 0;
                this.target.mDir.y = 0;
            }
            // this.graphic.clear();
            // if(this.target.target!=null)
            // {

            //     this.graphic.lineStyle(2, 0xFFFFFF, 1);
            //     this.graphic.moveTo(this.target.cont.x, this.target.cont.y);
            //     this.graphic.lineTo(this.target.target.cont.x, this.target.target.cont.y);
            //     this.graphic.closePath();
            // }
            // else
            // {
            // if(this.auto)
            // {
            //     if(this.isLoad==-1)//로딩중이아닐때만
            //     {
            //         gameManager.set_hero_target_auto(this.target);
            //     }
            // }
            // }



            //탑UI
            let expdiff = 0;
            if (this.target.exp > this.exp) {
                expdiff = this.target.exp - this.exp;
                expdiff = Math.ceil(expdiff / 6);
            } else if (this.target.exp < this.exp) {
                expdiff = this.target.exp - this.exp;
                expdiff = Math.ceil(expdiff / 6);
            }
            let golddiff = 0;
            if (this.target.wealth['gold'] > this.gold) {
                golddiff = this.target.wealth['gold'] - this.gold;
                golddiff = Math.ceil(golddiff / 6);
            } else if (this.target.wealth['gold'] < this.gold) {
                golddiff = this.target.wealth['gold'] - this.gold;
                golddiff = Math.floor(golddiff / 6);
            }
            let gemdiff = 0;
            if (this.target.wealth['gem'] > this.gem) {
                gemdiff = this.target.wealth['gem'] - this.gem;
                gemdiff = Math.ceil(gemdiff / 6);
            } else if (this.target.wealth['gem'] < this.gem) {
                gemdiff = this.target.wealth['gem'] - this.gem;
                gemdiff = Math.floor(gemdiff / 6);
            }

            if (expdiff) {
                this.exp += expdiff;

            }

            if (golddiff) {
                this.gold += golddiff;

            }
            if (gemdiff) {
                this.gem += gemdiff;

            }

        }

        this.rewrite_UI(["exp", "wealth"]);
        if (!this.afterinit) {
            this.afterinit = true;
            this.rewrite_UI(["HPMP", "status"]);
        }
    }

    static rewrite_UI(type = []) {
        for (let x = 0; x < type.length; x++) {
            this.reset_UI(type[x]);
        }
        // this.reset_UI("HPMP");
        // this.reset_UI("exp");
        // this.reset_UI("wealth");
        // this.reset_UI("status");
    }
    static bitic_alert(text,opt={})
    {
        this.inBitic=true;
        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) * 0.2;
        let cont = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 0.8,
            zOrder: -9999
        });
        new WG.Sprite('pattern1.png', {
            isTiling: true,
            parent: cont,
            width:680,
            height:50
        });
        new WG.Sprite('line.png', {
            parent: cont,
            y:5
        });
        new WG.Sprite('bitic_icon.png', {
            parent: cont,
            y:-20
        });
        if(opt.item_no)
        {
            let item_icon = this.item_portrait(cont,opt.item_no);
            item_icon.y=80;
        }
        new WG.Text(text, {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            y: 0,
            fontWeight: "bold",
            fontSize: 26,
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3,
            multiStyle:{
                grade1 :{ fill: Info.cGrade(1)},
                grade2 :{ fill: Info.cGrade(2)},
                grade3 :{ fill: Info.cGrade(3)},
                grade4 :{ fill: Info.cGrade(4)},
                grade5 :{ fill: Info.cGrade(5)},
                grade6 :{ fill: Info.cGrade(6)}
            }
        });
        cont.scale.y = 1;
        new WG.Action(cont, {
            value: "scale",
            to: 1,
            duration: 600,
            delay: 0,
            easing: WG.Easing.easeOutElastic,
            onComplete: () => {

            }
        });
        
        new WG.Action(cont, {
            value: "y",
            to: cy - 40,
            duration: 10000,
            delay: 0,
            easing: WG.Easing.easeOutCirc,
            onComplete: () => {
                new WG.Action(cont, {
                    value: "width",
                    to: 0.01,
                    duration: 300,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {
                        cont.destroy();
                        this.inBitic=false;
                    }
                });
            }
        });
    }
    static gold_appear(callback=null)
    {
        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) * 0.3;
        let cont = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 0.8,
            zOrder: -9999
        });
        new WG.Sprite('popup_title_2.png', {
            parent: cont
        });
        new WG.Sprite('icon_boss.png', {
            parent: cont,
            y:-20
        });
        new WG.Text(Info.lang("gold_appear"), {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            y: 0,
            fontWeight: "bold",
            fontSize: 30 * Info.langScale("gold_appear"),
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3
        });
        cont.scale.y = 1;
        new WG.Action(cont, {
            value: "scale",
            to: 1,
            duration: 1000,
            delay: 0,
            easing: WG.Easing.easeOutElastic,
            onComplete: () => {
                if(callback) callback();
            }
        });
        new WG.Action(cont, {
            value: "y",
            to: cy - 40,
            duration: 4000,
            delay: 0,
            easing: WG.Easing.easeOutCirc,
            onComplete: () => {
                new WG.Action(cont, {
                    value: "width",
                    to: 0.01,
                    duration: 300,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {
                        cont.destroy();
                    }
                });
            }
        });
    }
    static silver_appear(callback=null)
    {
        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) * 0.3;
        let cont = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 0.8,
            zOrder: -9999
        });
        new WG.Sprite('popup_title_2.png', {
            parent: cont
        });
        new WG.Sprite('icon_boss.png', {
            parent: cont,
            y:-20
        });
        new WG.Text(Info.lang("silver_appear"), {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            y: 0,
            fontWeight: "bold",
            fontSize: 30 * Info.langScale("silver_appear"),
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3
        });
        cont.scale.y = 1;
        new WG.Action(cont, {
            value: "scale",
            to: 1,
            duration: 1000,
            delay: 0,
            easing: WG.Easing.easeOutElastic,
            onComplete: () => {
                if(callback) callback();
            }
        });
        new WG.Action(cont, {
            value: "y",
            to: cy - 40,
            duration: 4000,
            delay: 0,
            easing: WG.Easing.easeOutCirc,
            onComplete: () => {
                new WG.Action(cont, {
                    value: "width",
                    to: 0.01,
                    duration: 300,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {
                        cont.destroy();
                    }
                });
            }
        });
    }
    static boss_kill(callback=null,kill="boss")
    {
        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) * 0.3;
        let cont = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 0.8,
            zOrder: -9999
        });
        new WG.Sprite('popup_title_2.png', {
            parent: cont
        });
        new WG.Sprite('icon_boss.png', {
            parent: cont,
            y:-20
        });
        new WG.Text(Info.lang(kill+"_kill"), {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            y: 0,
            fontWeight: "bold",
            fontSize: 30 * Info.langScale(kill+"_kill"),
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3
        });
        cont.scale.y = 1;
        new WG.Action(cont, {
            value: "scale",
            to: 1,
            duration: 1000,
            delay: 0,
            easing: WG.Easing.easeOutElastic,
            onComplete: () => {
                if(callback) callback();
            }
        });
        new WG.Action(cont, {
            value: "y",
            to: cy - 40,
            duration: 4000,
            delay: 0,
            easing: WG.Easing.easeOutCirc,
            onComplete: () => {
                new WG.Action(cont, {
                    value: "width",
                    to: 0.01,
                    duration: 300,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {
                        cont.destroy();
                    }
                });
            }
        });

        //cont.scale.y=1;
    }

    static map_intro(no) {
        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) * 0.3;
        let map = Info.map(no);
        let cont = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 0.6,
            zOrder: -9998
        });
        new WG.Sprite('popup_title_1.png', {
            parent: cont
        });
        
        new WG.Text(Info.lang(Map.getMapName()), {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            y: 0,
            fontWeight: "bold",
            fontSize: 24 * Info.langScale(map.name),
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3
        });
        cont.scale.y = 1.2;
        new WG.Action(cont, {
            value: "scale",
            to: 1.2,
            duration: 1000,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
        new WG.Action(cont, {
            value: "y",
            to: cy - 50,
            duration: 5000,
            delay: 0,
            easing: WG.Easing.easeOutCirc,
            onComplete: () => {
                new WG.Action(cont, {
                    value: "height",
                    to: 0.01,
                    duration: 600,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {
                        cont.destroy();
                    }
                });
            }
        });

        //cont.scale.y=1;
    }
    static decomposition_select_box(){ //분해보상상자선택창
        if (this.decomp_select_box_window != null) {
            this.decomp_select_box_window.background.destroy();
            this.decomp_select_box_window.destroy();
            this.decomp_select_box_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        let background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: cx,
            y: cy,
            alpha:0.2,
            zOrder: -9999
        });
        background.on('pointerdown', (e) => {
            quit();
        }); 

        this.decomp_select_box_window = new WG.Container({ // 위왼 
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.decomp_select_box_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        this.decomp_select_box_window.background = background;

        let quitting = false;
        let quit = ()=>{
            if(this.decomp_select_box_window)
            {
                if(!quitting)
                {
                    quitting=true;
                    new WG.Action(this.decomp_select_box_window, {
                        value: "width",
                        to: 0.01,
                        duration:200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: ()=>{
                            this.decomp_select_box_window.background.destroy();
                            this.decomp_select_box_window.destroy();
                            this.decomp_select_box_window=null;
                        }
                    });
                    return 1;
                }
                else return 0;
            }
            else return 0;                
        };
        backbutton(quit);

        new WG.Sprite('confirm_bg.png', {
            parent: this.decomp_select_box_window,
            alpha:0.9
        });

        let list = [191001,192001,193001,194001];

        
        this.decomp_select_box_window.scale.y = 1;
        new WG.Action(this.decomp_select_box_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }
    static decomposition_item_window(){
        this.decomposition_item = {};

        

        this.decomposition_item.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.decomposition_item.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.decomposition_item.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.decomposition_item.cont,
            isTiling: true
        });

        this.decomposition_item.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.decomposition_item.cont,
            x: 0,
            y: 0,
            alpha: 1,
            zOrder: -2
        });
        this.decomposition_item.tap_bg.anchor.x = 0;
        this.decomposition_item.tap_bg.anchor.y = 0;
        this.decomposition_item.tap_bg.width = this.UIScreen.w;
        this.decomposition_item.tap_bg.height = 295;

        new WG.Sprite('popup_title_1.png', {
            parent: this.decomposition_item.cont,
            x: this.UIScreen.width / 2,
            y: 280,
            zOrder: -10
        });

        new WG.Text(Info.lang("decomposition_item"), {
            parent: this.decomposition_item.cont,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 22,
            x: this.UIScreen.width / 2,
            y: 280,
            align: "center",
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4,
            zOrder: -10
        });

        this.decomposition_item.back = this.createBtn({ //
            parent: this.decomposition_item.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            x: this.UIScreen.w - 80,
            zOrder: -10,
            callback: () => {
                this.off_sub_menu('decomposition_item');
            }
        });

        this.decomposition_item.data_bg = new WG.Sprite('pattern3.png', {
            parent: this.decomposition_item.cont,
            x: 0,
            y: 290,
            alpha: 1,
            zOrder:-9
        });
        this.decomposition_item.data_bg.anchor.x = 0;
        this.decomposition_item.data_bg.anchor.y = 0;
        this.decomposition_item.data_bg.width = this.UIScreen.w;
        this.decomposition_item.data_bg.height = 295;

        let get_reward = this.createBtn({ //
            parent: this.decomposition_item.cont,
            sprite: 'portrait_6_background.png',
            scale: 2,
            y: 425,
            x: this.UIScreen.w/2,
            zOrder: -10,
            callback: () => {
                let fix = this.target.wealth.decomp||0;
                let rate = fix/10000;
                if(rate>=1)
                {
                    this.target.get_wealth("decomp",-10000,false);
                    let list = [191001,192001,193001,194001];
                    let item_no = list[Math.floor(Math.random()*list.length)];
                    gameManager.player_get_item(item_no,1,1);
                    this.refresh_inventory(false);
                    //Data.saveHero(this.target,["wealth","inventory"],true);
                }
                ref_gage();
            }
        });

        let box = new WG.Sprite('common_chest_64.json', {
            parent: get_reward,
            scaleMode:Info.pixel(),
            scale:2
        });

        new WG.Sprite('portrait_5.json', {
            parent: get_reward,
            scale:2
        });

        //get_reward.alpha = 0.5;

        //게이지
        this.reward_gage = new WG.Container({
            parent: this.decomposition_item.cont,
            x: this.UIScreen.w / 2,
            y: 540,
            scale: 1,
            zOrder:-10
        });

        let gage_box = new WG.Sprite("hero_hp_bar_bg.png", {
            parent: this.reward_gage,
        });
        let gage = new WG.Sprite("hero_mp_bar.png", {
            parent: this.reward_gage,
            x: -111,
            tint:0x00ff96,
        });
        gage.anchor.x=0;
        let fix_text = new WG.Text("{i-smallIcon|lgem5_icon.png|ugem}", {
            parent: this.reward_gage,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            fontSize: 20,
            align: "center",
            multiStyle:{
                "smallIcon": {
                    scale: 0.8
                }
            }
        });
        
        let ref_gage = ()=>{
            let fix = this.target.wealth.decomp||0;
            let rate = fix/10000;
            let gage_text = "{i-smallIcon|lgem5_icon.png|ugem}"+Calc.NumberFormat(fix)+" / 10,000";
            if(rate>=1){
                rate=1;
                gage.tint=0xff0000;
                get_reward.alpha=1;
            }
            else{
                gage.tint=0x00ff96;
                get_reward.alpha=0.5;
            }
            if(fix_text) fix_text.text = gage_text;
            if(gage) gage.scale.x=rate;
        };
        ref_gage();

        
        let gBox = this.createSbox({
            parent: this.decomposition_item.cont,
            sprite: "select_button.png",
            fontSize: 22,
            x: this.UIScreen.w-64,
            y: 455,
            list: ["grade_select","grade1","grade2", "grade3", "grade4"],
            values: [null,1,2,3,4],
            name: "type",
            default: 0,
            zOrder: -99
        }, function () {
            
            let item_list = Info.item_list();
            let list = [];
            for(let no in gameUI.target.inventory)
            {
                if(gameUI.target.inventory[no].count>=2)
                {
                    if(item_list[no].grade == this.value){
                        switch(item_list[no].type){
                            case 'weapon':
                            case 'auxiliary':
                            case 'cloth':
                            case 'accessory':
                                list.push(no);
                        }
                        
                    }
                }
            }
            gameUI.decomposition_item.set_list(list);
            
        });

        let decomp_button = this.createBtn({ //
            parent: this.decomposition_item.cont,
            sprite: 'positive_button.png',
            x: this.UIScreen.w-64,
            y: 515,
            text: Info.lang("decomposition"),
            fontSize: 24,
            textFill: 0xffffff,
            zOrder: -90,
            callback: () => {
                let item_list = Info.item_list();
                let lgem = 0;
                for(let no in select_list) {
                    
                    let cnt = this.target.inventory[no].count-1;
                    if(cnt>=1)
                    {
                        let value = Info.decomp_amount(item_list[no].grade,item_list[no]._level);
                        //Math.pow(10,item_list[no].grade) + (item_list[no]._level*(Math.pow(10,(item_list[no].grade-1))));
                        lgem += (value*cnt);
                        this.target.inventory[no].count=1;
                    }
                }
                
                
                if(lgem>0)
                {
                    
                    actionManager.get_wealth("lgem5", get_lgem_text.getGlobalPosition(), gage_box.getGlobalPosition(), 5, 2.5, () => {
                        this.alert(1, Info.vText(Info.lang("get_lgem"), {
                            grade: 5,
                            count: lgem
                        }));
                        this.target.get_wealth("decomp",lgem);
                        actionManager.emphasis(this.reward_gage);
                        soundManager.playSound("gem");
                        ref_gage();
                    });

                    //Data.saveHero(this.target,["inventory"],true);

                    ref_lgem();
    
                    let list = [];
                    for(let no in this.target.inventory)
                    {
                        if(this.target.inventory[no].count>=2)
                        {
                            if(item_list[no].grade == gBox.value)
                                list.push(no);
                        }
                    }
                    this.decomposition_item.set_list(list);
                }
                
            }
        });

        let get_lgem_text = new WG.Text("{i-smallIcon|lgem5_icon.png|ugem} +0", {
            parent: this.decomposition_item.cont,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            fontSize: 20,
            x: this.UIScreen.w-20,
            y: 560,
            align: "right",
            zOrder: -90,
            multiStyle:{
                "smallIcon": {
                    scale: 0.8
                }
            }
        });
        get_lgem_text.anchor.x=1;

        let ref_lgem = () => {
            let item_list = Info.item_list();
            let lgem = 0;
            for(let no in select_list) {
                
                let cnt = this.target.inventory[no].count-1;
                if(cnt>=1)
                {
                    let value = Info.decomp_amount(item_list[no].grade,item_list[no]._level);
                    //Math.pow(10,item_list[no].grade) + (item_list[no]._level*(Math.pow(10,(item_list[no].grade-1))));
                    lgem += (value*cnt);
                }
            }
            get_lgem_text.text = "{i-smallIcon|lgem5_icon.png|ugem} +"+Calc.NumberFormat(lgem);
        }

        this.createBtn({ //
            parent: this.decomposition_item.cont,
            sprite: 'normal_button.png',
            x: 64,
            y: 540,
            text: Info.lang("all_select"),
            fontSize: 24,
            textFill: 0xffffff,
            zOrder: -90,
            callback: () => {
                for(let x=0;x<button_list.length;x++){
                    let item_no = button_list[x].name;
                    if(select_list[item_no]==1){
                        delete select_list[item_no];
                        button_list[x].sprite.texture = 'normal_button.png';
                        button_list[x].text.text = Info.lang("select");
                    }
                    else{
                        select_list[item_no] = 1;
                        button_list[x].sprite.texture = 'negative_button.png';
                        button_list[x].text.text = Info.lang("selected");
                    }
                }
                ref_lgem();
            }
        });

        let select_list = {};
        let button_list = []

        this.decomposition_item.set_list = (list=[]) => {
            select_list = {};
            button_list = [];
            ref_lgem();
            //select_count = 0;
            
            if(this.decomposition_item.listCont) {
                this.decomposition_item.listCont.destroy();
                this.decomposition_item.listCont=null;
            }
            this.decomposition_item.listCont = new WG.Container({ //  
                parent: this.decomposition_item.cont,
                x: this.UIScreen.widthExt/2,
                y: 0
            });
            this.decomposition_item.listBg = new WG.Sprite('pattern1.png', {
                parent: this.decomposition_item.listCont,
                isTiling: true
            });

            if(list.length==0)
            {
                new WG.Text(Info.lang("nodecompitem"), {
                    parent: this.decomposition_item.listCont,
                    fontFamily: 'NotoSansKR-Regular',
                    x: this.UIScreen.width/2,
                    y: 800,
                    fontSize: 24,
                    fontWeight: 'bold',
                    fill: 0xffffff,
                    stroke: 0x000000,
                    strokeThickness: 4,
                    zOrder:-97
                });
            }

            for(let x=0;x<list.length;x++){
                let inven_button = this.inventory_item_button(list[x],this.decomposition_item.listCont,false,true,"info");
                let item_no = list[x];
                //console.log(inven_button);

                let button = this.createBtn({ //
                    parent: this.decomposition_item.listCont,
                    sprite: 'normal_button.png',
                    text: Info.lang("select"),
                    fontSize: 24,
                    textFill: 0xffffff,
                    name:item_no,
                    callback: () => {
                        //console.log(select_list[item_no])
                        if(select_list[item_no]==1){
                            delete select_list[item_no];
                            button.sprite.texture = 'normal_button.png';
                            button.text.text = Info.lang("select");
                        }
                        else{
                            select_list[item_no] = 1;
                            button.sprite.texture = 'negative_button.png';
                            button.text.text = Info.lang("selected");
                        }
                        ref_lgem();
                    }
                });
                button_list.push(button);
                

                let wCount = Math.floor((this.UIScreen.w) / 180);
                let wMargin = (this.UIScreen.w) - (180 * wCount);
                if (wMargin < 0) wMargin = 0;
                let bx = (x % wCount) * 180 + 90 + (wMargin / 2);
                let by = 700 + (Math.floor(x / wCount) * 185);

                inven_button.button.x=bx;
                inven_button.button.y=by;

                button.x=bx;
                button.y=by;
                
            }

            //console.log(button_list);

            this.add_scrolling(this.decomposition_item.listCont);

            this.decomposition_item.listBg.width = this.UIScreen.w;
            this.decomposition_item.listBg.height = this.decomposition_item.listCont.height;
            this.decomposition_item.listBg.anchor.x = 0;
            this.decomposition_item.listBg.anchor.y = 0;
        };

        this.decomposition_item.set_list();
        


        this.decomposition_item.windowbg.width = this.UIScreen.w;
        this.decomposition_item.windowbg.height = this.UIScreen.h;
        this.decomposition_item.windowbg.anchor.x = 0;
        this.decomposition_item.windowbg.anchor.y = 0;
        this.decomposition_item.cont.visible = false;
    }
    static exchange_item_window(){
        this.exchange_item = {};

        

        this.exchange_item.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.exchange_item.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.exchange_item.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.exchange_item.cont,
            isTiling: true
        });

        

        this.exchange_item.select_bg = new WG.Sprite('pattern3.png', {
            parent: this.exchange_item.cont,
            x: 0,
            y: 285,
            alpha: 1,
            zOrder: -1
        });
        this.exchange_item.select_bg.anchor.x = 0;
        this.exchange_item.select_bg.anchor.y = 0;
        this.exchange_item.select_bg.width = this.UIScreen.w;
        this.exchange_item.select_bg.height = 295;

        this.exchange_item.target = null;

        new WG.Sprite('popup_title_1.png', {
            parent: this.exchange_item.cont,
            x: this.UIScreen.width / 2,
            y: 135,
            zOrder: -3
        });

        new WG.Text(Info.lang("exchange_item"), {
            parent: this.exchange_item.cont,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 22,
            x: this.UIScreen.width / 2,
            y: 135,
            align: "center",
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4,
            zOrder: -3
        });


        let typeSbox = this.createSbox({
            parent: this.exchange_item.cont,
            sprite: "select_button.png",
            fontSize: 22,
            x: this.UIScreen.width-230,
            y: 215,
            list: ["typeselect","weapon", "auxiliary", "cloth", "accessory"],
            values: [null,"weapon", "auxiliary", "cloth", "accessory"],
            name: "type",
            default: 0,
            zOrder: -99
        }, function () {
            gameUI.exchange_item.set_list();
            if(this.value){
                let list = Info.item_tree("type",this.value);
                delete list.splice(0, 1)[0];
                subtypeSbox.reset({
                    list:list,
                    values:list,
                    default:0
                });
                //console.log(subtypeSbox);
            }
            //option.set_quick(this.name, 1, this.value);
        });
        let subtypeSbox = this.createSbox({
            parent: this.exchange_item.cont,
            sprite: "select_button.png",
            fontSize: 22,
            x: this.UIScreen.width-73,
            y: 215,
            list: ["subtypeselect"],
            values: [null],
            name: "subtype",
            default: 0,
            zOrder: -98
        }, function () {
            //console.log(typeSbox.value,this.value);
            gameUI.exchange_item.set_list();
            let item_info_list = Info.clone(Info.item_list());
            let item_list = [];
            gameUI.exchange_item.sublistCont.destroy();
            gameUI.exchange_item.sublistCont = null;
            //gameUI.exchange_item.select_item_explain.text = Info.lang("select_exchange_item");
            gameUI.exchange_item.sublistCont = new WG.Container({ //  
                parent: gameUI.exchange_item.cont,
                x: 0,
                y: 300,
                zOrder: -3
            });
            gameUI.exchange_item.sublistBg = new WG.Sprite('pattern1.png', {
                parent: gameUI.exchange_item.sublistCont,
                isTiling: true
            });
            gameUI.exchange_item.sublistBg.height=80;
            gameUI.exchange_item.sublistBg.anchor.x = 0;

            //등급과 레벨로 정렬
            for(let row in item_info_list)
            {
                if(item_info_list[row].type == typeSbox.value && item_info_list[row].sub_type == this.value && 4<=item_info_list[row].grade&&item_info_list[row].grade<=6)
                    item_list.push(item_info_list[row]);
            }
            let swap = (a,b) => {
                let temp = item_list[a];
                item_list[a] = item_list[b];
                item_list[b] = temp;
            }
            for(let y=0 ; item_list.length>y ; y++)
            {
                for(let x=y+1 ; item_list.length>x ; x++)
                {
                    if(item_list[y].grade<item_list[x].grade)
                    {
                        swap(y,x);
                    }
                    else if(item_list[y].grade==item_list[x].grade)
                    {
                        if(item_list[y]._level<item_list[x]._level)
                        {
                            swap(y,x);
                        }
                    }
                }
            }

            let cnt =0;
            for(let row in item_list)
            {
                let no = item_list[row].no;
                let item_info = item_info_list[no];
                let item_button = gameUI.createBtn({
                    parent: gameUI.exchange_item.sublistCont,
                    sprite: "portrait_"+item_info_list[no].grade+"_background.png",
                    scale: 1,
                    name: no,
                    x: cnt * 100 +50,
                    y: 0,
                    callback: () => {
                        let list = [];
                        gameUI.exchange_item.target = item_info;
                        for(let no in gameUI.target.inventory)
                        {
                            if(gameUI.target.inventory[no].count>=2)
                            {
                                if(item_info_list[no].grade == item_info.grade&&item_info_list[no]._level == item_info._level &&item_info.no != no){
                                    //console.log(no);
                                    list.push(no);
                                    //this.inventory_item_button(no,)
                                }
                            }
                        }
                        gameUI.exchange_item.set_list(list);

                        //아이템 설명 찍기
                        let explain = "";
                        for (let row in item_info._stat) {
                            explain += Info.lang(row)+" : +"+(Math.floor(item_info._stat[row]*10000)/100).toFixed(2)+"%\n";
                        }
                        for (let row in item_info.stat) {
                            explain += Info.lang(row)+" : "+Calc.stat_write(row,item_info.stat[row])+"\n";
                        }
                        gameUI.exchange_item.select_item_explain.text = explain;

                        for(let id in gameUI.exchange_item.sublistCont._children)
                        {
                            if(gameUI.exchange_item.sublistCont._children[id].name)
                            {
                                if(gameUI.exchange_item.sublistCont._children[id].name==no){
                                    gameUI.exchange_item.sublistCont._children[id].alpha=0.5;
                                }
                                else
                                {
                                    gameUI.exchange_item.sublistCont._children[id].alpha=1;
                                }
                            }
                        }
                        
                        
                    }
                });
                
                new WG.Sprite(item_info_list[no].img, {
                    parent: item_button,
                    scaleMode: Info.pixel()
                });
                new WG.Sprite("portrait_"+item_info_list[no].grade+".json", {
                    parent: item_button
                });

                new WG.Text(item_info_list[no]._level, {
                    parent: item_button,
                    fontFamily: 'NotoSansKR-Regular',
                    x: 35,
                    y: -35,
                    fontSize: 20,
                    fontWeight: 'bold',
                    fill: 0xffffff,
                    stroke: 0x000000,
                    strokeThickness: 3
                });
                let count = 0;
                if(gameUI.target.inventory[no]) {
                    count = gameUI.target.inventory[no].count-1;
                }
                new WG.Text(count, {
                    parent: item_button,
                    fontFamily: 'NotoSansKR-Regular',
                    x: -35,
                    y: 35,
                    fontSize: 20,
                    fontWeight: 'bold',
                    fill: 0xffffff,
                    stroke: 0x000000,
                    strokeThickness: 3
                });
                //gameUI.exchange_item.item_button_list[cnt].width=100;
                //gameUI.exchange_item.item_button_list[cnt].height=100;
                
                cnt++;
                
                    
                
            }
            
            gameUI.exchange_item.sublistBg.width=cnt * 100;
            gameUI.exchange_item.sublistCont.width=gameUI.exchange_item.sublistBg.width;

            gameUI.add_scrolling(gameUI.exchange_item.sublistCont,"horizontal");
            //option.set_quick(this.name, 1, this.value);
        });

    

        let sublistinit = () =>{
            this.exchange_item.target = null;
            this.exchange_item.select_item_explain.text = Info.lang("select_exchange_item");
            this.exchange_item.sublistCont = new WG.Container({ //  
                parent: this.exchange_item.cont,
                x: 0,
                y: 300,
                zOrder: -3
            });
            this.exchange_item.sublistBg = new WG.Sprite('pattern1.png', {
                parent: this.exchange_item.sublistCont,
                isTiling: true
                //scale:screeSize/90*(1/WG.Screen.ratio)
            });
            this.exchange_item.sublistBg.width=this.UIScreen.w;
            this.exchange_item.sublistBg.height=80;
            this.exchange_item.sublistBg.anchor.x = 0;

            new WG.Text(Info.lang("set_subtype"), {
                parent: this.exchange_item.sublistCont,
                fontFamily: 'NotoSansKR-Regular',
                x: this.UIScreen.width/2,
                y: 0,
                fontSize: 18 * Info.langScale("set_subtype"),
                fontWeight: 'bold',
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4
            });
        }
        
        

        this.exchange_item.select_item_explain = new WG.Text(Info.lang("select_exchange_item"), {
            parent: this.exchange_item.cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 20,
            y: 365,
            fontSize: 20,
            fontWeight: 'bold',
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 4,
            zOrder:-97
        });
        this.exchange_item.select_item_explain.anchor.x=0;
        this.exchange_item.select_item_explain.anchor.y=0;

        sublistinit();

        this.exchange_item.wealth_explain = this.exchange_explain(this.exchange_item.cont);
        this.exchange_item.wealth_explain.zOrder = -97;
        this.exchange_item.wealth_explain.x = this.UIScreen.w - 20;
        this.exchange_item.wealth_explain.y = 455;

        let exchange_count_text = new WG.Text("", {
            parent: this.exchange_item.cont,
            fontFamily: 'NotoSansKR-Regular',
            x: this.UIScreen.width-180,
            y: 535,
            fontSize: 24,
            fontWeight: 'bold',
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 4,
            zOrder:-97
        });

        let exchange_button = this.createBtn({
            parent: this.exchange_item.cont,
            sprite: "positive_button.png",
            fontSize: 22,
            x: this.UIScreen.width-80,
            y: 535,
            zOrder:-97,
            callback: () => {

                
                    if(select_count>=Info.exchange_offering(this.exchange_item.target.grade)){

                        let pass = false;

                        if (this.target.daily_wealth["exchange"] > 0) {
                            this.target.daily_wealth["exchange"] -= 1;
                            //Data.saveHero(this.target, ["daily_wealth"],true);
                            pass = true;
                        } else if (this.target.wealth["exchange"] > 0) {
                            this.target.wealth["exchange"] -= 1;
                            //Data.saveHero(this.target, ["wealth"],true);
                            pass = true;
                        }
                        if (pass) {
                            network.log("exchange","start",{value:option.get_cow_level(),data:null});
                                let offering = [];
                                for(let row in select_list)
                                {
                                    for(let x=0;x<select_list[row];x++)
                                    {
                                        offering.push(row);
                                    }
                                }
                                gameManager.exchange_item(this.exchange_item.target.no,offering);
                                this.exchange_item.set_list();

                                this.target.reset_daily_wealth();
                                this.exchange_item.wealth_explain.text = Info.lang("exchange_ticket") + "{i-smallIcon|exchange_icon.png|itemIcon} : " + this.target.daily_wealth.exchange + "/2\n{s-gray|" + Info.lang("exchange_explain") + "}";

                        } else {
                            gameUI.alert(1, Info.lang("not_enough_exchange"),{deny:true});
                        }

                    }
                    else
                    {
                        this.alert(1,Info.lang("more_select")+" ("+select_count+"/"+Info.exchange_offering(this.exchange_item.target.grade)+")");
                    }


                




                
            }
        });

        new WG.Text(Info.lang("exchange") + "\n{i-smallIcon|exchange_icon.png|itemIcon} - 1", {
            parent: exchange_button,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "center",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                }
            }
        });

        //this.add_scrolling(this.exchange_item.sublistCont,"horizontal");


        this.exchange_item.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.exchange_item.cont,
            x: 0,
            y: 0,
            alpha: 1,
            zOrder: -2
        });
        this.exchange_item.tap_bg.anchor.x = 0;
        this.exchange_item.tap_bg.anchor.y = 0;
        this.exchange_item.tap_bg.width = this.UIScreen.w;
        this.exchange_item.tap_bg.height = 295;

        this.exchange_item.back = this.createBtn({ //
            parent: this.exchange_item.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            x: this.UIScreen.w - 80,
            zOrder: -10,
            callback: () => {
                

                
                this.off_sub_menu('exchange_item');
            }
        });

        let select_list = {};
        let select_count = 0;
        this.exchange_item.set_list = (list=[]) => {
            select_list = {};
            select_count = 0;
            this.exchange_item.select_item_explain.text = Info.lang("select_exchange_item");
            if(this.exchange_item.target)
                exchange_count_text.text = "("+select_count+"/"+Info.exchange_offering(this.exchange_item.target.grade)+")";
            
            if(this.exchange_item.listCont) {
                this.exchange_item.listCont.destroy();
                this.exchange_item.listCont=null;
            }
            this.exchange_item.listCont = new WG.Container({ //  
                parent: this.exchange_item.cont,
                x: this.UIScreen.widthExt/2,
                y: 0
            });
            this.exchange_item.listBg = new WG.Sprite('pattern1.png', {
                parent: this.exchange_item.listCont,
                isTiling: true
            });

            if(list.length==0)
            {
                new WG.Text(Info.lang("noexchangeitem"), {
                    parent: this.exchange_item.listCont,
                    fontFamily: 'NotoSansKR-Regular',
                    x: this.UIScreen.width/2,
                    y: 800,
                    fontSize: 24,
                    fontWeight: 'bold',
                    fill: 0xffffff,
                    stroke: 0x000000,
                    strokeThickness: 4,
                    zOrder:-97
                });
            }

            for(let x=0;x<list.length;x++){
                //console.log(list[x])
                let inven_button = this.inventory_item_button(list[x],this.exchange_item.listCont,false,true,"info");
                let item_no = list[x];
                //console.log(inven_button);

                let button = this.createBtn({ //
                    parent: this.exchange_item.listCont,
                    sprite: 'normal_button.png',
                    text: Info.lang("select"),
                    fontSize: 24,
                    textFill: 0xffffff,
                    callback: () => {
                        let count = 0;
                        //console.log(select_list,item_no);
                        if(!select_list[item_no]) count = 1;
                        else count = select_list[item_no]+1;

                        //console.log(this.target.inventory[item_no].count,count);
                        if(select_count<Info.exchange_offering(this.exchange_item.target.grade))
                        {
                            if(this.target.inventory[item_no].count>count)
                            {
                                select_list[item_no] = count;
                                inven_button.count.text = (this.target.inventory[item_no].count-count-1)+"/4";
                                button.text.text = Info.lang("select")+" ("+count+")";
                                //console.log(select_list);
                                select_count++;
                                exchange_count_text.text = "("+select_count+"/"+Info.exchange_offering(this.exchange_item.target.grade)+")";
                            }
                            else
                            {
                                this.alert(1,"notenoughitem");
                            }
                        }else
                        {
                            this.alert(1,"fullyselected");
                        }
                        
                    }
                });
                

                let wCount = Math.floor((this.UIScreen.w) / 180);
                let wMargin = (this.UIScreen.w) - (180 * wCount);
                if (wMargin < 0) wMargin = 0;
                let bx = (x % wCount) * 180 + 90 + (wMargin / 2);
                let by = 700 + (Math.floor(x / wCount) * 185);

                inven_button.button.x=bx;
                inven_button.button.y=by;

                button.x=bx;
                button.y=by;
                
            }

            this.add_scrolling(this.exchange_item.listCont);

            this.exchange_item.listBg.width = this.UIScreen.w;
            this.exchange_item.listBg.height = this.exchange_item.listCont.height;
            this.exchange_item.listBg.anchor.x = 0;
            this.exchange_item.listBg.anchor.y = 0;
        };

        this.exchange_item.set_list();

        


        this.exchange_item.windowbg.width = this.UIScreen.w;
        this.exchange_item.windowbg.height = this.UIScreen.h;
        this.exchange_item.windowbg.anchor.x = 0;
        this.exchange_item.windowbg.anchor.y = 0;
        this.exchange_item.cont.visible = false;
    }

    static monster_index_window(){
        
        this.monster_index = {};
        this.monster_index.button = this.createBtn({ //
            parent: this.topleftCont,
            sprite: 'icon_monster_index.png',
            scale: 0.3,
            y: 414,
            x: 180,
            callback: () => {
                this.click_sub_menu("monster_index",()=>{
                    for(let row in this.monster_index.monster)
                        this.monster_index.monster[row].ref();
    
                    this.off_new("monster_index");
                });
            }
        });

        this.monster_index.text = new WG.Text(Info.lang("monster_index"), {
            parent: this.monster_index.button,
            fontFamily: 'NotoSansKR-Regular',
            y: 20,
            fontSize: 18 * Info.langScale("monster_index"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        
        this.monster_index.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 - (((WG.Screen.clientSize.width * (1 / WG.Screen.ratio)) - WG.Screen.gameSize.width) / 2) - WG.Screen.gameSize.width
        });
        this.monster_index.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.monster_index.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.monster_index.cont,
            isTiling: true
        });

        this.monster_index.listCont = new WG.Container({ //  
            parent: this.monster_index.cont,
            x: this.UIScreen.widthExt/2,
            y: 0
        });
        this.monster_index.listBg = new WG.Sprite('pattern1.png', {
            parent: this.monster_index.listCont,
            isTiling: true
            //scale:screeSize/90*(1/WG.Screen.ratio)
        });


        let monster_list = Info.monster_list();
        this.monster_index.monster = {};
        let x=0;
        let group = {};
        let wc = Math.floor(this.UIScreen.w/100);
        let map_list = Info.mapList();
        for(let row in monster_list)
        {
            if(row>10000) break;
            if(row!=0)
            {
                let monster_index = Info.monster_index(row);
                if(!monster_index) continue;
                let monster = monster_list[row];
                let appear = null;
                let open = true;
                for(let no in map_list)
                {
                    if(map_list[no].type=="field")
                    {
                        for(let x=0;x<map_list[no].monster.length;x++)
                        {
                            if(map_list[no].monster[x].no == row)
                            {
                                appear = map_list[no].group;
                                if(!map_list[no].open) open=false;
                                break;
                            }
                        }
                        
                    }
                    if(appear) break;
                }

                if(open)
                {
                    if(!group[appear]) group[appear]=1;
                    else group[appear]++;
                    let ay = 50 + Math.floor((group[appear]-1)/wc)*100;
                    for(let g in group)
                    {
                        if(g==appear) break;
                        ay += (Math.floor((group[g]-1)/wc)*100 + 150);
                    }
                    if(group[appear]==1)
                    {
                        let group_name = new WG.Text(Info.lang("group"+appear+"_name"), {
                            parent: this.monster_index.listCont,
                            fontFamily: 'NotoSansKR-Regular',
                            x: 20,
                            y: ay+280,
                            fontSize: 24,
                            fontWeight: 'bold',
                            align:"left",
                            fill: 0xeaca78,
                            stroke: 0x2c1408,
                            strokeThickness: 3
                        });
                        group_name.anchor.x=0
                    }
                    this.monster_index.monster[row] = {};
                    this.monster_index.monster[row].btn = this.createBtn({ //
                        parent: this.monster_index.listCont,
                        sprite: 'main_menubg.png',
                        scale: 1,
                        x:100*((group[appear]-1)%wc) + 50 + (this.UIScreen.w%100/2) - (this.UIScreen.widthExt/2),
                        y:355 + ay,
                        callback: () => {
                            this.monster_info_popup(row);
                        }
                    });
                    //this.monster_index.monster[row].btn.sprite.tint=0x000000;
                    this.monster_index.monster[row].img = new WG.Sprite(monster.img+'_idle.json', {
                        parent: this.monster_index.monster[row].btn,
                        scaleMode: Info.pixel()
                    });
                    this.monster_index.monster[row].level = new WG.Text("lv"+monster.level, {
                        parent: this.monster_index.monster[row].btn,
                        fontFamily: 'NotoSansKR-Regular',
                        y: -30,
                        fontSize: 16,
                        fontWeight: 'bold',
                        fill: 0xffffff,
                        stroke: 0x000000,
                        strokeThickness: 3
                    });
                    this.monster_index.monster[row].name = new WG.Text(Info.lang(monster.name), {
                        parent: this.monster_index.monster[row].btn,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 30,
                        fontSize: 18,
                        fontWeight: 'bold',
                        fill: 0xffffff,
                        stroke: 0x000000,
                        strokeThickness: 3
                    });
    
                    this.monster_index.monster[row].n = new WG.Sprite('n.png', {
                        parent: this.monster_index.monster[row].btn,
                        x:40,
                        y:-40
                    });
                    
                    this.monster_index.monster[row].n.visible=false;
    
    
                    if(90/this.monster_index.monster[row].name.width<1) this.monster_index.monster[row].name.scale = 90/this.monster_index.monster[row].name.width;
    
                    if(80/this.monster_index.monster[row].img.height<80/this.monster_index.monster[row].img.width)
                        this.monster_index.monster[row].img.scale = 80/this.monster_index.monster[row].img.height;
                    else
                        this.monster_index.monster[row].img.scale = 80/this.monster_index.monster[row].img.width;
                    //console.log(text.width);
                    this.monster_index.monster[row].img.stop=true;
    
                    this.monster_index.monster[row].ref = () =>{
                        if(!this.target.monster_index[row]) {
                            this.monster_index.monster[row].img.alpha=0.3;
                            this.monster_index.monster[row].level.alpha=0.3;
                            this.monster_index.monster[row].name.alpha=0.3;
                        }
                        else if(this.target.monster_index[row].level<6)
                        {
                            this.monster_index.monster[row].img.alpha=0.3;
                            this.monster_index.monster[row].level.alpha=0.3;
                            this.monster_index.monster[row].name.alpha=0.3;
    
                            let step = monster_index.cnt/6;
                            let now = (this.target.monster_index[row].cnt - (this.target.monster_index[row].level*step));
                            //console.log(now,step);
                            if(now>=step) this.monster_index.monster[row].n.visible=true;
                            else this.monster_index.monster[row].n.visible=false;
                        }
                        else
                        {
                            this.monster_index.monster[row].n.visible=false;
                            this.monster_index.monster[row].img.alpha=1;
                            this.monster_index.monster[row].level.alpha=1;
                            this.monster_index.monster[row].name.alpha=1;
                        }
                    }
                    this.monster_index.monster[row].ref();
                    x++;
                }
                
                    
                
            }
            
        }

        

        this.monster_index.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.monster_index.cont,
            x: 0,
            y: 0,
            alpha: 1,
            zOrder: -1
        });
        this.monster_index.tap_bg.anchor.x = 0;
        this.monster_index.tap_bg.anchor.y = 0;
        this.monster_index.tap_bg.width = this.UIScreen.w;
        this.monster_index.tap_bg.height = 295;

        this.monster_index.back = this.createBtn({ //
            parent: this.monster_index.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            x: this.UIScreen.w - 80,
            zOrder: -10,
            callback: () => {
                this.off_sub_menu('monster_index');
            }
        });



        this.add_scrolling(this.monster_index.listCont);

        this.monster_index.listBg.width = this.UIScreen.w;
        this.monster_index.listBg.height = this.monster_index.listCont.height;
        this.monster_index.listBg.anchor.x = 0;
        this.monster_index.listBg.anchor.y = 0;


        this.monster_index.windowbg.width = this.UIScreen.w;
        this.monster_index.windowbg.height = this.UIScreen.h;
        this.monster_index.windowbg.anchor.x = 0;
        this.monster_index.windowbg.anchor.y = 0;
        this.monster_index.cont.visible = false;

        //this.refresh_pet();
    }

    static event_window(){
        
        this.event = {};
        this.event.button = this.createBtn({ //
            parent: this.topleftCont,
            sprite: 'icon_coupon.png',
            scale: 0.3,
            y: 414,
            x: 110,
            callback: () => {
                this.click_sub_menu("event",()=>{
                    this.off_new("event");
                });
            }
        });

        this.event.text = new WG.Text(Info.lang("event_"), {
            parent: this.event.button,
            fontFamily: 'NotoSansKR-Regular',
            y: 20,
            fontSize: 18 * Info.langScale("event"),
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });
        
        this.event.cont = new WG.Container({ //  
            parent: this.uppertopleftCont,
            x: 0 ,
            y:0
        });
        this.event.cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        this.event.windowbg = new WG.Sprite('pattern1.png', {
            parent: this.event.cont,
            isTiling: true
        });
        this.event.content_cont = new WG.Container({ //  
            parent: this.event.cont,
            x: 0 ,
            y:500
        });
        this.event.content = {};



        
        

        this.event.tap_bg = new WG.Sprite('pattern3.png', {
            parent: this.event.cont,
            x: 0,
            y: 0,
            alpha: 1,
            zOrder: -1
        });
        this.event.tap_bg.anchor.x = 0;
        this.event.tap_bg.anchor.y = 0;
        this.event.tap_bg.width = this.UIScreen.w;
        this.event.tap_bg.height = 500;

        

        let tapList = ['event1'];
        let main_image = ['event1_img.png','event_pass5.png'];

        let main_img = new WG.Sprite(main_image[0], {
            parent: this.event.cont,
            x: this.UIScreen.w/2,
            y: 390,
            alpha: 1,
            zOrder: -1
        });

        this.event.tap_button = {};
        this.event.tap = tapList[0];
        for (let x = 0; x < tapList.length; x++) {
            let sp = 'normal_shop_button.png';
            if (tapList[x] == tapList[0]) sp = 'positive_shop_button.png';
            let tap = tapList[x];
            this.event.tap_button[tapList[x]] = this.createBtn({
                parent: this.event.cont,
                name: tapList[x],
                text: Info.lang(tapList[x]),
                x: x * 110 + 60,
                y: 265,
                scale: 0.8,
                fontSize: 24 * Info.langScale(tapList[x]),
                fontWeight:'bold',
                sprite: sp,
                textFill: 0xffffff,
                toggle: false,
                callback: () => {
                    this.set_event_content(tap);
                    this.event.tap=tap;
                    main_img.texture = main_image[x];
                    for (let row in this.event.tap_button) {
                        if (row != tap)
                            this.event.tap_button[row].sprite.texture = 'normal_shop_button.png';
                        else
                            this.event.tap_button[row].sprite.texture = 'positive_shop_button.png';
                    }
                }
            });
            this.event.tap_button[tapList[x]].zOrder = -2;
        }



        this.event.back = this.createBtn({ //
            parent: this.event.cont,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            fontSize: 24,
            textFill: 0xffffff,
            scale: 1,
            y: 145,
            x: this.UIScreen.w - 80,
            zOrder: -10,
            callback: () => {
                this.off_sub_menu('event');
            }
        });


        this.event.empty = new WG.Text(Info.lang("itsempty"), {
            parent: this.event.listCont,
            fontFamily: 'NotoSansKR-Regular',
            x: this.UIScreen.w/2,
            y: this.UIScreen.h/2,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 30,
            fontWeight: 'bold',
            alpha:0.8,
            align:"center",
            fill: 0xffffff
        });



        // this.add_scrolling(this.event.listCont);

        // this.event.listBg.width = this.UIScreen.w;
        // this.event.listBg.height = this.event.listCont.height;
        // this.event.listBg.anchor.x = 0;
        // this.event.listBg.anchor.y = 0;


        this.event.windowbg.width = this.UIScreen.w;
        this.event.windowbg.height = this.UIScreen.h;
        this.event.windowbg.anchor.x = 0;
        this.event.windowbg.anchor.y = 0;
        this.event.cont.visible = false;

        //this.refresh_pet();
        this.set_event_content('event1');
    }

    static coupon_window(){
        let message = Info.lang("youdie");
        if (this.coupon_window_cont != null) {
            this.coupon_window_cont.destroy();
            this.coupon_window_cont = null;
        }


        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        let quit = () =>{
            if(this.coupon_window_cont)
            {
                new WG.Action(this.coupon_window_cont, {
                    value: "width",
                    to: 1,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {
                        this.coupon_window_cont.destroy();
                        this.coupon_window_cont = null;
                        background.destroy();
                    }
                });
                return true;
            }
            else false;
        };
        backbutton(quit);

        let background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: cx,
            y: cy,
            alpha:0.2,
            zOrder: -9999
        });
        background.on('pointerdown', (e) => {
            quit();
        }); 



        this.coupon_window_cont = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.coupon_window_cont.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        

        new WG.Sprite('confirm_bg.png', {
            parent: this.coupon_window_cont,
            alpha:0.9
        });
        

        new WG.Text(Info.lang("input_coupon"), {
            parent: this.coupon_window_cont,
            fontFamily: 'NotoSansKR-Regular',
            y: -80,
            fontSize: 24 * Info.langScale("input_coupon"),
            fontWeight:"bold",
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3
        });

        let input = new WG.Input({
            // 기본적으로 Container의 option을 따라감 (x, y, parent 등)
            x: 0,
            y: 0,
            parent: this.coupon_window_cont,
            // 아래부터는 Input 전용 옵션
            image: 'input.png', // image: 필수 옵션. 백그라운드로 사용할 이미지
            color: 0xffffff // 입력될 텍스트의 색상
        });

        this.createBtn({ //버튼1
            parent: this.coupon_window_cont,
            x: 0,
            y: 100,
            text: Info.lang("confirm2"),
            fontSize: 20 * Info.langScale("confirm2"),
            sprite: 'positive_long_button.png',
            textFill: 0xffffff,
            callback: () => {
                
            }
        });
        

        this.coupon_window_cont.scale.y = 1;
        new WG.Action(this.coupon_window_cont, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }

    static death_confirm() {
        let message = Info.lang("youdie");
        if (this.death_confirm_window != null) {
            this.death_confirm_window.destroy();
            this.death_confirm_window = null;
        }

        soundManager.playSound("death");

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        this.death_confirm_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.death_confirm_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        new WG.Sprite('confirm_bg.png', {
            parent: this.death_confirm_window,
            alpha:0.9
        });

        backbutton(()=>{
            if(this.death_confirm_window)
            {
                this.alert(1,"selectrebirth");
                return -1;
            }
            else return 0;
        });

        this.createBtn({ //버튼1
            parent: this.death_confirm_window,
            x: 0,
            y: 25,
            text: Info.lang("townrebirth"),
            fontSize: 20 * Info.langScale("townrebirth"),
            sprite: 'normal_long_button.png',
            textFill: 0xffffff,
            callback: () => {
                new WG.Action(this.death_confirm_window, {
                    value: "width",
                    to: 0.01,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeInExpo,
                    onComplete: () => {

                        gameManager.map_change_(1);
                        this.target.rebirth();
                        
                        this.death_confirm_window.destroy();
                        this.death_confirm_window = null;
                        this.dusk_off();
                    }
                });
            }
        });
        let price = Math.floor(Info.get_level(this.target.exp)/10*38);
        if(price<38) price=38;
        let button2 = this.createBtn({ //버튼2
            parent: this.death_confirm_window,
            x: 0,
            y: 100,
            sprite: 'positive_long_button.png',
            textFill: 0xffffff,
            callback: () => {
                
                
                if (this.target.wealth.gem >= price) {
                    this.target.get_wealth("gem",-price);
                    new WG.Action(this.death_confirm_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {

                            this.death_confirm_window.destroy();
                            this.death_confirm_window = null;
                            this.dusk_off();
                            this.target.rebirth();


                        }
                    });
                } else {
                    this.alert(1, "not_enough_gem",{deny:true});
                }
            }
        });
        new WG.Text(Info.lang("paidrebirth") + "\n{i-smallIcon|gem_icon.png|itemIcon} - "+price, {
            parent: button2,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            fontSize: 18 * Info.langScale("paidrebirth"),
            align: "center",
            multiStyle: { // Theme 내 multiStyle과 중복될 경우 해당 multiStyle의 속성값이 우선됩니다.
                "red": {
                    fill: 0xff0000
                },
                "big": {
                    fontSize: 30
                },
                "icon": {
                    pointerdown: (e) => {
                        console.log("event log", e.target.name);
                    }
                }
            }
        });

        new WG.Sprite('icon_death.png', {
            parent: this.death_confirm_window,
            y: -100
        });
        new WG.Text(Info.lang(message), {
            parent: this.death_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            y: -50,
            fontSize: 22 * Info.langScale(message),
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3
        });



        this.death_confirm_window.scale.y = 1;
        new WG.Action(this.death_confirm_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }
    static use_item(item_no) {
        let now = new Date().getTime();
        let item = Info.item(item_no);
        if (!this.usable_time[item_no])
            this.usable_time[item_no] = 0;
        let cooltime = item.stat.cooltime || 0;
        if (this.usable_time[item_no] + cooltime > now) {
            this.alert(1, "nowcooltime",{deny:true});
            return false;
        }
        let msg = this.target.use_item(item_no);
        if (msg == "notenough") {
            this.alert(1, "notenough",{deny:true});
            return false;
        }
        if (msg == "fail") {
            return false;
        }
        this.usable_time[item_no] = now;
        this.refresh_inventory(true,true);
        return true;
    }
    static pet_popup(pet, type = "info", open = "normal") {
        if (this.pet_info_window) {
            this.pet_info_window.background.destroy();
            this.pet_info_window.destroy();
            this.pet_info_window = null;
        }
        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        let background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: cx,
            y: cy,
            alpha:0.2,
            zOrder: -9999
        });
        background.on('pointerdown', (e) => {
            quit();
        }); 

        let pet_level = 0;
        if (type == "data")
            pet_level = Info.get_level(pet.data.exp);

        this.pet_info_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.pet_info_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        this.pet_info_window.background = background;

        let quitting = false;
        let quit = ()=>{
            if(this.pet_info_window)
            {
                if(!quitting)
                {
                    quitting=true;
                    new WG.Action(this.pet_info_window, {
                        value: "width",
                        to: 0.01,
                        duration:200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: ()=>{
                            this.pet_info_window.background.destroy();
                            this.pet_info_window.background=null;
                            this.pet_info_window.destroy();
                            this.pet_info_window=null;
                        }
                    });
                    return 1;
                }
                else return 0;
            }
            else return 0;
        };
        backbutton(quit);

        new WG.Sprite('550910bg.png', {
            parent: this.pet_info_window,
            alpha:0.9
        });


        let img = this.createBtn({
            parent: this.pet_info_window,
            name: pet.info.no,
            scale: 1.5,
            x: -193,
            y: -373,
            sprite: 'portrait_' + pet.info.grade + '_background.png',
            textFill: 0xffffff,
            callback: function () {}
        });
        let frame = new WG.Sprite('portrait_' + pet.info.grade + '.json', {
            parent: img,
            scale: 1.5,
            //scaleMode:Info.pixel()
        });

        let icon = new WG.Sprite(pet.info.img + "_idle.json", {
            parent: img,
            scale: 1.5,
            scaleMode: Info.pixel()
        });

        let name = new WG.Text(Info.lang(pet.info.name), {
            parent: this.pet_info_window,
            fontFamily: 'NotoSansKR-Regular',
            x: -120,
            y: -415,
            fontSize: 28 * Info.langScale(pet.info.name),
            stroke: 0x000000,
            strokeThickness: 3,
            fill: 0xffffff,
            align: "left"
        });

        // new WG.Text(Info.lang("pet_temp_area"), {
        //     parent: this.pet_info_window,
        //     fontFamily: 'NotoSansKR-Regular',
        //     x: 0,
        //     y: -200,
        //     fontSize: 28 * Info.langScale("pet_temp_area"),
        //     stroke: 0x000000,
        //     strokeThickness: 3,
        //     fontWeight:"bold",
        //     fill: 0xffffff,
        //     align: "center"
        // });

        let buff_text = Info.lang("buffwhenyouhave") + " : ";
        if (type == "info") {
            for (let stat in pet.info.buff.default.stat) {
                buff_text += Info.vText(Info.lang("info_pet_explain"), {
                    stat: Info.lang(stat),
                    value: pet.info.buff.default.stat[stat]
                });
            }
        } else if (type == "data") {
            let level = Info.get_level(pet.data.exp);
            for (let stat in pet.info.buff.default.stat) {
                buff_text += Info.vText(Info.lang("data_pet_explain"), {
                    stat: Info.lang(stat),
                    value: pet.info.buff.default.stat[stat] * level
                });
            }
            let exp_back = new WG.Sprite("upgrade_slider_back.png", {
                parent: this.pet_info_window,
                x: 60,
                y: -400
            });
            exp_back.width = 200;
            exp_back.anchor.x = 0;
            let exp_fore = new WG.Sprite("upgrade_slider_fore.png", {
                parent: this.pet_info_window,
                x: 60,
                y: -400
            });
            exp_fore.anchor.x = 0;

            let leveltxt = new WG.Text("LV. " + level, {
                parent: this.pet_info_window,
                fontFamily: 'NotoSansKR-Regular',
                x: 60,
                y: -420,
                fontSize: 28,
                fill: 0xffffff,
                align: "left"
            });
            leveltxt.anchor.x = 0;
            let exp_now_level = Info.get_exp(level);
            let exp_full = Info.get_exp(level + 1) - exp_now_level;
            let exp_per = (pet.data.exp - exp_now_level) / exp_full;
            let exptxt = new WG.Text((exp_per * 100).toFixed(2) + "%", {
                parent: this.pet_info_window,
                fontFamily: 'NotoSansKR-Regular',
                x: 260,
                y: -420,
                fontSize: 28,
                fill: 0xffffff,
                align: "right"
            });
            exptxt.anchor.x = 1;
            exp_fore.width = exp_per * 200;



            let text = 'use';
            if (this.target.pet)
                if (this.target.pet.info.no == pet.info.no)
                    text = 'inuse';
            this.createBtn({ //오 버튼
                parent: this.pet_info_window,
                x: -60,
                y: -305,
                text: Info.lang(text),
                fontSize: 22 * Info.langScale(text),
                sprite: 'normal_button.png',
                textFill: 0xffffff,
                callback: () => {
                    if (this.target.pet) {
                        if (this.target.pet.info.no != pet.info.no) {
                            this.target.set_pet(pet.info.no);
                            this.pet_popup(pet, type, "instantly");
                        }
                    } else {
                        this.target.set_pet(pet.info.no);
                        this.pet_popup(pet, type, "instantly");
                    }
                }
            });

            

            let price_text = "MAX";
            let price = 0;
            if(level<100)
            {
                price = (level*10)-Math.floor((level*10)*exp_per);
                price_text = Info.lang("levelup")+"\n{i-smallIcon|gem_icon.png|itemIcon} " + Calc.NumberFormat(price);
            }
            this.pet_info_window.levelup_button = this.createBtn({ //오 버튼
                parent: this.pet_info_window,
                x: 70,
                y: -305,
                sprite: 'positive_button.png',
                callback: (cnt=1) => {
                    if((price*cnt)>0)
                    {
                        if(this.target.wealth.gem>=(price*cnt))
                        {
                            this.target.pet_list[pet.data.no].exp = Info.get_exp(level+1);
                            pet.data.exp = Info.get_exp(level+cnt);
                            //this.pet_popup(pet, type, "instantly");
                            data_redraw();
                            this.target.get_wealth("gem",-(price*cnt),false);
                            

                            gameUI.alert(4, Info.vText(Info.lang("belevel_pet"),{
                                name:Info.lang(pet.info.name),
                                level:level+cnt-1
                            }));
                            if(this.target.pet){
                                if(this.target.pet.cont) //펫 꺼냈을 경우
                                    effectManager.playEffect("lvup_sprite_effect",this.target.pet.cont,0.5,0.5);
                            }
                            
                            this.rewrite_UI(["HPMP","status"]);
                        }
                        else
                        {
                            this.alert(1, "not_enough_gem",{deny:true});
                        }
                    }
                    else
                    {
                        this.alert(1,"its_max_level",{deny:true});
                    }
                },after_callback:()=>{
                    //Data.saveHero(this.target, ["wealth","pet_list"],true);
                }
            });
            let levelup_button_text = new WG.Text(price_text, {
                parent: this.pet_info_window.levelup_button,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                fontSize: 18,
                align: "center",
                fontWeight: 'bold'
            });

            let data_redraw = () => {
                pet_level = Info.get_level(pet.data.exp);
                level = pet_level;
    
                leveltxt.text = "LV. " + pet_level;
    
                exp_now_level = Info.get_exp(pet_level);
                exp_full = Info.get_exp(pet_level + 1) - exp_now_level;
                exp_per = (pet.data.exp - exp_now_level) / exp_full;
                exptxt.text = (exp_per * 100).toFixed(2) + "%";
                exp_fore.width = exp_per * 200;

                buff_text = Info.lang("buffwhenyouhave") + " : ";
                for (let stat in pet.info.buff.default.stat) {
                    buff_text += Info.vText(Info.lang("data_pet_explain"), {
                        stat: Info.lang(stat),
                        value: pet.info.buff.default.stat[stat] * level
                    });
                }
                buff_text += "\n"+Info.lang("moveSpeed") + " : " + pet.info.move_speed;
                buff_text += "\n"+Info.lang("magnet_range") + " : " + pet.info.magnet_range;
                buff.text = buff_text;

                price_text = "MAX";
                price = 0;
                if(level<100)
                {
                    price = (level*10)-Math.floor((level*10)*exp_per);
                    price_text = Info.lang("levelup")+"\n{i-smallIcon|gem_icon.png|itemIcon} " + Calc.NumberFormat(price);
                }

                levelup_button_text.text = price_text;
    
                for(let row in buff_list)
                {
                    if(row<=pet_level){
                        buff_list[row].level.alpha=1;
                        buff_list[row].explain.alpha=1;
                        if(buff_list[row].lock)
                            buff_list[row].lock.visible=false;
                    }
                }
            }
        }
        //console.log(pet.info);
        buff_text += "\n"+Info.lang("moveSpeed") + " : " + pet.info.move_speed;
        buff_text += "\n"+Info.lang("magnet_range") + " : " + pet.info.magnet_range;
        let buff = new WG.Text(buff_text, {
            parent: this.pet_info_window,
            fontFamily: 'NotoSansKR-Regular',
            x: -250,
            y: -250,
            fontSize: 24,
            stroke: 0x000000,
            strokeThickness: 3,
            fill: 0xeeeeee,
            align: "left",
            multiStyle: {
                "yellow": {
                    fill: 0xeaca78
                }
            }
        });
        // let move_speed = new WG.Text(Info.lang("moveSpeed") + " : " + pet.info.move_speed, {
        //     parent: this.pet_info_window,
        //     fontFamily: 'NotoSansKR-Regular',
        //     x: -120,
        //     y: -350,
        //     fontSize: 24,
        //     stroke: 0x000000,
        //     strokeThickness: 3,
        //     fill: 0xeeeeee,
        //     align: "left",
        //     multiStyle: {
        //         "yellow": {
        //             fill: 0xeaca78
        //         }
        //     }
        // });

        //move_speed.anchor.x = 0;
        name.anchor.x = 0;
        buff.anchor.x = 0;
        buff.anchor.y = 0;

        if (type == "data") {
            


        } else if (type == "info") {
            let buy_button = this.createBtn({ //오 버튼
                parent: this.pet_info_window,
                x: 70,
                y: -305,
                sprite: 'positive_button.png',
                textFill: 0xffffff,
                callback: () => {
                    let info = pet.info
                    let price = info.price;
                    let sold = "true";
                    for (let row in price) {
                        //임시로 구매와 광고는 넘어감


                        if (row == "ad") {
                            Data.rewardedAd(() => {
                                Data.loadrewarded();

                                if(this.target.wealth.ad["pet"+pet.info.no])
                                    this.target.wealth.ad["pet"+pet.info.no]++;
                                else
                                    this.target.wealth.ad["pet"+pet.info.no]=1;

                                if(this.target.wealth.ad["pet"+pet.info.no]>=price[row])
                                {

                                    this.target.add_pet(pet.info.no);

                                    
                                    //Data.saveHero(this.target, ["pet_list"],true);
                                    delete this.target.wealth.ad["pet"+pet.info.no];

                                    pet.data = this.target.pet_list[pet.info.no];
                                    this.pet_popup(pet, "data", "instantly");
                                }
                                else
                                    this.pet_popup(pet, "info", "instantly");
                                this.refresh_pet();
                                Data.saveHero(this.target,[],true,true);
                                //Data.saveHero(this.target, ["wealth"],true);

                            });
                            
                            sold = "ad";
                            break;
                        }
                        if (row == "cash") {
                            Data.buy(Info.product_id(price[row]),true,()=>{
                                this.target.add_pet(info.no);
                                this.refresh_pet();
                                pet.data = this.target.pet_list[pet.info.no];
                                this.pet_popup(pet, "data", "instantly");
                                //Data.saveHero(this.target, ["pet_list"],true);
                                Data.saveHero(this.target,[],true,true);
                            });
                            
                            sold = "cash";
                            break;
                        }
                        if (this.target.wealth[row] < price[row])
                            sold = row;

                    }
                    if (sold == "true") {
                        for (let row in price) {
                            this.target.get_wealth(row, -price[row]);
                        }
                        this.target.add_pet(pet.info.no);

                        this.refresh_pet();
                        pet.data = this.target.pet_list[pet.info.no];
                        this.pet_popup(pet, "data", "instantly");
                        //Data.saveHero(this.target, ["pet_list"],true);
                    } else if (sold == "gem") {
                        this.alert(1, Info.lang("not_enough_gem"),{deny:true});
                    } else if (sold == "gold") {
                        this.alert(1, Info.lang("not_enough_gold"),{deny:true});
                    }
                }
            });

            let price_text = "";
            for (let v in pet.info.price) {
                if (v == "free")
                    price_text += Info.lang("free");
                else if (v == "cash")
                    price_text += Info.lang("cash") + " " + Calc.NumberFormat(Info.product_price(pet.info.price[v]));
                else if (v == "ad")
                    price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(pet.info.price[v] - (this.target.wealth.ad["pet"+pet.info.no]||0));
                else
                    price_text += "{i-smallIcon|" + v + "_icon.png|itemIcon} " + Calc.NumberFormat(pet.info.price[v]);
                break;
            }
            new WG.Text(price_text, {
                parent: buy_button,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                fontSize: 18,
                align: "center",
                fontWeight: 'bold'
            });
        }


        this.createBtn({ //닫기 버튼
            parent: this.pet_info_window,
            x: 200,
            y: -305,
            text: Info.lang("close"),
            fontSize: 22 * Info.langScale("close"),
            sprite: 'normal_button.png',
            textFill: 0xffffff,
            callback: () => {
                quit();
            }
        });
        

        let use_buff_label = new WG.Text(Info.lang("buff_on_use"), {
            parent: this.pet_info_window,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            x: -260,
            y: -90,
            fontSize: 18,
            align: "left",
            fontWeight: 'bold'
        });
        use_buff_label.anchor.x = 0;
        let cnt = 0;
        let alpha = 0.5;

        if (type == "data") {
            if (this.target.pet) {
                if (this.target.pet.info.no == pet.info.no)
                    alpha = 1;
            }
        }

        let buff_list = {};
        for (let level in pet.info.buff) {
            if (level == "default") continue;
            let buff = {};
            buff.cont = new WG.Container({
                parent: this.pet_info_window,
                y: -25 + (cnt * 105),
                scale: 0.78,
                alpha: alpha
            });
            buff.bg = new WG.Sprite('list_background.png', {
                parent: buff.cont,
                scale: 1
            });
            buff.level = new WG.Text(Info.vText(Info.lang("nlevel"), {
                level: level
            }), {
                parent: buff.cont,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                x: -310,
                y: -25,
                fontSize: 28,
                align: "left",
                fontWeight: 'bold'
            });
            buff.level.anchor.x = 0;
            let bcnt = 0;
            let level_buff_text = "";
            for (let stat in pet.info.buff[level].stat) {
                level_buff_text += Info.vText(Info.lang("data_pet_explain"), {
                    stat: Info.lang(stat),
                    value: Calc.stat_write(stat,pet.info.buff[level].stat[stat])
                }) + "\n";
                bcnt++;
            }
            for (let stat in pet.info.buff[level]._stat) {
                level_buff_text += Info.vText(Info.lang("data_pet_explain"), {
                    stat: Info.lang(stat),
                    value: (pet.info.buff[level]._stat[stat] * 100).toFixed(2) + "%"
                }) + "\n";
                bcnt++;
            }
            let fontSize = 28;
            if (bcnt >= 4) fontSize = 24;
            buff.explain = new WG.Text(level_buff_text, {
                parent: buff.cont,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                fontSize: fontSize,
                align: "center",
                fontWeight: 'bold',
                multiStyle: {
                    "yellow": {
                        fill: 0xeaca78
                    }
                }
            });

            if (type == "data") {
                if (parseInt(level) > pet_level) {
                    buff.lock = new WG.Sprite('menu_lock.png', {
                        parent: buff.cont,
                        scale: 1.3
                    });
                    buff.level.alpha = 0.5;
                    buff.explain.alpha = 0.5;
                }
            }
            cnt++;

            buff_list[level]=buff;
        }


        


        if (open == "normal") {
            this.pet_info_window.scale.y = 1;
            new WG.Action(this.pet_info_window, {
                value: "scale",
                to: 1,
                duration: 200,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {

                }
            });
        } else {
            this.pet_info_window.scale.x = 1;
            this.pet_info_window.scale.y = 1;
        }
    }
    static reward_portrait(cont, data, scale = 1, effect = false) {
        let portrait = null;

        if (data[0] == "item") {
            portrait = this.item_portrait(cont, data[1], scale, effect, data[2]);
        } else {
            switch (data[0]) {
                case 'lgem':
                case 'ugem':
                    portrait = this.wealth_portrait(cont, data[0] + data[1], data[2], scale, effect);
                    break;
                case 'title':
                    portrait = this.custom_portrait(cont,"", Info.lang(data[0]),data[1],Info.lang(Info.title(data[2]).name));
                    break;
                default:
                    portrait = this.wealth_portrait(cont, data[0], data[2], scale, effect);
                    break;
            }
        }

        return portrait;
    }
    static custom_portrait(cont,icon="",title="",grade=0,explain="",scale=1,icon_scale=1,pixel=Info.pixel())
    {
        let object = {};

        object.product = this.createBtn({
            parent: cont,
            sprite: 'portrait_'+grade+'_background.png',
            scale: scale,
            textFill: 0xffffff,
            pointerdown: function () {
                this.exp_bg.x = this.x;
                this.exp_bg.y = this.y + this.height / 2;
                this.explain.x = this.x;
                this.explain.y = this.y + this.height / 2;
                this.exp_bg.visible = true;
                this.explain.visible = true;
            },
            pointerupoutside: function () {
                this.exp_bg.x = -1000;
                this.exp_bg.y = -1000;
                this.explain.x = -1000;
                this.explain.y = -1000;
                this.exp_bg.visible = false;
                this.explain.visible = false;
            },
            callback: function () {
                this.exp_bg.x = -1000;
                this.exp_bg.y = -1000;
                this.explain.x = -1000;
                this.explain.y = -1000;
                this.exp_bg.visible = false;
                this.explain.visible = false;
            }
        });
        if(icon!="")
            object.icon = new WG.Sprite(icon, {
                parent: object.product,
                scale: icon_scale,
                scaleMode: pixel
            });
        object.frame = new WG.Sprite('portrait_'+grade+'.json', {
            parent: object.product,
            scale: scale
        });
        for(let sx=0;sx<grade;sx++)
        {
            new WG.Sprite("star"+grade+".png", {
                parent: object.product,
                x:(0 - ((grade-1)*10)/2 + (sx*10)) * scale,
                y:-40 * scale,
                //tint:Info.cGrade(product.grade),
                zOrder:-1
            });
        }
        object.title = new WG.Text(title, {
            parent: object.product,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 50,
            fontSize: 20,
            align: "center",
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3,
            alpha:0.8,
            multiStyle:{

            }
        });

        if(icon=="") object.title.y=0;

        object.product.exp_bg = new WG.Sprite('pattern1.png', {
            parent: cont,
            isTiling: true,
            x: 0,
            y: 50,
            zOrder: -999
        });

        object.product.explain = new WG.Text(explain, {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 50,
            fontSize: 20,
            align: "left",
            fill: 0xffffff,
            zOrder: -999
        });

        object.product.explain.anchor.y = 0;
        object.product.exp_bg.anchor.y = 0;
        object.product.exp_bg.width = object.product.explain.width;
        object.product.exp_bg.height = object.product.explain.height;

        object.product.exp_bg.visible = false;
        object.product.explain.visible = false;


        return object.product;
    }
    static wealth_portrait(cont, type, value, scale = 1, effect = false) {
        let object = {};
        // object.cont = new WG.Container({
        //     parent: cont
        // });

        let grade = 0;
        switch(type.substr(0,4))
        {
            case 'ugem':case 'lgem':
                grade = parseInt(type.substr(-1));
                break;
        }

        object.product = this.createBtn({
            parent: cont,
            sprite: 'portrait_'+grade+'_background.png',
            scale: scale,
            textFill: 0xffffff,
            pointerdown: function () {
                this.exp_bg.x = this.x;
                this.exp_bg.y = this.y + this.height / 2;
                this.explain.x = this.x;
                this.explain.y = this.y + this.height / 2;
                this.exp_bg.visible = true;
                this.explain.visible = true;
            },
            pointerupoutside: function () {
                this.exp_bg.x = -1000;
                this.exp_bg.y = -1000;
                this.explain.x = -1000;
                this.explain.y = -1000;
                this.exp_bg.visible = false;
                this.explain.visible = false;
            },
            callback: function () {
                this.exp_bg.x = -1000;
                this.exp_bg.y = -1000;
                this.explain.x = -1000;
                this.explain.y = -1000;
                this.exp_bg.visible = false;
                this.explain.visible = false;
            }
        });
        object.icon = new WG.Sprite(type + '_icon.png', {
            parent: object.product,
            scale: scale
        });
        object.frame = new WG.Sprite('portrait_'+grade+'.json', {
            parent: object.product,
            scale: scale
        });
        for(let sx=0;sx<grade;sx++)
        {
            new WG.Sprite("star"+grade+".png", {
                parent: object.product,
                scale: 0.5 * scale,
                x:(0 - ((grade-1)*10)/2 + (sx*10)) * scale,
                y:-40 * scale,
                //tint:Info.cGrade(product.grade),
                zOrder:-1
            });
        }
        if(value)
        {
            let _value = Calc.NumberFormat(value);//compression_number
            if(type=="exp") _value = Calc.compression_number(value);
            object.product.type = new WG.Text(_value, {
                parent: object.product,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xaaaaaa,
                fontSize: 18 * scale,
                x: 0,
                y: -28 * scale,
                align: "center",
                fontWeight: 'bold'
            });
        }
        

        object.product.exp_bg = new WG.Sprite('pattern1.png', {
            parent: cont,
            isTiling: true,
            x: 0,
            y: 50,
            zOrder: -999
        });
        let exp = Info.lang("wealth_" + type);
        if(value) exp += " : " + Calc.NumberFormat(value);

        object.product.explain = new WG.Text(exp, {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 50,
            fontSize: 20,
            align: "left",
            fill: 0xffffff,
            zOrder: -999
        });

        object.product.explain.anchor.y = 0;
        object.product.exp_bg.anchor.y = 0;
        object.product.exp_bg.width = object.product.explain.width;
        object.product.exp_bg.height = object.product.explain.height;

        object.product.exp_bg.visible = false;
        object.product.explain.visible = false;


        return object.product;
    }
    static pet_portrait(cont,pet_no,scale = 1,popup=false)
    {
        let object = {};
        let info = Info.pet(pet_no);

        object = new WG.Container({
            parent: cont
        });
        object.img = this.createBtn({
            parent: object,
            name: info.no,
            scale: scale,
            sprite: 'portrait_' + info.grade + '_background.png',
            textFill: 0xffffff,
            callback: function () {
                if(popup){
                    let pet = {};
                    let type = 'info';
                    pet.info = Info.pet(this.name);
                    if (gameUI.target.pet_list[this.name]) {
                        type = 'data';
                        pet.data = gameUI.target.pet_list[this.name];
                    }
                    gameUI.pet_popup(pet, type);
                }
            }
        });
        object.frame = new WG.Sprite('portrait_' + info.grade + '.json', {
            parent: object.img,
            scale: scale,
            //scaleMode:Info.pixel()
        });
        object.name = new WG.Text(Info.lang(info.name), {
            parent: object,
            y: 25*scale,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            fontSize: 12*scale,
            stroke: 0x000000,
            strokeThickness: 2*scale,
            align: "center",
            alpha:0.8,
            fontWeight: 'bold'
        });

        object.icon = new WG.Sprite(info.img + "_idle.json", {
            parent: object.img,
            scale: 0.8*scale,
            scaleMode: Info.pixel()
        });
        return object;
    }
    static passive_skill_portrait(cont, skill_no, scale = 1)
    {
        let object = null;
        let skill = Info.skill(skill_no,"passive",true);
        if(skill)
        {
            object = {};
            let type = "info";
            if(this.target.passive[skill_no])//배운건데이터안배운건인포
                type = "data";
            
            object.button = this.createBtn({
                parent: cont,
                scale: scale,
                sprite: 'passive_' + skill.icon + '.png',
                textFill: 0xffffff,
                callback: () => {
                    let data = {};
                    data.level = 1;
                    if(type=="data")
                        data = Info.clone(this.target.passive[skill_no]);
                    //console.log(data);
                    data.info = skill;
                    this.passive_skill_popup(data,type);
                }
            });
            let level = "";
            if(type=="data")
            {
                level = "lv."+this.target.passive[skill_no].level+" ";
            }
            object.name = new WG.Text(level+Info.lang(skill.name), {
                parent: object.button,
                fontFamily: 'NotoSansKR-Regular',
                x: 0,
                y: -28 * scale,
                fontSize: 20 * scale * Info.langScale(skill.name),
                fill: 0xffffff,
                strokeThickness: 3,
                stroke: 0x000000,
                alpha: 0.8,
                fontWeight:'bold',
                align: "center"
            });
            
        }
        return object;
    }
    static active_skill_portrait(cont, skill_no, scale = 1, type="data")
    {
        let object = null;

        let skill = Info.active(skill_no,true);

        if(skill)
        {
            object = {};
            object.type=type;
            object.button = this.createBtn({
                parent: cont,
                scale: scale,
                sprite: 'active_' + skill.icon + '.png',
                textFill: 0xffffff,
                callback: () => {

                    let type = "data";
                    let data = {};
                    data.level = 1;
                    if(this.target.skill_list[skill_no])
                        data = Info.clone(this.target.skill_list[skill_no]);
                    else
                        type = "info";
                    data.info = Info.active(skill_no,true);
                    data.learnable=true;
                    this.active_skill_popup(data,type);
                }
            });
            let frame = new WG.Sprite('portrait_'+skill.grade+'.json', {
                parent: object.button,
                x:0,
                y:0
            });
            frame.width=138*scale;
            frame.height=138*scale;
            object.name = new WG.Text(Info.lang(skill.name), {
                parent: object.button,
                fontFamily: 'NotoSansKR-Regular',
                x: 0,
                y: 55 * scale,
                fontSize: 26 * scale * Info.langScale(skill.name),
                fill: 0xffffff,
                strokeThickness: 3,
                stroke: 0x000000,
                alpha: 0.8,
                fontWeight:'bold',
                align: "center"
            });
            object.level = new WG.Text("", {
                parent: object.button,
                fontFamily: 'NotoSansKR-Regular',
                x: 0,
                y: -55 * scale,
                fontSize: 26 * scale,
                fill: 0xffffff,
                strokeThickness: 3,
                stroke: 0x000000,
                alpha: 0.8,
                fontWeight:'bold',
                align: "center"
            });
            let e = new WG.Sprite('e.png', {
                parent: object.button,
                x:-50,
                y:-50
            });
            object.skill_no = skill_no;
            e.visible=false;

            
            let a = new WG.Sprite('n.png', {
                parent: object.button,
                x:50,
                y:-50
            });
            a.visible=false;

            object.refresh = ()=>{
                if(type=="data")
                {
                    if(!this.target.skill_list[skill_no])
                    {
                        

                        let skill = Info.active(skill_no,true);
                        let confirm = true;
                        for(let x=0;x<skill.offering.learn.length;x++)
                        {
                            if(skill.offering.learn[x].type=="item")
                            {
                                let have = 0;
                                if(this.target.inventory[skill.offering.learn[x].value])
                                have = this.target.inventory[skill.offering.learn[x].value].count-1;
                                if(have<skill.offering.learn[x].cnt)
                                    confirm = false;
                            }
                            else if(skill.offering.learn[x].type=="passive")
                            {
                                let have = 0;
                                if(this.target.passive[skill.offering.learn[x].value])
                                have = this.target.passive[skill.offering.learn[x].value].level;
                                if(have<skill.offering.learn[x].level)
                                    confirm = false;
                            }
                            else
                            {//강화석이필요할때(스킬배울때)
                                if(skill.offering.learn[x].type.length>4)
                                {
                                    let type = skill.offering.learn[x].type.substr(0,4);
                                    let grade = parseInt(skill.offering.learn[x].type.substr(-1));

                                    if(this.target.wealth[type][grade]<skill.offering.learn[x].cnt)
                                        confirm = Info.vText(Info.lang("not_enough_ugem"),{grade:grade});
                                }
                                else
                                {
                                    if(this.target.wealth[skill.offering.learn[x].type]<skill.offering.learn[x].cnt)
                                        confirm = false;
                                }
                                
                            }
                        }

                        if(confirm)
                        {
                            a.visible=true;
                            object.button.alpha = 1;
                            object.button.defaultTint = 0xaaaaaa;
                            object.button.tint = 0xaaaaaa;
                        }
                        else
                        {
                            a.visible=false;
                            object.level.text = "";
                            object.button.alpha = 0.6;
                            object.button.defaultTint = 0x666666;
                            object.button.tint = 0x666666;
                        }
                            
                        e.visible=false;
                    }
                    else
                    {
                        object.level.text = "Lv."+this.target.skill_list[skill_no].level;
                        object.button.alpha = 1;
                        object.button.defaultTint = 0xffffff;
                        object.button.tint = 0xffffff;

                        for(let x=0;x<this.target.skill.length;x++)
                        {
                            if(this.target.skill[x])
                            {
                                //console.log(this.target.skill[x].no,object.skill_no);
                                if(this.target.skill[x].no == object.skill_no)
                                {
                                    e.visible=true;
                                    break;
                                }
                                else
                                    e.visible=false;
                                
                            }
                        }
                    }
            
                }
                else
                {
                    e.visible=false;
                }
                
            }

            object.refresh();
            
        }

        return object;

        
    }
    static item_portrait(cont, item_no, scale = 1, effect = false, count = 1, cover=false) {
        let product = Info.item(item_no);
        let object = {};

        let img_adj = Info.img_adj_inven(product.img);
        // object.cont = new WG.Container({
        //     parent: cont
        // });
        object.product = this.createBtn({
            parent: cont,
            name: product.no,
            scale: scale,
            sprite: 'portrait_' + product.grade + '_background.png',
            textFill: 0xffffff,
            callback: function () {
                if(this.open)
                {
                    if (this.name) {
                        let item = {};
                        item.info = Info.item(this.name);
                        gameUI.item_popup(item.info.no);
                    }
                }
                else
                {
                    this.flip();
                }
                
            }
        });


        if (product.type == "cloth") {
            img_adj = Info.img_adj(product.img);
            if(product.body_color)
            {
                object.body = new WG.Sprite(product.body_color+"_body_idle.json", {
                    parent: object.product,
                    scale: scale,
                    scaleMode: Info.pixel()
                });
                object.body.stop = true;
            }
            if(product.body_img)
            {
                let body_img_adj = Info.img_adj(product.body_img);
                object.body_img = new WG.Sprite(product.body_img, {
                    parent: object.product,
                    scale: scale,
                    y:10*scale,
                    scaleMode: Info.pixel()
                });
                object.body_img.anchor.x = body_img_adj.anchor_x;
                object.body_img.anchor.y = body_img_adj.anchor_y;
            }

            object.icon = new WG.Sprite(product.img, {
                parent: object.product,
                scale: img_adj.scale * scale,
                rotation: img_adj.rotate,
                scaleMode: Info.pixel()
            });
        } else {
            object.icon = new WG.Sprite(product.img, {
                parent: object.product,
                scale: img_adj.scale * scale,
                rotation: img_adj.rotate,
                scaleMode: Info.pixel()
            });
        }

        if (effect&&!cover) effectManager.playEffect("portrait_" + product.grade + "_effect", object.product, scale, 0.5, false, true);
        //if(effect) effectManager.playEffect("life_effect_red",object.product,scale,0.5,false,true);


        object.icon.anchor.x = img_adj.anchor_x;
        object.icon.anchor.y = img_adj.anchor_y;





        if (product.type == "auxiliary")
        {
            object.icon.width = -object.icon.width;
            object.icon.rotation = -object.icon.rotation;
        }   
            
        object.frame = new WG.Sprite(Info.fGrade(product.grade), {
            parent: object.product,
            scale: scale
        });
        for(let x=0;x<product.grade;x++)
        {
            new WG.Sprite("star"+product.grade+".png", {
                parent: object.product,
                scale: 0.5 * scale,
                x:(0 - ((product.grade-1)*10)/2 + (x*10)) * scale,
                y:-40 * scale,
                //tint:Info.cGrade(product.grade),
                zOrder:-1
            });
        }
        let pType = product.type;
        let type_scale = scale;
        if (type_scale > 1) type_scale = 1;
        object.type = new WG.Text(Info.lang(pType), {
            parent: object.product,
            fontFamily: 'NotoSansKR-Regular',
            fill: Info.itGrade(pType),
            fontSize: 18 * Info.langScale(pType) * type_scale,
            x: 0,
            y: -28 * scale,
            align: "center",
            fontWeight: 'bold'
        });

        if (count > 1) {
            object.count = new WG.Text(count, {
                parent: object.product,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xaaaaaa,
                fontSize: 18 * type_scale,
                x: 28 * scale,
                y: 28 * scale,
                align: "center",
                fontWeight: 'bold'
            });
        }

        if(cover)
        {
            
            for(let x=1;x<object.product.children.length;x++)
            {
                object.product.children[x].visible=false;
            }
            object.product.back = new WG.Sprite('portrait_0_background.png', {
                parent: object.product,
                scale: scale
            });
            object.product.open=false;
            object.product.flip = (callback)=>{
                object.product.open=true;
                object.product.timer = new WG.Timer({
                    duration: 300,
                    delay: 0,
                    easing: WG.Easing.easeInQuad,
                    onStart: null,
                    onProgress: progress => {
                        object.product.scale.x = 1-progress;
                    },
                    onComplete: ()=>{
                        if (effect) effectManager.playEffect("portrait_" + product.grade + "_effect", object.product, scale, 0.5, false, true);
                        for(let x=0;x<object.product.children.length;x++)
                            object.product.children[x].visible=true;
                        object.product.back.destroy();
                        object.product.timer = new WG.Timer({
                            duration: 500,
                            delay: 0,
                            easing: WG.Easing.easeOutElastic,
                            onStart: null,
                            onProgress: progress => {
                                object.product.scale.x = progress;
                            },
                            onComplete: ()=>{
                                if(callback) callback();
                            }}
                        )
                    }
                });
            }
            object.product.iopen = ()=>{
                if (effect) effectManager.playEffect("portrait_" + product.grade + "_effect", object.product, scale, 0.5, false, true);
                for(let x=0;x<object.product.children.length;x++)
                    object.product.children[x].visible=true;
                object.product.back.destroy();
            }
        }
        else
            object.product.open=true;

        return object.product;
    }
    static create_map_reward(cont, map_no, type, x = 0, y = 0) {
        let map = Info.map(map_no);

        let msize = 36;
        let lcnt = 7;
        let pscale = 0.81;
        if (map.reward) {
            let reward = [];
            let total_rate = 0;
            if (map.reward[type]) {
                if (type == "pick") {
                    reward = map.reward[type].list;
                    for (let idx = 0; idx < reward.length; idx++)
                        total_rate += reward[idx].rate;
                } else reward = map.reward[type];
            }
            for (let idx = 0; idx < reward.length; idx++) {
                let object = null;
                if (reward[idx].type == "item") {
                    object = this.item_portrait(cont, reward[idx].value, pscale);
                } else {
                    object = this.wealth_portrait(cont, reward[idx].type, reward[idx].value, pscale);
                }
                if (total_rate) {
                    let rate = new WG.Text((Math.floor(reward[idx].rate / total_rate * 10000) / 100) + "%", {
                        parent: object,
                        fontFamily: 'NotoSansKR-Regular',
                        fill: 0xaaaaaa,
                        fontSize: 18 * pscale,
                        x: 0,
                        y: 28 * pscale,
                        align: "center",
                        fontWeight: 'bold'
                    });
                }

                object.x = (2 * (idx % lcnt) + 1) * (msize) + x;
                object.y = msize * (2 * Math.floor(idx / lcnt) + 1) + y;
            }
        }

    }

    static chat_bubble(cont, text) {
        //console.log(text);
        if (cont.bubble) {
            cont.bubble.timer.stop();
            cont.bubble.destroy();
        }
        cont.bubble = new WG.Container({
            parent: cont,
            x: 0,
            y: -60,
            scale: 0.01,
            alpha: 0.8
        });
        let label = new WG.Text(text, {
            parent: cont.bubble,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 12,
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 2,
            align: "center"
        });
        new WG.Action(cont.bubble, {
            value: "scale",
            to: 1,
            duration: 250,
            delay: 0,
            easing: WG.Easing.easeOutElastic
        });
        cont.bubble.timer = new WG.Timer({
            duration: 2000,
            delay: 0,
            onComplete: () => {
                new WG.Action(cont.bubble, {
                    value: "alpha",
                    to: 0.01,
                    duration: 1000,
                    delay: 0,
                    easing: WG.Easing.easeInSine,
                    onComplete: () => {
                        cont.bubble.destroy();
                        cont.bubble = null;
                    }
                });
            }
        });
    }
    static explain_reward(cont, dungeon_no,first=0) {
        let dungeon = Info.map(dungeon_no);
        let count = 0;
        if (dungeon.reward) {
            count = dungeon.reward.pick.count;
        }
        let label = new WG.Text(Info.lang("winning_fix_reward"), {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "left"
        });
        label.anchor.x = 0;
        this.create_map_reward(cont, dungeon_no, "fix", 0, 15);
        label = new WG.Text(Info.vText(Info.lang("winning_pick_reward"), {
            count: count
        }), {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 100,
            fontSize: 20,
            fill: 0xffffff,
            align: "left"
        });
        label.anchor.x = 0;
        this.create_map_reward(cont, dungeon_no, "pick", 0, 115);
        if(first)
        {
            label = new WG.Text(Info.vText(Info.lang("first_reward"), {
                count: count
            }), {
                parent: cont,
                fontFamily: 'NotoSansKR-Regular',
                x: 0,
                y: 200,
                fontSize: 20,
                fill: 0xffffff,
                align: "left"
            });
            label.anchor.x = 0;
            this.create_map_reward(cont, dungeon_no, "first", 0, 215);
        }
        
    }
    static chaos_condition(cont) {
        let explain = new WG.Text(Info.lang("winning_condition") + "\n{s-gray|" + Info.lang("chaos_winning_condition") + "}\n" + Info.lang("losing_condition") + "\n{s-gray|" + Info.lang("chaos_losing_condition") + "}", {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "left",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                },
                "gray": {
                    fill: 0xaaaaaa
                }
            }
        });
        explain.anchor.x = 0;
        explain.anchor.y = 0;
    }
    static dayweek_condition(cont) {
        let explain = new WG.Text(Info.lang("winning_condition") + "\n{s-gray|" + Info.lang("dayweek_winning_condition") + "}\n" + Info.lang("losing_condition") + "\n{s-gray|" + Info.lang("dayweek_losing_condition") + "}", {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "left",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                },
                "gray": {
                    fill: 0xaaaaaa
                }
            }
        });
        explain.anchor.x = 0;
        explain.anchor.y = 0;
        return explain;
    }
    static dayweek_explain(cont){
        let explain = new WG.Text("\n" + Info.lang("bought_ticket") + " : " + this.target.wealth.dayweek + "\n" + Info.lang("free_ticket") + " : " + this.target.daily_wealth.dayweek + "/2\n{i-smallIcon|dayweek_icon.png|itemIcon} : " + (this.target.daily_wealth.dayweek + this.target.wealth.dayweek) + "\n{s-gray|" + Info.lang("dayweek_explain") + "}", {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "right",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                },
                "gray": {
                    fill: 0xaaaaaa
                }
            }
        });
        explain.anchor.x = 1;
        explain.anchor.y = 0;
        return explain;
    }
    static challenge_explain(cont){
        let explain = new WG.Text("\n" + Info.lang("bought_ticket") + " : " + this.target.wealth.challenge + "\n" + Info.lang("free_ticket") + " : " + this.target.daily_wealth.challenge + "/2\n{i-smallIcon|challenge_icon.png|itemIcon} : " + (this.target.daily_wealth.challenge + this.target.wealth.challenge) + "\n{s-gray|" + Info.lang("challenge_explain") + "}", {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "right",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                },
                "gray": {
                    fill: 0xaaaaaa
                }
            }
        });
        explain.anchor.x = 1;
        explain.anchor.y = 0;
        return explain;
    }
    static exchange_explain(cont) {
        let explain = new WG.Text(Info.lang("exchange_ticket") + "{i-smallIcon|exchange_icon.png|itemIcon} : " + this.target.daily_wealth.exchange + "/2\n{s-gray|" + Info.lang("exchange_explain") + "}", {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "right",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                },
                "gray": {
                    fill: 0xaaaaaa
                }
            }
        });
        explain.anchor.x = 1;
        explain.anchor.y = 0;
        return explain;
    }
    static chaos_explain(cont) {
        let explain = new WG.Text("\n" + Info.lang("bought_ticket") + " : " + this.target.wealth.chaos + "\n" + Info.lang("free_ticket") + " : " + this.target.daily_wealth.chaos + "/2\n{i-smallIcon|chaos_icon.png|itemIcon} : " + (this.target.daily_wealth.chaos + this.target.wealth.chaos) + "\n{s-gray|" + Info.lang("chaos_explain") + "}", {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "right",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                },
                "gray": {
                    fill: 0xaaaaaa
                }
            }
        });
        explain.anchor.x = 1;
        explain.anchor.y = 0;
    }
    static race_explain(cont)
    {
        let explain = new WG.Text("\n" + Info.lang("bought_race_ticket") + " : " + this.target.wealth.race + "\n" + Info.lang("free_race_ticket") + " : " + this.target.daily_wealth.race + "/2\n{i-smallIcon|race_icon.png|itemIcon} : " + (this.target.daily_wealth.race + this.target.wealth.race) + "\n{s-gray|" + Info.lang("race_explain2") + "}", {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "right",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                },
                "gray": {
                    fill: 0xaaaaaa
                }
            }
        });
        explain.anchor.x = 1;
        explain.anchor.y = 0;
        return explain;
    }
    static cow_explain(cont) {
        let explain = new WG.Text("\n" + Info.lang("bought_ticket") + " : " + this.target.wealth.cow + "\n" + Info.lang("free_ticket") + " : " + this.target.daily_wealth.cow + "/2\n{i-smallIcon|cow_icon.png|itemIcon} : " + (this.target.daily_wealth.cow + this.target.wealth.cow) + "\n{s-gray|" + Info.lang("cow_explain") + "}", {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "right",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                },
                "gray": {
                    fill: 0xaaaaaa
                }
            }
        });
        explain.anchor.x = 1;
        explain.anchor.y = 0;
        return explain;
    }
    static pvp_explain(cont) {
        let explain = new WG.Text("\n" + Info.lang("bought_ticket") + " : " + this.target.wealth.pvp + "\n" + Info.lang("free_ticket") + " : " + this.target.daily_wealth.pvp + "/5\n{i-smallIcon|pvp_icon.png|itemIcon} : " + (this.target.daily_wealth.pvp + this.target.wealth.pvp) + "\n{s-gray|" + Info.lang("pvp_explain") + "}", {
            parent: cont,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "right",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                },
                "gray": {
                    fill: 0xaaaaaa
                }
            }
        });
        explain.anchor.x = 1;
        explain.anchor.y = 0;
        return explain;
    }
    static make_dungeon_reward(cont, map_no, x = 0, y = 0, first=0) {
        let map = Info.map(map_no);

        let msize = 50;
        let lcnt = 5;
        let pscale = 1.1;

        if (map.reward) {
            let reward = [];
            let total_reward = [];
            let total_rate = 0;
            let z = 0;
            for (let type in map.reward) {
                if (map.reward[type]) {
                    if (type == "pick") {
                        reward = map.reward[type].list;
                        for (let idx = 0; idx < reward.length; idx++)
                            total_rate += reward[idx].rate;
                    } else reward = map.reward[type];
                }
                if (type == "fix") {
                    for (let idx = 0; idx < reward.length; idx++)
                        total_reward.push(reward[idx]);
                }else if (type == "first") {
                    if(first)
                    {
                        for (let idx = 0; idx < reward.length; idx++)
                            total_reward.push(reward[idx]);
                    }
                } else if (type == "pick") {
                    for (let y = 0; y < map.reward[type].count; y++) {
                        let r = Math.random() * total_rate;
                        let now_rate = 0;
                        for (let idx = 0; idx < reward.length; idx++) {
                            now_rate += reward[idx].rate;
                            if (r < now_rate) {
                                total_reward.push(reward[idx]);
                                break;
                            }
                        }
                    }
                }
            }

            for (let idx = 0; idx < total_reward.length; idx++) {
                let object = null;
                if (total_reward[idx].type == "item") {
                    object = this.item_portrait(cont, total_reward[idx].value, pscale, true);
                } else {
                    object = this.wealth_portrait(cont, total_reward[idx].type, total_reward[idx].value, pscale);
                }
                if (total_reward[idx].type == "item")
                    gameManager.player_get_item(total_reward[idx].value, total_reward[idx].count);
                else if(total_reward[idx].type == "exp")
                {
                    this.target.get_exp(total_reward[idx].value);
                }
                else
                {
                    this.target.get_wealth(total_reward[idx].type, total_reward[idx].value)
                }
                    
                object.x = (2 * (idx % lcnt) + 1) * (msize) + x;
                object.y = msize * (2 * Math.floor(idx / lcnt) + 1) + y;
            }
            this.refresh_inventory();
        }
    }
    static race_popup() {
        if (network.serverTime().getUTCMinutes() == 0 || (network.serverTime().getUTCMinutes() == 59 && network.serverTime().getUTCSeconds() > 50)) {
            this.alert(1, "notnow",{deny:true});
        } else {
            if (this.dungeon_result_window != null) {
                this.dungeon_result_window.destroy();
                this.dungeon_result_window = null;
            }
            let cx = (this.UIScreen.width) / 2;
            let cy = (this.UIScreen.height) / 2;
            
            this.target.reset_daily_wealth();

            this.dungeon_result_window = new WG.Container({
                parent: this.rootCont,
                x: cx,
                y: cy,
                scale: 0.01,
                alpha: 1,
                zOrder: -9999
            });
            this.dungeon_result_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

            new WG.Sprite('700910bg.png', {
                parent: this.dungeon_result_window,
                alpha:0.9
            });

            new WG.Sprite('popup_title_1.png', {
                parent: this.dungeon_result_window,
                x: 0,
                y: -455
            });
            new WG.Text(Info.lang("dungeon5"), {
                parent: this.dungeon_result_window,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 30,
                x: 5,
                y: -455,
                align: "center",
                fontWeight: 'bold',
                fill: 0xeaca78,
                stroke: 0x2c1408,
                strokeThickness: 4
            });

            new WG.Sprite('gold_box.png', {
                parent: this.dungeon_result_window,
                x: 200 + 50,
                y: -415,
            });
            new WG.Sprite('race_icon.png', {
                parent: this.dungeon_result_window,
                x: 200,
                y: -415,
            });
            let race = new WG.Text(Calc.NumberFormat(this.target.wealth.race+this.target.daily_wealth.race), {
                parent: this.dungeon_result_window,
                fontFamily: 'NotoSansKR-Regular',
                fill: 0xffffff,
                x: 200 + 68,
                y: -415,
                fontSize: 20
            })

            let prize_info = new WG.Text(Info.lang("prize_info"), {
                parent: this.dungeon_result_window,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 22,
                x: -340,
                y: 90,
                align: "center",
                fill: 0xaaaaaa
            });
            prize_info.anchor.x=0;

            let racer_img = ["char24", "char51", "char17", "char46", "char15", "char50"];
            let prize = [[1000000,10,10,10,10],[500000,1,1,1,1],[200000,1,1],[100000],[50000],[10000]];
            let prize_type = ["gold","ticket_weapon","ticket_auxiliary","ticket_cloth","ticket_accessory"];
            this.racer_data = [];
            for (let x = 0; x < 6; x++) {
                let posx = -350 + ((x * 2) + 1) * 58.33;

                new WG.Text(Info.lang("lane" + (x + 1)), {
                    parent: this.dungeon_result_window,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 20,
                    x: posx,
                    y: -(WG.Screen.gameSize.width/2),
                    align: "center",
                    fontWeight: 'bold',
                    fill: 0xffffff
                });
                new WG.Text(Info.lang("racer" + (x + 1)), {
                    parent: this.dungeon_result_window,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 18,
                    x: posx,
                    y: -330,
                    align: "center",
                    fontWeight: 'bold',
                    fill: 0xffffff
                });

                let rImg = new WG.Sprite(racer_img[x] + '_idle.json', {
                    parent: this.dungeon_result_window,
                    x: posx,
                    y: -230,
                    scale: 2,
                    scaleMode: Info.pixel()
                });
                rImg.anchor.y = 1;

                this.racer_data[x] = {};
                this.racer_data[x].text = new WG.Text("loading", {
                    parent: this.dungeon_result_window,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 22,
                    x: posx,
                    y: -210,
                    align: "center",
                    fill: 0xffffff,
                    multiStyle: {
                        "green": {
                            fill: 0x00ff00
                        },
                        "cyan": {
                            fill: 0x00aeef
                        },
                        "grey": {
                            fill: 0xaaaaaa
                        },
                        "yellow": {
                            fill: 0xfff200
                        },
                        "red": {
                            fill: 0xff0000
                        }
                    }
                });
                this.racer_data[x].text.anchor.y = 0;
                this.racer_data[x].last = new WG.Text("loading", {
                    parent: this.dungeon_result_window,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 22,
                    x: posx,
                    y: -70,
                    align: "center",
                    fill: 0xffffff
                });
                this.racer_data[x].text.anchor.y = 0;

                this.racer_data[x].bet = new WG.Text("", {
                    parent: this.dungeon_result_window,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 22,
                    x: posx,
                    y: -15,
                    align: "center",
                    fill: 0xfff200
                });

                // let bet_button10 = this.createBtn({
                //     parent: this.dungeon_result_window,
                //     x: posx,
                //     y: 50,
                //     sprite: 'normal_button.png',
                //     callback: () => {
                //         if (this.target.wealth.gold >= 1000) {
                //             this.target.get_wealth("gold", -1000);
                //             this.bet_data[x] += 1000;
                //             this.racer_data[x].bet.text = Calc.NumberFormat(this.bet_data[x]);
                //             network.bet(x, 1000);
                //         } else {
                //             this.alert(1, "not_enough_gold",{deny:true});
                //         }
                //     }
                // });
                // new WG.Text(Info.lang("bet") + "\n{i-smallIcon|race_icon.png|itemIcon} - 1", {
                //     parent: bet_button10,
                //     fontFamily: 'NotoSansKR-Regular',
                //     fontSize: 22,
                //     align: "center",
                //     fill: 0xffffff
                // });

                new WG.Text(Info.lang("rank"+(x+1)), {
                    parent: this.dungeon_result_window,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 22,
                    x: posx,
                    y: 120,
                    align: "center",
                    fill: 0xffffff
                });

                let prize_text = "";
                for(let row in prize[x])
                {
                    prize_text +=Calc.NumberFormat(prize[x][row])+ " {i-smallIcon|"+prize_type[row]+"_icon.png|itemIcon}\n"
                }
                let prize_text_obj = new WG.Text(prize_text, {
                    parent: this.dungeon_result_window,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 18,
                    x: posx,
                    y: 145,
                    align: "center",
                    fill: 0xffffff
                });
                prize_text_obj.anchor.y=0;


                this.racer_data[x].bet_button = this.createBtn({
                    parent: this.dungeon_result_window,
                    x: posx,
                    y: 30,
                    sprite: 'normal_button.png',
                    callback: () => {
                        let confirm = false;
                        if(this.target.daily_wealth.race>=1)
                        {
                            if(!this.racer_data[x].bet_button.bet)
                            {
                                this.target.daily_wealth.race -= 1;
                                //Data.saveHero(this.target, ["daily_wealth"],true);
                                confirm = true;
                            }
                            else
                            {
                                this.alert(1, "already_bet",{deny:true});
                            }
                        }else if (this.target.wealth.race >= 1) {
                            if(!this.racer_data[x].bet_button.bet)
                            {
                                this.target.get_wealth("race", -1,false);
                                confirm = true;
                                //Data.saveHero(this.target, ["wealth"],true);
                            }
                            else
                            {
                                this.alert(1, "already_bet",{deny:true});
                            }
                            
                        }else {
                            this.alert(1, "not_enough_race",{deny:true});
                        }

                        if(confirm)
                        {
                            this.bet_data[x] += 1;
                            this.racer_data[x].bet.text = Info.lang("bet");
                            network.bet(x, 1);
                            race.text = Calc.NumberFormat(this.target.wealth.race+this.target.daily_wealth.race);
                            for(let z=0;z<this.racer_data.length;z++)
                            {
                                this.racer_data[z].bet_button.bet = true;
                            }
                            this.target.prog_quest("enter_race");
                        }
                        
                    }
                });
                this.racer_data[x].bet_button.isActive = false;
                new WG.Text(Info.lang("bet") + "\n{i-smallIcon|race_icon.png|itemIcon} - 1", {
                    parent: this.racer_data[x].bet_button,
                    fontFamily: 'NotoSansKR-Regular',
                    fontSize: 22,
                    align: "center",
                    fill: 0xffffff
                });
            }

            // new WG.Text(Info.lang("prize"), {
            //     parent: this.dungeon_result_window,
            //     fontFamily: 'NotoSansKR-Regular',
            //     fontSize: 30,
            //     x: 0,
            //     y: 205,
            //     align: "center",
            //     fill: 0xffffff
            // });
            // this.dividend = new WG.Text("0 {i-smallIcon|gold_icon.png|itemIcon}", {
            //     parent: this.dungeon_result_window,
            //     fontFamily: 'NotoSansKR-Regular',
            //     fontSize: 30,
            //     x: 0,
            //     y: 240,
            //     align: "center",
            //     fill: 0xfff200
            // });
            // this._dividend = 0;

            //let race_explain

            let dta = new WG.Text(Info.lang("divtaxalert"), {
                parent: this.dungeon_result_window,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 18,
                x: 340,
                y: 330,
                align: "right",
                fill: 0xfff200,
                alpha: 0.8
            });
            dta.anchor.x = 1;

            // let gather_button = this.createBtn({
            //     parent: this.dungeon_result_window,
            //     x: 0,
            //     y: 330,
            //     sprite: 'positive_long_button.png',
            //     text: Info.lang("gather"),
            //     textFill: 0xffffff,
            //     callback: () => {
            //         if (this._dividend)
            //             network.get_dividend();
            //     }
            // });
            let quit = () => {
                if(this.dungeon_result_window){
                    this.racer_data = null;
                    this.dividend = null;
                    this._dividend = 0;
                    new WG.Action(this.dungeon_result_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_result_window.destroy();
                            this.dungeon_result_window = null;
                        }
                    });
                    return 1;
                }
                else return 0;
            }
            backbutton(quit);


            let close_button = this.createBtn({
                parent: this.dungeon_result_window,
                x: 0,
                y: 400,
                sprite: 'normal_long_button.png',
                text: Info.lang("close"),
                textFill: 0xffffff,
                callback: () => {
                    quit();
                }
            });

            network.get_racer_data();
            network.get_last_race();
            network.get_bet_data();
            this.dungeon_result_window.scale.y = 1;
            new WG.Action(this.dungeon_result_window, {
                value: "scale",
                to: 1,
                duration: 200,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {

                }
            });
        }

    }
    static set_bet(bet_data) {
        this.bet_data = [0, 0, 0, 0, 0, 0];
        //console.log(bet_data.bet);
        for (let row in bet_data.bet) {
            //this.bet_data[bet_data.bet[row].racer_no] = bet_data.bet[row].amount;
            //this.racer_data[bet_data.bet[row].racer_no].bet.text = Calc.NumberFormat(bet_data.bet[row].amount);
            if(bet_data.bet[row].amount) 
            {
                if(this.racer_data)
                {
                    this.racer_data[bet_data.bet[row].racer_no].bet.text = Info.lang("bet");
                    for(let z=0;z<this.racer_data.length;z++)
                    {
                        this.racer_data[z].bet_button.bet = true;
                    }
                }
                
            }
            //this.racer_data[bet_data.bet[row].racer_no].bet_button.isActive=false;
            this.bet_data[bet_data.bet[row].racer_no] = 1;
            //console.log();
        }
        if(this.racer_data)
        {
            for(let x=0;x<this.racer_data.length;x++) this.racer_data[x].bet_button.isActive = true;
            //this.dividend.text = Calc.NumberFormat(bet_data.dividend)+ " {i-smallIcon|gold_icon.png|itemIcon}";
            this._dividend = bet_data.dividend;
        }
    }
    static reset_bet() {
        this.bet_data = [0, 0, 0, 0, 0, 0];
        for (let x = 0; x < this.bet_data.length; x++) {
            this.racer_data[x].bet.text = 0;
        }
    }
    static pvp_result_popup() {
        if (this.dungeon_result_window != null) {
            this.dungeon_result_window.destroy();
            this.dungeon_result_window = null;
        }

        
        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        this.dungeon_result_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.dungeon_result_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        new WG.Sprite('550600bg.png', {
            parent: this.dungeon_result_window,
            alpha:0.9
        });

        let mmr = this.target.pvp_mmr;
        let pvp_mmr = mmr;
        let _mmr = mmr;
        let grade = Math.floor(mmr / 1000);
        let _grade = grade;
        let stage = Math.floor((mmr - grade * 1000) / 200) + 1;
        let _stage = stage;
        let lp = mmr - grade * 1000 - (stage - 1) * 200;
        let lpText = lp + " / 200";
        let textGrade = Info.lang("pvp_grade" + grade) + " " + stage;
        if (mmr >= 6000) {
            grade = 6;
            stage = 5;
            lp = 200;
            lpText = mmr;
            textGrade = Info.lang("pvp_grade6");
        }

        let add = 0;

        let result = null;
        if (this.target.death) {
            result = new WG.Sprite('defeat.png', {
                parent: this.dungeon_result_window,
                scale: 0.01,
                y: -280
            });
            soundManager.playSound("defeat");
            add = Info.modGrade(grade)[1];

        } else {
            result = new WG.Sprite('victory.png', {
                parent: this.dungeon_result_window,
                scale: 0.01,
                y: -280
            });
            soundManager.playSound("victory");
            add = Info.modGrade(grade)[0];
        }



        network.log("pvp","result",{value:this.target.pvp_mmr,data:add});



        let pvp_rank_frame = new WG.Sprite('pvp_rank_frame_' + grade + '.png', {
            parent: this.dungeon_result_window,
            y: 0
        });
        let pvp_stage = new WG.Sprite('pvp_stage_' + stage + '.png', {
            parent: this.dungeon_result_window,
            y: -60
        });
        let pvp_rank = new WG.Sprite('pvp_rank_' + grade + '.png', {
            parent: this.dungeon_result_window,
            y: -110
        });

        let text_color = Info.pGrade(grade);


        let pvp_lp_bar_bg = new WG.Sprite('hero_hp_bar_bg.png', {
            parent: this.dungeon_result_window,
            y: 70
        });
        let pvp_lp_bar = new WG.Sprite('lp_bar.png', {
            parent: this.dungeon_result_window,
            x: -111,
            y: 70
        });
        pvp_lp_bar.anchor.x = 0;
        pvp_lp_bar.width = 222 * (lp / 200);

        let pvp_lp_text = new WG.Text(lpText, {
            parent: this.dungeon_result_window,
            y: 110,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 26,
            fill: text_color[0],
            stroke: text_color[1],
            strokeThickness: 4,
            align: "center"
        });

        let pvp_rank_text = new WG.Text(textGrade, {
            parent: this.dungeon_result_window,
            y: 150,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 26,
            fill: text_color[0],
            stroke: text_color[1],
            strokeThickness: 4,
            align: "center"
        });

        let timer = new WG.Timer({
            duration: 3000,
            delay: 0,
            easing: WG.Easing.easeOutCubic,
            onStart: null,
            onProgress: progress => {
                mmr = pvp_mmr + Math.floor(add * progress);
                if (mmr < 0) mmr = 0;
                grade = Math.floor(mmr / 1000);
                stage = Math.floor((mmr - grade * 1000) / 200) + 1;
                lp = mmr - grade * 1000 - (stage - 1) * 200;
                lpText = lp + " / 200";
                textGrade = Info.lang("pvp_grade" + grade) + " " + stage;
                if (mmr >= 6000) {
                    grade = 6;
                    stage = 5;
                    lp = 200;
                    lpText = mmr;
                    textGrade = Info.lang("pvp_grade6");
                }

                if (mmr >= 6000 && _mmr < 6000) {
                    effectManager.playEffect("skill_145", this.dungeon_result_window, 2, 0.5, false, true, 1, {
                        y: -60
                    });
                    _mmr = mmr;
                    _grade = grade;
                } else if (grade != _grade) {
                    if (mmr > _mmr)
                        effectManager.playEffect("skill_93", this.dungeon_result_window, 2, 0.5, false, true, 1, {
                            y: -60
                        });
                    else
                        effectManager.playEffect("skill_126", this.dungeon_result_window, 2, 0.5, false, true, 1, {
                            y: -60
                        });
                    _mmr = mmr;
                    _grade = grade;
                    _stage = stage;
                } else if (stage != _stage) {
                    //effectManager.playEffect("skill_93",this.dungeon_result_window,2,0.5,false,true,1,{y:-60});
                    if (mmr > _mmr)
                        effectManager.playEffect("skill_127", this.dungeon_result_window, 2, 0.5, false, true, 1, {
                            y: -60
                        });
                    else
                        effectManager.playEffect("skill_126", this.dungeon_result_window, 2, 0.5, false, true, 1, {
                            y: -60
                        });
                    _mmr = mmr;
                    _stage = stage;
                }

                pvp_rank_frame.texture = 'pvp_rank_frame_' + grade + '.png';
                pvp_stage.texture = 'pvp_stage_' + stage + '.png';
                pvp_rank.texture = 'pvp_rank_' + grade + '.png';

                text_color = Info.pGrade(grade);

                pvp_lp_bar.width = 222 * (lp / 200);



                pvp_lp_text.text = lpText;
                pvp_lp_text.fill = text_color[0];
                pvp_lp_text.stroke = text_color[1];

                pvp_rank_text.text = textGrade;
                pvp_rank_text.fill = text_color[0];
                pvp_rank_text.stroke = text_color[1];
            },
            onComplete: null
        });

        let close_button = this.createBtn({
            parent: this.dungeon_result_window,
            x: 0,
            y: 250,
            sprite: 'normal_long_button.png',
            text: Info.lang("exit"),
            textFill: 0xffffff,
            callback: () => {
                timer.stop();
                gameManager.pause = false;
                
                
                // gameUI.load(true, () => {
                    
                    
                //     gameUI.load(false);
                // });
                
                this.dungeon_start_time = 0;
                option.set_dungeon_start_time(0);
                if (this.target.death||this.target.hp<=0)
                this.target.rebirth();
                gameManager.map_change_(this.target.beforeMap,{},()=>{
                    new WG.Action(this.dungeon_result_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_result_window.destroy();
                            this.dungeon_result_window = null;
                        }
                    });
                });
            }
        });

        this.target.pvp_mmr += add;
        if (this.target.pvp_mmr < 0) this.target.pvp_mmr = 0;
        //Data.saveHero(this.target, ["pvp_mmr"],true);

        this.dungeon_result_window.scale.y = 1;
        new WG.Action(this.dungeon_result_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {
                result.scale.y = 0.5;
                new WG.Action(result, {
                    value: "scale",
                    to: 0.5,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {

                    }
                });
            }
        });
    }
    static cow_result_popup() {
        let dungeon = Info.map(Map.info.no)
        if (this.dungeon_result_window != null) {
            this.dungeon_result_window.destroy();
            this.dungeon_result_window = null;
        }

        for(let row in gameManager.obj_list)
        {
            gameManager.obj_list[row].abs=true;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        this.dungeon_result_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.dungeon_result_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        new WG.Sprite('550600bg.png', {
            parent: this.dungeon_result_window,
            alpha:0.9
        });
        this.target.reset_daily_wealth();

        this.target.cow_level = option.get_cow_level() + 1;
        //Data.saveHero(this.target,['cow_level','wealth'],true);

        let result = new WG.Sprite('result.png', {
            parent: this.dungeon_result_window,
            scale: 0.5,
            y: -280
        });
        new WG.Text(Info.lang("end"), {
            parent: this.dungeon_result_window,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 60,
            y: -250,
            align: "center",
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 8
        });

        let reward = new WG.Text(Info.lang("got_exp") + " : " + Calc.NumberFormat(this.map_exp) + "\n" + Info.lang("kill_monster") + " : " + option.get_reach(10101), {
            parent: this.dungeon_result_window,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 26,
            x: -250,
            y: -80,
            align: "left",
            fill: 0xffffff
        });
        reward.anchor.x = 0;

        let explain_cont = new WG.Container({
            parent: this.dungeon_result_window,
            x: 250,
            y: 10
        });
        this.cow_explain(explain_cont);

        let enter_button = this.createBtn({ //
            parent: this.dungeon_result_window,
            sprite: 'normal_long_button.png',
            x: 0,
            y: 180,
            callback: () => {
                // let pass = false;
                // if (this.target.daily_wealth.cow > 0) {
                //     this.target.daily_wealth.cow -= 1;
                //     //Data.saveHero(this.target, ["daily_wealth"]);
                //     pass = true;
                // } else if (this.target.wealth.cow > 0) {
                //     this.target.wealth.cow -= 1;
                //     //Data.saveHero(this.target, ["wealth"]);
                //     pass = true;
                // }
                // if (pass) {
                //     //this.target.beforeMap = Map.info.no;
                //     network.log("cow","start",{value:option.get_cow_level(),data:null});
                //     this.dungeon_start_time = 0;
                //     option.set_dungeon_start_time(0);
                //     gameUI.load(true, () => {
                        
                //         gameUI.load(false);
                //     });

                    
                    
                //     //this.click_main_menu("dungeon");

                // } else {
                //     this.alert(1, Info.lang("not_enough_cow"),{deny:true});
                // }

                gameManager.map_change_(10101,{},()=>{
                    new WG.Action(this.dungeon_result_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_result_window.destroy();
                            this.dungeon_result_window = null;
                        }
                    });
                });
            }
        });


        let text = new WG.Text(Info.lang("reenter") + "\n{i-smallIcon|cow_icon.png|itemIcon} - 1", {
            parent: enter_button,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 22 * Info.langScale("enter"),
            fill: 0xffffff,
            align: "center",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                }
            }
        });

        backbutton(()=>{
            if(this.dungeon_result_window)
            {
                this.alert(1,"selectnextprog");
                return -1;
            }
            else return 0;
        });

        let close_button = this.createBtn({
            parent: this.dungeon_result_window,
            x: 0,
            y: 250,
            sprite: 'normal_long_button.png',
            text: Info.lang("exit"),
            textFill: 0xffffff,
            callback: () => {
            
                // gameUI.load(true, () => {
                    
                //     gameUI.load(false);
                // });
                this.dungeon_start_time = 0;
                option.set_dungeon_start_time(0);

                gameManager.map_change_(this.target.beforeMap,{},()=>{
                    new WG.Action(this.dungeon_result_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_result_window.destroy();
                            this.dungeon_result_window = null;
                        }
                    });
                });

                
            }
        });

        this.dungeon_result_window.scale.y = 1;
        new WG.Action(this.dungeon_result_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });

        network.log("cow","result",{value:option.get_cow_level(),data:this.map_exp});
        Data.saveHero(this.target,[],true,true);
    }
    static challenge_result_popup() {
        let dungeon = Info.map(Map.info.no)
        if (this.dungeon_result_window != null) {
            this.dungeon_result_window.destroy();
            this.dungeon_result_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        this.dungeon_result_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.dungeon_result_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        new WG.Sprite('550600bg.png', {
            parent: this.dungeon_result_window,
            alpha:0.9
        });
        this.target.reset_daily_wealth();

        let result = new WG.Sprite('result.png', {
            parent: this.dungeon_result_window,
            scale: 0.5,
            y: -280
        });
        new WG.Text(Info.lang("end"), {
            parent: this.dungeon_result_window,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 60,
            y: -250,
            align: "center",
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 8
        });

        let score=0;
        if(gameManager.monster_list[0])
         score = Math.floor((gameManager.monster_list[0].stack||0)/1000);

        if(score>this.target.challenge) 
        {
            this.target.challenge = score;
            this.target.prog_quest("challenge_score",score,true,false)
            //Data.saveHero(this.target, ["challenge"],true);
        }

        let reward = new WG.Text(Info.lang("got_score") + " : " + Calc.NumberFormat(score) + "\n" + Info.lang("best_score") + " : " + Calc.NumberFormat(this.target.challenge), {
            parent: this.dungeon_result_window,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 26,
            x: -250,
            y: -80,
            align: "left",
            fill: 0xffffff
        });
        reward.anchor.x = 0;

        let explain_cont = new WG.Container({
            parent: this.dungeon_result_window,
            x: 250,
            y: 10
        });
        this.challenge_explain(explain_cont);

        let enter_button = this.createBtn({ //
            parent: this.dungeon_result_window,
            sprite: 'normal_long_button.png',
            x: 0,
            y: 180,
            callback: () => {
            //     let pass = false;
            //     if (this.target.daily_wealth.challenge > 0) {
            //         this.target.daily_wealth.challenge -= 1;
            //         //Data.saveHero(this.target, ["daily_wealth"]);
            //         pass = true;
            //     } else if (this.target.wealth.challenge > 0) {
            //         this.target.wealth.challenge -= 1;
            //         //Data.saveHero(this.target, ["wealth"]);
            //         pass = true;
            //     }
            //     if (pass) {
            //         //this.target.beforeMap = Map.info.no;
            //         network.log("challenge","start",{data:null});
            //         this.dungeon_start_time = 0;
            //         option.set_dungeon_start_time(0);
            //         gameUI.load(true, () => {
                        
            //             if (this.target.death||this.target.hp<=0)
            //                 this.target.rebirth();
            //             gameUI.load(false);
            //         });

                    
            //         //this.click_main_menu("dungeon");

            //     } else {
            //         this.alert(1, Info.lang("not_enough_challenge"),{deny:true});
            //     }

                gameManager.map_change_(10104,{},()=>{
                    new WG.Action(this.dungeon_result_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_result_window.destroy();
                            this.dungeon_result_window = null;
                        }
                    });
                });
            }
                    
        });


        let text = new WG.Text(Info.lang("reenter") + "\n{i-smallIcon|challenge_icon.png|itemIcon} - 1", {
            parent: enter_button,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 22 * Info.langScale("enter"),
            fill: 0xffffff,
            align: "center",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                }
            }
        });



        let close_button = this.createBtn({
            parent: this.dungeon_result_window,
            x: 0,
            y: 250,
            sprite: 'normal_long_button.png',
            text: Info.lang("exit"),
            textFill: 0xffffff,
            callback: () => {
                // gameUI.load(true, () => {
                //     gameManager.map_change(this.target.beforeMap);
                    
                //     gameUI.load(false);
                // });

                this.dungeon_start_time = 0;
                option.set_dungeon_start_time(0);
                gameManager.map_change_(this.target.beforeMap,{},()=>{
                    new WG.Action(this.dungeon_result_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_result_window.destroy();
                            this.dungeon_result_window = null;
                        }
                    });
                });
                if (this.target.death||this.target.hp<=0)
                    this.target.rebirth();
                
            }
        });

        this.dungeon_result_window.scale.y = 1;
        new WG.Action(this.dungeon_result_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });

        network.log("challenge","result",{data:this.map_exp});
    }
    static alldecomp_confirm_popup()
    {
        if (this.decomp_confirm_window != null) {
            this.decomp_confirm_window.destroy();
            this.decomp_confirm_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        this.decomp_confirm_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });

        let grade_list = {};
        grade_list['6']=true;
        grade_list['5']=true;
        grade_list['4']=true;
        grade_list['3']=false;
        grade_list['2']=false;
        grade_list['1']=false;

        
        let lgems = {};

        this.decomp_confirm_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        new WG.Sprite('450500bg.png', {
            parent: this.decomp_confirm_window,
            alpha:0.9
        });

        new WG.Text("["+Info.lang("alldecomp")+"]", {
            parent: this.decomp_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: -210,
            fontSize: 30,
            fill: 0xffffff,
            align: "center"
        });

        new WG.Text(Info.lang("alldecomp_explain"), {
            parent: this.decomp_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: -160,
            fontSize: 22,
            fill: 0xffffff,
            align: "center"
        });

        let avail_lgem = new WG.Text(Info.lang("avail_lgem"), {
            parent: this.decomp_confirm_window,
            fontFamily: 'NotoSansKR-Regular',
            x: -200,
            y: 30,
            fontSize: 20,
            fill: 0xf3d055,
            align: "left"
        });
        avail_lgem.anchor.x=0;

        let lgem_text = {};
        let lgem_value = {};
        for(let row in grade_list)
        {
            let grade_toggle = this.createToggleBtn({
                parent: this.decomp_confirm_window,
                x: row*65 - (7*65/2),
                y: -60,
                scale:0.7,
                sprite: 'portrait_'+row+'_background.png',
                textFill: 0xffffff,
                toggle:grade_list[row],
                callback: () => {
                    grade_list[row] = !grade_list[row];
                    ref_value();
                }
            });
            new WG.Sprite('portrait_'+row+'.json', {
                parent: grade_toggle,
                scale:0.7
            });
            new WG.Text(Info.lang("grade"+row), {
                parent: grade_toggle,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: 22,
                fill: Info.cGrade(parseInt(row)),
                align: "center"
            });

            lgem_text[row] = new WG.Text("{i-smallIcon|lgem"+row+"_icon.png|itemIcon}", {
                parent: this.decomp_confirm_window,
                fontFamily: 'NotoSansKR-Regular',
                x: ((row-1)%3)*140 - (2*130/2) - 60,
                y: 80+Math.floor((row-1)/3)*50,
                fontSize: 22,
                fill: 0xffffff,
                align: "center",
                multiStyle:{}
            });
            lgem_value[row] = new WG.Text("0", {
                parent: this.decomp_confirm_window,
                fontFamily: 'NotoSansKR-Regular',
                x: ((row-1)%3)*140 - (2*130/2) - 40,
                y: 80+Math.floor((row-1)/3)*50,
                fontSize: 22,
                fill: 0xffffff,
                align: "left"
            });
            lgem_value[row].anchor.x=0;
        }

        let ref_value = ()=>{
            lgems['6'] = 0;
            lgems['5'] = 0;
            lgems['4'] = 0;
            lgems['3'] = 0;
            lgems['2'] = 0;
            lgems['1'] = 0;
            for(let row in this.target.inventory)
            {
                let item = Info.item(this.target.inventory[row].no);
                if(!grade_list[item.grade])
                {
                    if(item.type=="weapon"||item.type=="auxiliary"||item.type=="cloth"||item.type=="accessory")
                    {
                        if(this.target.equip[item.type]!=item.no)
                            lgems[item.grade]+=Math.ceil(item._level/2) + ((this.target.inventory[row].count-1) * Math.ceil(item._level/10)) + Math.ceil(this.target.inventory[row].upgrade*this.target.inventory[row].upgrade*item._level/2);
                        
                        //Math.ceil(item.info._level/2) + ((this.target.inventory[row].count-1) * Math.ceil(item.info._level/10)) + Math.ceil(item.upgrade*item.upgrade*item.info._level/2);
                    }
                    
                }
            }
            for(let row in lgems)
            {
                lgem_value[row].text = Calc.NumberFormat(lgems[row]);
            }
            
        };

        ref_value();

        let confirm_button = this.createBtn({
            parent: this.decomp_confirm_window,
            x: 30,
            y: 210,
            sprite: 'positive_button.png',
            text: Info.lang("confirm"),
            textFill: 0xffffff,
            callback: () => {
                new WG.Action(this.decomp_confirm_window, {
                    value: "width",
                    to: 0.01,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeInExpo,
                    onComplete: () => {
                        let decomp_cnt=0;
                        for(let row in this.target.inventory)
                        {
                            let item = Info.item(this.target.inventory[row].no);
                            if(!grade_list[item.grade])
                            {
                                if(item.type=="weapon"||item.type=="auxiliary"||item.type=="cloth"||item.type=="accessory")
                                {
                                    if(this.target.equip[item.type]!=item.no)
                                    {
                                        this.target.del_item(item.no,this.target.inventory[row].count);
                                        decomp_cnt++
                                    }
                                        
                                }
                            }
                        }
                        for(let row in lgems)
                        {
                            if(lgems[row]>0)
                            {
                                this.target.get_wealth("lgem",[row,lgems[row]]);
                                this.alert(1, Info.vText(Info.lang("get_lgem"), {
                                    grade: row,
                                    count: lgems[row]
                                }));
                            }
                        }
                        this.refresh_inventory();
                        
                        this.target.prog_quest("decomposition",decomp_cnt);
                        this.decomp_confirm_window.destroy();
                        this.decomp_confirm_window = null;
                    }
                });
            }
        });
        let close_button = this.createBtn({
            parent: this.decomp_confirm_window,
            x: 155,
            y: 210,
            sprite: 'normal_button.png',
            text: Info.lang("close"),
            textFill: 0xffffff,
            callback: () => {
                new WG.Action(this.decomp_confirm_window, {
                    value: "width",
                    to: 0.01,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeInExpo,
                    onComplete: () => {
                        this.decomp_confirm_window.destroy();
                        this.decomp_confirm_window = null;
                    }
                });
            }
        });

        this.decomp_confirm_window.scale.y = 1;
        new WG.Action(this.decomp_confirm_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });

    }
    static chaos_result_popup(result, reason = "none") {
        this.dungeon_start_time = 1;
        option.set_dungeon_start_time(1);

        for(let row in gameManager.obj_list)
        {
            gameManager.obj_list[row].abs=true;
        }

        let dungeon = Info.map(Map.info.no)
        if (this.dungeon_result_window != null) {
            this.dungeon_result_window.destroy();
            this.dungeon_result_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        this.dungeon_result_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.dungeon_result_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        if(gameManager.boss)
        {
            gameManager.boss.onDestroy();
            gameManager.boss=null;
        }
        new WG.Sprite('550600bg.png', {
            parent: this.dungeon_result_window,
            alpha:0.9
        });
        let title = new WG.Sprite(result + '.png', {
            parent: this.dungeon_result_window,
            scale: 0.01,
            y: -280
        });
        soundManager.playSound(result);
        if (result == "victory") {
            let label = new WG.Text(Info.lang("winning_fix_reward"), {
                parent: this.dungeon_result_window,
                fontFamily: 'NotoSansKR-Regular',
                x: -250,
                y: -130,
                fontSize: 20,
                fill: 0xffffff,
                align: "left"
            });
            label.anchor.x = 0;
            this.guide_check(this.target.guide[0], 1, "chaos");
            let first = 0;
            console.log(Map.info.dificulty);
            if(Map.info.dificulty == "normal")
            {
                if(this.target.chaos<Map.info.level)
                {
                    this.target.chaos = Map.info.level;
                    //Data.saveHero(this.target,["chaos"],true);
                    first = 1;
                }
            }
            else if(Map.info.dificulty == "hard")
            {
                if(this.target.chaos_hard<Map.info.level)
                {
                    this.target.chaos_hard = Map.info.level;
                    //Data.saveHero(this.target,["chaos_hard"],true);
                    first = 1;
                }
            }
            
            this.make_dungeon_reward(this.dungeon_result_window, Map.info.no, -250, -120, first);
            network.log("chaos","result",{value:Map.info.no,data:result});
        } else {
            let label = new WG.Text(Info.lang("defeat_reason") + " : " + Info.lang(reason), {
                parent: this.dungeon_result_window,
                fontFamily: 'NotoSansKR-Regular',
                x: -250,
                y: -130,
                fontSize: 20,
                fill: 0xffffff,
                align: "left"
            });
            label.anchor.x = 0;
            network.log("chaos","result",{value:Map.info.no,data:reason});
        }


        let explain_cont = new WG.Container({
            parent: this.dungeon_result_window,
            x: 250,
            y: 10
        });
        this.chaos_explain(explain_cont);

        this.target.reset_daily_wealth();

        let enter_button = this.createBtn({
            parent: this.dungeon_result_window,
            x: 0,
            y: 180,
            sprite: 'normal_long_button.png',
            callback: () => {
                // this.dungeon_start_time = 0;
                // option.set_dungeon_start_time(0);
                // let pass = false;
                // if (this.target.daily_wealth.chaos > 0) {
                //     this.target.daily_wealth.chaos -= 1;
                //     //Data.saveHero(this.target, ["daily_wealth"]);
                //     pass = true;
                // } else if (this.target.wealth.chaos > 0) {
                //     this.target.wealth.chaos -= 1;
                //     //Data.saveHero(this.target, ["wealth"]);
                //     pass = true;
                // }
                // if (pass) {
                //     network.log("chaos","start",{value:Map.getMap(),data:null});
                //     this.dungeon_start_time = 0;
                //     option.set_dungeon_start_time(0);
                //     gameUI.load(true, () => {
                        
                //         gameUI.load(false);
                //     });
                    

                // } else {
                //     this.alert(1, Info.lang("not_enough_chaos"),{deny:true});
                // }

                gameManager.map_change_(Map.getMap(),{},()=>{
                    new WG.Action(this.dungeon_result_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_result_window.destroy();
                            this.dungeon_result_window = null;
                        }
                    });
                });
            }
        });
        new WG.Text(Info.lang("reenter") + "\n{i-smallIcon|chaos_icon.png|itemIcon} - 1", {
            parent: enter_button,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "center",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                }
            }
        });

        backbutton(()=>{
            if(this.dungeon_result_window)
            {
                this.alert(1,"selectnextprog");
                return -1;
            }
            else return 0;
        });

        let close_button = this.createBtn({
            parent: this.dungeon_result_window,
            x: 0,
            y: 250,
            sprite: 'normal_long_button.png',
            text: Info.lang("exit"),
            textFill: 0xffffff,
            callback: () => {
                // gameUI.load(true, () => {
                //     gameManager.map_change(this.target.beforeMap);
                //     gameUI.load(false);
                // });

                
                this.dungeon_start_time = 0;
                option.set_dungeon_start_time(0);

                gameManager.map_change_(this.target.beforeMap,{},()=>{
                    new WG.Action(this.dungeon_result_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_result_window.destroy();
                            this.dungeon_result_window = null;
                        }
                    });
                });
                
            }
        });

        this.dungeon_result_window.scale.y = 1;
        new WG.Action(this.dungeon_result_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {
                title.scale.y = 0.5;
                new WG.Action(title, {
                    value: "scale",
                    to: 0.5,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {

                    }
                });
            }
        });

        Data.saveHero(this.target,[],true,true);
        
    }
    static dayweek_result_popup(result, reason = "none") {
        this.dungeon_start_time = 1;
        option.set_dungeon_start_time(1);

        for(let row in gameManager.obj_list)
        {
            gameManager.obj_list[row].abs=true;
        }

        let dungeon = Info.map(Map.info.no)
        if (this.dungeon_result_window != null) {
            this.dungeon_result_window.destroy();
            this.dungeon_result_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        this.dungeon_result_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.dungeon_result_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        if(gameManager.boss)
        {
            gameManager.boss.onDestroy();
            gameManager.boss=null;
        }

        new WG.Sprite('550600bg.png', {
            parent: this.dungeon_result_window,
            alpha:0.9
        });
        let title = new WG.Sprite(result + '.png', {
            parent: this.dungeon_result_window,
            scale: 0.01,
            y: -280
        });
        soundManager.playSound(result);
        if (result == "victory") {
            let label = new WG.Text(Info.lang("winning_fix_reward"), {
                parent: this.dungeon_result_window,
                fontFamily: 'NotoSansKR-Regular',
                x: -250,
                y: -130,
                fontSize: 20,
                fill: 0xffffff,
                align: "left"
            });
            label.anchor.x = 0;
            let first = 0;
            this.make_dungeon_reward(this.dungeon_result_window, Map.info.no, -250, -120, first);
            network.log("dayweek","result",{value:Map.info.no,data:result});
        } else {
            let label = new WG.Text(Info.lang("defeat_reason") + " : " + Info.lang(reason), {
                parent: this.dungeon_result_window,
                fontFamily: 'NotoSansKR-Regular',
                x: -250,
                y: -130,
                fontSize: 20,
                fill: 0xffffff,
                align: "left"
            });
            label.anchor.x = 0;
            network.log("dayweek","result",{value:Map.info.no,data:reason});
        }

        

        let explain_cont = new WG.Container({
            parent: this.dungeon_result_window,
            x: 250,
            y: 10
        });
        this.dayweek_explain(explain_cont);

        this.target.reset_daily_wealth();

        let enter_button = this.createBtn({
            parent: this.dungeon_result_window,
            x: 0,
            y: 180,
            sprite: 'normal_long_button.png',
            callback: () => {
                // this.dungeon_start_time = 0;
                // option.set_dungeon_start_time(0);
                // let pass = false;
                // if (this.target.daily_wealth.dayweek > 0) {
                //     this.target.daily_wealth.dayweek -= 1;
                //     //Data.saveHero(this.target, ["daily_wealth"]);
                //     pass = true;
                // } else if (this.target.wealth.dayweek > 0) {
                //     this.target.wealth.dayweek -= 1;
                //     //Data.saveHero(this.target, ["wealth"]);
                //     pass = true;
                // }
                // if (pass) {
                //     network.log("dayweek","start",{value:Map.getMap(),data:null});
                //     this.dungeon_start_time = 0;
                //     option.set_dungeon_start_time(0);
                //     gameUI.load(true, () => {
                //         gameManager.map_change(Map.getMap());
                //         gameUI.load(false);
                //     });
                    

                // } else {
                //     this.alert(1, Info.lang("not_enough_dayweek"),{deny:true});
                // }

                gameManager.map_change_(Map.getMap(),{},()=>{
                    new WG.Action(this.dungeon_result_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_result_window.destroy();
                            this.dungeon_result_window = null;
                        }
                    });
                });
            }
        });
        new WG.Text(Info.lang("reenter") + "\n{i-smallIcon|dayweek_icon.png|itemIcon} - 1", {
            parent: enter_button,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "center",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                }
            }
        });

        backbutton(()=>{
            if(this.dungeon_result_window)
            {
                this.alert(1,"selectnextprog");
                return -1;
            }
            else return 0;
        });

        let close_button = this.createBtn({
            parent: this.dungeon_result_window,
            x: 0,
            y: 250,
            sprite: 'normal_long_button.png',
            text: Info.lang("exit"),
            textFill: 0xffffff,
            callback: () => {
                // gameUI.load(true, () => {
                //     gameManager.map_change(this.target.beforeMap);
                //     gameUI.load(false);
                // });
                

                this.dungeon_start_time = 0;
                option.set_dungeon_start_time(0);
                gameManager.map_change_(this.target.beforeMap,{},()=>{
                    new WG.Action(this.dungeon_result_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_result_window.destroy();
                            this.dungeon_result_window = null;
                        }
                    });
                });
            }
        });

        this.dungeon_result_window.scale.y = 1;
        new WG.Action(this.dungeon_result_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {
                title.scale.y = 0.5;
                new WG.Action(title, {
                    value: "scale",
                    to: 0.5,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {

                    }
                });
            }
        });

        
    }
    static shop_explain_popup()
    {
        if (this.dungeon_info_window != null) {
            this.dungeon_info_window.background.destroy();
            this.dungeon_info_window.destroy();
            this.dungeon_info_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;
        
        let background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: cx,
            y: cy,
            alpha:0.2,
            zOrder: -9999
        });
        background.on('pointerdown', (e) => {
            quit();
        });


        this.dungeon_info_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.dungeon_info_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        this.dungeon_info_window.background = background;

        let quitting = false;
        let quit = ()=>{
            if(!quitting)
            {
                quitting=true;
                new WG.Action(this.dungeon_info_window, {
                    value: "width",
                    to: 0.01,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeInExpo,
                    onComplete: () => {
                        this.dungeon_info_window.background.destroy();
                        this.dungeon_info_window.destroy();
                        this.dungeon_info_window = null;
                    }
                });
            }
        };

        new WG.Sprite('550910bg.png', {
            parent: this.dungeon_info_window,
            alpha:0.9
        });

        new WG.Text(Info.lang("shop_explain_title"), {
            parent: this.dungeon_info_window,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: -400,
            fontSize: 28,
            fill: 0xffffff,
            alpha: 0.8,
            align: "center",
            fontWeight: 'bold',
        });
        new WG.Text(Info.lang("shop_explain_detail"), {
            parent: this.dungeon_info_window,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: -340,
            fontSize: 21,
            fill: 0xffffff,
            alpha: 0.8,
            align: "center",
            fontWeight: 'bold',
        });
        let text = "";
        for(let x=0;x<5;x++)
        {
            text+="["+Info.vText(Info.lang("shop_explain_content_title"),{level:x+1})+"]\n";
            text+=Info.lang("shop_explain_level_"+(x+1))+"\n \n";
        }
        new WG.Text(text, {
            parent: this.dungeon_info_window,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 20,
            fontSize: 24,
            fill: 0xffffff,
            alpha: 0.8,
            align: "center",
            fontWeight: 'bold',
            multiStyle:{
                grade1 :{ fill: Info.cGrade(1)},
                grade2 :{ fill: Info.cGrade(2)},
                grade3 :{ fill: Info.cGrade(3)},
                grade4 :{ fill: Info.cGrade(4)},
                grade5 :{ fill: Info.cGrade(5)},
                grade6 :{ fill: Info.cGrade(6)}
            }
        });

        let close_button = this.createBtn({
            parent: this.dungeon_info_window,
            x: 0,
            y: 400,
            sprite: 'normal_long_button.png',
            text: Info.lang("close"),
            textFill: 0xffffff,
            callback: () => {
                quit();
            }
        });

        this.dungeon_info_window.scale.y = 1;
        new WG.Action(this.dungeon_info_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }
    static summon_rate_info_popup()
    {
        

        if (this.summon_rate_window != null) {
            this.summon_rate_window.destroy();
            this.summon_rate_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;


        this.summon_rate_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 0.9,
            zOrder: -9999
        });
        this.summon_rate_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        //this.summon_rate_window.background = background;

        let quitting = false;
        let quit = ()=>{
            if(this.summon_rate_window){
                if(!quitting)
                {
                    quitting=true;
                    new WG.Action(this.summon_rate_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.summon_rate_window.destroy();
                            this.summon_rate_window = null;
                        }
                    });
                    return 1;
                }
                else return 0;
            }
            else return 0;
        };
        backbutton(quit);

        new WG.Sprite('5501000bg.png', {
            parent: this.summon_rate_window,
            alpha:1,
            scale:2
        });

        this.summon_rate_window.listcont = new WG.Container({
            parent: this.summon_rate_window
        });

        let listbg = new WG.Sprite('pattern1.png', {
            parent: this.summon_rate_window.listcont,
            y:500,
            alpha: 1
        });

        this.createBtn({
            parent: this.summon_rate_window,
            x: this.UIScreen.w/2-100,
            y: -this.UIScreen.h/2+100,
            sprite: 'negative_button.png',
            text: Info.lang("close"),
            textFill: 0xffffff,
            callback: () => {
                quit();
            }
        });

        new WG.Sprite('popup_title_1.png', {
            parent: this.summon_rate_window.listcont,
            x: 0,
            y: -500
        });

        new WG.Text(Info.lang("summon_rate"), {
            parent: this.summon_rate_window.listcont,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 22,
            x: 0,
            y: -490,
            align: "center",
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });

        let rate_explain_text = Info.lang("summon_explain")+"\n";
        let summon_rate = Info.summon_rate(false);
        for(let x=0;x<10;x++)
        {
            rate_explain_text += Info.vText(Info.lang("nlevel"),{level:x+1})+"\n";
            let level = [];
            let grade = [];
            for(let g=1;g<=6;g++){
                for(let l=0;l<4;l++){
                    if(!level[l]) level[l] = 0;
                    level[l] += (summon_rate[x+1][g][l]/100000);
                    if(!grade[g-1]) grade[g-1] = 0;
                    grade[g-1] += (summon_rate[x+1][g][l]/100000);
                }
            }
            for(let g=0;g<6;g++) grade[g] = grade[g].toFixed(4);
            for(let l=0;l<4;l++) level[l] = Math.round(level[l]);
            rate_explain_text += Info.vText(Info.lang("summon_explain_1_1"),grade)+"\n";
            rate_explain_text += Info.vText(Info.lang("summon_explain_1_2"),level)+"\n";

            rate_explain_text += "\n\n";
            //rate_explain_text += Info.vText(Info.lang("summon_explain_1"),summon_rate[x+1])+"\n";
        }

        let r = new WG.Text(rate_explain_text, {
            parent: this.summon_rate_window.listcont,
            fontFamily: 'NotoSansKR-Regular',
            x: -250,
            y: -450,
            fontSize: 16,
            stroke: 0x000000,
            strokeThickness: 3,
            fill: 0xffffff,
            align: "left",
            multiStyle:{
                grade1 :{ fill: Info.cGrade(1)},
                grade2 :{ fill: Info.cGrade(2)},
                grade3 :{ fill: Info.cGrade(3)},
                grade4 :{ fill: Info.cGrade(4)},
                grade5 :{ fill: Info.cGrade(5)},
                grade6 :{ fill: Info.cGrade(6)},
                emphasis:{ fill: 0x00ff96}
            }
        });
        r.anchor.x=0;
        r.anchor.y=0;

        listbg.width = this.summon_rate_window.listcont.width;
        listbg.height = this.summon_rate_window.listcont.height;

        this.add_scrolling(this.summon_rate_window.listcont, "vertical", {
            top: 0,
            bottom: 300
        }, 1);


        this.summon_rate_window.scale.y = 1;
        new WG.Action(this.summon_rate_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }
    static challenge_reward_info_popup()
    {
        if (this.dungeon_info_window != null) {
            this.dungeon_info_window.background.destroy();
            this.dungeon_info_window.destroy();
            this.dungeon_info_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        let background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: cx,
            y: cy,
            alpha:0.2,
            zOrder: -9999
        });
        background.on('pointerdown', (e) => {
            quit();
        }); 

        this.dungeon_info_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.dungeon_info_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        this.dungeon_info_window.background = background;

        let quitting = false;
        let quit = ()=>{
            if(this.dungeon_info_window)
            {
                if(!quitting)
                {
                    quitting=true;
                    new WG.Action(this.dungeon_info_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_info_window.background.destroy();
                            this.dungeon_info_window.destroy();
                            this.dungeon_info_window = null;
                        }
                    });
                    return 1;
                }
                else return 0;
            }
            else return 0;
        };
        backbutton(quit);

        new WG.Sprite('5501000bg.png', {
            parent: this.dungeon_info_window,
            alpha:0.9
        });

        new WG.Sprite('popup_title_1.png', {
            parent: this.dungeon_info_window,
            x: 0,
            y: -500
        });

        new WG.Text(Info.lang("reward_info"), {
            parent: this.dungeon_info_window,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 22,
            x: 0,
            y: -490,
            align: "center",
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });

        let rank = [
            [1],
            [2,5],
            [6,20],
            [21,50],
            [51,100],
            [101,200],
            [201,400],
            [401,800],
            [801,1600],
            [1601,3200],
            [3201,6400],
            [6401,12800],
            [12801,-1]
        ];
        let reward = [
            [["chaos",50],["cow",50],["dayweek",50],["challenge",50],["ticket_weapon",35],["ticket_auxiliary",35],["ticket_cloth",35],["ticket_accessory",35]],
            [["chaos",30],["cow",30],["dayweek",30],["challenge",30],["ticket_weapon",10],["ticket_auxiliary",10],["ticket_cloth",10],["ticket_accessory",10]],
            [["chaos",20],["cow",20],["dayweek",20],["challenge",20],["ticket_weapon",5],["ticket_auxiliary",5],["ticket_cloth",5],["ticket_accessory",5]],
            [["chaos",15],["cow",15],["dayweek",15],["challenge",15],["ticket_weapon",1],["ticket_auxiliary",1],["ticket_cloth",1],["ticket_accessory",1]],
            [["chaos",12],["cow",12],["dayweek",12],["challenge",12]],
            [["chaos",10],["cow",10],["dayweek",10],["challenge",10]],
            [["chaos",7],["cow",7],["dayweek",7],["challenge",7]],
            [["chaos",5],["cow",5],["dayweek",5],["challenge",5]],
            [["chaos",4],["cow",4],["dayweek",4],["challenge",4]],
            [["chaos",3],["cow",3],["dayweek",3],["challenge",3]],
            [["chaos",2],["cow",2],["dayweek",2],["challenge",2]],
            [["chaos",2],["cow",1],["dayweek",2],["challenge",1]],
            [["chaos",1],["cow",1],["dayweek",1],["challenge",1]]
        ];

        let y=-430;
        for(let x=0;x<13;x++)
        {
            let rText = "";
            if(rank[x][1])
            {
                if(rank[x][1]==-1)
                    rText = Info.vText(Info.lang("n_rank"),{n:rank[x][0]});
                else
                    rText = Info.vText(Info.lang("n_m_rank"),{n:rank[x][0],m:rank[x][1]});
            }
            else
            {
                rText = Info.vText(Info.lang("nrank"),{n:rank[x][0]});
            }

            let r = new WG.Text(rText, {
                parent: this.dungeon_info_window,
                fontFamily: 'NotoSansKR-Regular',
                x: -250,
                y: y,
                fontSize: 20,
                stroke: 0x000000,
                strokeThickness: 3,
                fill: 0xffffff,
                align: "left"
            });
            r.anchor.x=0;

            for(let z=0;z<reward[x].length;z++)
            {
                let p = this.wealth_portrait(this.dungeon_info_window,reward[x][z][0],reward[x][z][1],0.5);
                p.x = -230 + z*50;
                p.y = y+35;
            }
            


            y+=70;
        }

        this.dungeon_info_window.scale.y = 1;
        new WG.Action(this.dungeon_info_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }

    static chaos_popup(dungeon_no) {
        //console.log(dungeon_no);
        let dungeon = Info.map(dungeon_no)
        if (this.dungeon_info_window != null) {
            this.dungeon_info_window.background.destroy();
            this.dungeon_info_window.destroy();
            this.dungeon_info_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        let background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: cx,
            y: cy,
            alpha:0.2,
            zOrder: -9999
        });
        background.on('pointerdown', (e) => {
            quit();
        }); 

        this.dungeon_info_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.dungeon_info_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        this.dungeon_info_window.background = background;

        let quitting = false;
        let quit = ()=>{
            if(this.dungeon_info_window)
            {
                if(!quitting)
                {
                    quitting=true;
                    new WG.Action(this.dungeon_info_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.dungeon_info_window.background.destroy();
                            this.dungeon_info_window.destroy();
                            this.dungeon_info_window = null;
                        }
                    });
                    return 1;
                }
                else return 0;
            }
            else return 0;
        };
        backbutton(quit);

        new WG.Sprite('550910bg.png', {
            parent: this.dungeon_info_window,
            alpha:0.9
        });
        let title = new WG.Text(Info.lang("chaos_"+dungeon.dificulty), {
            parent: this.dungeon_info_window,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: -420,
            fontSize: 28,
            stroke: 0x000000,
            strokeThickness: 3,
            fill: 0xffffff,
            align: "left"
        });
        let limit = new WG.Text(Info.vText(Info.lang("nfloor"),{n:dungeon.level}), {
            parent: this.dungeon_info_window,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: -390,
            fontSize: 22,
            fill: 0xffffff,
            alpha: 0.8,
            align: "center"
        });

        new WG.Text(Info.lang("dificulty"), {
            parent: this.dungeon_info_window,
            fontFamily: 'NotoSansKR-Regular',
            x: 200,
            y: -370,
            fontSize: 20,
            fill: 0xffffff,
            alpha: 0.8,
            align: "center"
        });
        //console.log(dungeon);

        let dificulty_button_img = 'normal_button.png';
        if (dungeon.dificulty == "hard") dificulty_button_img = 'negative_button.png';
        let dificulty_button = this.createBtn({
            parent: this.dungeon_info_window,
            x: 200,
            y: -330,
            sprite: dificulty_button_img,
            text: Info.lang(dungeon.dificulty),
            textFill: 0xffffff,
            callback: () => {
                if (dungeon.dificulty == "normal")
                {
                    if(this.target.chaos_hard+1 >= dungeon.level)
                        this.chaos_popup(dungeon.no + 10000);
                    else
                        this.alert(1,"needbeforehard");
                }
                else if (dungeon.dificulty == "hard")
                    this.chaos_popup(dungeon.no - 10000);
            }
        });



        this.target.reset_daily_wealth();

        let reward_cont = new WG.Container({
            parent: this.dungeon_info_window,
            x: -250,
            y: -190
        });
        let first=0;

        if (dungeon.dificulty == "normal"){
            if(dungeon.level>this.target.chaos) first=1;
        }else if (dungeon.dificulty == "hard"){
            if(dungeon.level>this.target.chaos_hard) first=1;
        }
        this.explain_reward(reward_cont, dungeon_no, first);

        let condition_cont = new WG.Container({
            parent: this.dungeon_info_window,
            x: -250,
            y: -350
        });
        this.chaos_condition(condition_cont);


        let explain_cont = new WG.Container({
            parent: this.dungeon_info_window,
            x: 250,
            y: 160
        });
        this.chaos_explain(explain_cont);

        let enter_button = this.createBtn({
            parent: this.dungeon_info_window,
            x: 0,
            y: 330,
            sprite: 'positive_long_button.png',
            callback: () => {
                if (dungeon.level > this.target.level) {
                    this.alert(1, Info.vText(Info.lang("need_more_level"), {
                        level: dungeon.level,
                        deny:true
                    }));
                } else {
                    gameManager.map_change(dungeon_no,{},()=>{
                        quit();
                        this.dungeon_detail_close();
                        this.click_main_menu("dungeon");
                    });
                }

                

            }
        });
        new WG.Text(Info.lang("enter") + "\n{i-smallIcon|chaos_icon.png|itemIcon} - 1", {
            parent: enter_button,
            fontFamily: 'NotoSansKR-Regular',
            x: 0,
            y: 0,
            fontSize: 20,
            fill: 0xffffff,
            align: "center",
            multiStyle: {
                "smallIcon": {
                    scale: 0.7
                }
            }
        });

        let close_button = this.createBtn({
            parent: this.dungeon_info_window,
            x: 0,
            y: 400,
            sprite: 'normal_long_button.png',
            text: Info.lang("close"),
            textFill: 0xffffff,
            callback: () => {
                quit();
            }
        });

        this.dungeon_info_window.scale.y = 1;
        new WG.Action(this.dungeon_info_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }
    static select_item(item_no) {
        let box = Info.item(item_no);

        let select_list = {};

        if (this.select_window != null) {
            this.select_window.destroy();
            this.select_window = null;
        }

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        this.select_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.select_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

        new WG.Sprite('700910bg.png', {
            parent: this.select_window,
            alpha:0.9
        });

        new WG.Sprite('popup_title_1.png', {
            parent: this.select_window,
            y: -455
        });

        new WG.Text(Info.lang("select_item"), {
            parent: this.select_window,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 22,
            y: -455,
            align: "center",
            fontWeight: 'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 4
        });

        let confirm_button = this.createBtn({
            parent: this.select_window,
            y: 345,
            sprite: 'positive_long_button.png',
            callback: () => {
                if (Object.keys(select_list).length < box.stat.select_item)
                    this.alert(1, "more_select",{deny:true});
                else {
                    for (let row in select_list) {
                        gameManager.player_get_item(row);
                    }
                    gameManager.player_lose_item(item_no);
                    new WG.Action(this.select_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.select_window.destroy();
                            this.select_window = null;
                        }
                    });
                }
                //console.log(select_list);
            }
        });

        let confirm_text = new WG.Text(Info.lang("confirm") + " (0/" + box.stat.select_item + ")", {
            parent: confirm_button,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 24,
            align: "center",
            fill: 0xffffff
        });


        if (box.items) {
            for (let x = 0; x < box.items.length; x++) {
                let item = Info.item(box.items[x]);
                let cont = new WG.Container({
                    parent: this.select_window
                });
                let product = this.item_portrait(cont, box.items[x], 1.5);

                let select_button = this.createBtn({
                    parent: cont,
                    y: 95,
                    sprite: 'normal_button.png',
                    text: Info.lang("select"),
                    textFill: 0xffffff,
                    callback: () => {
                        if (select_list[item.no]) {
                            delete select_list[item.no];
                            select_button.sprite.texture = "normal_button.png";
                            select_button.text.text = Info.lang("select");
                        } else {
                            if (Object.keys(select_list).length < box.stat.select_item) {
                                select_list[item.no] = 1;
                                select_button.sprite.texture = "positive_button.png";
                                select_button.text.text = Info.lang("cancel");
                            } else {
                                this.alert(1, "no_more_select",{deny:true});
                            }
                        }
                        confirm_text.text = Info.lang("confirm") + " (" + Object.keys(select_list).length + "/" + box.stat.select_item + ")";
                    }
                });

                cont.x = ((x % 5) * 2 + 1) * 70 - 350;
                cont.y = Math.floor(x / 5) * 200 - 330;
            }
        }

        let close = () => {
            if(this.select_window){
                new WG.Action(this.select_window, {
                    value: "width",
                    to: 0.01,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeInExpo,
                    onComplete: () => {
                        this.select_window.destroy();
                        this.select_window = null;
                    }
                });
                return 1;
            }
            else return 0;
        }
        backbutton(close);

        let close_button = this.createBtn({
            parent: this.select_window,
            y: 410,
            sprite: 'normal_long_button.png',
            text: Info.lang("close"),
            textFill: 0xffffff,
            callback: () => {
                close();
            }
        });

        this.select_window.scale.y = 1;
        new WG.Action(this.select_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }
    static monster_info_popup(mon_no)
    {
        let monster = Info.monster(mon_no);
        let monster_index = Info.monster_index(mon_no);
        let hero_monster_index = {};
        if(!this.target.monster_index[mon_no]) hero_monster_index = {cnt:0,level:0};
        else hero_monster_index = this.target.monster_index[mon_no];
        if (this.monster_info_window != null) {
            this.monster_info_window.background.destroy();
 
            this.monster_info_window.destroy();
            this.monster_info_window = null;
           
        }
        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        let background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: cx,
            y: cy,
            alpha:0.2,
            zOrder: -9998
        });
        background.on('pointerdown', (e) => {
            quit();
        }); 

        this.monster_info_window = new WG.Container({
            parent: this.rootCont,
            x: cx,
            y: cy,
            scale: 0.01,
            alpha: 1,
            zOrder: -9999
        });
        this.monster_info_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
        new WG.Sprite('550600bg.png', {
            parent: this.monster_info_window,
            alpha:0.9
        });

        new WG.Sprite('line.png', {
            parent: this.monster_info_window,
            x:0,
            y:-140
        });
        

        let shadow = new WG.Sprite('shadow.png', {
            parent: this.monster_info_window,
            x:-160,
            y:-150
        });

        let img = new WG.Sprite(monster.img+'_idle.json', {
            parent: this.monster_info_window,
            scaleMode: Info.pixel(),
            x:-160,
            y:-150
        });
        img.anchor.y=1;

        let level = new WG.Text("lv"+monster.level, {
            parent: this.monster_info_window,
            fontFamily: 'NotoSansKR-Regular',
            y: -200,
            x: -40,
            fontSize: 26,
            fontWeight: 'bold',
            fill: 0xffffff
        });
        level.anchor.x=0;
        let name = new WG.Text(Info.lang(monster.name), {
            parent: this.monster_info_window,
            fontFamily: 'NotoSansKR-Regular',
            y: -160,
            x: -40,
            fontSize: 28,
            fontWeight: 'bold',
            fill: 0xffffff
        });
        name.anchor.x=0;

        let status = ['MAXHP','PDamage','attackSpeed','SDamage','defenceRate','sDefenceRate'];//
        let sText = [];

        for(let x=0;x<status.length;x++)
        {
            sText[x] = new WG.Text("", {
                parent: this.monster_info_window,
                fontFamily: 'NotoSansKR-Regular',
                y: -70 + Math.floor(x/2)*40,
                x: -250 + (x%2*250),
                fontSize: 24,
                fontWeight: 'bold',
                fill: 0xaaaaaa
            });
            sText[x].anchor.x=0;
        }

        let reward = new WG.Text(Info.lang("analysis_reward"), {
            parent: this.monster_info_window,
            fontFamily: 'NotoSansKR-Regular',
            y: 100,
            x: 250,
            fontSize: 24,
            fontWeight: 'bold',
            fill: 0xffffff
        });
        reward.anchor.x=1;

        let value = "";
        for(let row in monster_index.stat)
        {
            value += Info.lang(row)+" +"+Calc.stat_write(row,monster_index.stat[row]);
        }
        let reward_value = new WG.Text(value, {
            parent: this.monster_info_window,
            fontFamily: 'NotoSansKR-Regular',
            y: 130,
            x: 250,
            fontSize: 24,
            alpha:0.6,
            fontWeight: 'bold',
            fill: 0xaaaaaa
        });
        reward_value.anchor.x=1;

        if(180/img.height<180/img.width)
            img.scale = 180/img.height;
        else
            img.scale = 180/img.width;

        shadow.width = img.width;

        let kill = new WG.Text(Info.lang("kill"), {
            parent: this.monster_info_window,
            fontFamily: 'NotoSansKR-Regular',
            y: 140,
            x: -205,
            fontSize: 20,
            fontWeight: 'bold',
            fill: 0xaaaaaa
        });
        kill.anchor.x=0;

        let gage_bg = new WG.Sprite('hero_hp_bar_bg_.png', {
            parent: this.monster_info_window,
            x:0,
            y:180,
            scale:1.5
        });
        let gage_bar = new WG.Sprite('just_bar_.png', {
            parent: this.monster_info_window,
            x:-205.5,
            y:180,
            tint:0xaeff00,
            scale:1.5
        });
        gage_bar.anchor.x=0;

        let cnt = new WG.Text("", {
            parent: this.monster_info_window,
            fontFamily: 'NotoSansKR-Regular',
            x:0,
            y:180,
            fontSize: 24,
            fontWeight: 'bold',
            fill: 0xffffff
        });

        let button = this.createBtn({
            parent: this.monster_info_window,
            x: 0,
            y: 245,
            text:Info.lang("analysis"),
            textFill:0xffffff,
            sprite: 'positive_long_button.png',
            callback: () => {
                if(hero_monster_index.level<6)
                {
                    let step = monster_index.cnt/6;
                    let now = (hero_monster_index.cnt - (hero_monster_index.level*step));
                    
                    if(now>=step) 
                    {
                        soundManager.playSound("skill_learn");
                        actionManager.emphasis(sText[hero_monster_index.level]);
                        this.target.monster_index[mon_no].level++;
                        //Data.saveHero(this.target, ["monster_index"],true);
                    }
                    else this.alert(1,"notenoughkill")
                }
                ref();
            }
        });
    

        this.monster_info_window.background = background;

        let ref = ()=>{
            if(!this.target.monster_index[mon_no]) hero_monster_index = {cnt:0,level:0};
            else hero_monster_index = this.target.monster_index[mon_no];

            for(let x=0;x<status.length;x++)
            {
                let value = "???";
                let alpha = 0.6;
                if(hero_monster_index.level>x)
                {
                    value = Calc.stat_write(status[x],Calc.temp_variable(status[x],monster.stat,monster.level),"monster");
                    //console.log(monster.stat)
                    alpha = 1;
                }
                
                sText[x].text = Info.lang(status[x])+" : "+value
                sText[x].alpha = alpha;
            }
            
            let step = monster_index.cnt/6;
            let now = (hero_monster_index.cnt - (hero_monster_index.level*step));
            let width = 411*now/step;
            
            if(width>411) width = 411;
            
            gage_bar.width = width;
            
            cnt.text = Calc.NumberFormat(now)+"/"+Calc.NumberFormat(step);

            if(6<=hero_monster_index.level)
            {
                button.destroy();
                kill.destroy();
                cnt.text = Info.lang("analysis_complete");
                gage_bar.width = 411;

                gage_bg.y=220;
                gage_bar.y=220;
                cnt.y=220;
                reward_value.alpha=1;
                reward_value.fill=0x97de00;
                
                this.rewrite_UI(["HPMP", "status"]);
            }
            this.monster_index.monster[mon_no].ref();
        }

        ref();

        let quitting = false;
        let quit = ()=>{
            if(this.monster_info_window)
            {
                if(!quitting)
                {
                    this.monster_info_window.background.destroy();
                    this.monster_info_window.background = null;
                    quitting = true;
                    new WG.Action(this.monster_info_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.monster_info_window.destroy();
                            this.monster_info_window = null;
                        }
                    });
                    return 1;
                }
                else return 0;
            }
            else return 0;
        }
        backbutton(quit);

        this.monster_info_window.scale.y = 1;
        new WG.Action(this.monster_info_window, {
            value: "scale",
            to: 1,
            duration: 200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: () => {

            }
        });
    }
    static item_popup(item_no, type = "info", open = "normal", levelup = false) {
        if (this.item_info_window != null) {
            this.item_info_window.background.destroy();
            if (open == "normal"){
                this.item_info_window.destroy();
                this.item_info_window = null;
            }
            else
            {
                this.item_info_window.content.destroy();
                this.item_info_window.content = null;
            }
        }
        if(!item_no) return ;

        let item = {}
        
        if(type=="data")
        {
            item = Info.clone(this.target.inventory[item_no]);
            if(this.target.equip[item.type])
                if(item_no == this.target.equip[item.type]) 
                    item.equip = true;
        }
        item.info = Info.clone(Info.item(item_no));
        item.grade = item.info.grade;


        let level = 0;
        if(type=="data") level = this.target.inventory[item.no].level;
        let timers = [];

        let cx = (this.UIScreen.width) / 2;
        let cy = (this.UIScreen.height) / 2;

        let imp = {
            weapon: {
                PDamage: 1,
                SDamage: 1
            },
            auxiliary: {
                PDamage: 1,
                SDamage: 1,
                defence: 1,
                sDefence: 1,
                penetration:1,
                PCritical:1
            },
            cloth: {
                defence: 1,
                sDefence: 1
            },
            accessory: {
                PDamage: 1,
                absHP: 1,
                absMP: 1,
                moveSpeed: 1,
                SDamage:1,
                RDamage:1,
                penetration:1
            },
            usable: {
                hpup: 1,
                hpup_rate: 1,
                mpup: 1,
                mpup_rate: 1,
                levelup: 1,
                stat_reset: 1,
                skill_reset: 1,
                novice: 1,
                speed: 1,
                exp: 1,
                power: 1,
                linua: 1,
                bosspass: 1,
                select_item: 1
            }
        }
        let sub_imp = {
            sorcery:{
                int: 1
            }
        }

        let statCnt = 0;
        let impstatCnt = 0;

        
        let background = new WG.Sprite("pattern1.png", {
            parent: this.rootCont,
            isTiling: true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x: cx,
            y: cy,
            alpha:0.2,
            zOrder: -9998
        });
        background.on('pointerdown', (e) => {
            quit();
        }); 

        if (open == "normal"){
            this.item_info_window = new WG.Container({
                parent: this.rootCont,
                x: cx,
                y: cy,
                scale: 0.01,
                alpha: 1,
                zOrder: -9999
            });
            this.item_info_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
            new WG.Sprite('550600bg.png', {
                parent: this.item_info_window,
                alpha:0.9
            });
        }

        this.item_info_window.content = new WG.Container({
            parent: this.item_info_window
        });

        this.item_info_window.background = background;

        let quitting = false;
        let quit = (callback=null)=>{
            if(this.item_info_window)
            {
                if(!quitting)
                {
                    quitting = true;
                    new WG.Action(this.item_info_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            for (let tx = 0; tx < timers.length; tx++) timers[tx].stop();
                            background.destroy();
                            this.item_info_window.destroy();
                            this.item_info_window = null;
                            if(callback) callback();
                        }
                    });
                    return 1;
                }
                else return 0;
            }
            else return 0;
        }
        backbutton(quit);
        let map_no = null;
        let map_list = Info.mapList();
        for(let no in map_list)
        {
            if(map_list[no].type=="field")
            {
                if(map_list[no].reward)
                {
                    if(map_list[no].reward.drop)
                    {
                        let drop = map_list[no].reward.drop;
                        for(let x=0;x<drop.length;x++)
                        {
                            if(drop[x].type=="item")
                            {
                                if(drop[x].value==item_no)
                                {
                                    map_no = no;
                                }
                            }
                        }
                    }
                }
            }
            if(map_no) break;
        }
        let gotodropmap = () =>{
            if(this.confirm_window)
            {
                this.confirm_window.background.destroy();
                this.confirm_window.destroy();
                this.confirm_window=null;
            }
            if(map_no)
            {
                if(this.move.mapList[map_no])
                {
                    this.click_sub_menu("move",()=>{
                        let map = info.map(map_no);
                        for (let row in this.move.groupList)                 
                        this.move.groupList[row].on = false;       
                        this.move.groupList[map.group].button.open(false);
                        this.reposition_move();
                        actionManager.emphasis_long(this.move.mapList[map.no].button);
  
                        this.move.mapListCont.set_pos(this.move.mapListCont.x,-this.move.mapList[map.no].button.y);
                        //this.move.mapListCont.y =- this.move.mapList[map.no].button.y;
                    });
                }
                else this.alert(1,"notfoundmap");
            }
            else this.alert(1,"notfoundmap");
        }

        
        let item_button = this.createBtn({
            parent: this.item_info_window.content,
            scale: 1.5,
            x: -193,
            y: -218,
            sprite: 'portrait_' + item.info.grade + '_background.png',
            textFill: 0xffffff,
            callback: function () {}
        });
        let adj = Info.img_adj_inven(item.info.img);
        let icon = null;
        if (item.info.type == "cloth") {
            adj = Info.img_adj(item.info.img);
            if(item.info.body_color)
            {
                let body = new WG.Sprite(item.info.body_color+"_body_idle.json", {
                    parent: item_button,
                    scale: 3,
                    scaleMode: Info.pixel()
                });
                body.stop = true;
            }
            if(item.info.body_img)
            {
                let body_img_adj = Info.img_adj(item.info.body_img);
                let body_img = new WG.Sprite(item.info.body_img, {
                    parent: item_button,
                    scale: 3 * body_img_adj.scale,
                    y:30,
                    scaleMode: Info.pixel()
                });
                body_img.anchor.x=body_img_adj.anchor_x;
                body_img.anchor.y=body_img_adj.anchor_y;
            }
            icon = new WG.Sprite(item.info.img, {
                parent: item_button,
                scale: 3 * adj.scale,
                rotation: adj.rotate,
                scaleMode: Info.pixel()
            });
        } else {
            icon = new WG.Sprite(item.info.img, {
                parent: item_button,
                scale: 1.5 * adj.scale,
                rotation: adj.rotate,
                scaleMode: Info.pixel()
            });
        }

        icon.anchor.x = adj.anchor_x;
        icon.anchor.y = adj.anchor_y;


        let frame = new WG.Sprite("portrait_" + item.info.grade + ".json", {
            parent: item_button,
            scale: 1.5
        });
        for(let sx=0;sx<item.info.grade;sx++)
        {
            new WG.Sprite("star"+item.info.grade+".png", {
                parent: item_button,
                x:(0 - ((item.info.grade-1)*10)/2 + (sx*10)) * 2,
                y:-40 * 2,
                //tint:Info.cGrade(product.grade),
                zOrder:-1
            });
        }

        //item_button.scale=1.5;

        let tLevel = Info.get_level(this.target.exp);
        let iLevel = item.info.level || 1;
        let shortage = tLevel / iLevel;
        if (shortage > 1) shortage = 1; //레벨충분하면 1로

        if(shortage < 1)
        {
            let item_level_alert = new WG.Text(Info.lang("item_level_alert"), {
                parent: this.item_info_window.content,
                fontFamily: 'NotoSansKR-Regular',
                x: -120,
                y: -180,
                fontSize: 21*Info.langScale("item_level_alert"),
                fontWeight:'bold',
                fill: 0xee0000,
                align: "left"
            });
            item_level_alert.anchor.x=0;
        }
        

        let Name = new WG.Text(Info.lang(item.info.name), {
            parent: this.item_info_window.content,
            fontFamily: 'NotoSansKR-Regular',
            x: -120,
            y: -280,
            fontSize: 28,
            fontWeight:'bold',
            alpha:0.9,
            fill: 0xffffff,
            stroke: Info.cGrade(item.info.grade),
            strokeThickness: 3,
            align: "left"
        });

        if(map_no)
        {
            let dropmap = this.createBtn({
                parent: this.item_info_window.content,
                x: -193,
                y: -340,
                sprite: 'normal_button.png',
                text: Info.lang("dropmap"),
                fontSize: 22 * Info.langScale("dropmap"),
                textFill: 0xffffff,
                callback: () => {
                    quit(()=>{
                        gotodropmap();
                    });
                    
                }
            });
        }
        
        
        let charm = Info.charm(item.info.sub_type,item.info.grade);
        if(charm)
        {
            let bwh = {};
            for(let row in charm)
            {
                for(let r in charm[row])
                {
                    if(!bwh[r]) bwh[r]=0;
                    switch(row)
                    {
                        case 'primary':
                            bwh[r] += charm[row][r];
                            break;
                        case 'level':
                            if(type=="data")
                            bwh[r] += charm[row][r]*item.level;
                            break;
                        case 'upgrade':
                            if(type=="data")
                            bwh[r] += charm[row][r]*item.upgrade;
                            break;
                    }
                }
            }
            let charm_text = "["+Info.lang("buffwhenyouhave") + "]\n";
            for(let row in bwh)
            {
                charm_text += Info.lang(row)+ "+"+bwh[row]+" ";
            }
            let Charm = new WG.Text(charm_text, {
                parent: this.item_info_window.content,
                fontFamily: 'NotoSansKR-Regular',
                x: -120,
                y: -180,
                fontSize: 20,
                fontWeight:'bold',
                fill: 0xffffff,
                align: "left"
            });
            Charm.anchor.x=0;
        }
        

        let Type = new WG.Text(Info.lang(item.info.type), {
            parent: this.item_info_window.content,
            fontFamily: 'NotoSansKR-Regular',
            x: 260,
            y: -270,
            fontSize: 20,
            fontWeight:'bold',
            fill: Info.itGrade(item.info.type),
            align: "right"
        });
        Type.anchor.x = 1;
        let cateText = "";
        if(item.info.category) cateText = item.info.category;
        let category = new WG.Text(Info.lang(cateText), {
            parent: this.item_info_window.content,
            fontFamily: 'NotoSansKR-Regular',
            x: 260,
            y: -245,
            fontSize: 20,
            fontWeight:'bold',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 2,
            align: "right"
        });
        category.anchor.x = 1;
        let subtext = "";
        if (item.info.action) subtext = item.info.action;
        else subtext = item.info.sub_type;
        let subtype = new WG.Text(Info.lang(subtext), {
            parent: this.item_info_window.content,
            fontFamily: 'NotoSansKR-Regular',
            x: 260,
            y: -220,
            fontSize: 20,
            fontWeight:'bold',
            fill: 0xa8a8a8,
            align: "right"
        });
        subtype.anchor.x = 1;
        let Grade = new WG.Text(Info.lang("grade" + item.info.grade), {
            parent: this.item_info_window.content,
            fontFamily: 'NotoSansKR-Regular',
            x: 260,
            y: -195,
            fontSize: 20,
            fontWeight:'bold',
            fill: Info.cGrade(item.info.grade),
            align: "right"
        });
        Grade.anchor.x = 1;
        if (iLevel > 1) {
            let Level = new WG.Text(Info.lang("lv." + iLevel), {
                parent: this.item_info_window.content,
                fontFamily: 'NotoSansKR-Regular',
                x: 260,
                y: -170,
                fontSize: 20,
                fontWeight:'bold',
                stroke: 0x000000,
                strokeThickness: 3,
                fill: 0xa8a8a8,
                align: "right"
            });
            Level.anchor.x = 1;
            if (shortage < 1) Level.fill = 0xff0000;
        }
        Name.anchor.x = 0;
        Name.anchor.y = 0;


        let impstattext = "";
        let eImpstattext = "";
        let low = false;
        let comp = 0;
        let equip = null;
        let eShortage = 0;
        switch (item.info.type) {
            case "weapon":
            case "auxiliary":
            case "cloth":
            case "accessory":
                if (this.target.equip[item.info.type]) {
                    equip = Info.clone(this.target.inventory[this.target.equip[item.info.type]]);
                    equip.info = Info.item(this.target.equip[item.info.type]);
                    eShortage = tLevel / (equip.info.level||1);
                    if (eShortage > 1) eShortage = 1; //레벨충분하면 1로
                }
                break;
        }


        let stattext = "";
        let eStattext = "";
        if (item.info.speed) //공속이 있는 아이템인 경우(무기)
        {
            stattext += Math.ceil(item.info.speed * 100) + "%";
            if (equip) {
                if (equip.info.speed)
                    if (item.info.speed > equip.info.speed) {
                        stattext = "{i-upicon|up.png|upicon} "+Info.lang("itemSpeed") + " : {s-green|" + stattext+"}\n";
                        eStattext += " {s-grey|" + Math.ceil(equip.info.speed * 100) + "%}\n";
                    }
                    else if (item.info.speed < equip.info.speed) {
                        stattext = "{i-upicon|down.png|upicon} "+Info.lang("itemSpeed") + " : {s-ered|" + stattext+"}\n";
                        eStattext += " {s-grey|" + Math.ceil(equip.info.speed * 100) + "%}\n";
                    }
                    else{
                        stattext = "{i-upicon|same.png|upicon} "+Info.lang("itemSpeed") + " : " + stattext+"\n";
                        eStattext += " {s-grey|" + Math.ceil(equip.info.speed * 100) + "%}\n";
                    }
                else
                {
                    stattext = Info.lang("itemSpeed") + " : " + stattext+"\n";
                    eStattext += "\n";
                }
            } 
            else
            {
                stattext = Info.lang("itemSpeed") + " : " + stattext+"\n";
                eStattext += "\n";
            }
            
            
        }





        for (let row in item.info.stat) {
            let value = item.info.stat[row];
            let value_ = value;
            let upgrade = item.info.upgrade[row] || 0;
            let upgrade_ = level || 0
            let shortage_ = shortage;
            let txt = "";
            if (row == "range") shortage_ = 1;

            let eValue = 0;
            let eValue_ = 0;
            let eUpgrade = 0;
            let eUpgrade_ = 0
            let eShortage_ = 0;
            let ev = false;
            let eTxt = "";
            low = false;
            comp = 0;

            if (equip) { //착용한 장비가 있다면
                eValue = equip.info.stat[row];
                eValue_ = eValue;
                eUpgrade = equip.info.upgrade[row] || 0;
                eUpgrade_ = this.target.inventory[equip.info.no].level || 0;
                eShortage_ = eShortage;
                if (row == "range") eShortage_ = 1;
                if (eValue_) ev = true;
            }


            let plus = "";
            if (value > 0) plus = "+";
            else shortage_ = 1;

            let ePlus = "";
            if (eValue > 0) ePlus = "+";
            else eShortage_ = 1;

            value = (value + (upgrade * upgrade_)) * shortage_;
            eValue = (eValue + (eUpgrade * eUpgrade_)) * eShortage_;
            //if (value > eValue) low = true;
            if(eValue)
            {
                if (value > eValue) {
                    low = true;
                    comp=1;
                    txt = "{i-upicon|up.png|upicon} " + txt;
                }
                else if(value < eValue)
                {
                    comp=-1;
                    txt = "{i-upicon|down.png|upicon} " + txt;
                }
                else
                    txt = "{i-upicon|same.png|upicon} " + txt;
            }
            //console.log(row);
            switch (row) {
                case "range": 
                    value = Math.floor((value + 50) / 50 * 100) / 100 + "M";
                    value_ = Math.floor((value_ + 50) / 50 * 100) / 100 + "M";
                    eValue = Math.floor((eValue + 50) / 50 * 100) / 100 + "M";
                    eValue_ = Math.floor((eValue_ + 50) / 50 * 100) / 100 + "M";
                    plus = "";
                    ePlus = "";
                    break;
                case "splash":
                case "knockback":
                    value = Math.floor((value) / 50 * 100) / 100 + "M";
                    value_ = Math.floor((value_) / 50 * 100) / 100 + "M";
                    eValue = Math.floor((eValue) / 50 * 100) / 100 + "M";
                    eValue_ = Math.floor((eValue_) / 50 * 100) / 100 + "M";
                    plus = "";
                    ePlus = "";
                    break;
                case "cooltime":
                    plus = "";
                    ePlus = "";
                    value = Math.floor(value / 1000) + "s";
                    value_ = Math.floor(value_ / 1000) + "s";
                    eValue = Math.floor(eValue / 1000) + "s";
                    eValue_ = Math.floor(eValue_ / 1000) + "s";
                    break;
                case "hpup_rate":
                case "mpup_rate":
                case "absHP":
                case "RDamage":
                case "attackSpeed":
                case "recCool":
                case "PCriticalRate":
                case "SCriticalRate":
                case "PCritical":
                case "SCritical":
                case "penetration":
                    value = Math.floor(value * 10000)/100 + "%";
                    value_ = Math.floor(value_ * 10000)/100 + "%";
                    eValue = Math.floor(eValue * 10000)/100 + "%";
                    eValue_ = Math.floor(eValue_ * 10000)/100 + "%";
                    break;
                case "novice":
                case "exp":
                case "speed":
                case "power":
                case "linua":
                case "bosspass":
                    value = Calc.timeToRemainStr(value);
                    value_ = Calc.timeToRemainStr(value_);
                    eValue = Calc.timeToRemainStr(eValue);
                    eValue_ = Calc.timeToRemainStr(eValue_);
                    break;
                case "usemp":
                case "select_item":
                    plus = "";
                    ePlus = "";
                    break;
                default:
                    value = Math.floor(value);
                    value_ = Math.floor(value_);
                    eValue = Math.floor(eValue);
                    eValue_ = Math.floor(eValue_);
                    break;
            }

            if (shortage_ < 1)
                txt += Info.lang(row) + " : {s-red|" + plus + "" + value + "} (" + value_ + ")";
            else if(comp==1)
                txt += Info.lang(row) + " : {s-green|" + plus + "" + value + "}";
            else if(comp==-1)
                txt += Info.lang(row) + " : {s-ered|" + plus + "" + value + "}";
            else
                txt += Info.lang(row) + " : " + plus + "" + value;

            if (upgrade)
                txt += " {i-smallIcon|aup.png|aupicon}{s-upgrade"+Info.ulGrade(upgrade_)+"|(+"+Math.floor((upgrade * upgrade_) * shortage_)+")}\n";
            else
                txt += "\n";

            if (ev)
                //if (low) eTxt += " {s-ered|" + ePlus + "" + eValue + "}\n";
                eTxt += " {s-grey|" + ePlus + "" + eValue + "}\n";
            else
                eTxt += " \n";


            let i = false;
            if (imp[item.info.type][row]) {
                impstattext += txt;
                eImpstattext += eTxt;
                impstatCnt++;
            } else if(sub_imp[item.info.sub_type]) {
                if(sub_imp[item.info.sub_type][row]) {
                    impstattext += txt;
                    eImpstattext += eTxt;
                    impstatCnt++;
                }
                else i = true;
            } 
            else i = true;
            
            if(i){
                stattext += txt;
                eStattext += eTxt;
                statCnt++;
            }
        }
        for (let row in item.info._stat) {
            let txt = "";
            let eTxt = "";

            let value = item.info._stat[row];
            let value_ = value;
            let upgrade = item.info._upgrade[row] || 0;
            let upgrade_ = level || 0
            value = (value + (upgrade * upgrade_));

            let eValue = 0;
            let eValue_ = 0;
            let eUpgrade = 0;
            let eUpgrade_ = 0;
            let ev = false;
            low = false;
            comp = 0;

            if (equip) { //착용한 장비가 있다면
                eValue = equip.info._stat[row];
                eValue_ = eValue;
                eUpgrade = equip.info._upgrade[row] || 0;
                eUpgrade_ = this.target.inventory[equip.info.no].level || 0;
                if (eValue_) ev = true;
            }

            eValue = (eValue + (eUpgrade * eUpgrade_));

            let plus = "";
            if (value > 0) plus = "plus";

            let ePlus = "";
            if (eValue > 0) ePlus = "plus";

            if(eValue)
            {
                if (value > eValue) {
                    low = true;
                    comp=1;
                    txt = "{i-upicon|up.png|upicon} " + txt;
                }
                else if(value < eValue)
                {
                    comp=-1;
                    txt = "{i-upicon|down.png|upicon} " + txt;
                }
                else
                    txt = "{i-upicon|same.png|upicon} " + txt;
            }
            

            value = Math.floor(value * 10000) / 100 + "%";
            value_ = Math.floor(value_ * 10000) / 100 + "%";
            eValue = Math.floor(eValue * 10000) / 100 + "%";
            eValue_ = Math.floor(eValue_ * 10000) / 100 + "%";

            //txt += Info.lang(row) + " " + Info.lang(plus) + " : " + value;

            if(comp==1)
                txt += Info.lang(row) + " " + Info.lang(plus) + " : {s-green|" + value + "}";
            else if(comp==-1)
                txt += Info.lang(row) + " " + Info.lang(plus) + " : {s-ered|" + value + "}";
            else
                txt += Info.lang(row) + " " + Info.lang(plus) + " : " + value;

                //console.log(Info.ulGrade(upgrade_),upgrade_);
            if (upgrade)
                txt += " {i-smallIcon|aup.png|aupicon}{s-upgrade"+Info.ulGrade(upgrade_)+"|(+"+Math.floor((upgrade * upgrade_) * 10000) / 100 + "%)}\n";
            else
                txt += "\n";

            //console.log(ev,eValue);
            if (ev)
                //if (low) eTxt += " {s-ered|" + eValue + "}\n";
                eTxt += " {s-grey|" + eValue + "}\n";
            else
                eTxt += " \n";

            if (imp[item.info.type][row]) {
                impstattext += txt;
                eImpstattext += eTxt;
                impstatCnt++;
            } else {
                stattext += txt;
                eStattext += eTxt;
                statCnt++;
            }
        }

        new WG.Sprite("line.png", {
            parent: this.item_info_window.content,
            y: -140
        });

        let impstat = new WG.Text(impstattext, {
            parent: this.item_info_window.content,
            fontFamily: 'NotoSansKR-Regular',
            x: -250,
            y: -115,
            fontSize: 26,
            fill: 0xffffff,
            fontWeight:'bold',
            alpha:0.9,
            align: "left",
            multiStyle: {
                "ered": {
                    fill: 0xd61818
                },
                "green":{
                    fill: 0x00d90a
                },
                "red": {
                    fill: 0xff0000
                },
                "grey": {
                    fill: 0xaaaaaa
                },
                "upicon": {
                    anchor: {
                        y: -0.5
                    }
                },
                "upgrade0":{
                    fill: 0x999999
                },
                "upgrade1":{
                    fill: 0x00a614
                },
                "upgrade2":{
                    fill: 0x0053a3
                },
                "upgrade3":{
                    fill: 0xa65b00
                },
                "upgrade4":{
                    fill: 0xa60000
                },
                "upgrade5":{
                    fill: 0xb800cc
                }
            }
        });
        impstat.anchor.x = 0;
        impstat.anchor.y = 0;

        if (equip) {
            let now = new WG.Text(Info.lang("now_equip"), {
                parent: this.item_info_window.content,
                fontFamily: 'NotoSansKR-Regular',
                x: 250,
                y: -160,
                fontSize: 22 * Info.langScale("now_equip"),
                fill: 0xffffff,
                align: "right"
            });
            now.anchor.x = 1;
            now.anchor.y = 0;
        }


        let eImpstat = new WG.Text(eImpstattext, {
            parent: this.item_info_window.content,
            fontFamily: 'NotoSansKR-Regular',
            x: 250,
            y: -115,
            fontSize: 26,
            fill: 0xffffff,
            align: "right",
            multiStyle: {
                "ered": {
                    fill: 0xd61818
                },
                "green":{
                    fill: 0x00d90a
                },
                "red": {
                    fill: 0xff0000
                },
                "grey": {
                    fill: 0xaaaaaa
                },
                "smallIcon": {
                    scale: 0.8,
                    anchor: {
                        y: -0.1
                    }
                }
            }
        });
        eImpstat.anchor.x = 1;
        eImpstat.anchor.y = 0;

        let line = new WG.Sprite("line.png", {
            parent: this.item_info_window.content,
            y: -90 + (impstat.height)
        });
        line.scale.y = -1;

        if (item.info.explain != "")
            stattext += "\n" + Info.vText(Info.lang(item.info.explain));
        let Stat = new WG.Text(stattext, {
            parent: this.item_info_window.content,
            fontFamily: 'NotoSansKR-Regular',
            x: -250,
            y: -80 + (impstat.height),
            fontSize: 22,
            fill: 0xffffff,
            fontWeight:'bold',
            alpha:0.9,
            align: "left",
            multiStyle: {
                "ered": {
                    fill: 0xd61818
                },
                "green":{
                    fill: 0x00d90a
                },
                "red": {
                    fill: 0xff0000
                },
                "grey": {
                    fill: 0xaaaaaa
                },
                "upicon": {
                    anchor: {
                        y: -0.5
                    }
                },
                "upgrade0":{
                    fill: 0x999999
                },
                "upgrade1":{
                    fill: 0x00a614
                },
                "upgrade2":{
                    fill: 0x0053a3
                },
                "upgrade3":{
                    fill: 0xa65b00
                },
                "upgrade4":{
                    fill: 0xa60000
                },
                "upgrade5":{
                    fill: 0xb800cc
                }
            }
        });
        Stat.anchor.x = 0;
        Stat.anchor.y = 0;
        //console.log(eStattext);
        let eStat = new WG.Text(eStattext, {
            parent: this.item_info_window.content,
            fontFamily: 'NotoSansKR-Regular',
            x: 250,
            y: -80 + (impstat.height),
            fontSize: 22,
            fill: 0xffffff,
            align: "right",
            multiStyle: {
                "ered": {
                    fill: 0xd61818
                },
                "green":{
                    fill: 0x00d90a
                },
                "red": {
                    fill: 0xff0000
                },
                "grey": {
                    fill: 0xaaaaaa
                },
                "smallIcon": {
                    scale: 0.8
                }
            }
        });
        eStat.anchor.x = 1;
        eStat.anchor.y = 0;
        if (type == "data") {
            if (item.info.type == "usable") {
                let use_button = this.createBtn({
                    parent: this.item_info_window.content,
                    x: -190,
                    y: 250,
                    sprite: 'normal_button.png',
                    text: Info.lang("use"),
                    textFill: 0xffffff,
                    callback: () => {
                        if (this.use_item(item.no)) {
                            quit();
                        }

                    }
                });
                if(item.info.sub_type=="hp_posion"||item.info.sub_type=="mp_posion")
                {
                    let quick_button = this.createBtn({
                        parent: this.item_info_window.content,
                        x: -64,
                        y: 250,
                        sprite: 'normal_button.png',
                        text: Info.lang("quick_selection"),
                        fontSize: 22 * Info.langScale("quick_selection"),
                        textFill: 0xffffff,
                        callback: () => {
                            if (this.quick_selection != -1) {
                                this.item_quick[this.quick_selection] = item.no;
                                this.set_quick(this.quick_selection, item.no);
                                this.alert(1,"is_set");
                                soundManager.playSound("set_quick");
                            }
                            quit();
                        }
                    });
                }
                
                

                let sell_text = Info.lang("sell");
                let sell_price_type = "";
                let sell_price = 0;
                for(let row in item.info.price)
                {
                    sell_text += "\n{i-smallIcon|"+row+"_icon.png|itemIcon} "+Math.floor(item.info.price[row]/10);
                    sell_price_type=row;
                    sell_price=Math.floor(item.info.price[row]/10);
                }
                if(sell_price_type=="gem"||sell_price_type=="gold")
                {
                    let sell_button = this.createBtn({
                        parent: this.item_info_window.content,
                        x: 62,
                        y: 250,
                        sprite: 'negative_button.png',
                        callback: () => {
                            this.count_confirm("item",item.no,sell_price_type,sell_price,1,true,()=>{
                                quit();
                            });
                        }
                    });
                    new WG.Text(sell_text, {
                        parent: sell_button,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 0,
                        fontSize: 20 * Info.langScale("sell"),
                        fill: 0xffffff,
                        align: "center",
                        multiStyle: {
                            "smallIcon": {
                                scale: 0.8
                            }
                        }
                    });
                }

            } else {
                let equip_text = Info.lang("equip");
                if (item.equip) equip_text = Info.lang("unequip");
                let equip_button = this.createBtn({
                    parent: this.item_info_window.content,
                    x: -190,
                    y: 250,
                    sprite: 'normal_button.png',
                    text: equip_text,
                    sfx: "equip",
                    textFill: 0xffffff,
                    callback: () => {
                        let err = this.target.set_equip(item.no);
                        quit();
                        this.refresh_inventory(false,true);
                        // }
                    }
                });
                let gage = (this.target.inventory[item.no].level||0) / ((this.target.inventory[item.no].upgrade+1)*10);
                let item_lv = this.target.inventory[item.no].level||0;
                
                let insufficient = Math.pow(item.upgrade + 1, 2) - (item.count - 1);
                let upgrade_button = this.createBtn({
                    parent: this.item_info_window.content,
                    x: -64,
                    y: 250,
                    sprite: 'positive_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        //let gage = (item.count-1)/Math.pow(item.upgrade+1,2);

                        if(!quitting)
                        {
                            if (gage >= 1) {
                                for (let tx = 0; tx < timers.length; tx++) timers[tx].stop();
                                this.upgrade_confirm(item);
                            } else {
                                if (this.target.wealth.gold >= ((item_lv+1)*Math.pow(10,item.grade))) {
                                    for (let tx = 0; tx < timers.length; tx++) timers[tx].stop();
                                    if(!this.target.inventory[item.no].level) this.target.inventory[item.no].level=0;
                                    this.target.inventory[item.no].level += 1;
                                    this.target.get_wealth("gold", -((item_lv+1)*Math.pow(10,item.grade)));
                                    this.refresh_inventory(true,true);
                                    this.item_popup(item_no, "data", "upgrade");
                                } else {
                                    this.alert(1, Info.vText(Info.lang("not_enough_gold",{deny:true})));
                                }
                                //this.alert(1,"not_enough_item");
                            }
                        }
                        
                    }
                });
                if (gage < 1) {
                    let upgradetext = new WG.Text(Info.lang("levelup") + "\n" + (this.target.inventory[item.no].level) + "/" + (this.target.inventory[item.no].upgrade+1)*10, {
                        parent: upgrade_button,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 0,
                        fontSize: 20 * Info.langScale("levelup"),
                        fill: 0xffffff,
                        align: "center"
                    });
                    let price_text = new WG.Text("{i-smallIcon|gold_icon.png|itemIcon} - " + calc.NumberFormat((item_lv+1)*Math.pow(10,item.grade)), {
                        parent: upgrade_button,
                        fontFamily: 'NotoSansKR-Regular',
                        y: -38,
                        fontSize: 20 * Info.langScale("levelup"),
                        fill: 0xffffff,
                        align: "center",
                        multiStyle: {
                            "smallIcon": {
                                scale: 0.8
                            }
                        }
                    });
                } else {
                    let upgradetext = new WG.Text(Info.lang("upgrade"), {
                        parent: upgrade_button,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 0,
                        fontSize: 24 * Info.langScale("upgrade"),
                        fill: 0xffffff,
                        align: "center"
                    });
                    let price_text = new WG.Text("{i-smallIcon|ugem" + item.info.grade + "_icon.png|itemIcon} - " + ((item.upgrade+1)*10)*(item.info._level||1), {
                        parent: upgrade_button,
                        fontFamily: 'NotoSansKR-Regular',
                        y: -38,
                        fontSize: 20 * Info.langScale("growth"),
                        fill: 0xffffff,
                        align: "center",
                        multiStyle: {
                            "smallIcon": {
                                scale: 0.8
                            }
                        }
                    });
                }

                //upgradetext.anchor.x=0.5;
                let decomp_sp = "negative_button.png";
                if(this.target.inventory[item.no].count>=5)
                    decomp_sp = "select_button.png";
                let decomp_value = Math.ceil(item.info._level/2) + ((this.target.inventory[item.no].count-1) * Math.ceil(item.info._level/10)) + Math.ceil(item.upgrade*item.upgrade*item.info._level/2);
                let decomposition_button = this.createBtn({
                    parent: this.item_info_window.content,
                    x: 62,
                    y: 250,
                    sprite: decomp_sp,
                    callback: () => {
                        if(!quitting)
                        {
                            if(decomp_sp=="select_button.png")
                            {
                                this.promotion_item(item.no,true);
                                this.item_popup(item_no, "data", "upgrade");
                            }
                            else
                                this.alert(1,"not_enough_item");
                        }

                    }
                });

                let decomText = new WG.Text(Info.lang("promotion") + "\n" + (this.target.inventory[item.no].count-1) + "/4", {
                    parent: decomposition_button,
                    fontFamily: 'NotoSansKR-Regular',
                    y: 0,
                    fontSize: 20 * Info.langScale("promotion"),
                    fill: 0xffffff,
                    align: "center",
                    multiStyle: {
                        "smallIcon": {
                            scale: 0.8
                        }
                    }
                });


                let upgrade = new WG.Text("+" + item.upgrade, {
                    parent: item_button,
                    fontFamily: 'NotoSansKR-Regular',
                    x: 50,
                    y: 40,
                    stroke: 0x000000,
                    strokeThickness: 3,
                    fontSize: 24,
                    fill: Info.uGrade(item.upgrade),
                    align: "right"
                });
                upgrade.anchor.x = 1;

                let lv_text = new WG.Text(Info.vText(Info.lang("nlv"),{level:level}), {
                    parent: item_button,
                    fontFamily: 'NotoSansKR-Regular',
                    x: 50,
                    y: -40,
                    stroke: 0x000000,
                    strokeThickness: 3,
                    fontSize: 24,
                    fill: Info.lGrade(level),
                    align: "right"
                });
                lv_text.anchor.x = 1;
                // new WG.Sprite("upgrade_slider_back.png", {
                //     parent: this.item_info_window.content,
                //     y: 285,
                //     x: -64
                // });
                // let uSlider = new WG.Sprite("upgrade_slider_fore.png", {
                //     parent: this.item_info_window.content,
                //     y: 285,
                //     x: -124
                // });
                /*let count = new WG.Text((item.count - 1) + "/" + Math.pow(item.upgrade + 1, 2), {
                    parent: this.item_info_window.content,
                    fontFamily: 'NotoSansKR-Regular',
                    x: -64,
                    y: 200,
                    fontSize: 22,
                    fill: 0xaaaaaa,
                    aling: "center"
                });*/
                //let gage = (item.count-1)/Math.pow(item.upgrade+1,2);
                if (gage > 1) gage = 1;
                else if (gage < 0) gage = 0;
                //uSlider.width = 120 * gage;
                //uSlider.anchor.x = 0;
            }


            let close_button = this.createBtn({
                parent: this.item_info_window.content,
                x: 188,
                y: 250,
                sprite: 'normal_button.png',
                text: Info.lang("close"),
                textFill: 0xffffff,
                callback: () => {
                    quit();
                }
            });
        } else if (type == "info") {
            let close_button = this.createBtn({ //버튼2
                parent: this.item_info_window.content,
                x: 0,
                y: 250,
                sprite: 'normal_long_button.png',
                text: Info.lang("close"),
                textFill: 0xffffff,
                callback: () => {
                    quit();
                }
            });
        }



        if (open == "normal") {
            this.item_info_window.scale.y = 1;
            new WG.Action(this.item_info_window, {
                value: "scale",
                to: 1,
                duration: 200,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {

                }
            });
        } else {
            this.item_info_window.scale.x = 1;
            this.item_info_window.scale.y = 1;

            if (levelup) {

                timers.push(actionManager.blink_window(this.item_info_window));
                effectManager.playSprite("magnet_spark", this.item_info_window, 1.5, 0.5)

                timers.push(actionManager.emphasis(Stat));
                timers.push(actionManager.emphasis(impstat));
                timers.push(actionManager.emphasis(item_button));
            }
        }

    }
    static active_skill_quick(skill = null) {
        if (skill) {
            if (this.quick_select_window != null) {
                this.quick_select_window.background.destroy();
                this.quick_select_window.destroy();
                this.quick_select_window = null;
            }

            let cx = (this.UIScreen.width) / 2;
            let cy = (this.UIScreen.height) / 2;

            let background = new WG.Sprite("pattern1.png", {
                parent: this.rootCont,
                isTiling: true,
                width:this.UIScreen.w,
                height:this.UIScreen.h,
                x: cx,
                y: cy,
                alpha:0.2,
                zOrder: -9999
            });
            background.on('pointerdown', (e) => {
                quit();
            }); 

            this.quick_select_window = new WG.Container({ // 위왼 
                parent: this.rootCont,
                x: cx,
                y: cy,
                scale: 0.01,
                alpha: 1,
                zOrder: -9999
            });
            this.quick_select_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

            this.quick_select_window.background = background;

            let quitting = false;
            let quit = ()=>{
                if(this.quick_select_window)
                {
                    if(!quitting)
                    {
                        quitting=true;
                        new WG.Action(this.quick_select_window, {
                            value: "width",
                            to: 0.01,
                            duration:200,
                            delay: 0,
                            easing: WG.Easing.easeInExpo,
                            onComplete: ()=>{
                                this.quick_select_window.background.destroy();
                                this.quick_select_window.destroy();
                                this.quick_select_window=null;
                            }
                        });
                        return 1;
                    }
                    else return 0;
                }
                else return 0;                
            };
            backbutton(quit);

            let slot_set = () => {
                for (let x = 0; x < this.skill_slot_count; x++) {
                    let now_active = null;
                    let number = x + ((slot_sbox.value-1)*this.skill_slot_count);
                    if (this.target.skill[number]) {
                        now_active = Info.active(this.target.skill[number].no,true);

                    }
                    
                    if (now_active) {
                        skill_button[x].icon.texture = 'active_' + now_active.icon + '.png'
                        skill_button[x].icon.width = 84;
                        skill_button[x].icon.height = 84;
                    }
                    else
                    {
                        skill_button[x].icon.texture = 'empty_sprite.png';
                    }


                    
                    //스킬퀵슬롯등록
                    if(this.target.level<Calc.active_slot_level(x))
                    {
                        skill_button[x].lock.visible=true;
                        skill_button[x].lock_text.visible=true;
                    }
                    else
                    {
                        skill_button[x].lock.visible=false;
                        skill_button[x].lock_text.visible=false;
                    }
                }
            };

            new WG.Sprite('confirm_bg.png', {
                parent: this.quick_select_window,
                alpha:0.9
            });

            let skill_button = [];
            for (let x = 0; x < this.skill_slot_count; x++) {
                let now_active = null;
                if (this.target.skill[x]) {
                    now_active = Info.active(this.target.skill[x].no,true);

                }
                skill_button[x] = {};
                skill_button[x].button = this.createBtn({ //스킬 버튼
                    parent: this.quick_select_window,
                    sprite: 'skill_background.png',
                    callback: () => {

                        if(this.target.level>=Calc.active_slot_level(x))
                        {
                            let number = x + ((slot_sbox.value-1)*this.skill_slot_count);
                            if (this.target.set_skill(number, skill.no, skill.level) == "cooltime") {
                                this.alert(1, Info.lang("cannotchangeincooltime"),{deny:true});
                            } else {
                                //this.quick_select_window.background.destroy();
                                //this.quick_select_window.destroy();
                                //this.quick_select_window = null;
                                
                                this.alert(1,"is_set");
                                soundManager.playSound("set_quick");
                                quit();
                                this.refresh_skill();
                                //this.char_skill_set();
                                if(this.target.skill_slot == slot_sbox.value)
                                    this.char_set_skill(this.target,x,skill.no);
                            }
                        }
                        else
                            this.alert(1, Info.lang("not_enough_level"),{deny:true});
                        
                    }
                });
                skill_button[x].icon = new WG.Sprite('empty_sprite.png', {
                    parent: skill_button[x].button,
                });

                skill_button[x].frame = new WG.Sprite('skill_frame.png', {
                    parent: skill_button[x].button
                });

                skill_button[x].lock = new WG.Sprite('lock.png', {
                    parent: skill_button[x].button
                });
                skill_button[x].lock_text = new WG.Text("lv"+Calc.active_slot_level(x), {
                    parent: skill_button[x].button,
                    fontSize: 30,
                    fill: 0xffffff,
                    alpha: 0.8,
                    stroke: 0x000000,
                    strokeThickness: 5
                });

                

            }

            
            skill_button[0].button.x = -130;
            skill_button[0].button.y = -30;
            skill_button[1].button.x = skill_button[0].button.x + 100;
            skill_button[1].button.y = skill_button[0].button.y;
            skill_button[2].button.x = skill_button[0].button.x;
            skill_button[2].button.y = skill_button[0].button.y + 100;
            skill_button[3].button.x = skill_button[0].button.x + 100;
            skill_button[3].button.y = skill_button[0].button.y + 100;

            new WG.Text(Info.lang("quick_selection"), {
                parent: this.quick_select_window,
                fontFamily: 'NotoSansKR-Regular',
                y: -120,
                fontSize: 24 * Info.langScale("quick_selection"),
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3
            });

            this.createBtn({ //오 버튼
                parent: this.quick_select_window,
                x: 100,
                y: 75,
                text: Info.lang("close"),
                fontSize: 22 * Info.langScale("close"),
                sprite: 'normal_button.png',
                textFill: 0xffffff,
                callback: () => {
                    quit();
                }
            });
            
            let slot_sbox = this.createSbox({//세트선택
                parent: this.quick_select_window,
                sprite: "select_button.png",
                fontSize: 24,
                x: 100,
                y: -25,
                scale:1,
                type:"mid",
                stroke:0x000000,
                strokeThickness:3,
                list: ["set1","set2","set3"],
                values: [1,2,3],
                default: this.skill_slot._value
            }, () => {
                slot_set();
            });
            slot_sbox.visible=false;


            
            
            slot_set();


            this.quick_select_window.scale.y = 1;
            new WG.Action(this.quick_select_window, {
                value: "scale",
                to: 1,
                duration: 200,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {

                }
            });
        }
    }
    static usable_quick(item_no) {
        let item = Info.item(item_no);

        if (item.type == "usable") {
            console.log(item);
            if (this.quick_select_window != null) {
                this.quick_select_window.destroy();
                this.quick_select_window = null;
            }

            let cx = (this.UIScreen.width) / 2;
            let cy = (this.UIScreen.height) / 2;

            this.quick_select_window = new WG.Container({ // 위왼 
                parent: this.rootCont,
                x: cx,
                y: cy,
                scale: 0.01,
                alpha: 1,
                zOrder: -9999
            });
            this.quick_select_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해

            new WG.Sprite('confirm_bg.png', {
                parent: this.quick_select_window,
                alpha:0.9
            });

            let item_button = [];
            for (let x = 0; x < 2; x++) {

                item_button[x] = {};
                item_button[x].button = this.createBtn({ //스킬 버튼
                    parent: this.quick_select_window,
                    sprite: 'portrait_0_background.png',
                    callback: () => {
                        if (this.item_quick[x] == item_no) {
                            this.item_quick[x] = 0;
                            this.set_quick(x, 0);
                        } else {
                            this.item_quick[x] = item_no;
                            this.set_quick(x, item_no);
                        }
                        this.quick_select_window.destroy();
                        this.quick_select_window = null;
                    }
                });
                let icon = 'empty_sprite.json';
                if (this.item_quick[x]) {
                    let quick = Info.item(this.item_quick[x]);
                    icon = quick.img;
                }
                item_button[x].icon = new WG.Sprite(icon, {
                    parent: item_button[x].button
                });

            }
            item_button[0].button.x = -100;
            item_button[0].button.y = -30;
            item_button[1].button.x = item_button[0].button.x;
            item_button[1].button.y = item_button[0].button.y + 100;

            this.createBtn({ //오 버튼
                parent: this.quick_select_window,
                x: 100,
                y: 75,
                text: Info.lang("close"),
                fontSize: 22 * Info.langScale("close"),
                sprite: 'normal_button.png',
                textFill: 0xffffff,
                callback: () => {
                    new WG.Action(this.quick_select_window, {
                        value: "width",
                        to: 0.01,
                        duration: 200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: () => {
                            this.quick_select_window.destroy();
                            this.quick_select_window = null;
                        }
                    });
                }
            });
            new WG.Text(Info.lang("quick_selection"), {
                parent: this.quick_select_window,
                fontFamily: 'NotoSansKR-Regular',
                y: -120,
                fontSize: 24 * Info.langScale("quick_selection"),
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3
            });



            this.quick_select_window.scale.y = 1;
            new WG.Action(this.quick_select_window, {
                value: "scale",
                to: 1,
                duration: 200,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: () => {

                }
            });
        }
    }
    static passive_skill_popup(skill = null, type = "data", instantly = false, levelup = false) {
        //skill.info = Info.clone(skill.info);
        let point = skill.info.grade;
        let explain = "";
        if (skill) {
            if (this.passive_window != null) {
                this.passive_window.background.destroy();
                if(!instantly)
                {
                    this.passive_window.destroy();
                    this.passive_window = null;
                }
                else
                {
                    this.passive_window.content.destroy();
                    this.passive_window.content = null;
                }
            }

            let timers = [];

            let cx = (this.UIScreen.width) / 2;
            let cy = (this.UIScreen.height) / 2;

            let background = new WG.Sprite("pattern1.png", {
                parent: this.rootCont,
                isTiling: true,
                width:this.UIScreen.w,
                height:this.UIScreen.h,
                x: cx,
                y: cy,
                alpha:0.2,
                zOrder: -9990
            });
            background.on('pointerdown', (e) => {
                quit();
            }); 

            if(!instantly){
                this.passive_window = new WG.Container({ //  
                    parent: this.rootCont,
                    x: cx,
                    y: cy,
                    scale: 0.01,
                    alpha: 1,
                    zOrder: -9991
                });
                this.passive_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
            }

            this.passive_window.content = new WG.Container({ //  
                parent: this.passive_window,
                zOrder: -1
            });

            this.passive_window.background = background;

            let quitting = false;
            let quit = (callback=null)=>{
                if(this.passive_window)
                {
                    if(!quitting)
                    {
                        quitting=true;
                        new WG.Action(this.passive_window, {
                            value: "width",
                            to: 0.01,
                            duration: 200,
                            delay: 0,
                            easing: WG.Easing.easeInExpo,
                            onComplete: () => {
                                for (let tx = 0; tx < timers.length; tx++) timers[tx].stop();
                                this.passive_window.background.destroy();
                                this.passive_window.destroy();
                                this.passive_window = null;
                                if(callback) callback();
                            }
                        });
                        return 1;
                    }
                    else return 0;
                }
                else return 0;
            };
            backbutton(quit);

            let mod_y=0;

            if (type == "data") {
                mod_y = -75;
                new WG.Sprite('550300bg.png', {
                    parent: this.passive_window,
                    y:-175,
                    alpha:0.9,
                    zOrder: 0
                });
                new WG.Sprite('550300bg.png', {
                    parent: this.passive_window,
                    y:175,
                    alpha:0.9,
                    zOrder: 0
                });
                
                let stats = {};
                let level_count = 0;
                // for (let row in this.target.skill_list) {
                //     level_count += this.target.skill_list[row].level - 1;
                // }
                // for (let row in this.target.passive) {
                //     level_count += this.target.passive[row].level - 1;
                // }
                // let gold = 1000 + 1000 * level_count;
                if (skill.level >= skill.info.max_level) {
                    let levelupbutton = this.createBtn({ //왼 버튼
                        parent: this.passive_window.content,
                        x: 180,
                        y: 280,
                        sprite: 'positive_button.png',
                        text: Info.lang("max_level"),
                        fontSize: 22 * Info.langScale("max_level"),
                        textFill: 0xffffff,
                        callback: () => {
                            this.alert(1, Info.lang("its_max_level"),{deny:true});
                        }
                    });
                    levelupbutton.tint = 0x999999;
                    levelupbutton.defaultTint = 0x999999;
                } else {
                    new WG.Text(Info.lang("able_point")+" : "+this.target.get_skill_point()+"\n"+Info.vText(Info.lang("npointneed"),{n:point}), {
                        parent: this.passive_window.content,
                        fontFamily: 'NotoSansKR-Regular',
                        x: 235,
                        y: 230,
                        fontSize: 20 * Info.langScale("levelup"),
                        fill: 0xffffff,
                        stroke: 0x000000,
                        strokeThickness: 2,
                        alpha:0.8,
                        align: "right"
                    }).anchor.x=1;

                    let levelupbutton = this.createBtn({ //왼 버튼
                        parent: this.passive_window.content,
                        x: 180,
                        y: 280,
                        sprite: 'positive_button.png',
                        textFill: 0xffffff,
                        callback: () => {
                            if(!quitting)
                            {
                                if(this.target.get_skill_point()>=point)
                                {
                                    soundManager.playSound("skill_63");
                                    skill.level++;

                                    for (let tx = 0; tx < timers.length; tx++) timers[tx].stop();

                                    //this.target.get_wealth("gold", -gold);
                                    this.target.passive_levelup(skill.info.no, 1)
                                    this.refresh_skill();
                                    this.passive_skill_popup(skill, type, true, true);
                                    this.rewrite_UI(["HPMP", "status"]);
    
                                } else
                                    this.alert(1, Info.lang("not_enough_point"),{deny:true});
                                
                            }
                        }
                    });
                    // levelupbutton.text.anchor.x=0.5;
                    // levelupbutton.text.align="center";

                    let leveluptext = new WG.Text(Info.lang("levelup"), {
                        parent: levelupbutton,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 0,
                        fontSize: 20 * Info.langScale("levelup"),
                        fill: 0xffffff,
                        align: "center"
                    });
                    //leveluptext.anchor.x=0.5;

                    for (let row in skill.info.stat) {
                        let pone = '_';
                        if (skill.info.stat[row][0] + (skill.info.stat[row][1] * (skill.level+1)) >= 0) pone += 'positive';
                        else pone += 'negative';
                        switch (row) {
                            case 'absHP':
                            case 'RDamage':
                            case 'defenceRate':
                            case 'sDefenceRate':
                            case 'attackSpeed':
                            case 'PCritical':
                            case 'SCritical':
                            case 'PCriticalRate':
                            case 'SCriticalRate':
                            case 'penetration':
                            case 'recCool':
                            case 'avoidRate':
                                stats[row] = ((skill.info.stat[row][0] + (skill.info.stat[row][1] * (skill.level+1))) * 100).toFixed(2) + "%";
                                break;
                            default:
                                stats[row] = Math.round(skill.info.stat[row][0] + (skill.info.stat[row][1] * (skill.level+1)));
                        }
                        explain += Info.vText(Info.lang("passive_explain" + pone + "_learnt"), {
                            value: stats[row],
                            type: row
                        }) + "\n";
                    }
                    for (let row in skill.info._stat) {
                        let pone = '_';
                        if (skill.info._stat[row][0] + (skill.info._stat[row][1] * (skill.level+1)) >= 0) pone += 'positive';
                        else pone += 'negative';
                        stats["_" + row] = ((skill.info._stat[row][0] + (skill.info._stat[row][1] * (skill.level+1))) * 100).toFixed(2) + "%";
                        explain += Info.vText(Info.lang("passive_explain" + pone + "_learnt_"), {
                            value: stats["_" + row],
                            type: row
                        }) + "\n";
                    }
    
                    let next_explain = new WG.Text(explain, {
                        parent: this.passive_window.content,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 120,
                        x: -250,
                        fontSize: 20,
                        fill: 0xffffff,
                        alpha:0.9,
                        fontWeight:'bold',
                        align: "left",
                        multiStyle: {
                            "yellow": {
                                fill: 0xeaca78
                            },
                            "red": {
                                fill: 0xff0000
                            }
                        }
                    });
                    next_explain.anchor.x=0;
                    next_explain.anchor.y=0;


                    new WG.Text("LV" + (skill.level+1) + ". " + Info.lang(skill.info.name), {
                        parent: this.passive_window.content,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 70,
                        fontSize: 22 * Info.langScale(skill.info.name),
                        fill: 0xffffff,
                        alpha:0.9,
                        fontWeight:'bold'
                    });
                    


                    let next_level = new WG.Text(Info.lang("next_level"), {
                        parent: this.passive_window.content,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 70,
                        x: -250,
                        fontSize: 22 * Info.langScale("next_level"),
                        fill: 0xaaaaaa,
                        alpha:0.9,
                        fontWeight:'bold'
                    });
                    next_level.anchor.x=0;
                }

                

                explain="";

                for (let row in skill.info.stat) {
                    let pone = '_';
                    if (skill.info.stat[row][0] + (skill.info.stat[row][1] * skill.level) >= 0) pone += 'positive';
                    else pone += 'negative';
                    switch (row) {
                        case 'absHP':
                        case 'RDamage':
                        case 'defenceRate':
                        case 'sDefenceRate':
                        case 'attackSpeed':
                        case 'PCritical':
                        case 'SCritical':
                        case 'PCriticalRate':
                        case 'SCriticalRate':
                        case 'penetration':
                        case 'recCool':
                        case 'avoidRate':
                            stats[row] = ((skill.info.stat[row][0] + (skill.info.stat[row][1] * skill.level)) * 100).toFixed(2) + "%";
                            break;
                        default:
                            stats[row] = Math.round(skill.info.stat[row][0] + (skill.info.stat[row][1] * skill.level));
                    }
                    explain += Info.vText(Info.lang("passive_explain" + pone + "_learnt"), {
                        value: stats[row],
                        type: row
                    }) + "\n";
                }
                for (let row in skill.info._stat) {
                    let pone = '_';
                    if (skill.info._stat[row][0] + (skill.info._stat[row][1] * skill.level) >= 0) pone += 'positive';
                    else pone += 'negative';
                    stats["_" + row] = ((skill.info._stat[row][0] + (skill.info._stat[row][1] * skill.level)) * 100).toFixed(2) + "%";
                    explain += Info.vText(Info.lang("passive_explain" + pone + "_learnt_"), {
                        value: stats["_" + row],
                        type: row
                    }) + "\n";
                }

                if(this.target.passive[skill.info.no])
                {
                    if(this.target.passive[skill.info.no].inuse)
                    {
                        this.createBtn({ //해제하기
                            parent: this.passive_window.content,
                            x: 40,
                            y: -70,
                            text: Info.lang("_unequip"),
                            fontSize: 22 * Info.langScale("_unequip"),
                            sprite: 'normal_button.png',
                            textFill: 0xffffff,
                            callback: () => {
                                this.target.passive[skill.info.no].inuse=0;
                                this.passive_equip.refresh();
                                //Data.saveHero(this.target,['passive'],true);
                                this.refresh_skill();
                                this.rewrite_UI(["HPMP", "status"]);
                                quit();
                            }
                        });
                    }
                    else
                    {
                        this.createBtn({ //사용하기
                            parent: this.passive_window.content,
                            x: 40,
                            y: -70,
                            text: Info.lang("register"),
                            fontSize: 22 * Info.langScale("register"),
                            sprite: 'normal_button.png',
                            textFill: 0xffffff,
                            callback: () => {
                                let passive = [];
                                let number = 1;
                                for(let row in this.target.passive)
                                {
                                    if(this.target.passive[row].inuse)
                                    {
                                       passive[this.target.passive[row].inuse]=1;
                                    }
                                }
                                for(let row in passive)
                                {
                                    if(row != number) break;
                                    number++;
                                }
                                if(number>9)
                                {
                                    this.alert(1,"notenoughslot",{deny:true});
                                }
                                else if(Calc.passive_slot_level(number-1) > this.target.level)
                                {
                                    this.alert(1,"notenoughslot",{deny:true});
                                }
                                else
                                {
                                    this.target.passive[skill.info.no].inuse=number;
                                    this.passive_equip.refresh();
                                    //Data.saveHero(this.target,['passive'],true);
                                    soundManager.playSound("set_quick");
                                    this.refresh_skill();
                                    this.rewrite_UI(["HPMP", "status"]);
                                    quit();
                                }
                                
                            }
                        });
                    }
                }

                this.createBtn({ //오 버튼
                    parent: this.passive_window.content,
                    x: 180,
                    y: -70,
                    text: Info.lang("close"),
                    fontSize: 22 * Info.langScale("close"),
                    sprite: 'normal_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        quit();
                    }
                });

                //console.log(stats);
                //explain = Info.vText(Info.lang(skill.info.explain+"_learnt"),stats);
            } else if (type == "info") {
                new WG.Sprite('550600bg.png', {
                    parent: this.passive_window,
                    alpha:0.9,
                    zOrder: 0
                });

                this.createBtn({ //왼 버튼
                    parent: this.passive_window.content,
                    x: 202,
                    y: -180,
                    text: Info.lang("tree_view"),
                    fontSize: 22 * Info.langScale("tree_view"),
                    sprite: 'normal_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        this.click_main_menu("skill","passive","open",()=>{
                            if(this.confirm_window)
                            {
                                this.confirm_window.background.destroy();
                                this.confirm_window.destroy();
                                this.confirm_window=null;
                            }
                            quit(()=>{
                                let tree = Info.skill_tree();
                                let no = null;
                                for(let row in tree)
                                {
                                    if(tree[row].skill_no == skill.info.no)
                                    {
                                        no = row;
                                        break;
                                    }
                                }
                               
                                let c = {
                                    x: (this.UIScreen.w) / 2,
                                    y: (this.UIScreen.h) / 2 + 50
                                };

                                this.st_window.cont.set_pos(c.x-this.st_window.skill[no].button.x,c.y-this.st_window.skill[no].button.y)

                                if(no) actionManager.emphasis_long(this.st_window.skill[no].button);
                            });
                        });
                    }
                });
                if (skill.learnable) {
                    new WG.Text(Info.lang("able_point")+" : "+this.target.get_skill_point()+"\n"+Info.vText(Info.lang("npointneed"),{n:point}), {
                        parent: this.passive_window.content,
                        fontFamily: 'NotoSansKR-Regular',
                        x: 95,
                        y: 200,
                        fontSize: 20 * Info.langScale("levelup"),
                        fill: 0xffffff,
                        stroke: 0x000000,
                        strokeThickness: 2,
                        alpha:0.8,
                        align: "right"
                    }).anchor.x=1;
                    this.createBtn({ //왼 버튼
                        parent: this.passive_window.content,
                        x: 40,
                        y: 250,
                        text: Info.lang("learn"),
                        fontSize: 22 * Info.langScale("learn"),
                        sprite: 'positive_button.png',
                        textFill: 0xffffff,
                        callback: () => {
                            //let skillCnt = Object.keys(this.target.passive).length - 6;
                            if (this.target.get_skill_point() >= point) {
                                // this.target.passive[skill.info.no]={no:skill.info.no,level:1};
                                this.target.learn_passive(skill.info.no);

                                
                                soundManager.playSound("skill_learn");
                                quit();
                                
                                //배우자마자슬롯넣기
                                let passive = [];
                                let number = 1;
                                for(let row in this.target.passive)
                                {
                                    if(this.target.passive[row].inuse)
                                    {
                                       passive[this.target.passive[row].inuse]=1;
                                    }
                                }
                                for(let row in passive)
                                {
                                    if(row != number) break;
                                    number++;
                                }
                                if(number>9)
                                {
                                    this.alert(1,"notenoughslot",{deny:true});
                                }
                                else if(Calc.passive_slot_level(number-1) > this.target.level)
                                {
                                    this.alert(1,"notenoughslot",{deny:true});
                                }
                                else
                                {
                                    this.target.passive[skill.info.no].inuse=number;
                                    this.passive_equip.refresh();
                                    //Data.saveHero(this.target,['passive'],true);
                                    this.rewrite_UI(["HPMP", "status"]);
                                    soundManager.playSound("set_quick");
                                }
                                this.refresh_skill();


                            } else
                                this.alert(1, Info.lang("not_enough_point"),{deny:true});

                        }
                    });
                }
                // for(let x=0;x<20;x+=5)
                // {
                //     let level=x;
                //     if(level==0)level=1;
                //     explain+="{s-yellow|"+level+" "+Info.lang("level")+"}\n";
                //     for(let row in skill.info.formula)
                //     {
                //         let stat = 0;
                //         for(let y=1;y<=level;y++)
                //             stat+=Calc.passive_formula(skill.info.formula[row],skill.info.param,y);
                //         explain+=Info.lang(row)+" + ";
                //         explain+=stat+" ";
                //     }
                //     explain+="\n";
                // }
                for (let row in skill.info.stat) {
                    let pone = '_';
                    if ((skill.info.stat[row][1]) >= 0) pone += 'positive';
                    else pone += 'negative';
                    let plus = "";
                    let dvalue = "";
                    let avalue = 0;
                    let minus = 0;

                    if (skill.info.stat[row][0] > 0) {
                        plus = " + ";
                        dvalue = skill.info.stat[row][0];
                    }
                    else if (skill.info.stat[row][0] < 0) 
                    {
                        plus = " + ";
                        dvalue = Math.abs(skill.info.stat[row][0]);
                        minus=1;
                    }
                    switch (row) {
                        case 'absHP':
                        case 'RDamage':
                        case 'defenceRate':
                        case 'sDefenceRate':
                        case 'attackSpeed':
                        case 'PCritical':
                        case 'SCritical':
                        case 'PCriticalRate':
                        case 'SCriticalRate':
                        case 'penetration':
                        case 'recCool':
                        case 'avoidRate':
                            if (skill.info.stat[row][0] > 0)
                                dvalue = (skill.info.stat[row][0] * 100).toFixed(2) + "%";
                            avalue = (skill.info.stat[row][1] * 100).toFixed(2)+ "%";
                            break;
                        default:
                            avalue = skill.info.stat[row][1];
                    }

                    if(minus) dvalue = "{s-red|"+dvalue+"}";
                    else dvalue = "{s-yellow|"+dvalue+"}";

                    explain += Info.vText(Info.lang("passive_explain" + pone), {
                        dvalue: dvalue,
                        plus: plus,
                        avalue: avalue,
                        type: row
                    }) + "\n";
                }
                for (let row in skill.info._stat) {
                    let pone = '_';
                    if ((skill.info._stat[row][1]) >= 0) pone += 'positive';
                    else pone += 'negative';
                    let plus = "";
                    let dvalue = "";
                    let avalue = 0;

                    if (skill.info._stat[row][0] > 0) {
                        plus = " + ";
                        dvalue = "{s-yellow|"+(skill.info._stat[row][0] * 100).toFixed(2) + "%}";
                    }
                    else if (skill.info._stat[row][0] < 0)
                    {
                        plus = " + ";
                        dvalue = "{s-red|"+Math.abs((skill.info._stat[row][0] * 100)).toFixed(2) + "%}";
                    }

                    avalue = Math.floor(skill.info._stat[row][1] * 10000) / 100 + "%";

                    explain += Info.vText(Info.lang("passive_explain" + pone+"_"), {
                        dvalue: dvalue,
                        plus: plus,
                        avalue: avalue,
                        type: row
                    }) + "\n";
                }
                //explain = Info.vText(Info.lang(skill.info.explain));

                this.createBtn({ //오 버튼
                    parent: this.passive_window.content,
                    x: 180,
                    y: 250,
                    text: Info.lang("close"),
                    fontSize: 22 * Info.langScale("close"),
                    sprite: 'normal_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        quit();
                    }
                });

            }
            

            let name = Info.lang(skill.info.name);
            if (type == "data") {
                let leveltext = skill.level;
                if (skill.level >= skill.info.max_level)
                    leveltext = " MAX";
                name = "LV" + leveltext + ". " + name;
            }

            let name_cont = new WG.Text(name, {
                parent: this.passive_window.content,
                fontFamily: 'NotoSansKR-Regular',
                y: -260 + (mod_y/2),
                fontSize: 22 * Info.langScale(skill.info.name),
                fill: 0xffffff,
                alpha:0.9,
                fontWeight:'bold'
            });

            let icon = new WG.Sprite('passive_' + skill.info.icon + '.png', {
                parent: this.passive_window.content,
                y: -190 + (mod_y/2),
                x: -200
            });
            icon.width = 100;
            icon.height = 100;

            let primary = Info.lang("type") + " : " + Info.lang("passive");
            let primary_text = new WG.Text(primary, {
                parent: this.passive_window.content,
                fontFamily: 'NotoSansKR-Regular',
                y: -240 + (mod_y/2),
                x: 250,
                fontSize: 18,
                fill: 0xffffff,
                alpha:0.9,
                fontWeight:'bold',
                align: "right",
                multiStyle: {
                    "yellow": {
                        fill: 0xeaca78
                    }
                }
            });
            primary_text.anchor.x = 1;
            primary_text.anchor.y = 0;

            this.passive_window.content.explain = new WG.Text(explain, {
                parent: this.passive_window.content,
                fontFamily: 'NotoSansKR-Regular',
                y: -80 + mod_y,
                x: -250,
                fontSize: 20,
                fill: 0xffffff,
                alpha:0.9,
                fontWeight:'bold',
                align: "left",
                wordWrap: true,
                wordWrapWidth: 520,
                multiStyle: {
                    "yellow": {
                        fill: 0xeaca78
                    },
                    "red": {
                        fill: 0xff0000
                    }
                }
            });
            this.passive_window.content.explain.anchor.x = 0;
            this.passive_window.content.explain.anchor.y = 0;




            if (instantly) {
                this.passive_window.scale.y = 1;
                this.passive_window.scale.x = 1;


                if (levelup) {

                    timers.push(actionManager.blink_window(this.passive_window.content));
                    effectManager.playSprite("magnet_spark", this.passive_window.content, 1.5, 0.5)

                    timers.push(actionManager.emphasis(this.passive_window.content.explain));
                    timers.push(actionManager.emphasis(name_cont));
                }
            } else {
                this.passive_window.scale.y = 1;
                new WG.Action(this.passive_window, {
                    value: "scale",
                    to: 1,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {

                    }
                });
            }
        }
    }
    static summon_portrait(cont,opt,level,wil,count){
        //hero이용불가
        let portrait = new WG.Container({ //  
            parent: cont
        });
        let img = new WG.Sprite(opt.img+"_idle.json", {
            parent: portrait,
            scale:2,
            scaleMode: Info.pixel()
        });
        img.x = -img.width/2;
        //console.log(img.width);

        let count_text = new WG.Text("x"+count, {
            parent: portrait,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 18,
            alpha:0.6,
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3,
            fontWeight:'bold'
        });
        count_text.x = -img.width * 0.33;
        count_text.y = img.height/2 - 10;

        let sLevel = Math.floor(Math.floor(wil/2) * level/20);
        if(sLevel<1) sLevel=1;
        for(let row in opt.stat)
        {
            opt.stat[row] = opt.stat[row][0] + opt.stat[row][1]*(sLevel);
        }
        opt.level = level;

        let stat = Info.char_primary_stat(opt);
        let stat_text = new WG.Text(stat, {
            parent: portrait,
            fontFamily: 'NotoSansKR-Regular',
            fontSize: 18,
            alpha:0.6,
            fill: 0xffffff,
            stroke: 0x000000,
            strokeThickness: 3,
            fontWeight:'bold'
        });
        stat_text.anchor.x=0;
        return portrait;
    }
    static print_offering(cont,offering,ox,oy)
    {
        for(let x=0;x<offering.length;x++)
        {
            let port = {};
            if(offering[x].type=="item")
            {
                port = this.item_portrait(cont,offering[x].value,0.7);
                let have = 0;
                if(this.target.inventory[offering[x].value])
                    have = this.target.inventory[offering[x].value].count-1;
                let fill = 0x00ff00;
                if(have<offering[x].cnt)
                    fill = 0xff0000;
                let count = have+"/"+offering[x].cnt;
                new WG.Text(count, {
                    parent: port,
                    fontFamily: 'NotoSansKR-Regular',
                    y:30,
                    fontSize: 22,
                    fill: fill,
                    alpha:0.9,
                    fontWeight:'bold'
                });
            }
            else if(offering[x].type=="passive")
            {
                let obj = this.passive_skill_portrait(cont,offering[x].value);
                port = obj.button;


                let have = 0;
                if(this.target.passive[offering[x].value])
                    have = this.target.passive[offering[x].value].level;
                let fill = 0x00ff00;
                if(have<offering[x].level)
                    fill = 0xff0000;
                let count = have+"/"+offering[x].level;
                new WG.Text(count, {
                    parent: port,
                    fontFamily: 'NotoSansKR-Regular',
                    y:30,
                    fontSize: 22,
                    fill: fill,
                    alpha:0.9,
                    fontWeight:'bold'
                });
            }
            else
            {
                port = this.wealth_portrait(cont,offering[x].type,offering[x].cnt,0.7);
                
            }
            port.x=ox + x*70;
            port.y=oy;
        }
    }

    static active_skill_popup(skill = null, type = "data", instantly = false, pcallback = null, ncallback = null, levelup = false) {
        //console.log(skill);
        if (skill) {
            if (this.active_skill_window != null) {
                this.active_skill_window.background.destroy();
                if(!instantly){
                    this.active_skill_window.destroy();
                    this.active_skill_window = null;
                }
                else
                {
                    this.active_skill_window.content.destroy();
                    this.active_skill_window.content = null;
                }
            }

            let timers = [];

            let cx = (this.UIScreen.width) / 2;
            let cy = (this.UIScreen.height) / 2;

            let background = new WG.Sprite("pattern1.png", {
                parent: this.rootCont,
                isTiling: true,
                width:this.UIScreen.w,
                height:this.UIScreen.h,
                x: cx,
                y: cy,
                alpha:0.2,
                zOrder: -9990
            });
            background.on('pointerdown', (e) => {
                quit();
            }); 

            if(!instantly){
                this.active_skill_window = new WG.Container({ //  
                    parent: this.rootCont,
                    x: cx,
                    y: cy,
                    scale: 0.01,
                    alpha: 1,
                    zOrder: -9991
                });
                this.active_skill_window.on('pointerdown', (e) => {}); //이벤트가 통과하는 것을 막기 위해
            }

            this.active_skill_window.content = new WG.Container({ //  
                parent: this.active_skill_window,
                zOrder: -1
            });

            this.active_skill_window.background = background;

            let quitting = false;
            let quit = ()=>{
                if(this.active_skill_window)
                {
                    if(!quitting)
                    {
                        quitting=true;
                        new WG.Action(this.active_skill_window, {
                            value: "width",
                            to: 0.01,
                            duration:200,
                            delay: 0,
                            easing: WG.Easing.easeInExpo,
                            onComplete: ()=>{
                                this.active_skill_window.background.destroy();
                                this.active_skill_window.destroy();
                                this.active_skill_window=null;
                            }
                        });
                        return 1;
                    }
                    else return 0;
                }
                else return 0;
            };
            backbutton(quit);

            let check_offering = (offering) => {
                let confirm = "true";
                if(offering)
                {
                    for(let x=0;x<offering.length;x++)
                    {
                        if(offering[x].type=="item")
                        {
                            let have = 0;
                            if(this.target.inventory[offering[x].value])
                            have = this.target.inventory[offering[x].value].count-1;
                            if(have<offering[x].cnt)
                                confirm = "not_enough_item";
                        }
                        else if(offering[x].type=="passive")
                        {
                            let have = 0;
                            if(this.target.passive[offering[x].value])
                            have = this.target.passive[offering[x].value].level;
                            if(have<offering[x].level)
                                confirm = "not_enougn_passive";
                        }
                        else
                        {//강화석이필요할때(스킬배울때)
                            if(offering[x].type.length>4)
                            {
                                let type = offering[x].type.substr(0,4);
                                let grade = parseInt(offering[x].type.substr(-1));

                                if(this.target.wealth[type][grade]<offering[x].cnt)
                                    confirm = Info.vText(Info.lang("not_enough_ugem"),{grade:grade});
                            }
                            else
                            {
                                if(this.target.wealth[offering[x].type]<offering[x].cnt)
                                    confirm = "not_enough_gold";
                            }
                            
                        }
                    }
                }
                return confirm;
            }
            let process_offering = (offering) => {
                
                for(let x=0;x<offering.length;x++)
                {
                    if(offering[x].type=="item")
                    {
                        gameManager.player_lose_item(offering[x].value,offering[x].cnt)
                    }
                    else
                    {
                        if(offering[x].type.length>4)
                        {
                            let type = offering[x].type.substr(0,4);
                            let grade = parseInt(offering[x].type.substr(-1));

                            this.target.get_wealth(type,[grade,-offering[x].cnt]);
                        }
                        else
                        {
                            this.target.get_wealth(offering[x].type,-offering[x].cnt);
                        }
                    }
                }
                
            }

            let eVar = {};

            let mod_y=0;

            if (type == "data") {
                mod_y=-175;
                new WG.Sprite('550500bg.png', {
                    parent: this.active_skill_window,
                    y:-225,
                    alpha:0.9,
                    zOrder: 0
                });
                
                new WG.Sprite('550400bg.png', {
                    parent: this.active_skill_window,
                    y:250,
                    alpha:0.9,
                    zOrder: 0
                });

                
    
                let level_count = 0;
                for (let row in this.target.skill_list) {
                    level_count += this.target.skill_list[row].level - 1;
                }
                // for (let row in this.target.passive) {
                //     level_count += this.target.passive[row].level - 1;
                // }
                let gold = 10000 + 10000 * level_count;

                if (skill.level >= skill.info.max_level) {
                    let levelupbutton = this.createBtn({ //왼 버튼
                        parent: this.active_skill_window.content,
                        x: 180,
                        y: 400,
                        sprite: 'positive_button.png',
                        text: Info.lang("max_level"),
                        fontSize: 22 * Info.langScale("max_level"),
                        textFill: 0xffffff,
                        callback: () => {
                            this.alert(1, Info.lang("its_max_level"),{deny:true});
                        }
                    });
                    levelupbutton.tint = 0x999999;
                    levelupbutton.defaultTint = 0x999999;
                } else {

                    for (let row in skill.info.value) {
                        eVar[row] = skill.info.value[row];
                        if (skill.info.level[row]) {
                            let lValue = (skill.info.level[row][0] || 0) * Math.floor((skill.level+1) / skill.info.level[row][1]);
                            if (Math.abs(skill.info.level[row][2]) < Math.abs(lValue))
                                lValue = skill.info.level[row][2];
        
                            eVar[row] += lValue;
        
                            eVar[row] = Math.abs(eVar[row]);
                            if ((-1 < skill.info.level[row][0] && skill.info.level[row][0] < 1 && skill.info.level[row][0] != 0) || Info.isPersentForSkill(row))
                                eVar[row] = Math.round(eVar[row] * 10000) / 100;
                            
                        }
                        if(row=="min_range")
                            eVar[row] = Math.floor((eVar[row]) / 50 * 100) / 100 + "M";
                    }//다음레벨설명을위한..

                    let ncy=250;
                    for (let row in skill.info.condition) {
                        let erow = "condition" + row;
                        for (let v in skill.info.condition[row]) {
                            let value = 0;
                            if (v == "level" || v == "time") {
                                value = skill.info.condition[row][v][0];
                                value += skill.info.condition[row][v][1] * (skill.level);
                                if (v == "time") value /= 1000;
                            } else
                                value = skill.info.condition[row][v];
                            eVar[erow + "_" + v] = value;
                        }
        
                        let con = Info.condition(eVar[erow + "_no"]);
                        eVar[erow + "_name"] = Info.lang(con.name);
                        let added = "";
                        cnt = 0;
                        for (let v in con.tick) {
                            if (cnt++ == 0) added += ((con.term || 1000) / 1000) + Info.lang("persecond") + " ";
                            if (con.tick[v].value > 0)
                                added += Info.lang(con.tick[v].target) + " +" + (parseInt((con.tick[v].value + (con.tick[v]._value * eVar[erow + "_level"])) * 10000) / 100) + "% ";
                            else
                                added += Info.lang(con.tick[v].target) + " " + (parseInt((con.tick[v].value + (con.tick[v]._value * eVar[erow + "_level"])) * 10000) / 100) + "% ";
                        }
                        cnt = 0;
                        for (let v in con.buff) {
                            if (cnt++ == 0) {
                                if (added != "") added += "\n";
                                added += Info.lang("added") + " ";
                            }
                            if (con.buff[v].value > 0)
                                added += Info.lang(con.buff[v].target) + " +" + (parseInt((con.buff[v].value + (con.buff[v].value_ * eVar[erow + "_level"])) * 10000) / 100) + "% ";
                            else
                                added += Info.lang(con.buff[v].target) + " " + (parseInt((con.buff[v].value + (con.buff[v].value_ * eVar[erow + "_level"])) * 10000) / 100) + "% ";
                        }
                        let condition = new WG.Text("{i-smallIcon|condition_icon_" + con.icon + ".png|itemIcon} {s-yellow|LV" + eVar[erow + "_level"] + ".} " + Info.lang(con.name) + " {s-small|" + Info.lang(con.explain) + "}\n{s-small|" + added + "}", {
                            parent: this.active_skill_window.content,
                            fontFamily: 'NotoSansKR-Regular',
                            y: ncy,
                            x: -250,
                            fontSize: 22,
                            fill: 0xffffff,
                            alpha:0.9,
                            fontWeight:'bold',
                            align: "left",
                            wordWrap:true,
                            wordWrapWidth: 520,
                            multiStyle: {
                                "yellow": {
                                    fill: 0xeaca78
                                },
                                "small": {
                                    fontSize: 16
                                },
                                "smallIcon": {
                                    anchor: {
                                        x: 0,
                                        y: -0.5
                                    }
                                }
                            }
                        });
                        condition.anchor.y = 0;
                        condition.anchor.x = 0;
                        ncy+=20;
                    }

                    let next_level = new WG.Text(Info.lang("next_level"), {
                        parent: this.active_skill_window.content,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 85,
                        x:-250,
                        fontSize: 22 * Info.langScale("next_level"),
                        fill: 0xaaaaaa,
                        alpha:0.9,
                        fontWeight:'bold'
                    });
                    next_level.anchor.x=0;

                    new WG.Text("LV"+(skill.level+1)+". "+Info.lang(skill.info.name), {
                        parent: this.active_skill_window.content,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 85,
                        fontSize: 22 * Info.langScale(skill.info.name),
                        fill: 0xffffff,
                        alpha:0.9,
                        fontWeight:'bold'
                    });

                    let next_explain = new WG.Text(Info.vText(Info.lang(skill.info.explain), eVar), {
                        parent: this.active_skill_window.content,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 160,
                        fontSize: 22 * Info.langScale(skill.info.explain),
                        fill: 0xffffff,
                        alpha:0.9,
                        fontWeight:'bold',
                        align: "left",
                        multiStyle: {
                            "yellow": {
                                fill: 0xeaca78
                            }
                        }
                    });
                    //console.log(eVar);

                    if(skill.info.value.summon)
                    {
                        //for(let x=0;x<eVar.summon_count;x++)
                        //{
                            let x=0;
                            //console.log(eVar);
                            let mon_info = Info.clone(Info.summon(eVar.summon));
                            let char_port = this.summon_portrait(this.active_skill_window.content,mon_info,skill.level+1,this.target.get_variable(eVar.summon_base),eVar.summon_count)
                            char_port.y = 260;
                            //char_port.x = x*150 - (eVar.summon_count-1)*75;
                        //}
                    }
                    

                    let levelupbutton = this.createBtn({ //왼 버튼
                        parent: this.active_skill_window.content,
                        x: 180,
                        y: 400,
                        sprite: 'positive_button.png',
                        textFill: 0xffffff,
                        callback: () => {
                            if(!quitting)
                            {
                                if(skill.info.offering.level[skill.level+1]) gold=0;
                                if (this.target.wealth.gold < gold) {
                                    this.alert(1, Info.lang("not_enough_gold"),{deny:true});
                                } else {

                                    let confirm = check_offering(skill.info.offering.level[skill.level+1]);
                                    
                                    if(confirm == "true")
                                    {
                                        soundManager.playSound("skill_63");
                                        if(skill.info.offering.level[skill.level+1])
                                        {
                                            process_offering(skill.info.offering.level[skill.level+1]);
                                        }


                                        for (let tx = 0; tx < timers.length; tx++) timers[tx].stop();

                                        skill.level++;

                                        this.target.prog_quest("skill_levelup");
                                        //this.target.wealth.gold-=gold;
                                        this.target.get_wealth("gold", -gold);
                                        this.target.skill_levelup(skill.info.no);

                                        //this.target.skill_list[skill.info.no].level++;
                                        this.refresh_skill();

                                        this.active_skill_popup(skill, type, true, null, null, true);
                                    }
                                    else
                                    {
                                        this.alert(1,confirm,{deny:true});
                                    }
                                }
                            }
                        }
                    });
                    // levelupbutton.text.anchor.x=0.5;
                    // levelupbutton.text.align="center";

                    
                    //leveluptext.anchor.x=0.5;
                    let lText = Info.lang("levelup");
//this.print_offering(this.active_skill_window.content,skill.info.offering.learn,-230,250);
                    //console.log(skill.level);
                    if(skill.info.offering.level[skill.level+1])
                    {
                        let offering_for_levelup = new WG.Text(Info.lang("offering_for_levelup"), {
                            parent: this.active_skill_window.content,
                            fontFamily: 'NotoSansKR-Regular',
                            x:-260,
                            y:340,
                            fontSize: 20 * Info.langScale("offering_for_levelup"),
                            fill: 0xffffff,
                            alpha:0.8,
                            fontWeight:'bold'
                        });
                        offering_for_levelup.anchor.x=0;
                        this.print_offering(this.active_skill_window.content,skill.info.offering.level[skill.level+1],-230,390);
                    }
                    else lText += "\n{i-smallIcon|gold_icon.png|itemIcon} - " + gold;

                    let leveluptext = new WG.Text(lText, {
                        parent: levelupbutton,
                        fontFamily: 'NotoSansKR-Regular',
                        y: 0,
                        fontSize: 20 * Info.langScale("levelup"),
                        fill: 0xffffff,
                        align: "center"
                    });
                }

                this.createBtn({ //왼 버튼
                    parent: this.active_skill_window.content,
                    x: 30,
                    y: -20,
                    text: Info.lang("quick_selection"),
                    fontSize: 22 * Info.langScale("quick_selection"),
                    sprite: 'normal_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        this.active_skill_quick(skill);
                    }
                });

                this.createBtn({ //오 버튼
                    parent: this.active_skill_window.content,
                    x: 180,
                    y: -20,
                    text: Info.lang("close"),
                    fontSize: 22 * Info.langScale("close"),
                    sprite: 'normal_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        quit();
                    }
                });
            } else if (type == "info") {
                new WG.Sprite('550600bg.png', {
                    parent: this.active_skill_window,
                    alpha:0.9,
                    zOrder: 0
                });
                if (skill.learnable) {
                    //제물 보여주기
                    if(skill.info.offering.learn.length>0){
                        let offering_for_learn = new WG.Text(Info.lang("offering_for_learn"), {
                            parent: this.active_skill_window.content,
                            fontFamily: 'NotoSansKR-Regular',
                            x:-260,
                            y:200,
                            fontSize: 20 * Info.langScale("offering_for_learn"),
                            fill: 0xffffff,
                            alpha:0.8,
                            fontWeight:'bold'
                        });
                        offering_for_learn.anchor.x=0;
                    }
                    this.print_offering(this.active_skill_window.content,skill.info.offering.learn,-230,250);

                    this.createBtn({ //왼 버튼
                        parent: this.active_skill_window.content,
                        x: 80,
                        y: 250,
                        text: Info.lang("learn"),
                        fontSize: 22 * Info.langScale("learn"),
                        sprite: 'positive_button.png',
                        textFill: 0xffffff,
                        callback: () => {

                                let learn = ()=>{
                                    let confirm = check_offering(skill.info.offering.learn);

                                    if(confirm=="true")
                                    {
                                        process_offering(skill.info.offering.learn);
                                        

                                        this.target.learn_skill(skill.info.no, 1);
                                        for (let x = 0; x < this.target.skill.length; x++) {
                                            if (this.target.skill[x] == null) {
                                                if(Calc.active_slot_level(x)<=this.target.level)
                                                    this.target.set_skill(x, skill.info.no, 1);
                                                break;
                                            }
                                        }
                                        this.refresh_skill();
                                        soundManager.playSound("skill_learn");
                                        quit();
                                        // this.skill_reset_button_text.text = Info.lang("reset")+"\n{i-smallicon|gem_icon.png|icon} - "+((skillCnt+1)*100);
                                    }
                                    else
                                    {
                                        this.alert(1,confirm,{deny:true});
                                    }
                                    
                                }

                                if(!skill.info.weapon['all'])
                                {
                                    let item = Info.item(this.target.equip.weapon);
                                    if(!skill.info.weapon[item.category])
                                    {
                                        item = Info.item(this.target.equip.auxiliary)
                                        if(!skill.info.weapon[item.category])
                                            this.confirm(2, "reallywantolearn", Info.lang("learn"), learn, null,22 * Info.langScale("learn"));
                                        else
                                            learn();
                                    }
                                    else
                                        learn();
                                }
                                else
                                {
                                    learn();
                                }
                                

                        }
                    });
                }

                this.createBtn({ //오 버튼
                    parent: this.active_skill_window.content,
                    x: 200,
                    y: 250,
                    text: Info.lang("close"),
                    fontSize: 22 * Info.langScale("close"),
                    sprite: 'normal_button.png',
                    textFill: 0xffffff,
                    callback: () => {
                        quit();
                    }
                });
            }



            let name = Info.lang(skill.info.name);
            if (type == "data") {
                let leveltext = skill.level;
                if (skill.level >= skill.info.max_level)
                    leveltext = " MAX";
                name = "LV" + leveltext + ". " + name;
            }
            let name_cont = new WG.Text(name, {
                parent: this.active_skill_window.content,
                fontFamily: 'NotoSansKR-Regular',
                y: -260 + mod_y,
                fontSize: 22 * Info.langScale(skill.info.name),
                fill: 0xffffff,
                alpha:0.9,
                fontWeight:'bold'
            });

            let icon = new WG.Sprite('active_' + skill.info.icon + '.png', {
                parent: this.active_skill_window.content,
                y: -190 + mod_y,
                x: -200
            });
            let frame = new WG.Sprite('skill_frame.png', {
                parent: this.active_skill_window.content,
                y: -190 + mod_y,
                x: -200
            });
            let cIcon = new WG.Sprite('skill_' + Math.floor(skill.info.no / 100) + '00.png', {
                parent: this.active_skill_window.content,
                y: -140 + mod_y,
                x: -150
            });
            frame.width = 100;
            frame.height = 100;
            cIcon.width = 48;
            cIcon.height = 48;
            icon.width = 100;
            icon.height = 100;

            
            for (let row in skill.info.value) {
                eVar[row] = skill.info.value[row];
                if (skill.info.level[row]) {
                    let lValue = (skill.info.level[row][0] || 0) * Math.floor(skill.level / skill.info.level[row][1]);
                    if (Math.abs(skill.info.level[row][2]) < Math.abs(lValue))
                        lValue = skill.info.level[row][2];

                    //console.log(row,eVar[row],lValue);
                    eVar[row] += lValue;

                    eVar[row] = Math.abs(eVar[row]);
                        
                    switch(row)
                    {
                        case 'PDamage':
                        case 'SDamage':
                        case 'target_HP_Damage':
                        case 'alter':
                            eVar[row] = Math.round(eVar[row] * 10000) / 100;
                        break;
                        default:
                    }
                }
                if(row=="min_range")
                    eVar[row] = Math.floor((eVar[row]) / 50 * 100) / 100 + "M";
            }
            //console.log(eVar.summon);

            //스킬 정보 작성
            let primary = Info.lang("availweapon") + " :";
            let cnt = 0;
            for (let row in skill.info.weapon) {
                if (cnt++ >= 1) primary += ",";
                if (row != "all")
                    primary += " {s-yellow|" + Info.lang(row) + "}";
                else
                    primary += " " + Info.lang(row);
            }
            let range = (Math.floor(skill.info.range / 50 * 100) / 100) + "M";
            if (skill.info.special.range) range = Info.lang("weapon");
            if (skill.info.projectile) {
                if (skill.info.projectile.type == "torpedo")
                    range = "-";
            }
            primary += "\n" + Info.lang("_" + skill.info.damage_type);
            primary += "\n" + Info.lang("range") + " : " + range;
            primary += "\n" + Info.lang("usedmp") + " : " + eVar["usedmp"];
            primary += "\n" + Info.lang("cooltime") + " : " + (eVar["cooltime"] / 1000) + "s";
            if (eVar["casting"])
                primary += "\n" + Info.lang("casting") + " : " + (eVar["casting"] / 1000) + "s";
            let primary_text = new WG.Text(primary, {
                parent: this.active_skill_window.content,
                fontFamily: 'NotoSansKR-Regular',
                y: -240 + mod_y,
                x: 250,
                fontSize: 18,
                fill: 0xffffff,
                alpha:0.9,
                fontWeight:'bold',
                align: "right",
                multiStyle: {
                    "yellow": {
                        fill: 0xeaca78
                    }
                }
            });
            primary_text.anchor.x = 1;
            primary_text.anchor.y = 0;

            let ey = 40;

            this.active_skill_window.content.condition = [];
            for (let row in skill.info.condition) {
                let erow = "condition" + row;
                for (let v in skill.info.condition[row]) {
                    let value = 0;
                    if (v == "level" || v == "time") {
                        value = skill.info.condition[row][v][0];
                        value += skill.info.condition[row][v][1] * (skill.level - 1);
                        if (v == "time") value /= 1000;
                    } else
                        value = skill.info.condition[row][v];
                    eVar[erow + "_" + v] = value;
                }

                let con = Info.condition(eVar[erow + "_no"]);
                eVar[erow + "_name"] = Info.lang(con.name);
                let added = "";
                cnt = 0;
                for (let v in con.tick) {
                    if (cnt++ == 0) added += ((con.term || 1000) / 1000) + Info.lang("persecond") + " ";

                    if (con.tick[v].value > 0)
                        added += Info.lang(con.tick[v].target) + " +" + (parseInt((con.tick[v].value + (con.tick[v]._value * eVar[erow + "_level"])) * 10000) / 100) + "% ";
                    else
                        added += Info.lang(con.tick[v].target) + " " + (parseInt((con.tick[v].value + (con.tick[v]._value * eVar[erow + "_level"])) * 10000) / 100) + "% ";
                }
                cnt = 0;
                for (let v in con.buff) {
                    if (cnt++ == 0) {
                        if (added != "") added += "\n";
                        added += Info.lang("added") + " ";
                    }
                    if (con.buff[v].value > 0)
                        added += Info.lang(con.buff[v].target) + " +" + (parseInt((con.buff[v].value + (con.buff[v].value_ * eVar[erow + "_level"])) * 10000) / 100) + "% ";
                    else
                        added += Info.lang(con.buff[v].target) + " " + (parseInt((con.buff[v].value + (con.buff[v].value_ * eVar[erow + "_level"])) * 10000) / 100) + "% ";
                }

                this.active_skill_window.content.condition[row] = new WG.Text("{i-smallIcon|condition_icon_" + con.icon + ".png|itemIcon} {s-yellow|LV" + eVar[erow + "_level"] + ".} " + Info.lang(con.name) + " {s-small|" + Info.lang(con.explain) + "}\n{s-small|" + added + "}", {
                    parent: this.active_skill_window.content,
                    fontFamily: 'NotoSansKR-Regular',
                    y: ey + mod_y,
                    x: -250,
                    fontSize: 22,
                    fill: 0xffffff,
                    alpha:0.9,
                    fontWeight:'bold',
                    align: "left",
                    wordWrap:true,
                    wordWrapWidth: 520,
                    multiStyle: {
                        "yellow": {
                            fill: 0xeaca78
                        },
                        "small": {
                            fontSize: 16
                        },
                        "smallIcon": {
                            anchor: {
                                x: 0,
                                y: -0.5
                            }
                        }
                    }
                });
                this.active_skill_window.content.condition[row].anchor.y = 0;
                this.active_skill_window.content.condition[row].anchor.x = 0;
            }

            //console.log(eVar);
            this.active_skill_window.content.explain = new WG.Text(Info.vText(Info.lang(skill.info.explain), eVar), {
                parent: this.active_skill_window.content,
                fontFamily: 'NotoSansKR-Regular',
                y: -70 + mod_y,
                fontSize: 22 * Info.langScale(skill.info.explain),
                fill: 0xffffff,
                alpha:0.9,
                fontWeight:'bold',
                align: "left",
                multiStyle: {
                    "yellow": {
                        fill: 0xeaca78
                    }
                }
            });
            //this.active_skill_window.content.explain.anchor.x = 0;
            this.active_skill_window.content.explain.anchor.y = 0;

            if(skill.info.value.summon)
            {
                //for(let x=0;x<eVar.summon_count;x++)
                //{
                    let x=0;
                    let mon_info = Info.clone(Info.summon(eVar.summon));
                    let char_port = this.summon_portrait(this.active_skill_window.content,mon_info,skill.level,this.target.get_variable("int"),eVar.summon_count)
                    char_port.y = -70 + mod_y+120;
                    //char_port.x = x*150 - (eVar.summon_count-1)*75;
                //}
            }



            if (instantly) {
                this.active_skill_window.scale.y = 1;
                this.active_skill_window.scale.x = 1;


                if (levelup) {

                    timers.push(actionManager.blink_window(this.active_skill_window.content));
                    effectManager.playSprite("magnet_spark", this.active_skill_window.content, 1.5, 0.5)

                    timers.push(actionManager.action_vText(this.active_skill_window.content.explain, Info.lang(skill.info.explain), eVar));
                    timers.push(actionManager.emphasis(name_cont));
                }

            } else {
                this.active_skill_window.scale.y = 1;
                new WG.Action(this.active_skill_window, {
                    value: "scale",
                    to: 1,
                    duration: 200,
                    delay: 0,
                    easing: WG.Easing.easeOutExpo,
                    onComplete: () => {

                    }
                });
            }

        }
    }

}
export default GameUI;