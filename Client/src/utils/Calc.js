'use strict';
import Info from './info';

Math.radians = function (degrees) {
    return degrees * Math.PI / 180;
};

export default class Calc {


    static rgbToHex(r, g, b) {
        return "0x" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }


    /*static getExp(level)
    {
        level--;
		return Math.pow(level,5);
    }
    static getLevel(exp)
    {
        let level = Math.floor(Math.pow(exp,1/5))+1;
        return level;
    }*/
    static easeInQuint(x) {
        return x * x * x * x * x;
    }
    static getDistance(pos1, pos2, max = Infinity) {
        /* A to B 거리계산 */
        let disX = pos1.x - pos2.x;
        let disY = pos1.y - pos2.y;
        return Math.min(max, Math.sqrt((disX * disX) + (disY * disY)));
    }
    static dayStamp(date = new Date()) {
        let ts = date.realTime();
        ts = ts - (date.getTimezoneOffset() * 60000);
        ts = Math.floor(ts / 86400000);
        return ts;
    }
    static moveToPos(startPos, endPos, t) {
        /* A To B 시간값 바탕으로 값 결정 0 ~ 1 (0 = A , 1 = B) */

        let time = Math.min(t, 1);
        time = this.easeInQuint(time);
        return {
            x: startPos.x + (endPos.x - startPos.x) * time,
            y: startPos.y + (endPos.y - startPos.y) * time,
        }
    }
    static moveToPosCurve(startPos, endPos, t, r, s = 1) {
        /*  A To B 시간값 바탕으로 값 결정 0 ~ 1 (0 = A , 1 = B) */
        let time = Math.min(t, 1);
        s *= 1000; //초기값보정
        r -= Math.PI / 2; //초기값보정
        let guide = {
            x: startPos.x + Math.cos(r) * s,
            y: startPos.y + Math.sin(r) * s
        };

        //console.log(guide);
        //console.log(endPos);
        //console.log(t);
        guide = this.moveToPos(guide, endPos, time);

        return this.moveToPos(startPos, guide, time)
        // return {
        //     x: startPos.x + (guide.x - startPos.x) * time,
        //     y: startPos.y + (guide.y - startPos.y) * time,
        // }
    }
    static getDirection(pos, tPos, dir, option = 0) {
        /*  a >> b 의 방향 각도 radian 0 ~ Math.PI * 2 */
        let x = tPos.x - pos.x;
        let nDir = dir;
        if ((tPos.y - pos.y) != 0 || (tPos.x - pos.x) != 0) {
            nDir = Math.atan((tPos.y - pos.y) / (tPos.x - pos.x)) + Math.PI / 2;
            if (x < 0) nDir += Math.PI;
        }
        return nDir + option; // 계산 이후 옵션 값을 더해줌
    }
    static getNeedExp(level) {
        let exp1 = this.getExp(level);
        level++;
        let exp2 = this.getExp(level);
        return exp2 - exp1;
    }

    static getRandomInt(min, max) {
        min = Math.ceil(min);
        max = Math.floor(max) + 1;
        return Math.floor(Math.random() * (max - min)) + min; //최댓값은 제외, 최솟값은 포함
    }

    static levelColor(count) {
        let red = (count - 30) / 15;
        let green = (30 - count) / 15;
        let blue1 = (count) / 15;
        let blue2 = (count - 45) / 15;
        if (red >= 1) red = 1;
        if (red <= 0) red = 0;
        if (green >= 1) green = 1;
        if (green <= 0) green = 0;
        if (blue1 >= 1) blue1 = 1;
        if (blue1 <= 0) blue1 = 0;
        if (blue2 >= 1) blue2 = 1;
        if (blue2 <= 0) blue2 = 0;
        let blue = blue1 - blue2;
        red = Math.floor(255 * red);
        green = Math.floor(255 * green);
        blue = Math.floor(255 * blue);

        return this.rgbToHex(red, green, blue);
    }

