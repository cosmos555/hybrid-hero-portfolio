'use strict';
import UI from './UI';
import network from './network';
import Hero from './hero';
import Info from './info';
import Data from './data';
import actionManager from './actionManager';
import soundManager from './soundManager';

class mainUI extends UI {
    static init(rootCont, type) {
        this.super_init(rootCont)

        let bg_scale = 1;
        if(this.UIScreen.heightExt!=0) bg_scale = this.UIScreen.h/1280;
        else bg_scale = this.UIScreen.w/720;

        this.ban_window = null;
        this.ban_time = null;
        this.ban_min = null;
        
        this.scale=bg_scale;
        this.title_bg = new WG.Sprite('title_bg.png', {
            parent: this.rootCont,
            scale:bg_scale,
            x:0-this.UIScreen.widthExt/2,
            y:0-this.UIScreen.heightExt/2
        });
        this.title_bg.anchor.x=0;
        this.title_bg.anchor.y=0;

        this.title_obj1 = new WG.Sprite('title_obj1.png', {
            parent: this.rootCont,
            scale:bg_scale,
            x:this.UIScreen.width*0.5,
            y:this.UIScreen.h-(1065*bg_scale)-this.UIScreen.heightExt/2
        });
        this.title_obj1.anchor.y=0;

        this.title_obj2 = new WG.Sprite('title_obj2.png', {
            parent: this.rootCont,
            scale:bg_scale,
            x:this.UIScreen.width*0.5,
            y:this.UIScreen.h-(311*bg_scale)-this.UIScreen.heightExt/2
        });
        this.title_obj2.anchor.y=0;

        this.title_bg_cover = new WG.Sprite('title_bg_cover.png', {
            parent: this.rootCont,
            scale:bg_scale,
            x:0-this.UIScreen.widthExt/2,
            y:0-this.UIScreen.heightExt/2
        });
        this.title_bg_cover.anchor.x=0;
        this.title_bg_cover.anchor.y=0;

        this.title = new WG.Sprite('title_ko.png', {
            parent: this.rootCont,
            scale:1,
            x:this.UIScreen.width*0.5,
            y:this.UIScreen.h*0.15-this.UIScreen.heightExt/2
        });

        this.copyright = new WG.Text(Info.lang("copyright"), {
            parent: this.rootCont,
            fontFamily : 'NotoSansKR-Regular',
            fill:0xffffff,
            x:this.UIScreen.width*0.5,
            y:this.UIScreen.h-30-this.UIScreen.heightExt/2,
            fontSize: 14*Info.langScale("copyright"),
            alpha:0.6
        });

        let version = new WG.Text("V."+Info.client().version, {
            parent: this.rootCont,
            fontFamily : 'NotoSansKR-Regular',
            fill:0xffffff,
            x:this.UIScreen.width*0.5,
            y:this.UIScreen.h-60-this.UIScreen.heightExt/2,
            fontSize: 14*Info.langScale("copyright"),
            alpha:0.6
        });

        if(WG.isAndroid){
            WG.Native._native._send('Utility','getVersionName').then((data)=>{
                Info.native_version_code = data;
                version.text += " ("+data+")";
            });
            WG.Native._native._send('Utility','getPackageName').then((data)=>{
                Info.package_name = data;
            });
        }
        

        //체험판온리
        if(window.demo)
        {
            this.demo_text = new WG.Text(Info.lang("demo_text1"), {
                parent: this.rootCont,
                fontFamily: 'NotoSansKR-Regular',
                x:this.UIScreen.width*0.5,
                y:this.UIScreen.h-90-this.UIScreen.heightExt/2,
                //fill: 0xebe394,
                fontSize: 16*Info.langScale("demo_text1"),
                fontWeight: 'bold',
                fill: 0xff0000
            });
        }

        this.mannequin = [];

        this.type = type;

        this.createTitle();

        this.createMakehero();

        this.UIPositionSet();

        

        this.game_server_idx = null;


        this.title_bg_moving();
        this.title_moving();

        soundManager.playBGM("title");

        

        //lpw가 있다면 자동 로그인
        let lpw = localStorage.getItem('hybridHero_lpw');
        if(lpw)
        {
            console.log("lpw")
            network.login_type = "lpw";
            this.network_load(true,"conn_sls");
            network.connect_sls();
        }
        else{
            // if(window.uid){//uid가 있을 경우도 물어볼 필요 없지
                
            //     console.log(window.uid);
            //     this.confirm(3,"terms2","agree",() => {
            //         this.network_load(true,"conn_sls");
            //         network.login_type = "google";
            //         network.connect_sls();
            //     },null,22,false,"terms1");

            // }
        }




        // let bg = new WG.Sprite('pattern1.png', {
        //     parent: this.rootCont,
        //     isTiling:true,
        //     width:this.UIScreen.width*2,
        //     height:this.UIScreen.height*2,
        //     x: this.UIScreen.width / 2,
        //     y: this.UIScreen.height * 0.5,
        //     alpha:0.6,
        //     zOrder:-99999
        // });
        // bg.on('pointerdown', (e) => {}); 
        // new WG.Text(Info.lang("notice_1"), {
        //     parent: this.rootCont,
        //     fontFamily : 'NotoSansKR-Regular',
        //     x: this.UIScreen.width / 2,
        //     y: this.UIScreen.height * 0.4,
        //     fill:0xffffff,
        //     fontSize: 24,
        //     fontWeight:'bold',
        //     stroke: 0x000000,
        //     strokeThickness: 3,
        //     alpha:1,
        //     zOrder:-99999
        // }).anchor.y=1;
        // this.createBtn({
        //     parent: this.rootCont,
        //     x: this.UIScreen.width / 2,
        //     y: this.UIScreen.height * 0.5,
        //     zOrder:-99999,
        //     textFill:0xffffff,
        //     text:Info.lang("quit"),
        //     sprite: 'positive_long_button.png',
        //     callback: () => {
        //         WG.Native.exitApp();
        //     }
        // });
    }
    static title_bg_moving()
    {
        let mx = -40;
        if(this.UIScreen.w - this.title_bg.width > mx) mx = this.UIScreen.w - this.title_bg.width;
        new WG.Action(this.title_obj1, {
            value: "scale",
            to: this.scale+0.05,
            duration: 20000,
            delay: 0,
            easing: WG.Easing.easeOutSine,
            onComplete: ()=>{
                
                
            }
        });
        new WG.Action(this.title_bg, {
            value: "x",
            to: mx-this.UIScreen.widthExt/2,
            duration: 20000,
            delay: 0,
            easing: WG.Easing.easeOutSine,
            onComplete: ()=>{
                new WG.Action(this.title_obj1, {
                    value: "scale",
                    to: this.scale,
                    duration: 20000,
                    delay: 0,
                    easing: WG.Easing.easeOutSine,
                    onComplete: ()=>{
                        
                    }
                });
                new WG.Action(this.title_bg, {
                    value: "x",
                    to: 0-this.UIScreen.widthExt/2,
                    duration: 20000,
                    delay: 0,
                    easing: WG.Easing.easeOutSine,
                    onComplete: ()=>{
                        this.title_bg_moving();
                        
                    }
                });
            }
        });
        
    }

