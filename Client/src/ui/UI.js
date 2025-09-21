'use strict';
import gameManager from './gameManager';
import Calc from './calc';
import Info from './info';
import userData from './data';
import option from './option.js';
import Map from './map';
import actionManager from './actionManager';
import soundManager from './soundManager';
import Pet from './pet';
import B from 'tar/lib/buffer';
import Data from './data';

class UI {
    static super_init(rootCont) {

        this.rootCont=rootCont;
        

        this.clientWidth = WG.Screen.clientSize.width;
        this.clientHeight = WG.Screen.clientSize.height;

        this.UIScreen ={
            width : WG.Screen.gameSize.width,
            widthExt : ((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width),
            height : WG.Screen.gameSize.height,
            heightExt : ((WG.Screen.clientSize.height*(1/WG.Screen.ratio))-WG.Screen.gameSize.height),
            w: WG.Screen.gameSize.width+((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width),
            h: WG.Screen.gameSize.height+((WG.Screen.clientSize.height*(1/WG.Screen.ratio))-WG.Screen.gameSize.height)
        };

        this.topleftCont = new WG.Container({ // 위왼 
            parent: this.rootCont
        });
        this.toprightCont = new WG.Container({ // 위오 
            parent: this.rootCont
        });
        this.bottomleftCont = new WG.Container({ // 아왼 
            parent: this.rootCont
        });
        this.bottomrightCont = new WG.Container({ // 아오 
            parent: this.rootCont
        });

        

        
        this.dusk = new WG.Sprite('pattern1.png', {
            parent: this.rootCont,
            isTiling:true,
            alpha:0.5,
            width:this.UIScreen.w,
            height:this.UIScreen.h,
            x:-this.UIScreen.widthExt/2,
            y:-this.UIScreen.heightExt/2,
            zOrder:-9999
        });
        this.dusk.on('pointerdown', (e) => {
        });//이벤트가 통과하는 것을 막기 위해
        this.dusk.anchor.x=0;
        this.dusk.anchor.y=0;
        this.dusk.visible=false;


        this.uppertopleftCont = new WG.Container({ // 위왼 덮
            parent: this.rootCont,
            zOrder:-1
        });
        this.uppertoprightCont = new WG.Container({ // 위오 덮
            parent: this.rootCont,
            zOrder:-1
        });

        this.loading_screen = new WG.Container({ // 로딩스크린 
            parent: this.rootCont,
            x:0,
            y:-50,
            zOrder:-9999
        });
        this.loading_screen.on('pointerdown', (e) => {
        });//이벤트가 통과하는 것을 막기 위해
        this.curtain2 = new WG.Sprite('curtain2.png', {
            parent: this.loading_screen,
            isTiling:true
        });
        this.curtain2.anchor.x=0;
        this.curtain2.anchor.y=0;
        this.loading_bg = new WG.Sprite('pattern1.png', {
            parent: this.loading_screen,
            isTiling:true
        });
        this.loading_sprite = new WG.Sprite('bonfire.json', {
            parent: this.loading_screen
        });
        this.loading_bg.anchor.x=0;
        this.loading_bg.anchor.y=0;
        this.curtain1 = new WG.Sprite('curtain1.png', {
            parent: this.loading_screen,
            isTiling:true
        });
        this.curtain1.anchor.x=0;
        this.curtain1.anchor.y=0;
        this.isLoad=-1;
        this.loading_screen.visible=false;
        
        this.network_load_cont = new WG.Container({ // 로딩스크린 
            parent: this.rootCont,
            x:this.UIScreen.width/2,
            y:this.UIScreen.height/2,
            zOrder:-9999
        });
        let network_load_bg = new WG.Sprite('pattern1.png', {
            parent: this.network_load_cont,
            isTiling:true,
            alpha:0.8
        });
        network_load_bg.width=this.UIScreen.w;
        network_load_bg.height=this.UIScreen.h;
        let network_load_sprite = new WG.Sprite('server_wait.json', {
            parent: this.network_load_cont
        });
        this.network_load_text = new WG.Text("", {
            parent: this.network_load_cont,
            fontSize: 24,
            fontWeight: 'bold',
            fontFamily: 'NotoSansKR-Regular',
            fill: 0xffffff,
            alpha:0.6,
            align:"center",
            x: 0,
            y: 100,
        });
        this.network_load_cont.on('pointerdown', (e) => {
        });//이벤트가 통과하는 것을 막기 위해
        this.network_load_cont.visible=false;
        

        this.alert_list = [];
        this.fixed_mannequin_list = [];


        //백버튼 오버라이드
        window.nativeBackButton = ()=>{
            //팝업
            let no = backButtonActionList.length-1;
            while(no>=0){
                if(backButtonActionList[no]()) return; //성공하면거기까지
                delete backButtonActionList.splice(no, 1)[0];
                no--;
            }
            if(this.type=="game"){
                //유일팝업
                if(this.option.windowCont.visible)
                {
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
                    return;
                }
                //서브메뉴
                const sub_menu = ['quest','pet','pass','rank','post','event','monster_index','move','exchange_item','decomposition_item','title'];
                for(let x=0;x<sub_menu.length;x++){
                    if(this[sub_menu[x]].cont.visible){
                        this.off_sub_menu(sub_menu[x]);
                        return;
                    }
                }
                //메인메뉴
                const main_menu = ['status','inven','skill','dungeon','purchase','summon'];
                for(let x=0;x<main_menu.length;x++){
                    if(this.mainMenu[main_menu[x]].windowCont.visible){
                        this.onoff_main_menu(main_menu[x]);
                        return;
                    }
                }
            }
            else if(this.type=="main"){

            }
            
            let now = new Date().realTime();
            if(this.backbuttontime){
                if(now - this.backbuttontime < 600)
                {
                    this.confirm(1,"wannaend","end",()=>{
                        Data.saveHero(gameManager.player,[],true,true);

                        WG.Native.exitApp();
                    });
                }
                else this.alert(1,"backbuttonalert");
                this.backbuttontime = now;
            }
            else{
                this.backbuttontime = now;
                this.alert(1,"backbuttonalert");
            }
        } 
    }

    static dusk_on()
    {
        if(this.dusk.visible==false)
            this.dusk.visible=true;
    }
    static dusk_off()
    {
        if(this.dusk.visible==true)
            this.dusk.visible=false;
    }

    static fixed_mannequin(cont,opt={})
    {
        let scale = opt.scale||1;
        let look = opt.look || {
            race:"human",
            tone:1,
            face:1,
            hair:{no:0,color:"black",facial:0}
        };
        let equip = opt.equip || {
            weapon:0,
            auxiliary:0,
            cloth:0,
            accessory:0
        };
        let mannequin = new WG.Container({ // 로딩스크린 
            parent: cont,
            scale:scale
        });
        let body_color = "grey"

        let weapon = Info.item(equip.weapon);
        if(!weapon) weapon = Info.item(0);
        let weapon_adj = Info.img_adj(weapon.img);

        mannequin.weapon = new WG.Sprite(weapon.img, {
            parent: mannequin,
            x:-8,
            y:-6,
            scaleMode:Info.pixel(),
            zOrder:1
        });
        mannequin.weapon.anchor.x=weapon_adj.anchor_x;
        mannequin.weapon.anchor.y=weapon_adj.anchor_y;
        mannequin.weapon.scale=weapon_adj.scale;
        mannequin.weapon.rotation=weapon_adj.rotate-Math.PI/6;

        mannequin.right_hand = new WG.Sprite(look.race+'_hand_skintone_'+look.tone+'.png', {
            parent: mannequin,
            x:-8,
            y:-6,
            scaleMode:Info.pixel(),
            rotation:-Math.PI/6,
            zOrder:1
        });
        
        mannequin.head_cont = new WG.Container({
            parent: mannequin,
            x:0,
            y:-16,
            zOrder:1
        });
        mannequin.head = new WG.Sprite(look.race+'_skin'+look.tone+'_head_'+look.face+'.png', {
            parent: mannequin.head_cont,
            x:0,
            y:0,
            scaleMode:Info.pixel()
        });
        //console.log(hair);
        let hair = look.race+'_'+look.hair.color+'_hair_'+look.hair.no+'.png';
        if(look.hair.no==0)
            hair = 'empty_sprite.png';
        mannequin.hair = new WG.Sprite(hair, {
            parent: mannequin.head_cont,
            x:0,
            y:0,
            scaleMode:Info.pixel()
        });
        if(equip.cloth)
        {
            let cloth = Info.item(equip.cloth);
            if(!cloth) cloth = Info.item(0);
            let cloth_adj = Info.img_adj(cloth.img);

            mannequin.hair.texture = "empty_sprite.png";
            mannequin.cloth = new WG.Sprite(cloth.img, {
                parent: mannequin,
                x:0,
                y:-16,
                scaleMode:Info.pixel(),
                zOrder:1
            });
            mannequin.cloth.anchor.x=cloth_adj.anchor_x;
            mannequin.cloth.anchor.y=cloth_adj.anchor_y;
            mannequin.cloth.scale=cloth_adj.scale;
            mannequin.cloth.rotation=cloth_adj.rotate;
            //body_color = cloth.sub_type;
        }

        mannequin.body = new WG.Sprite(body_color+'_body_idle.json', {
            parent: mannequin,
            x:0,
            y:-16,
            zOrder:3,
            scaleMode:Info.pixel()
        });
        mannequin.body.stop=true;

        let facial = look.race+'_'+look.hair.color+'_facial_hair_'+look.hair.facial+'.png';
        if(look.hair.facial==0)
            facial = 'empty_sprite.png';
        mannequin.facial = new WG.Sprite(facial, {
            parent: mannequin.head_cont,
            x:0,
            y:0,
            scaleMode:Info.pixel()
        });

        let auxiliary = Info.item(equip.auxiliary);
        if(!auxiliary) auxiliary = Info.item(0);
        let auxiliary_adj = Info.img_adj(auxiliary.img);

        mannequin.auxiliary = new WG.Sprite(auxiliary.img, {
            parent: mannequin,
            x:5,
            y:-6,
            scaleMode:Info.pixel(),
            zOrder:1
        });
        mannequin.auxiliary.anchor.x=auxiliary_adj.anchor_x;
        mannequin.auxiliary.anchor.y=auxiliary_adj.anchor_y;
        mannequin.auxiliary.scale=auxiliary_adj.scale;
        mannequin.auxiliary.rotation=auxiliary_adj.rotate+Math.PI/6;
        if(auxiliary.sub_type=="shield") mannequin.auxiliary.zOrder=-1;

        mannequin.left_hand = new WG.Sprite(look.race+'_hand_skintone_'+look.tone+'.png', {
            parent: mannequin,
            x:5,
            y:-6,
            scaleMode:Info.pixel(),
            rotation:Math.PI/6,
            zOrder:1
        });

        this.fixed_mannequin_list.push(mannequin);

        return mannequin;
    }

    static network_load(on,text="")
    {
        if(on)
        {
            this.dusk_on();
            this.network_load_text.text = Info.lang(text);
            this.network_load_cont.visible=true;
        }
        else
        {
            this.dusk_off();
            this.network_load_cont.visible=false;
        }
    }


    static load(on,callback=function(){})
    {
        if(on)
        {
            this.isLoad=0;
            this.loading_screen.visible=true;
            new WG.Action(this.loading_screen, {
                value: "y",
                to: -(100+this.UIScreen.heightExt/2),
                duration:500,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: ()=>{
                    this.isLoad=1;
                    callback();
                }
            });
        }
        else
        {
            this.isLoad=0;
            new WG.Action(this.loading_screen, {
                value: "y",
                to: (this.UIScreen.h+200),
                duration:500,
                delay: 0,
                easing: WG.Easing.easeOutExpo,
                onComplete: ()=>{
                    this.loading_screen.visible=false;
                    this.loading_screen.y = -(this.UIScreen.height+(this.UIScreen.heightExt*2)+200);
                    this.isLoad=-1;
                    callback();
                }
            });
        }
    }

    static width()
    {
        return this.UIScreen.w;
    }
    static height()
    {
        return this.UIScreen.h;
    }
   
    static UI_update(now)
    {
        if(this.clientWidth != WG.Screen.clientSize.width || this.clientHeight != WG.Screen.clientSize.height)
            this.UIPositionSet();
    }

    static UIPositionSet(){
        //갱신
        this.clientWidth = WG.Screen.clientSize.width;
        this.clientHeight = WG.Screen.clientSize.height;
        this.UIScreen ={
            width : WG.Screen.gameSize.width,
            widthExt : ((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width),
            height : WG.Screen.gameSize.height,
            heightExt : ((WG.Screen.clientSize.height*(1/WG.Screen.ratio))-WG.Screen.gameSize.height),
            w: WG.Screen.gameSize.width+((WG.Screen.clientSize.width*(1/WG.Screen.ratio))-WG.Screen.gameSize.width),
            h: WG.Screen.gameSize.height+((WG.Screen.clientSize.height*(1/WG.Screen.ratio))-WG.Screen.gameSize.height)
        };
        this.UIScreen.wr = this.UIScreen.w/this.UIScreen.width;
        this.UIScreen.hr = this.UIScreen.h/this.UIScreen.height;
        
        let width = this.UIScreen.width;
        let widthExt = this.UIScreen.widthExt;
        let height = this.UIScreen.height;
        let heightExt = this.UIScreen.heightExt;

        //UI기준컨테이너
        this.topleftCont.x=0-(widthExt/2);
        this.topleftCont.y=0-(heightExt/2);
        this.toprightCont.x=width+(widthExt/2);
        this.toprightCont.y=0-(heightExt/2);
        this.bottomleftCont.x=0-(widthExt/2);
        this.bottomleftCont.y=height+(heightExt/2);
        this.bottomrightCont.x=width+(widthExt/2);
        this.bottomrightCont.y=height+(heightExt/2);

        this.uppertopleftCont.x=0-(widthExt/2);
        this.uppertopleftCont.y=0-(heightExt/2);
        this.uppertoprightCont.x=width+(widthExt/2);
        this.uppertoprightCont.y=0-(heightExt/2);

        //커튼
        this.curtain1.width=width+widthExt;
        this.curtain2.width=width+widthExt;
        this.curtain2.y=height+heightExt+100;
        this.loading_bg.y=100;
        this.loading_bg.width=width+widthExt;
        this.loading_bg.height=height+heightExt;
        this.loading_sprite.x=(width+widthExt)/2;
        this.loading_sprite.y=(height+heightExt+200)/2;
        this.loading_screen.x=0-(widthExt/2);
        if(this.isLoad==-1)//꺼진 상태
            this.loading_screen.y=-(height+(heightExt*2)+200);
        else if(this.isLoad==1)//켜진 상태
            this.loading_screen.y=-100-heightExt/2;



        if(this.type=="game") this.gameUIPositionSet();
        if(this.type=="main") this.mainUIPositionSet();
    }

    static createSbox(opt,callback=null) {//선택상자
        let obj = new WG.Container({ // 버튼 컨테이너 생성
            parent: opt.parent,
            x: opt.x || 0,
            y: opt.y || 0,
            scale: opt.scale || 1,
            zOrder: opt.zOrder || 0
        });
        obj.background = new WG.Sprite("pattern1.png", {
            parent: obj,
            isTiling: true,
            width:this.UIScreen.w*2*(1/(opt.scale || 1)),
            height:this.UIScreen.h*2*(1/(opt.scale || 1)),
            alpha:0.2
        });
        

        obj.list_cont = new WG.Container({ // 버튼 컨테이너 생성
            parent: obj,
            zOrder:-1
        });
        //obj.list_cont.anchor.y=1;
        obj.list = opt.list || [];
        obj.values = opt.values || [];
        obj.name = opt.name;
        obj.open=false;
        obj.value = obj.values[opt.default];
        obj._value = opt.default || 0;
        obj.callback = callback;
        obj.active = true;
        obj.columns = opt.columns || 1;
        obj.rows = Math.ceil(obj.list.length/obj.columns);
        obj.n = {};
        obj.nSprite = {};
        obj.nMainSprite = null;
        obj.type = opt.type || 'down';
        obj.sprite = opt.sprite || 'select_button.png';
        obj._sprite = opt._sprite || 'normal_button.png';
        obj.fontSize = opt.fontSize || 22;
        //console.log(obj.getGlobalPosition());

        obj.on_new = (name) => {
            obj.n[name]=1;
            obj.ref();
        }
        obj.off_new = (name) => {
            delete obj.n[name];
            obj.ref();
        }
        
        obj.background.on('pointerdown', (e) => {
            new WG.Action(obj.list_cont, {
                value: "y",
                to: 0,
                duration: 100,
                easing: WG.Easing.easeInQuart
            });
            new WG.Action(obj.list_cont, {
                value: "height",
                to: 0.01,
                duration: 100,
                easing: WG.Easing.easeInQuart
            });
            obj.open=false;
            obj.background.visible=false;
        }); 
        obj.background.visible=false;
        obj.ref = () => {
            for(let x=0;x<obj.values.length;x++)
            {
                if(obj.n[obj.values[x]])
                {
                    if(obj.nSprite[obj.values[x]])
                        obj.nSprite[obj.values[x]].destroy();
                    obj.nSprite[obj.values[x]] = new WG.Sprite('n.png', {
                        parent: obj.btns[x],
                        x:(obj.btns[x].sprite.width/2)-20,
                        alpha:0.9
                    });
                }
                else
                {
                    delete obj.n[obj.values[x]];
                    if(obj.nSprite[obj.values[x]])
                        obj.nSprite[obj.values[x]].destroy();
                    delete obj.nSprite[obj.values[x]];
                }
            }
            if(obj.n[obj.value])
            {
                if(!obj.nMainSprite){
                    obj.nMainSprite = new WG.Sprite('n.png', {
                        parent: obj.mainBtn,
                        x:(obj.mainBtn.sprite.width/2)-20,
                        alpha:0.9
                    });
                }
            }
            else
            {
                if(obj.nMainSprite){
                    obj.nMainSprite.destroy();
                    obj.nMainSprite = null;
                }
            }
        }
        obj.redraw = ()=>{
            for(let x=0;x<obj.btns.length;x++)
            {
                if(x==obj._value)
                    obj.btns[x].sprite.texture = obj.sprite;
                else
                    obj.btns[x].sprite.texture = obj._sprite;
            }
            obj.ref();
        }
        obj.onoff = ()=>{

            let close = ()=>{
                if(obj.open)
                {
                    new WG.Action(obj.list_cont, {
                        value: "y",
                        to: 0,
                        duration: 100,
                        easing: WG.Easing.easeInQuart
                    });
                    new WG.Action(obj.list_cont, {
                        value: "height",
                        to: 0.01,
                        duration: 100,
                        easing: WG.Easing.easeInQuart
                    });
                    obj.open=false;
                    obj.background.visible=false;
                    return true;
                }
                else return false;
            }

            if(obj.open)
            {
                close();
            }
            else
            {
                let y = 0;
                if(obj.type=="up") y=-WG.resource[obj.sprite].height*(obj.rows-1);
                else if(obj.type=="mid") y=-(WG.resource[obj.sprite].height*(obj.rows)/2);
                new WG.Action(obj.list_cont, {
                    value: "y",
                    to: y,
                    duration: 100,
                    easing: WG.Easing.easeInQuart
                });
                new WG.Action(obj.list_cont, {
                    value: "height",
                    to: WG.resource[obj.sprite].height*(obj.rows),
                    duration: 100,
                    easing: WG.Easing.easeInQuart
                });
                obj.open=true;
                obj.background.visible=true;
                backbutton(close);
            }
        }

        

        obj.mainBtn = this.createBtn({ 
            parent: obj,
            text:Info.lang(obj.list[opt.default]||""),
            fontSize:(obj.fontSize||22)*Info.langScale(obj.list[opt.default]),
            sprite: obj.sprite,
            textFill: 0xffffff,
            callback: () => {
                if(obj.active) obj.onoff();
                obj.redraw();
            }
        });
        if(opt.stroke) obj.mainBtn.text.stroke = opt.stroke;
        if(opt.strokeThickness) obj.mainBtn.text.strokeThickness = opt.strokeThickness;
        
        obj.btns = [];
        obj.createBtns = () =>{
            //let obj.rows = Math.ceil(obj.list.length/obj.columns);
            for(let x=0;x<obj.list.length;x++)
            {
                obj.btns[x] = this.createBtn({ 
                    parent: obj.list_cont,
                    text:Info.lang(obj.list[x]),
                    fontSize:(obj.fontSize||22)*Info.langScale(obj.list[x]),
                    y:WG.resource[obj.sprite].height*(x%obj.rows),
                    x:WG.resource[obj.sprite].width*Math.floor(x/obj.rows),
                    sprite: obj.sprite,
                    textFill: 0xffffff,
                    callback: () => {
                        if(obj.active)
                        {
                            obj.backup = obj.value;
                            obj._backup = obj._value;

                            obj.value = obj.values[x];
                            obj._value = x;
                            obj.mainBtn.text.text = Info.lang(obj.list[x]);
                            obj.mainBtn.text.fontSize = (obj.fontSize||22)*Info.langScale(obj.list[x]);
                            
                            obj.off_new(obj.value);
                            if(obj.callback) obj.callback();
                            obj.onoff();
                            //obj.ref();
                        }
                        
                    }
                });
                if(opt.stroke) obj.btns[x].text.stroke = opt.stroke;
                if(opt.strokeThickness) obj.btns[x].text.strokeThickness = opt.strokeThickness;
            }
        }
        obj.createBtns();
        obj.list_cont.height=0.01;

        obj.set = (value) =>{
            let no = 0;
            if(isNaN(value))
            {
                for(let x=0;x<obj.list.length;x++)
                {
                    if(obj.values[x] == value)
                    {
                        no = x;
                        break;
                    }
                }
            }
            else no = value;

            obj.backup = obj.value;
            obj._backup = obj._value;

            obj.value = obj.values[no];
            obj._value = no;
            obj.mainBtn.text.text = Info.lang(obj.list[no]);
            obj.mainBtn.text.fontSize = (obj.fontSize||22)*Info.langScale(obj.list[no]);

            if(obj.callback) obj.callback();
            
        }
        obj.redo = () =>{
            if(obj.backup)
            {
                obj.value = obj.backup;
                obj._value = obj._backup;
                obj.mainBtn.text.text = Info.lang(obj.list[obj._backup]);
                obj.mainBtn.text.fontSize = (obj.fontSize||22)*Info.langScale(obj.list[obj._backup]);
            }
            
        }


        obj.reset = (opt) =>{
            for(let x=0;x<obj.btns.length;x++)
            {
                obj.btns[x].destroy();
                delete obj.btns.splice(x--, 1)[0];
            }

            obj.list = opt.list || [];
            obj.values = opt.values || [];

            obj.columns = opt.columns || 1;
            obj.rows = Math.ceil(obj.list.length/obj.columns);

            obj.createBtns();
            obj.value = obj.values[opt.default];
            obj._value = opt.default;

            obj.mainBtn.text.text = Info.lang(obj.list[opt.default]||"");
            obj.mainBtn.text.fontSize = (obj.fontSize||22)*Info.langScale(obj.list[opt.default]);
            obj.redraw();

        }

        obj.redraw();

        return obj;
    }



    static createBtn(opt,child=[]) { /* 버튼 생성 */
        let object = new WG.Container({ // 버튼 컨테이너 생성
            parent: opt.parent,
            x: opt.x || 0,
            y: opt.y || 0,
            zOrder: opt.zOrder || 0
        });
        //object.originTint = opt.tint || 0xffffff;
        object.isActive = true; // false시 등록한 이벤트 실행 되지않음
        object.isLive = true;
        object.btnPush = false; // 버튼 눌렸는지 체크

        object.sfx = opt.sfx||"button";

        object.tPush = 0;
        
        object.defaultTint = opt.tint || 0xffffff;
        object.callback = opt.callback || undefined;
        object.after_callback = opt.after_callback || undefined;
        object.sprite = new WG.Sprite(opt.sprite, {
            parent: object,
            scale: opt.scale || 1,
            zOrder: 10,
            anchor: opt.anchor || { x: 0.5, y: 0.5 }
        }); // 버튼 이미지
        object.sprite.tint = opt.tint || 0xffffff

        object.name = opt.name || undefined;
        object.pointerdown = opt.pointerdown;
        object.pointerupoutside = opt.pointerupoutside;

        object.cSprite = [];
        for(let row in child)
        {
            
            object.cSprite[row] = new WG.Sprite(child[row], {
                parent: object,
                scale: opt.scale || 1,
                tint:0xffffff,
                zOrder: 10,
                anchor: opt.anchor || { x: 0.5, y: 0.5 }
            }); // 버튼 이미지
        }
            
        object.onoff = opt.onoff;
        

        object.setActive = (_isActive) => { /* 오브젝트 활성화 적용 */
            if (object.isActive === _isActive) return;

            object.isActive = _isActive;
            object.tint = _isActive === true ? 0xfffff : 0x555555;
            object.defaultTint = _isActive === true ? 0xfffff : 0x555555;

        }
        object.setCallback = (_callback) => {
            object.callback = _callback || undefined;
        }
        object.setTint = function (_tint) { /* 틴트값 변경 및 버튼 터치 해제시 돌아갈 tint값 적용 */
            object.tint = _tint;
            object.defaultTint = _tint;
        }.bind(this);
        if (opt.text !== undefined) { // 텍스트 존재 시 텍스트 생성
            object.text = new WG.Text(opt.text, {
                parent: object,
                fontFamily : 'NotoSansKR-Regular',
                fill: opt.textFill || 0x000000,
                fontSize: opt.fontSize || 26,
                fontWeight:opt.fontWeight || 'normal'
            })
        }
        object.event = ()=>{
            if(object.callback)object.callback(); // 버튼에 등록한 이벤트 실행
            soundManager.playSound(object.sfx);
        }
        object.effect = ()=>{
            if(object.timer) object.timer.stop();
            object.scale=0.9;
            object.timer = new WG.Action(object, { /* 버튼 이펙트 */
                value: "scale",
                to: 1,
                duration: 400,
                easing: WG.Easing.easeOutElastic,
                onComplete: ()=>{
                    object.scale=1;
                }
            });

            if(this.type=="game") this.onHand();
        }
        { /* 버튼 터치 이벤트 생성 */
            object.on('pointerdown', () => {
                object.tint = 0x555555; // 버튼 색 변경
                object.btnPush = true;

                object.tPush = new Date().realTime();
                //soundManager.playSound("button.mp3", 'button'); // 조합 불가 시 사운드 재생
                
                // if(object.timer) object.timer.stop();
                // object.scale=1;
                // object.timer = new WG.Action(object, { /* 버튼 이펙트 */
                //     value: "scale",
                //     to: 0.9,
                //     duration: 200,
                //     easing:WG.Easing.easeOutBack,
                //     onComplete: ()=>{
                //         object.scale=0.9;
                //     }
                // });

                if(object.pointerdown) object.pointerdown();
            });
            object.on('pointerupoutside', () => {
                let real_now = new Date().realTime();
                //let innerTint = 0xffffff;
                object.effect();

                if (object.isActive && object.btnPush) { // setActive 비활성 시 callback만 발생하지 않도록 
                    if(object.tPush+200>=real_now)  //스크롤 중이지 않을 때거나 누른지 300ms만에 떼거나
                    {
                        object.event();
                    }
                    else if(object.pointerupoutside) object.pointerupoutside();
                    //soundManager.playSound("button_ok.mp3", 'button_ok'); // 조합 불가 시 사운드 재생
                }//isActive false시 이벤트 실행하지않고 return
                

                
                object.tint = object.defaultTint;
                object.btnPush = false;
            });
            object.on('pointerup', () => {
                let real_now = new Date().realTime();
                
                
                if(object.after_callback) object.after_callback();
                object.effect();


                if (object.isActive && object.btnPush) { // setActive 비활성 시 callback만 발생하지 않도록 
                    if((!this.onScroll && !object._onMove)||(object.tPush+200>=real_now))  //스크롤 중이지 않을 때거나 누른지 300ms만에 떼거나
                    {
                        if(object.callback)object.callback(); // 버튼에 등록한 이벤트 실행
                        soundManager.playSound(object.sfx);
                    }
                    //soundManager.playSound("button_ok.mp3", 'button_ok'); // 조합 불가 시 사운드 재생
                }//isActive false시 이벤트 실행하지않고 return
                object.tint = object.defaultTint; // 버튼 색 변경
                object.btnPush = false;
                
                

            });
        }

        return object;
    }
    static createToggleBtn(opt,child=[]) { /* 토글 버튼 생성 */
        let object = new WG.Container({ // 버튼 컨테이너 생성
            parent: opt.parent,
            x: opt.x || 0,
            y: opt.y || 0,
            zOrder: opt.zOrder || 0
        });
        //object.originTint = opt.tint || 0xffffff;
        object.isActive = true; // false시 등록한 이벤트 실행 되지않음
        object.isLive = true;
        object.btnPush = false; // 버튼 눌렸는지 체크
        object.toggle = opt.toggle;
        object.toggle_rev = opt.toggle_rev;

        object.sfx = opt.sfx||"button";
       
        object.tPush = 0;
        
        object.defaultTint = opt.tint || 0xffffff;
        object.onTint = 0x555555;
        if(opt.toggle_rev)
        {
            let temp = object.defaultTint;
            object.defaultTint = object.onTint;
            object.onTint = temp;
        }

        object.callback = opt.callback || undefined;
        object.sprite = new WG.Sprite(opt.sprite, {
            parent: object,
            scale: opt.scale || 1,
            zOrder: 10,
            anchor: opt.anchor || { x: 0.5, y: 0.5 }
        }); // 버튼 이미지
        object.sprite.tint = opt.tint || 0xffffff

        object.cSprite = [];
        for(let row in child)
        {
            object.cSprite[row] = new WG.Sprite(child[row], {
                parent: object,
                scale: opt.scale || 1,
                zOrder: 10,
                anchor: opt.anchor || { x: 0.5, y: 0.5 }
            }); // 버튼 이미지
        }
            
        if(object.toggle)
            object.tint = object.onTint;
        else
            object.tint = object.defaultTint;

        object.name = opt.name || undefined;
        

        object.setActive = (_isActive) => { /* 오브젝트 활성화 적용 */
            if (object.isActive === _isActive) return;

            object.isActive = _isActive;
            object.tint = _isActive === true ? 0xfffff : object.onTint;
            object.defaultTint = _isActive === true ? 0xfffff : object.onTint;

        }
        object.setCallback = (_callback) => {
            object.callback = _callback || undefined;
        }
        object.setTint = function (_tint) { /* 틴트값 변경 및 버튼 터치 해제시 돌아갈 tint값 적용 */
            object.tint = _tint;
            object.defaultTint = _tint;
        }.bind(this);
        if (opt.text !== undefined) { // 텍스트 존재 시 텍스트 생성
            object.text = new WG.Text(opt.text, {
                parent: object,
                fontFamily : 'NotoSansKR-Regular',
                fill: opt.textFill || 0x000000,
                fontSize: opt.fontSize || 26
            })
        }
        object.event = ()=>{
            if(object.callback) object.callback(object.toggle); // 버튼에 등록한 이벤트 실행
            soundManager.playSound(object.sfx);

            if(object.toggle)
            {
                object.toggle=false;
                object.tint = object.defaultTint; // 버튼 색 변경
            }
            else
            {
                object.tint = object.onTint; // 버튼 색 변경
                object.toggle=true;
            }
        }
        object.effect = ()=>{
            if(object.timer) object.timer.stop();
            object.scale=0.9;
            object.timer = new WG.Action(object, { /* 버튼 이펙트 */
                value: "scale",
                to: 1,
                duration: 400,
                easing: WG.Easing.easeOutElastic,
                onComplete: ()=>{
                    object.scale=1;
                }
            });
            if(this.type=="game") this.onHand();
        }
        { /* 버튼 터치 이벤트 생성 */
            object.on('pointerdown', (e) => {
                //console.log(e);
                object.tint = object.onTint; // 버튼 색 변경
                object.btnPush = true;
                object.tPush = new Date().realTime();
                
                //soundManager.playSound("button.mp3", 'button'); // 조합 불가 시 사운드 재생
                // object.timer = new WG.Action(object, { /* 버튼 이펙트 */
                //     value: "scale",
                //     to: 0.9,
                //     duration: 200,
                //     easing: WG.Easing.easeOutBack,
                // });
            });
            object.on('pointerupoutside', () => {
                let real_now = new Date().realTime();
                
                object.effect();
                if (object.isActive && object.btnPush) { // setActive 비활성 시 callback만 발생하지 않도록 
                    if(object.tPush+300>=real_now)  //스크롤 중이지 않을 때거나 누른지 300ms만에 떼거나
                    {
                        object.event();
                    }
                    
                    //soundManager.playSound("button_ok.mp3", 'button_ok'); // 조합 불가 시 사운드 재생
                }//isActive false시 이벤트 실행하지않고 return
                
                object.tint = object.defaultTint; // 버튼 색 변경
                object.btnPush = false;
            });
            object.on('pointerup', () => {
                let real_now = new Date().realTime();
                if(!this.onScroll)  //스크롤 중이지 않을 때
                {
                    if ((object.isActive && object.btnPush)||(object.tPush+300>=real_now)) { // setActive 비활성 시 callback만 발생하지 않도록 
                        
                        object.event();
                    }//isActive false시 이벤트 실행하지않고 return
                   
                }
                
                object.btnPush = false;
                object.effect();
                
            });
        }

        return object;
    }

    static terms_window_close()
    {
        if(this.terms_div) {
            this.terms_div.remove();
            delete this.terms_div;
        }
    }
    static terms_window_open()
    {
        let element = document.createElement("textarea");
        this.terms_div = document.createElement("div");
        document.body.appendChild(this.terms_div);
        this.terms_div.appendChild(element);
        this.terms_div.style.zIndex=1;
        this.terms_div.style.position = "absolute";
        this.terms_div.style.width = "100%";
        this.terms_div.style.height = "100%";
        this.terms_div.style.backgroundColor = "black";

        element.style.position = "absolute";
        element.style.width = "100%";
        element.style.height = "80%";
        element.style.top = "10%";
        element.style.backgroundColor = "black";
        element.style.color = "azure";
        element.style.border = "none";
        element.innerHTML=Info.terms();

        let title = document.createElement("div");
        title.style.position = "absolute";
        title.style.width = "100%";
        title.style.textAlign = "center";
        title.style.fontSize = "24pt";
        title.style.color = "antiquewhite";
        title.innerHTML = Info.lang("terms1");
        this.terms_div.appendChild(title);

        let button = document.createElement("div");
        let iname = 'normal_long_button.png';
        let image = WG.resource[iname].baseTexture.textureCacheIds[WG.resource[iname].baseTexture.textureCacheIds.length-1];
        button.style.backgroundImage = "url('"+image+"')";
        button.style.position = "absolute";
        button.style.width = WG.resource[iname]._frame.width;
        button.style.height = WG.resource[iname]._frame.height;
        button.style.backgroundPositionX = -WG.resource[iname]._frame.x+"px";
        button.style.backgroundPositionY = -WG.resource[iname]._frame.y+"px";
        button.style.left = "50%";
        button.style.top = "90%";
        button.style.marginLeft = -(WG.resource[iname]._frame.width/2);
        button.style.marginTop = (WG.resource[iname]._frame.height/2);
        button.style.textAlign = "center";
        button.style.fontSize = "24pt";
        button.style.color = "azure";
        //let a = document.createElement("a");
        button.innerHTML = Info.lang("close");
        button.addEventListener("click", ()=>{
            this.terms_window_close();
        });
        //button.appendChild(a);
        this.terms_div.appendChild(button);
    }
    
    static confirm(type=1,message="",cText="",pcallback=null,ncallback=null,cSize=22,justok=false,title="",forced=false)
    {
        if(this.confirm_window!=null)
        {
            this.confirm_window.background.destroy();
            this.confirm_window.destroy();
            this.confirm_window=null;
        }

        let cx=(this.UIScreen.width)/2;
        let cy=(this.UIScreen.height)/2;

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
        }); 
        
        this.confirm_window = new WG.Container({ // 위왼 
            parent: this.rootCont,
            x:cx,
            y:cy,
            scale:0.01,
            alpha:1,
            zOrder:-9999
        });
        this.confirm_window.on('pointerdown', (e) => {
        });//이벤트가 통과하는 것을 막기 위해

        this.confirm_window.background = background;

        let quitting = false;
        let quit = ()=>{
            if(this.confirm_window)
            {
                if(!quitting)
                {
                    quitting=true;
                    new WG.Action(this.confirm_window, {
                        value: "width",
                        to: 0.01,
                        duration:200,
                        delay: 0,
                        easing: WG.Easing.easeInExpo,
                        onComplete: ()=>{
                            this.confirm_window.background.destroy();
                            this.confirm_window.destroy();
                            this.confirm_window=null;
                        }
                    });
                    return true;
                }
                else return false;
            }
            else return false;            
        };
        
        new WG.Sprite('confirm_bg.png', {
            parent: this.confirm_window,
            alpha:0.9
        });
        let left_sprite = 'normal_button.png';
        if(type==1)
            left_sprite = 'negative_button.png';
        else if(type==2)
            left_sprite = 'positive_button.png';
        else if(type==3)
        {
            left_sprite = 'positive_button.png';
            this.createBtn({ //왼 버튼
                parent: this.confirm_window,
                x:0,
                y:-50,
                sprite: 'i_button.png',
                callback: () => {
                    this.terms_window_open();
                }
            });
        }

        if(justok)
        {
            this.createBtn({ //왼 버튼
                parent: this.confirm_window,
                x:0,
                y:95,
                sprite: 'normal_long_button.png',
                text:Info.lang("confirm2"),
                fontSize:cSize,
                textFill: 0xffffff,
                callback: () => {
                    if(pcallback!=null) pcallback();
                    quit();
                }
            });
            if(!forced) backbutton(quit);
        }
        else
        {
            let confirm_button = this.createBtn({ //왼 버튼
                parent: this.confirm_window,
                x:-100,
                y:95,
                sprite: left_sprite,
                callback: () => {
                    if(pcallback!=null) pcallback();
                    quit();
                }
            });

            new WG.Text(Info.lang(cText), {
                parent: confirm_button,
                fontFamily: 'NotoSansKR-Regular',
                fontSize: cSize * Info.langScale(cText),
                fontWeight:'bold',
                align:"center",
                fill: 0xffffff
            });

            this.createBtn({ //오 버튼
                parent: this.confirm_window,
                x:100,
                y:95,
                sprite: 'normal_button.png',
                text:Info.lang('cancel'),
                textFill: 0xffffff,
                callback: () => {
                    if(ncallback!=null) ncallback();
                    quit();
                }
            });
            if(!forced) backbutton(quit);
        }

        if(title==""){
            this.confirm_window.message = new WG.Text(Info.lang(message), {
                parent: this.confirm_window,
                fontFamily : 'NotoSansKR-Regular',
                y:-40,
                fontSize: 24*Info.langScale(message),
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                align:"center",
                multiStyle:{
                    "grade5":{
                        fill:0xda0000
                    },
                    "yellow" : { fill: 0xeaca78 },
                    "gray": {
                        fill: 0xaaaaaa
                    }
                }
            });
        }
        else{
            this.confirm_window.message = new WG.Text(Info.lang(message), {
                parent: this.confirm_window,
                fontFamily : 'NotoSansKR-Regular',
                y:20,
                fontSize: 24*Info.langScale(message),
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                align:"center",
                multiStyle:{
                    "grade5":{
                        fill:0xda0000
                    },
                    "yellow" : { fill: 0xeaca78 },
                    "gray": {
                        fill: 0xaaaaaa
                    }
                }
            });
            new WG.Text(Info.lang(title), {
                parent: this.confirm_window,
                fontFamily : 'NotoSansKR-Regular',
                y:-110,
                fontSize: 24*Info.langScale(title),
                fill: 0xaaaaaa,
                stroke: 0x000000,
                strokeThickness: 3,
                align:"center",
                multiStyle:{
                    "grade5":{
                        fill:0xda0000
                    },
                    "yellow" : { fill: 0xeaca78 },
                    "gray": {
                        fill: 0xaaaaaa
                    }
                }
            });
        }



        this.confirm_window.scale.y=1;
        new WG.Action(this.confirm_window, {
            value: "scale",
            to: 1,
            duration:200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: ()=>{
                
            }
        });

        return this.confirm_window;
    }
    static alert(type=1,message="",opt={}) //alert 사용시 인포랭을 쓰면 안됩니다.
    {
        let ax=(this.UIScreen.width)/2;
        let ay=(this.UIScreen.height)/4;
        for(let x=0;x<this.alert_list.length;x++)
        {
            if(this.alert_list[x].alpha<0.02)
            {
                this.alert_list[x].destroy();
                delete this.alert_list.splice(x--,1)[0].destroy();
            }
            else
            {
                new WG.Action(this.alert_list[x], {
                    value: "y",
                    to: ay-(65*(this.alert_list.length-x)),
                    duration:200,
                    delay: 0,
                    easing: WG.Easing.easeOutBack
                });
            }
        }
        let alert_cont = new WG.Container({ // 위왼 
            parent: this.rootCont,
            x:ax,
            y:ay,
            scale:0.01,
            alpha:0.75,
            zOrder:-9999
        });
        new WG.Sprite('alert.png', {
            parent: alert_cont
        });
        if(type==3)
        {
            let item = Info.item(message);
            if(item)
            {
                let alert_text = new WG.Text(Info.vText(Info.lang("get_item"),{grade:item.grade,name:Info.lang(item.name),count:opt.count||1}), {
                    parent: alert_cont,
                    fontFamily : 'NotoSansKR-Regular',
                    fontSize: 22,
                    fill: 0xffffff,
                    stroke: 0x000000,
                    strokeThickness: 3,
                    multiStyle: { 
                        "grade0" : { fill: Info.cGrade(0) },
                        "grade1" : { fill: Info.cGrade(1) },
                        "grade2" : { fill: Info.cGrade(2) },
                        "grade3" : { fill: Info.cGrade(3) },
                        "grade4" : { fill: Info.cGrade(4) },
                        "grade5" : { fill: Info.cGrade(5) },
                        "grade6" : { fill: Info.cGrade(6) }
                    }
                });
                //console.log(alert_text.width);
                //console.log(alert_text.anchor);
                //let posx=alert_text.width+10;
                // new WG.Sprite(item.img, {
                //     parent: alert_cont,
                //     x:-posx/2,
                //     scale:Info.img_adj(item.img),
                //     scaleMode:Info.pixel()
                // });
                
                // alert_text.anchor.x=0.5;
            }
        }
        else if(type==2)
        {
            let msg = Info.vText(Info.lang("belevel"),{level:message});
            let alert_text = new WG.Text(msg, {
                parent: alert_cont,
                fontFamily : 'NotoSansKR-Regular',
                fontSize: 22,
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                multiStyle: { 
                  "yellow" : { fill: 0xeaca78 }
                }
            });
            alert_text.anchor.y=0.5;
        }
        else if(type==4)
        {
            new WG.Text(Info.lang(message), {
                parent: alert_cont,
                fontFamily : 'NotoSansKR-Regular',
                fontSize: 22*Info.langScale(message),
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                multiStyle: { 
                  "yellow" : { fill: 0xeaca78 }
                }
            });
        }
        else if(type==1)
        {
            new WG.Text(Info.lang(message), {
                parent: alert_cont,
                fontFamily : 'NotoSansKR-Regular',
                fontSize: 22*Info.langScale(message),
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3
            });

            if(opt.deny) soundManager.playSound("deny");
        }
        else
        {
            new WG.Text(Info.lang(message), {
                parent: alert_cont,
                fontFamily : 'NotoSansKR-Regular',
                fontSize: 22*Info.langScale(message),
                fill: 0xffffff,
                stroke: 0x000000,
                strokeThickness: 3,
                multiStyle: { 
                    "grade0" : { fill: Info.cGrade(0) },
                    "grade1" : { fill: Info.cGrade(1) },
                    "grade2" : { fill: Info.cGrade(2) },
                    "grade3" : { fill: Info.cGrade(3) },
                    "grade4" : { fill: Info.cGrade(4) },
                    "grade5" : { fill: Info.cGrade(5) },
                    "grade6" : { fill: Info.cGrade(6) }
                }
            });

            if(opt.deny) soundManager.playSound("deny");
        }
        
        alert_cont.scale.x=1;
        new WG.Action(alert_cont, {
            value: "scale",
            to: 1,
            duration:200,
            delay: 0,
            easing: WG.Easing.easeOutExpo,
            onComplete: ()=>{
                new WG.Action(alert_cont, {
                    value: "scale",
                    to: 0.9,
                    duration:2500,
                    delay: 0,
                    easing: WG.Easing.easeInCubic,
                    onComplete: ()=>{
                        
                    }
                });
                new WG.Action(alert_cont, {
                    value: "alpha",
                    to: 0.01,
                    duration:2500,
                    delay: 0,
                    easing: WG.Easing.easeInCubic,
                    onComplete: ()=>{
                        
                    }
                });
            }
        });
        this.alert_list.push(alert_cont);
    }
    static add_movable(cont)
    {
        cont.onMove=false;
        cont.origin_pos = {x:cont.x,y:cont.y};
        cont.pointer_pos = {x:0,y:0};
        cont.on('pointerdown', (e) => {
            //console.log(e.data);
            cont.onMove=true;
            cont.origin_pos = {x:cont.x,y:cont.y};
            cont.pointer_pos.x = e.data.global.x;
            cont.pointer_pos.y = e.data.global.y;

            if(this.type=="game") this.onHand();
        });
        cont.on('pointermove', (e) => {
            if(cont.onMove)
            {
                let pos = {
                    x:e.data.global.x,
                    y:e.data.global.y
                }
                cont._onMove=true;
                let diff = {
                    x:pos.x-cont.pointer_pos.x,
                    y:pos.y-cont.pointer_pos.y
                };
                cont.x = cont.origin_pos.x + (diff.x*(1/WG.Screen.widthRatio)*this.UIScreen.wr);
                cont.y = cont.origin_pos.y + (diff.y*(1/WG.Screen.heightRatio)*this.UIScreen.hr);

                if(this.type=="game") this.onHand();
            }
        });
        cont.on('pointerup', (e) => {
            cont.onMove = false;
            cont._onMove = false;
            cont.origin_pos = {x:cont.x,y:cont.y};
            cont.pointer_pos = {x:0,y:0};
            if(this.type=="game") this.onHand();
        });
        cont.on('pointerupoutside', (e) => {
            cont.onMove = false;
            cont._onMove = false;
            cont.origin_pos = {x:cont.x,y:cont.y};
            cont.pointer_pos = {x:0,y:0};
            if(this.type=="game") this.onHand();
        });
    }
    static infinite_scroll(cont,buttons=[],cell_height,cell_count=6,default_y=0)
    {//버튼들 사이즈가 동일하다고 가정해야 합니다.
        cont.inf_height = cell_height * cell_count;
        cont.scroll_y = default_y;//cell_height * buttons.length - (cont.inf_height/2);
        cont.scroll_max = cell_height * buttons.length - (cont.inf_height/2);
        for(let x=0;x<buttons.length;x++)
        {
            buttons[x].inf_no = x;
            buttons[x].oy = x*cell_height;
            buttons[x].x = 0;
            buttons[x].y = 0;
            buttons[x].visible = false;
        }

        cont.on('pointerdown', (e) => {
            cont.onScroll = true;
            cont.sy = e.data.global.y;
            cont.ey = cont.sy;
            if(this.type=="game") this.onHand();
        });
        cont.on('pointerup', (e) => {
            cont.onScroll = false;
            this.onScroll = false;
            cont.sy = e.data.global.y;
            cont.ey = cont.sy;
            if(this.type=="game") this.onHand();
        });
        cont.on('pointerupoutside', (e) => {
            cont.onScroll = false;
            this.onScroll = false;
            cont.sy = e.data.global.y;
            cont.ey = cont.sy;
            if(this.type=="game") this.onHand();
        });
        cont.on('pointermove', (e) => {
            if(cont.onScroll)
            {
                cont.sy = e.data.global.y;
                let move = (cont.sy-cont.ey) * (1/WG.Screen.heightRatio);
                this.onScroll=true;

                cont.scroll_y += move;
                if(cont.scroll_y>cont.scroll_max) cont.scroll_y = cont.scroll_max;
                if(cont.scroll_y<0) cont.scroll_y = 0;
                //console.log(cont.scroll_y);
                cont.ey = cont.sy;
                cont.ref();
                if(this.type=="game") this.onHand();
            }
        });

        cont.ref = () => {
            for(let x=0;x<buttons.length;x++)
            {
                
                if(Math.abs(buttons[x].oy - cont.scroll_y)<=(cont.inf_height/2))
                {
                    buttons[x].visible = true;
                    buttons[x].y = (cont.inf_height/2) - (buttons[x].oy - cont.scroll_y)
                    if(buttons[x].y<=cell_height)
                        buttons[x].alpha = (buttons[x].y/cell_height)*0.8+0.2;
                    else if(buttons[x].y>=cont.inf_height-cell_height*2)
                        buttons[x].alpha = (1-(buttons[x].y-(cont.inf_height-cell_height*2))/cell_height)*0.8+0.2;
                    //if(x==0) console.log(buttons[x].y);
                }
                else
                {
                    buttons[x].x = 0;
                    buttons[x].y = 0;
                    buttons[x].visible = false;
                }
                    
            }   
        }
        cont.ref();
    }
    static add_scrolling(cont,type='vertical',margin={top:0,bottom:0,left:0,right:0},scale=1,visibly=true,zoom=false,pointupcallback=null)
    {
        let now = new Date().getTime();
        cont.origin_pos = {x:cont.x,y:cont.y};
        cont.move_pos = {x:cont.x,y:cont.y};
        cont.pointer_pos = {x:0,y:0};
        cont.pointer_move_pos = {x:0,y:0};
        cont.onScroll = false;
        cont.zoom = zoom;
        cont.pos = {};
        cont.r1 = null;
        cont.r2 = null;
        cont.refresh_time = now;
        cont.scrollMoveY = 0;
        cont.scrollMoveX = 0;
        cont.scroll_type=type;
        cont.scroll_scale = scale;
        cont.pointupcallback = pointupcallback;
        if(visibly) this.child_ref(cont,now);
        cont.set_pos = (x=null,y=null) => {
            if(x!=null){
                cont.x=x*cont.scale.x;
                cont.move_pos.x=cont.x;
                cont.scrollMoveX = 0;
            }
            if(y!=null){
                cont.y=y*cont.scale.y;
                cont.move_pos.y=cont.y;
                cont.scrollMoveY = 0;
            }
            if(visibly) this.child_ref(cont,new Date().getTime());
        }
        cont.on('pointerdown', (e) => {
            //console.log(e.data);
            cont.onScroll = true;
            cont.pointer_pos.x = e.data.global.x;
            cont.pointer_pos.y = e.data.global.y;
            cont.scrollMoveX = 0;
            cont.scrollMoveY = 0;

            if(this.type=="game") this.onHand();
            
            if(cont.zoom)
                cont.pos[e.data.identifier] = e.data.global;
            // this.movePointer(e.data.global, "down");
        });
        cont.on('pointerup', (e) => {
            cont.onScroll = false;
            this.onScroll = false;
            cont.move_pos.x=cont.x;
            cont.scrollMoveX = 0;
            cont.move_pos.y=cont.y;
            cont.scrollMoveY = 0;

            for(let row in cont.pos)
                delete cont.pos[row];
            //delete cont.pos[e.data.identifier];
            cont.r1=null;
            cont.r2=null;

            if(this.type=="game") this.onHand();

            if(visibly) this.child_ref(cont,new Date().getTime());
            if(cont.pointupcallback) cont.pointupcallback();
            // this.movePointer(e.data.global, "up");
        });
        cont.on('pointerupoutside', (e) => {
            cont.onScroll = false;
            this.onScroll = false;
            cont.move_pos.x=cont.x;
            cont.scrollMoveX = 0;
            cont.move_pos.y=cont.y;
            cont.scrollMoveY = 0;

            for(let row in cont.pos)
                delete cont.pos[row];
            //delete cont.pos[e.data.identifier];
            cont.r1=null;
            cont.r2=null;

            if(this.type=="game") this.onHand();

            if(visibly) this.child_ref(cont,new Date().getTime());
            // this.movePointer(e.data.global, "up");
        });
        cont.on('pointermove', (e) => {
            
            if(this.type=="game") this.onHand();

            let first = null;
            let last = null;
            for(let row in cont.pos)
            {
                if(first) last = first;
                first = row;
                if(row==e.data.identifier)
                {
                    cont.pos[row] = e.data.global;
                }
            }

            if(first&&last)
            {
                if(cont.r1)
                {
                    cont.r2 = Calc.getDistance(cont.pos[first],cont.pos[last]);
                    let rate = cont.r2/cont.r1 -1;
                    if(Math.abs(rate)>0.001)
                    {
                        //console.log(cont.scale.x,rate);
                        cont.scale = cont.scale.x + rate;
                        if(cont.scale.x<0.6) cont.scale=0.6;
                        if(cont.scale.x>1.4) cont.scale=1.4;
                        cont.r1=cont.r2;
                    }
                    
                }
                else
                {
                    cont.r1 = Calc.getDistance(cont.pos[first],cont.pos[last]);
                }
            }
            else{
                cont.pointer_move_pos = e.data.global;
                if(cont.onScroll)
                {
                    //console.log(cont.pointer_move_pos,cont.pointer_pos);
                    if(cont.scroll_type=='vertical'||cont.scroll_type=='all'){
                        cont.scrollMoveY = cont.pointer_move_pos.y - cont.pointer_pos.y;
                        if(Math.abs(cont.scrollMoveY * (1/WG.Screen.heightRatio))>10)
                            this.onScroll=true;
                        cont.y = cont.move_pos.y + cont.scrollMoveY * (1/WG.Screen.heightRatio) * this.UIScreen.hr;
                        if(cont.y<(this.UIScreen.height + this.UIScreen.heightExt) - (cont.height/cont.scroll_scale) - margin.bottom) cont.y = (this.UIScreen.height + this.UIScreen.heightExt) - (cont.height/cont.scroll_scale) - margin.bottom;
                        if(cont.y > 0 + margin.top)cont.y = 0 + margin.top;
                    }
                    if(cont.scroll_type=='horizontal'||cont.scroll_type=='all'){
                        cont.scrollMoveX = cont.pointer_move_pos.x - cont.pointer_pos.x;
                        if(Math.abs(cont.scrollMoveX * (1/WG.Screen.widthRatio))>10)
                            this.onScroll=true;
                        cont.x = cont.move_pos.x + cont.scrollMoveX * (1/WG.Screen.widthRatio) * this.UIScreen.wr;
                        if(cont.x<(this.UIScreen.width + this.UIScreen.widthExt) - (cont.width/cont.scroll_scale) - margin.right) cont.x = (this.UIScreen.width + this.UIScreen.widthExt) - (cont.width/cont.scroll_scale) - margin.right;
                        if(cont.x > 0 + margin.left)cont.x = 0 + margin.left;
                    }
                    let now = new Date().getTime();
                    if(cont.refresh_time<now)
                    {
                        //this.child_ref(cont,now);
                        
                    }
                    
                }
            }
            
            // this.movePointer(e.data.global, "move");
        });
    }
    static child_ref(cont,now)
    {
        let left = {v:999999999,no:-1};
        let right = {v:-999999999,no:-1};
        let top = {v:999999999,no:-1};
        let bot = {v:-999999999,no:-1};
        if(cont)
        {
            if(cont.scroll_type=="vertical")
            {
                let height = this.UIScreen.h;
                for(let x=0;x<cont.children.length;x++)
                {//보이는 아이들만 보여주기
                    let gPos = cont.children[x].getGlobalPosition();
                    
                    if(top.v>gPos.y){
                        top.v = gPos.y;
                        top.no = x;
                    }
                    if(bot.v<gPos.y){
                        bot.v = gPos.y;
                        bot.no = x;
                    }
                    if(gPos.y<height+cont.children[x].height+(height/2)&&gPos.y>0-height-(height/2))
                    {
                        if(!cont.children[x].visible)
                            cont.children[x].visible=true;
                    }
                    else
                    {
                        if(cont.children[x].visible)
                            cont.children[x].visible=false;
                    }
                }
                if(top.no!=-1) cont.children[top.no].visible=true;
                if(bot.no!=-1) cont.children[bot.no].visible=true;
            }
            else if(cont.scroll_type=="all")
            {
                let width = this.UIScreen.w;
                let height = this.UIScreen.h;
                for(let x=0;x<cont.children.length;x++)
                {//보이는 아이들만 보여주기
                    let gPos = cont.children[x].getGlobalPosition();
                    if(left.v>gPos.x){
                        left.v = gPos.x;
                        left.no = x;
                    }
                    if(right.v<gPos.x){
                        right.v = gPos.x;
                        right.no = x;
                    }
                    if(top.v>gPos.y){
                        top.v = gPos.y;
                        top.no = x;
                    }
                    if(bot.v<gPos.y){
                        bot.v = gPos.y;
                        bot.no = x;
                    }
                    if(gPos.y<height+(height/2)+cont.children[x].height&&gPos.y>0-height-(height/2) && gPos.x<width+cont.children[x].width+(width/2)&&gPos.x>0-width-(width/2))
                    {
                        if(!cont.children[x].visible)
                            cont.children[x].visible=true;
                    }
                    else
                    {
                        if(cont.children[x].visible)
                            cont.children[x].visible=false;
                    }
                }
                if(left.no!=-1) cont.children[left.no].visible=true;
                if(right.no!=-1) cont.children[right.no].visible=true;
                if(top.no!=-1) cont.children[top.no].visible=true;
                if(bot.no!=-1) cont.children[bot.no].visible=true;
            }
            else if(cont.scroll_type=="horizontal")
            {
                let width = this.UIScreen.w;
                for(let x=0;x<cont.children.length;x++)
                {//보이는 아이들만 보여주기
                    let gPos = cont.children[x].getGlobalPosition();
                    if(left.v>gPos.x){
                        left.v = gPos.x;
                        left.no = x;
                    }
                    if(right.v<gPos.x){
                        right.v = gPos.x;
                        right.no = x;
                    }
                    if(gPos.x<width+cont.children[x].width+(width/2)&&gPos.x>0-width-(width/2))
                    {
                        if(!cont.children[x].visible)
                            cont.children[x].visible=true;
                    }
                    else
                    {
                        if(cont.children[x].visible)
                            cont.children[x].visible=false;
                    }
                }
                if(left.no!=-1) cont.children[left.no].visible=true;
                if(right.no!=-1) cont.children[right.no].visible=true;
            }
            cont.refresh_time = now+1000;
        }
        
    }
}
export default UI;