    static levelColor2(count, type = 1) {

        if (type == 1) {
            let red = count / 50;
            let green = 2 - count / 50;
            if (red >= 1) red = 1;
            if (red <= 0) red = 0;
            if (green >= 1) green = 1;
            if (green <= 0) green = 0;

            red = Math.floor(255 * red);
            green = Math.floor(255 * green);

            return this.rgbToHex(red, green, 0);
        } else if (type == 2) {
            let red = count / 50;
            let blue = 2 - count / 50;
            if (red >= 1) red = 1;
            if (red <= 0) red = 0;
            if (blue >= 1) blue = 1;
            if (blue <= 0) blue = 0;

            red = Math.floor(255 * red);
            blue = Math.floor(255 * blue);

            return this.rgbToHex(red, 0, blue);
        } else if (type == 3) {
            let red = count / 50;
            let green = 2 - count / 50;
            let blue = 2 - count / 50;
            if (red >= 1) red = 1;
            if (red <= 0) red = 0;
            if (green >= 1) green = 1;
            if (green <= 0) green = 0;
            if (blue >= 1) blue = 1;
            if (blue <= 0) blue = 0;

            red = Math.floor(255 * red);
            blue = Math.floor(255 * blue);
            green = Math.floor(255 * green);

            return this.rgbToHex(red, green, blue);
        }


    }

    static Trapezoidal(p1, p2, s1, s2) {
        let path = [];

        let sub = this.sub_pos(p2, p1);
        let angle = this.getAngle(sub) - Math.PI / 2;
        //console.log(angle);
        let path1 = {
            "x": s1,
            "y": 0
        };
        let path2 = {
            "x": s2,
            "y": 0
        };
        let path3 = {
            "x": -s2,
            "y": 0
        };
        let path4 = {
            "x": -s1,
            "y": 0
        };
        path1 = this.add_pos(p1, this.vecterRotate(path1, angle));
        path2 = this.add_pos(p2, this.vecterRotate(path2, angle));
        path3 = this.add_pos(p2, this.vecterRotate(path3, angle));
        path4 = this.add_pos(p1, this.vecterRotate(path4, angle));

        path.push(path1.x);
        path.push(path1.y);
        path.push(path2.x);
        path.push(path2.y);
        path.push(path3.x);
        path.push(path3.y);
        path.push(path4.x);
        path.push(path4.y);

        return path;
    }

    static fitToPath(path, x, y, r) {
        for (var i = 0; path.length > i; i += 2) {
            let pos = {
                "x": path[i],
                "y": path[i + 1]
            };
            pos = this.vecterRotate(pos, r);
            path[i] = x + pos.x;
            path[i + 1] = y + pos.y;
        }

        return path;
    }

    static moveanchorpath(path, w, h) {
        w = w / 2;
        h = h / 2;
        for (var i = 0; path.length > i; i += 2) {
            path[i] = path[i] - w;
            path[i + 1] = path[i + 1] - h;
        }
    }

    static vecterRotate(v, r) {
        let rv = {
            x: 0,
            y: 0
        };
        rv.x = v.x * Math.cos(r) - v.y * Math.sin(r);
        rv.y = v.x * Math.sin(r) + v.y * Math.cos(r);
        return rv;
    }

    static isNumeric(data) {
        return !isNaN(data);
    }