    static title_moving()
    {
        new WG.Action(this.title, {
            value: "y",
            to: this.UIScreen.h*0.15+20-this.UIScreen.heightExt/2,
            duration: 18000,
            delay: 0,
            easing: WG.Easing.easeOutBack,
            onComplete: ()=>{
                new WG.Action(this.title, {
                    value: "y",
                    to: this.UIScreen.h*0.15-this.UIScreen.heightExt/2,
                    duration: 18000,
                    delay: 0,
                    easing: WG.Easing.easeOutBack,
                    onComplete: ()=>{
                        this.title_moving();
                        
                    }
                });
            }
        });
        
    }

    static update() {
        let now = new Date().realTime();
        this.heroView.update();

        for(let x=0;x<this.mannequin.length;x++)
        {
            if(this.mannequin[x].destroy)
                this.mannequin.splice(x--, 1)[0]
            else
                this.mannequin[x].update();
        }

        //밴창이 있는 경우
        if(this.ban_window)
        {
            if(now - this.ban_time > 1000)
            {
                this.ban_min -= 1000;
                if(this.ban_min<=0) location.reload();
                this.ban_window.message.text = Info.vText(Info.lang("you_banned"),{min:(this.ban_min/60000).toFixed(2)})
                this.ban_time = now;
            }
            
        }
    }
    static destroy_mannequins()
    {
        for(let x=0;x<this.mannequin.length;x++)
        {
            this.mannequin[x].onDestroy();
        }
    }
    static select_game_server(idx)
    {
        this.game_server_idx = idx;
        this.server_button.text.text = Info.lang(network.game_server_list[idx].name);

        let list = network.game_server_list;
        if(!list[idx].ccu) list[idx].ccu=0;
        if(!list[idx].user) list[idx].user=0;
        let st_text = ['good','normal','busy','saturation'];
        let st_color = [0x60baff,0xffffff,0xffe360,0xff6060];
        let st = this.get_st(list[idx].user,list[idx].ccu);


        this.selected_server_status.text = Info.lang(st_text[st]);
        this.selected_server_status.fill = st_color[st];
    }
    static createTitle() {
        this.titleCont = new WG.Container({ // 아오 
            parent: this.rootCont,
            x: 0,
            y: 0
        });


        

        // this.guest_button = this.createBtn({
        //     parent: this.titleCont,
        //     x: this.UIScreen.width / 2,
        //     y: this.UIScreen.height * 0.75+70,
        //     sprite: 'normal_long_button.png',
        //     callback: () => {
        //         this.confirm(3,"terms2","agree",() => {
        //             this.network_load(true,"conn_sls");
        //             network.login_type = "guest";
        //             network.connect_sls();
        //         },null,22,false,"terms1");
        //     }
        // });
        // let guest_text = new WG.Text(Info.lang("guest_login"), {
        //     parent: this.guest_button,
        //     fontFamily : 'NotoSansKR-Regular',
        //     fill:0xffffff,
        //     fontSize: 24*Info.langScale("guest_login"),
        //     fontWeight:'bold',
        //     stroke: 0x000000,
        //     strokeThickness: 3,
        //     alpha:0.8
        // });

        this.login_button = this.createBtn({
            parent: this.titleCont,
            x: this.UIScreen.width / 2,
            y: this.UIScreen.height * 0.75,
            sprite: 'positive_long_button.png',
            callback: () => {
                this.confirm(3,"terms2","agree",() => {
                    this.network_load(true,"conn_sls");
                    network.login_type = "google";
                    network.connect_sls();
                },null,22,false,"terms1");
            }
        });
        let login_text = new WG.Text(Info.lang("google_login"), {
            parent: this.login_button,
            fontFamily : 'NotoSansKR-Regular',
            fill:0xffffff,
            fontSize: 24*Info.langScale("google_login"),
            fontWeight:'bold',
            stroke: 0x000000,
            strokeThickness: 3,
            alpha:0.8
        });

        this.gamestart_button = this.createBtn({
            parent: this.titleCont,
            x: this.UIScreen.width / 2,
            y: this.UIScreen.height * 0.75-80,
            text: Info.lang("game_start"),
            textFill: 0xffffff,
            fontWeight:'bold',
            sprite: 'positive_long_button.png',
            callback: () => {
                if(this.game_server_idx!=null)
                    network.set_game_server(this.game_server_idx);
                else
                    mainUI.alert(1,"youshouldselectserver");
                
            }
        });
        this.selected_server = new WG.Text(Info.lang("selected_server"), {
            parent: this.titleCont,
            fontFamily : 'NotoSansKR-Regular',
            x: this.UIScreen.width / 2 - 180,
            y: this.UIScreen.height * 0.75-20,
            fill:0xffffff,
            fontSize: 24*Info.langScale("selected_server"),
            fontWeight:'bold',
            stroke: 0x000000,
            strokeThickness: 3,
            alpha:0.8
        });
        this.selected_server.anchor.x=0;
        this.server_button = this.createBtn({
            parent: this.titleCont,
            x: this.UIScreen.width / 2,
            y: this.UIScreen.height * 0.75+20,
            text: Info.lang("server_select"),
            fontWeight:'bold',
            textFill: 0xffffff,
            sprite: 'normal_long_button.png',
            callback: () => {
                this.titleCont.visible=false;
                this.selectServerCont.visible=true;
            }
        });

        this.selected_server_status = new WG.Text(Info.lang("selected_server"), {
            parent: this.server_button,
            fontFamily : 'NotoSansKR-Regular',
            x: 178,
            y: 25,
            fill:0xffffff,
            fontSize: 22,
            fontWeight:'bold',
            stroke: 0x000000,
            strokeThickness: 3,
            alpha:0.8
        });
        this.selected_server_status.anchor.y=1;
        this.selected_server_status.anchor.x=1;

        this.gamestart_button.visible=false;
        this.selected_server.visible=false;
        this.server_button.visible=false;

    }
    static createSelectHero(list)
    {
        this.destroy_mannequins();

        //console.log(list.length);
        //console.log(Data.user);
        
        let hero_select = (idx)=>{
            this.network_load(true,"load_hero");
            this.destroy_mannequins();
            
            network.selectHero(list[idx].hero_no,()=>{
                Data.setHero(list[idx]);
                network.sls.close();
                WG.Scene.change("Game");
            });
        }

        if(list.length==1)
        {   //캐릭터가 하나고
            if(Data.user.hero_cnt==Data.user.hero_max)
            {   //캐릭터를 생성할 수 없는 상태라면
                hero_select(0); //바로ㄱ
                return;
            }
        }


        if(this.selectHeroCont)
        {
            this.selectHeroCont.destroy();
            this.selectHeroCont=null;
        }
        this.selectHeroCont = new WG.Container({ // 아오 
            parent: this.rootCont,
            x: this.UIScreen.width / 2,
            y: 0
        });
        let cnt=1;
        let server_heros = JSON.parse(Data.user.hero_data);
        for(let row in server_heros)
        {
            if(row!=network.game_server.server_no)
            {
                for(let x=0;x<server_heros[row];x++)
                {
                    let hero_button = this.createBtn({
                        parent: this.selectHeroCont,
                        x: 0,
                        y: (cnt++)*150,
                        sprite: 'map_button.png',
                        callback: () => {
        
                        }
                    });
                    let bg = new WG.Sprite('pattern1.png', {
                        parent: hero_button,
                        isTiling:true,
                        width:594,
                        height:114,
                        alpha:0.6
                    });
                    let name = new WG.Text(Info.lang("other_server_hero"), {
                        parent: hero_button,
                        fontFamily : 'NotoSansKR-Regular',
                        fill:0xffffff,
                        fontSize: 24*Info.langScale("other_server_hero")
                    });
                }
            }
        }
        for(let x=0;x<list.length;x++)
        {
            let hero_button = this.createBtn({
                parent: this.selectHeroCont,
                x: 0,
                y: (cnt++)*150,
                sprite: 'map_button.png',
                callback: () => {
                    hero_select(x);
                }
            });
            let bg = new WG.Sprite('pattern1.png', {
                parent: hero_button,
                isTiling:true,
                width:594,
                height:114,
                alpha:0.6
            });
            let name = new WG.Text("LV."+Info.get_level(list[x].exp)+" "+list[x].name, {
                parent: hero_button,
                fontFamily : 'NotoSansKR-Regular',
                fill:0xffffff,
                fontSize: 24
            });

            let hero = new Hero(hero_button, -200, 40, {
                mannequin: true,
                equip:list[x].equip,
                look:list[x].look
            })
            hero.cont.scale = 4;
            hero.cont.width = -hero.cont.width;

            this.mannequin.push(hero);
        }
        if(Data.user.hero_cnt>=Data.user.hero_max)
        {
            let button = this.createBtn({
                parent: this.selectHeroCont,
                x: 0,
                y: (cnt++)*150,
                sprite: 'map_button.png',
                callback: () => {
                    
                }
            });
            
            let bg = new WG.Sprite('pattern1.png', {
                parent: button,
                isTiling:true,
                width:594,
                height:114,
                alpha:0.6
            });
            let name = new WG.Text(Info.lang("purchase_slot"), {
                parent: button,
                fontFamily : 'NotoSansKR-Regular',
                fill:0xffffff,
                fontSize: 24*Info.langScale("purchase_slot")
            });
        }
        else
        {
            let button = this.createBtn({
                parent: this.selectHeroCont,
                x: 0,
                y: (cnt++)*150,
                sprite: 'map_button.png',
                callback: () => {
                    this.selectHeroCont.visible = false;
                    this.mhCont.visible = true;
                    this.close_button.visible=true;
                }
            });
            
            let bg = new WG.Sprite('pattern1.png', {
                parent: button,
                isTiling:true,
                width:594,
                height:114,
                alpha:0.6
            });
            let name = new WG.Text(Info.lang("makeHero"), {
                parent: button,
                fontFamily : 'NotoSansKR-Regular',
                fill:0xffffff,
                fontSize: 24*Info.langScale("makeHero")
            });
        }
        
        this.createBtn({
            parent: this.selectHeroCont,
            x: 0,
            y: (cnt)*150,
            text: Info.lang("back"),
            textFill: 0xffffff,
            sprite: 'normal_long_button.png',
            callback: () => {
                this.network_load(true,"conn_sls");
                network.sls.emit("otp");
            }
        });

        this.selectHeroCont.visible=false;
    }
    static get_st(user,ccu)
    {
        let st = 0;
        if(user<100) st=0;
        else if(user<1000) st=1;
        else if(user<5000) st=2;
        else st=2;

        if(ccu<10){
            if(st<0) st=0;
        }
        else if(ccu<100){
            if(st<1) st=1;
        }
        else if(ccu<500){
            if(st<2) st=2;
        }
        else{
            if(st<3) st=3;
        }

        return st;
    }
    static createSelectServer(list)
    {
        this.selectServerCont = new WG.Container({ // 아오 
            parent: this.rootCont,
            x: this.UIScreen.width / 2,
            y: 0
        });
        let wc = Math.floor(this.UIScreen.w/190);
        let wm = this.UIScreen.w/wc;
        let h = Math.floor(list.length/wc)*80 + 120;
        for(let x=0;x<list.length;x++)
        {
            //list[x].ccu=50;
            if(!list[x].ccu) list[x].ccu=0;
            if(!list[x].user) list[x].user=0;
            let status = ['positive','normal','busy','negative'];
            let st_text = ['good','normal','busy','saturation'];
            let st_color = [0x60baff,0xffffff,0xffe360,0xff6060];
            let st = this.get_st(list[x].user,list[x].ccu);
            
            this.createBtn({
                parent: this.selectServerCont,
                x: (x%wc)*wm + wm/2 - this.UIScreen.w/2,
                y: Math.floor(x/wc)*80 + 40 + this.UIScreen.h/2 - h/2 - this.UIScreen.heightExt/2,
                text: Info.lang(list[x].name) +'\n'+ Info.lang(st_text[st]),
                textFill: st_color[st],
                fontWeight:'bold',
                fontSize:22,
                sprite: 'server_button_'+status[st]+'.png',
                callback: () => {
                    this.select_game_server(x);
                    this.titleCont.visible=true;
                    this.selectServerCont.visible=false;
                }
            });
        }
        this.createBtn({
            parent: this.selectServerCont,
            x: 0,
            y: Math.floor(list.length/wc+1)*80 + 40 + this.UIScreen.h/2 - h/2 - this.UIScreen.heightExt/2,
            text: Info.lang("close"),
            textFill: 0xffffff,
            fontWeight:'bold',
            sprite: 'normal_long_button.png',
            callback: () => {
                this.titleCont.visible=true;
                this.selectServerCont.visible=false;
            }
        });

        this.selectServerCont.visible=false;
    }

    static createMakehero(look = {}) {
        this.mhCont = new WG.Container({ // 아오 
            parent: this.rootCont,
            x: this.UIScreen.width / 2,
            y: this.UIScreen.height / 2,
        });

        new WG.Sprite('pattern1.png', {
            parent: this.mhCont,
            isTiling:true,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            zOrder:1000,
            alpha:0.8
        });


        //this.mhCont.visible=false;
        this.heroView = new Hero(this.mhCont, -175, -25, {
            mannequin: true
        })
        this.heroView.cont.scale = 4;
        this.heroView.cont.width = -this.heroView.cont.width;

        this.look = look;
        if (!this.look.race) {
            this.look.race = "human";
            this.look.tone = 1;
            this.look.face = 1;
            this.look.hair = {
                no: 0,
                color: "black",
                facial: 0
            };
        }
        this.nameInput = {};
        this.nameInput.cont = new WG.Container({ // 아오 
            parent: this.mhCont,
            x:25,
            y:-380
        });
        this.nameInput.text = new WG.Text(Info.lang("name"), {
            parent: this.nameInput.cont,
            fontSize: 24 * Info.langScale("name"),
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            align:"right",
            x: -70,
            y: 0,
        });
        this.nameInput.text.anchor.x=1;
        this.nameInput.input = new WG.Input({
            // 기본적으로 Container의 option을 따라감 (x, y, parent 등)
            x: 75,
            y: 0,
            parent: this.nameInput.cont,
            // 아래부터는 Input 전용 옵션
            image: 'input.png', // image: 필수 옵션. 백그라운드로 사용할 이미지
            color: 0xffffff // 입력될 텍스트의 색상
        });

        this.preset = {};
        this.preset.race = 0;
        this.preset.color = 0;

        this.arr = {};
        this.arr.race = ["human", "elf", "orc", "goblin"];
        this.arr.tone = {};
        this.arr.tone['human'] = 7;
        this.arr.tone['elf'] = 8;
        this.arr.tone['orc'] = 4;
        this.arr.tone['goblin'] = 4;
        this.arr.face = 40;
        this.arr.hair = 30;
        this.arr.facial = 29;
        this.arr.color = ["black", "blonde", "blue", "brown", "green", "pink", "red", "white"];

        this.dStat = {};
        this.dStat.set = (race)=>{
            if(race=="human")
            {
                this.dStat['str'].value.text = 2;
                this.dStat['hea'].value.text = 2;
                this.dStat['int'].value.text = 2;
                this.dStat['dex'].value.text = 2;
                this.dStat['wil'].value.text = 2;
                this.dStat['luc'].value.text = 2;
            }
            else if(race=="elf")
            {
                this.dStat['str'].value.text = 1;
                this.dStat['hea'].value.text = 1;
                this.dStat['int'].value.text = 3;
                this.dStat['dex'].value.text = 3;
                this.dStat['wil'].value.text = 2;
                this.dStat['luc'].value.text = 2;
            }
            else if(race=="orc")
            {
                this.dStat['str'].value.text = 3;
                this.dStat['hea'].value.text = 3;
                this.dStat['int'].value.text = 1;
                this.dStat['dex'].value.text = 1;
                this.dStat['wil'].value.text = 2;
                this.dStat['luc'].value.text = 2;
            }
            else if(race=="goblin")
            {
                this.dStat['str'].value.text = 1;
                this.dStat['hea'].value.text = 1;
                this.dStat['int'].value.text = 3;
                this.dStat['dex'].value.text = 1;
                this.dStat['wil'].value.text = 3;
                this.dStat['luc'].value.text = 3;
            }
        }
        this.dStat.text = new WG.Text(Info.lang("default_stat"), {
            parent: this.mhCont,
            fontSize: 22 * Info.langScale("default_stat"),
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -175,
            y: -310,
        });
        this.dStat['str'] = {};
        this.dStat['str'].text = new WG.Text(Info.lang("str"), {
            parent: this.mhCont,
            fontSize: 22 * Info.langScale("str"),
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -250,
            y: -280,
        });
        this.dStat['str'].value = new WG.Text("2", {
            parent: this.mhCont,
            fontSize: 22,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -250,
            y: -260,
        });
        this.dStat['hea'] = {};
        this.dStat['hea'].text = new WG.Text(Info.lang("hea"), {
            parent: this.mhCont,
            fontSize: 22 * Info.langScale("hea"),
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -175,
            y: -280,
        });
        this.dStat['hea'].value = new WG.Text("2", {
            parent: this.mhCont,
            fontSize: 22,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -175,
            y: -260,
        });
        this.dStat['int'] = {};
        this.dStat['int'].text = new WG.Text(Info.lang("int"), {
            parent: this.mhCont,
            fontSize: 22 * Info.langScale("int"),
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -100,
            y: -280,
        });
        this.dStat['int'].value = new WG.Text("2", {
            parent: this.mhCont,
            fontSize: 22,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -100,
            y: -260,
        });
        this.dStat['dex'] = {};
        this.dStat['dex'].text = new WG.Text(Info.lang("dex"), {
            parent: this.mhCont,
            fontSize: 22 * Info.langScale("dex"),
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -250,
            y: -230,
        });
        this.dStat['dex'].value = new WG.Text("2", {
            parent: this.mhCont,
            fontSize: 22,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -250,
            y: -210,
        });
        this.dStat['wil'] = {};
        this.dStat['wil'].text = new WG.Text(Info.lang("wil"), {
            parent: this.mhCont,
            fontSize: 22 * Info.langScale("wil"),
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -175,
            y: -230,
        });
        this.dStat['wil'].value = new WG.Text("2", {
            parent: this.mhCont,
            fontSize: 22,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -175,
            y: -210,
        });
        this.dStat['luc'] = {};
        this.dStat['luc'].text = new WG.Text(Info.lang("luc"), {
            parent: this.mhCont,
            fontSize: 22 * Info.langScale("luc"),
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -100,
            y: -230,
        });
        this.dStat['luc'].value = new WG.Text("2", {
            parent: this.mhCont,
            fontSize: 22,
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            align:"center",
            x: -100,
            y: -210,
        });

        this.race = {};
        this.race.back = this.createBtn({
            parent: this.mhCont,
            x: 0,
            y: -300,
            sprite: 'back_button.png',
            callback: () => {
                this.preset.race = this.preset.race - 1;
                if (this.preset.race < 0) this.preset.race = this.arr.race.length - 1;
                this.look.race = this.arr.race[this.preset.race];
                this.look.tone = 1;
                this.heroView.set_look(this.look);
                this.race.text.text = (Info.lang(this.look.race));
                this.tone.text.text = (Info.lang("tone") + " " + this.look.tone);
                this.dStat.set(this.look.race);
            }
        });
        this.race.text = new WG.Text(Info.lang(this.look.race), {
            parent: this.mhCont,
            fontSize: 18 * Info.langScale("black"),
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            x: 100,
            y: -300,
        });
        this.race.forward = this.createBtn({
            parent: this.mhCont,
            x: 200,
            y: -300,
            sprite: 'forward_button.png',
            callback: () => {
                this.preset.race = (this.preset.race + 1) % (this.arr.race.length);
                this.look.race = this.arr.race[this.preset.race];
                this.look.tone = 1;
                this.heroView.set_look(this.look);
                this.race.text.text = (Info.lang(this.look.race));
                this.tone.text.text = (Info.lang("tone") + " " + this.look.tone);
                this.dStat.set(this.look.race);
            }
        });

        this.face = {};
        this.face.back = this.createBtn({
            parent: this.mhCont,
            x: 0,
            y: -240,
            sprite: 'back_button.png',
            callback: () => {
                this.look.face = this.look.face - 1;
                if (this.look.face <= 0) this.look.face = this.arr.face;
                this.heroView.set_look(this.look);
                this.face.text.text = (Info.lang("face") + " " + this.look.face);
            }
        });
        this.face.text = new WG.Text(Info.lang("face") + " " + this.look.face, {
            parent: this.mhCont,
            fontSize: 18 * Info.langScale("black"),
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            x: 100,
            y: -240,
        });
        this.face.forward = this.createBtn({
            parent: this.mhCont,
            x: 200,
            y: -240,
            sprite: 'forward_button.png',
            callback: () => {
                this.look.face = (this.look.face) % (this.arr.face) + 1;
                this.heroView.set_look(this.look);
                this.face.text.text = (Info.lang("face") + " " + this.look.face);
                this.dStat.set(this.look.race);
            }
        });

        this.tone = {};
        this.tone.back = this.createBtn({
            parent: this.mhCont,
            x: 0,
            y: -180,
            sprite: 'back_button.png',
            callback: () => {
                this.look.tone = this.look.tone - 1;
                if (this.look.tone <= 0) this.look.tone = this.arr.tone[this.look.race];
                this.heroView.set_look(this.look);
                this.tone.text.text = (Info.lang("tone") + " " + this.look.tone);
            }
        });
        this.tone.text = new WG.Text(Info.lang("tone") + " " + this.look.tone, {
            parent: this.mhCont,
            fontSize: 18 * Info.langScale("black"),
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            x: 100,
            y: -180,
        });
        this.tone.forward = this.createBtn({
            parent: this.mhCont,
            x: 200,
            y: -180,
            sprite: 'forward_button.png',
            callback: () => {
                this.look.tone = (this.look.tone) % (this.arr.tone[this.look.race]) + 1;
                this.heroView.set_look(this.look);
                this.tone.text.text = (Info.lang("tone") + " " + this.look.tone);
            }
        });

        this.hair = {};
        this.hair.back = this.createBtn({
            parent: this.mhCont,
            x: 0,
            y: -120,
            sprite: 'back_button.png',
            callback: () => {
                this.look.hair.no = this.look.hair.no - 1;
                if (this.look.hair.no < 0) this.look.hair.no = this.arr.hair;
                this.heroView.set_look(this.look);
                this.hair.text.text = Info.lang("hair") + " " + this.look.hair.no;
            }
        });
        this.hair.text = new WG.Text(Info.lang("hair") + " " + this.look.hair.no, {
            parent: this.mhCont,
            fontSize: 18 * Info.langScale("hair"),
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            x: 100,
            y: -120,
        });
        this.hair.forward = this.createBtn({
            parent: this.mhCont,
            x: 200,
            y: -120,
            sprite: 'forward_button.png',
            callback: () => {
                this.look.hair.no = (this.look.hair.no + 1) % (this.arr.hair + 1);
                this.heroView.set_look(this.look);
                this.hair.text.text = Info.lang("hair") + " " + this.look.hair.no;
            }
        });

        this.color = {};
        this.color.back = this.createBtn({
            parent: this.mhCont,
            x: 0,
            y: -60,
            sprite: 'back_button.png',
            callback: () => {
                this.preset.color = this.preset.color - 1;
                if (this.preset.color < 0) this.preset.color = this.arr.color.length - 1;
                this.look.hair.color = this.arr.color[this.preset.color];
                this.heroView.set_look(this.look);
                this.color.text.text = (Info.lang(this.look.hair.color));
            }
        });
        this.color.text = new WG.Text(Info.lang(this.look.hair.color), {
            parent: this.mhCont,
            fontSize: 18 * Info.langScale("black"),
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            x: 100,
            y: -60,
        });
        this.color.forward = this.createBtn({
            parent: this.mhCont,
            x: 200,
            y: -60,
            sprite: 'forward_button.png',
            callback: () => {
                this.preset.color = (this.preset.color + 1) % (this.arr.color.length);
                this.look.hair.color = this.arr.color[this.preset.color];
                this.heroView.set_look(this.look);
                this.color.text.text = (Info.lang(this.look.hair.color));
            }
        });

        this.facial = {};
        this.facial.back = this.createBtn({
            parent: this.mhCont,
            x: 0,
            y: 0,
            sprite: 'back_button.png',
            callback: () => {
                this.look.hair.facial = this.look.hair.facial - 1;
                if (this.look.hair.facial < 0) this.look.hair.facial = this.arr.facial;
                this.heroView.set_look(this.look);
                this.facial.text.text = Info.lang("facial") + " " + this.look.hair.facial;
            }
        });
        this.facial.text = new WG.Text(Info.lang("facial") + " " + this.look.hair.facial, {
            parent: this.mhCont,
            fontSize: 18 * Info.langScale("facial"),
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            x: 100,
            y: 0,
        });
        this.facial.forward = this.createBtn({
            parent: this.mhCont,
            x: 200,
            y: 0,
            sprite: 'forward_button.png',
            callback: () => {
                this.look.hair.facial = (this.look.hair.facial + 1) % (this.arr.facial + 1);
                this.heroView.set_look(this.look);
                this.facial.text.text = Info.lang("facial") + " " + this.look.hair.facial;
            }
        });

        this.preview = {};

        this.preview.background = new WG.Sprite('map_button.png', {
            parent: this.mhCont,
            y: 170,
            alpha:0.8
        });
        this.preview.background.width = 520;
        this.preview.background.height = 260;

        this.preview.text = new WG.Text(Info.lang("costume_preview"), {
            parent: this.mhCont,
            fontSize: 24 * Info.langScale("facial"),
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xeaca78,
            stroke: 0x2c1408,
            strokeThickness: 3,
            align: "left",
            x: -230,
            y: 75,
        });
        this.preview.text.anchor.x = 0;

        this.preview.class1 = this.createBtn({
            parent: this.mhCont,
            x: -200,
            y: 150,
            sprite: 'skill_100.png',
            scale: 0.5,
            callback: () => {
                this.heroView.take_equip("auxiliary");
                this.heroView.set_weapon(24);
                this.heroView.set_auxiliary(10024);
                this.heroView.set_cloth(100824);
            }
        });
        this.preview.class2 = this.createBtn({
            parent: this.mhCont,
            x: -120,
            y: 150,
            sprite: 'skill_200.png',
            scale: 0.5,
            callback: () => {
                this.heroView.take_equip("auxiliary");
                this.heroView.set_weapon(224);
                this.heroView.set_auxiliary(20024);
                this.heroView.set_cloth(100724);
            }
        });
        this.preview.class3 = this.createBtn({
            parent: this.mhCont,
            x: -40,
            y: 150,
            sprite: 'skill_300.png',
            scale: 0.5,
            callback: () => {
                this.heroView.take_equip("auxiliary");
                this.heroView.set_weapon(424);
                this.heroView.set_auxiliary(20424);
                this.heroView.set_cloth(100424);
            }
        });
        this.preview.class4 = this.createBtn({
            parent: this.mhCont,
            x: 40,
            y: 150,
            sprite: 'skill_400.png',
            scale: 0.5,
            callback: () => {
                this.heroView.take_equip("auxiliary");
                this.heroView.set_weapon(724);
                this.heroView.set_auxiliary(20224);
                this.heroView.set_cloth(100624);
            }
        });
        this.preview.class5 = this.createBtn({
            parent: this.mhCont,
            x: 120,
            y: 150,
            sprite: 'skill_500.png',
            scale: 0.5,
            callback: () => {
                this.heroView.take_equip("auxiliary");
                this.heroView.set_weapon(124);
                this.heroView.set_auxiliary(10124);
                this.heroView.set_cloth(100524);
            }
        });
        this.preview.class6 = this.createBtn({
            parent: this.mhCont,
            x: 200,
            y: 150,
            sprite: 'skill_600.png',
            scale: 0.5,
            callback: () => {
                this.heroView.take_equip("auxiliary");
                this.heroView.set_weapon(1024);
                this.heroView.set_auxiliary(20324);
                this.heroView.set_cloth(100324);
            }
        });

        this.preview.reset = this.createBtn({
            parent: this.mhCont,
            x: -175,
            y: 250,
            text: Info.lang("reset"),
            textFill: 0xffffff,
            sprite: 'normal_button.png',
            scale: 1,
            callback: () => {
                this.heroView.take_equip("weapon");
                this.heroView.take_equip("auxiliary");
                this.heroView.take_equip("cloth");
            }
        });
        this.preview.attack = this.createBtn({
            parent: this.mhCont,
            x: 0,
            y: 250,
            text: Info.lang("attack"),
            textFill: 0xffffff,
            sprite: 'normal_button.png',
            scale: 1,
            callback: () => {
                this.heroView.attack_animation(500)
                this.heroView.battle = new Date().getTime();
            }
        });
        this.preview.magic = this.createBtn({
            parent: this.mhCont,
            x: 175,
            y: 250,
            text: Info.lang("magic_"),
            textFill: 0xffffff,
            sprite: 'normal_button.png',
            scale: 1,
            callback: () => {
                this.heroView.skill_animation(500)
                this.heroView.battle = new Date().getTime();
            }
        });

        this.donotrepeat = false;
        this.complete_button = this.createBtn({
            parent: this.mhCont,
            x: 0,
            y: 380,
            text: Info.lang("complete"),
            textFill: 0xffffff,
            sprite: 'positive_long_button.png',
            callback: () => {
                let data = {};
                data.name = this.nameInput.input.text;
                data.look = this.look;
                let regex = /^[ㄱ-ㅎ|가-힣|a-z|A-Z|0-9|]+$/;
                if(data.name=="")
                {
                    actionManager.emphasis(this.nameInput.cont)
                    this.alert(1,"name_empty");
                }
                else if(Info.wordchk2(data.name))
                {
                    actionManager.emphasis(this.nameInput.cont)
                    this.alert(1,"bad_name");
                }
                else if(!regex.test(data.name))
                {
                    actionManager.emphasis(this.nameInput.cont)
                    this.alert(1,"bad_name2");
                }
                else if(data.name.length>8)
                {
                    actionManager.emphasis(this.nameInput.cont)
                    this.alert(1,"name_too_long");
                }
                else
                {
                    //let donotrepeat = false;
                    this.network_load(true,"make_hero");

                    if(!this.donotrepeat)
                    {
                        this.donotrepeat = true;
                        network.makeHero(data,(msg)=>{
                            this.network_load(false);
                            this.donotrepeat = false;
                            if(msg=="name")
                            {
                                this.alert(1,"name_already");
                            }
                            else
                            {
                                this.network_load(true,"load_hero");
                                Data.user.hero_no=parseInt(msg);
                                network.get_hero_data(msg,(hero)=>{
                                    Data.setHero(hero);
                                    this.network_load(false);
                                    WG.Scene.change("Game");
                                });
                            }
                        });
                    }
                    
                }
            }
        });

        this.close_button = this.createBtn({
            parent: this.mhCont,
            x: 0,
            y: 450,
            text: Info.lang("close"),
            textFill: 0xffffff,
            sprite: 'normal_long_button.png',
            callback: () => {
                this.mhCont.visible=false;
                this.close_button.visible=false;
                this.selectHeroCont.visible = true;
            }
        });
        
        this.close_button.visible=false;
        this.mhCont.visible=false;

    }
    static mainUIPositionSet() {

    }
}
export default mainUI;