    static temp_variable(kind, _s, l,type="monster") {
        let s = {};
        if(l)
        {
            for(let row in _s) s[row] = _s[row]*l;
        }

        //console.log(s);


        let variable = 0;
        switch (kind) {
            case 'str':
            case 'dex':
            case 'int':
            case 'hea':
            case 'luc':
            case 'wil':
                return s[kind];
                break;
            case 'MAXHP':
                variable = 200 * s.hea;
                break;
            case 'MAXMP':
                variable = Math.floor((1 - 500 / (500 + 2 * s.wil)) * 750 + 250);
                break;
            case 'recHP':
                let rechp = (1 - Math.pow(0.99979, s.hea)) * 1000;
                //if(rechp > 0.17) rechp = 0.17;
                //rechp = Math.ceil(this.hp * rechp);
                variable = rechp;
                break;
            case 'recMP':
                let recmp = (1 - Math.pow(0.99979, s.int)) * 100;
                //if(recmp > 0.14) recmp = 0.14;
                //recmp = Math.ceil(this.mp * recmp);
                variable = recmp;
                break;
            case 'absHP':
                variable = 0;
                break;
            case 'absMP':
                variable = 0;
                break;
            case 'PDamage':
                variable = 100 + 8 * s.str;
                if (type == "monster") variable = variable / 2;
                break;
            case 'SDamage':
                variable = 100 + 6 * s.int;
                break;
            case 'RDamage':
                variable = 1 - Math.pow(0.999963, s.dex);
                break;
            case 'avoid':
                variable = 5 * s.luc;
                break;
            case 'avoidRate':
                let avoid = this.temp_variable('avoid', s,1,type);
                variable = (0.3354 * (1 - Math.pow(0.99979, avoid)));
                break;
            case 'PCritical': //기본 1.1 +(0.005힘+0.0025민첩+0.00125의지)/3
                variable = 1.1 + (0.005 * s.str) / 3;
                break;
            case 'SCritical':
                variable = 1.4 + (0.0009 * s.int);
                break;
            case 'critical':
                variable = 4 * s.luc;
                break;
            case 'PCriticalRate':
                variable = 0.08 * (1 - Math.pow(0.9998, this.get_variable('critical', s))) + 0.3;
                break;
            case 'SCriticalRate':
                variable = 0.08 * (1 - Math.pow(0.9998, this.get_variable('critical', s))) + 0.3;
                break;
            case 'sDefence':
                variable = 5 * s.wil;
                break;
            case 'sDefenceRate':
                let sDefence = this.temp_variable('sDefence', s,1,type);
                variable = (72.89 * (1 - Math.pow(0.99979, sDefence))) / 100;
                break;
            case 'defence':
                variable = 4 * s.hea;
                break;
            case 'defenceRate':
                let defence = this.temp_variable('defence', s,1,type);
                //console.log(defence);
                variable = (85.54 * (1 - Math.pow(0.99979, defence))) / 100;
                break;
            case 'penetration':
                variable = (0.5 - 500 / (s.wil + 1000));
                break;
            case 'attackSpeed_':
                variable = Math.floor(1000 / this.temp_variable('attackSpeed', s,1,type));
                break;
            case 'attackSpeed':
                variable = (2 - 100 / (100 + s.dex));
                break;
            case 'moveSpeed':
                variable = Math.floor(100 * (1 - Math.pow(0.99979, s.str))) + s.move_speed;
                break;
            case 'range':
                variable = s.range;
                break;
            case 'rRange': //rRange lRange는 hero를 위한 값
                variable = this.temp_variable('range', s,1,type);
                break;
            case 'lRange':
                variable = 50;
                break;
            case 'knockback':
                variable = 0;
                break;
            case 'recCool':
                variable = (1 - Math.pow(0.99996, s.dex));
                break;
            case 'dropRate':
                //variable = Math.pow(s.luc,1/2)/100 + (s.add[kind]||0) + (this.cValue[kind]||0);
                variable = 0;
                break;
            case 'combat':
                let combat = 0;
                combat += this.temp_variable("PDamage", s,1,type) * this.temp_variable("attackSpeed", s,1,type);
                combat += this.temp_variable("SDamage", s,1,type);
                combat += (this.temp_variable("MAXHP", s,1,type) * (this.temp_variable("defenceRate", s,1,type) + this.temp_variable("sDefenceRate", s,1,type))) + this.temp_variable("MAXMP", s,1,type);
                combat += this.temp_variable("critical", s,1,type);
                return Math.floor(combat);
            default:
                return 0;
        }
        switch (kind) {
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
            case 'dropRate':
                return Math.round(variable * 10000) / 10000;
            case 'moveSpeed':
                if (variable < 0) return 0;
                return Math.round(variable);
            case 'MAXHP':
            case 'recHP':
                let mhp = Math.round(variable);
                if (mhp < 1)
                    return 1;
                else
                    return mhp;
            default:
                return Math.round(variable);
        }


    }


    static levelColorR(count) {
        count = 60 - count;
        if (count <= 0) count = 1;
        let red = (count - 30) / 15;
        let green = (30 - count) / 15;
        let blue1 = (count) / 15;
        let blue2 = (count - 45) / 15;
        if (red >= 1) red = 1;
        if (red <= 0) red = 0;
        if (green >= 1) green = 1;
        if (green <= 0) green = 0;
        if (blue1 >= 1) blue1 = 1;
        if (blue1 <= 0) blue1 = 0;
        if (blue2 >= 1) blue2 = 1;
        if (blue2 <= 0) blue2 = 0;
        let blue = blue1 - blue2;
        red = Math.floor(255 * red);
        green = Math.floor(255 * green);
        blue = Math.floor(255 * blue);

        return this.rgbToHex(red, green, blue);
    }
    static vSubLength(vec1, vec2, length) {
        let vec = this.sub_pos(vec2, vec1);
        vec = this.normalize(vec);
        vec.x *= length;
        vec.y *= length;
        vec = this.add_pos(vec2, vec);
        return vec;
    }
    static vAddLength(vec1, vec2, length) {
        let vec = this.sub_pos(vec1, vec2);
        vec = this.normalize(vec);
        vec.x *= length;
        vec.y *= length;
        vec = this.add_pos(vec2, vec);
        return vec;
    }
    static normalize(vec) {
        let _vec = {
            x: vec.x,
            y: vec.y,
            len: Math.sqrt(vec.x * vec.x + vec.y * vec.y)
        };
        let len = _vec.len;
        if (len > 0) {
            _vec.x = _vec.x / len;
            _vec.y = _vec.y / len;
        }
        _vec.len = len;
        return _vec;

    }
    static addVelocity(nomalVec, power) {
        let absVec = {
            "x": Math.abs(nomalVec.x),
            "y": Math.abs(nomalVec.y)
        };
        let vec = {
            "x": nomalVec.x / (absVec.x + absVec.y),
            "y": nomalVec.y / (absVec.x + absVec.y)
        };
        vec.x = vec.x * power;
        vec.y = vec.y * power;
        return vec;
    }
    static aimGotPower(aim, power) {
        let vec = {
            "x": aim.x,
            "y": aim.y
        };
        vec.x = vec.x * power;
        vec.y = vec.y * power;
        return vec;
    }
    static getAngleDist(v1, v2) {
        let a1 = this.getAngle(v1);
        let a2 = this.getAngle(v2);
        return Math.abs(a2 - a1);
    }
    static getAngle(vec) {
        var angle = Math.atan2(vec.y, vec.x); //radians
        // you need to devide by PI, and MULTIPLY by 180:
        //var degrees = 180*angle/Math.PI;  //degrees
        return angle; //round number, avoid decimal fragments
    }
    static getLength(aim) {
        let vec = {
            "x": aim.x,
            "y": aim.y
        };
        let length = Math.pow(Math.abs(vec.x), 2) + Math.pow(Math.abs(vec.y), 2);
        length = Math.round(Math.sqrt(length) * 100);
        return length;
    }
    static sub_pos(pos1, pos2) {
        let pos = {
            x: pos2.x,
            y: pos2.y
        };
        pos.x = pos.x - pos1.x;
        pos.y = pos.y - pos1.y;
        return pos;

    }
    static stat_sum(s1, s2) {
        let s = Info.clone(s1);
        s.str = s1.str + s2.str;
        s.hea = s1.hea + s2.hea;
        s.int = s1.int + s2.int;
        s.dex = s1.dex + s2.dex;
        s.wil = s1.wil + s2.wil;
        s.luc = s1.luc + s2.luc;
        return s;
    }
    static add_pos(pos1, pos2) {
        let pos = {
            "x": pos1.x + pos2.x,
            "y": pos1.y + pos2.y
        };
        return pos;
    }
    static getToday(timestamp) {
        let date = new Date(timestamp);
        let year = date.getFullYear();
        let month = ("0" + (1 + date.getMonth())).slice(-2);
        let day = ("0" + date.getDate()).slice(-2);
        let today = year + month + day
        return parseInt(today);
    }
    static getThisweek(timestamp) {
        let date = new Date(timestamp);
        let year = date.getFullYear();
        let week = date.getWeek();
        return parseInt(year +""+ week);
    }
    static getThismonth(timestamp) {
        let date = new Date(timestamp);
        let year = date.getFullYear();
        let month = ("0" + (1 + date.getMonth())).slice(-2);
        let today = year + month
        return parseInt(today);
    }
    static timeToRemain(timestamp) {
        let date = new Date(timestamp);
        let year = date.getUTCFullYear() - 1970;
        let month = date.getUTCMonth();
        let day = date.getUTCDate() - 1;
        let hour = date.getUTCHours();
        let min = date.getUTCMinutes();
        let second = date.getUTCSeconds();

        let str = second;
        if (year > 0) return year + "y";
        if (month > 0) return month + "m";
        if (day > 0) return day + "d";
        if (hour > 0) return hour + ":" + ("0" + min).slice(-2);
        if (min > 0) return min + ":" + ("0" + second).slice(-2);
        return second + "s";
    }
    static timeToRemainStr(timestamp,short=false) {
        let date = new Date(timestamp);
        let year = date.getUTCFullYear() - 1970;
        let month = date.getUTCMonth();
        let day = date.getUTCDate() - 1;
        let hour = date.getUTCHours();
        let min = date.getUTCMinutes();
        let second = date.getUTCSeconds();

        let str = "";
        if (year > 0) str += year + Info.lang("year") + " ";
        if (month > 0) str += month + Info.lang("month") + " ";
        if (day > 0) str += day + Info.lang("day") + " ";
        if (hour > 0) str += hour + Info.lang("hours") + " ";
        if(!short)
        {
            if (min > 0) str += min + Info.lang("minutes") + " ";
            if (second > 0) str += second + Info.lang("seconds") + " ";
        }
        return str;
    }
    static timeToStr(timestamp, year = false, day = true, time = false) {
        let date = new Date(timestamp);
        let str = "";
        if (year) str += date.getFullYear() + "-";
        if (day) str += ("0" + (date.getMonth() + 1)).slice(-2) + "-" + (("0" + date.getDate()).slice(-2));
        if (time) str += " " + ("0" + date.getHours()).slice(-2) + ":" + ("0" + date.getMinutes()).slice(-2) + ":" + ("0" + date.getSeconds()).slice(-2);
        return str
    }
    static timeToStrDay(timestamp, year = false, day = true, time = false) {
        let date = new Date(timestamp);
        let str = "";
        if (year) str += date.getFullYear() + "-";
        if (day) str += ("0" + (date.getMonth() + 1)).slice(-2) + "-" + (("0" + date.getDate()).slice(-2));
        if (time) str += " " + ("0" + date.getHours()).slice(-2) + ":" + ("0" + date.getMinutes()).slice(-2) + ":" + ("0" + date.getSeconds()).slice(-2);
        return str
    }
    static compression_number(number) {
        let str = "";
        if (number > 1000000000)
            str = this.NumberFormat(Math.floor(number / 1000000000)) + "B";
        else if (number > 1000000)
            str = this.NumberFormat(Math.floor(number / 1000000)) + "M";
        else
            str = this.NumberFormat(number);
        return str;
    }
    static stat_write(name, value,type="item") {
        switch (name) {
            case "range":
                value = Math.floor((value + 50) / 50 * 100) / 100 + "M";
                break;
            case "knockback":
            case "splash":
                value = Math.floor((value) / 50 * 100) / 100 + "M";
                break;
            case "cooltime":
                value = Math.floor(value / 1000) + "s";
                break;
            case "hpup_rate":
            case "mpup_rate":
            case "recHP":
            case "RDamage":
            case "attackSpeed":
                if(type!="item")
                {
                    value = Math.floor(value);
                    break;
                }
            case "absHP":
            case "penetration":
            case "PCritical":
            case "SCritical":
            case "defenceRate":
            case "sDefenceRate":
                value = Math.floor(value * 10000)/100 + "%";
                break;
            case "novice":
            case "exp":
            case "speed":
            case "linua":
            case "power":
                value = this.timeToRemainStr(value);
                break;
            default:
                value = Math.floor(value);
                break;
        }
        return value;
    }
    static passive_slot_level(number)
    {
        let arr = [0,20,45,70,110,150,200,250,300];
        let level = arr[number];
        if(level === undefined) level = 999;
        return level;
    }
    static active_slot_level(number)
    {
        let arr = [0,30,90,150];
        let level = arr[number];
        if(level === undefined) level = 999;
        return level;
    }
    static NumberFormat(num) {
        var regexp = /\B(?=(\d{3})+(?!\d))/g;
        return num.toString().replace(regexp, ',');
    }
    static passive_formula(type, param, level) {
        switch (type) {
            case 1:
                return Math.floor(0.15 * level + param / (level * level));
            case 2:
                return Math.floor(0.3 * level + param / level);
            case 3:
                return Math.floor(level / 4 + param / level);
            case 4:
                return Math.floor(level / 3);
            case 5:
                return Math.floor(0.18 * level + param / level);
            case 6:
                return Math.floor(0.1 * level + param / (level * level));
            case 7:
                return Math.floor(param * level);
        }
    }


}