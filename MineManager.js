var a;
exports.REFRESHMOVETIME =
    exports.MOVETIME =
    exports.WAITTIME =
    exports.STARTPOS =
    exports.SPACING_Y =
    exports.SPACING_X =
        void 0;
var $sweep_cell = require("./sweep_cell");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $tools = require("./Tools");
var $gameStorageManager = require("./GameStorageManager");
var $linkGameManager = require("./LinkGameManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var m = cc._decorator;
var b = m.ccclass;
m.property;
exports.SPACING_X = 72;
exports.SPACING_Y = 72;
exports.STARTPOS = {
    x: -398,
    y: 555
};
exports.WAITTIME = 0.2;
exports.MOVETIME = 0.2;
exports.REFRESHMOVETIME = 0.4;
var I = (function (e) {
    var t;

    function a() {
        var t = e.call(this) || this;
        t._levelCnf = null;
        t.levelKeyArr = [];
        t.game_ts = null;
        t.config = {
            unlock_level: 10
        };
        t.HP = 0;
        t.sweep_cell = [];
        t.game_state = $typeManager.GameState.None;
        t.ani_done_count = 0;
        t.DoubleCount = 0;
        t.select_cell = null;
        t.TipCard = [];
        t.uses = {};
        t.no_uses = {};
        t.lv_nums = [];
        t.next_click = null;
        return t;
    }
    __extends(a, e);
    t = a;
    Object.defineProperty(a, "Instance", {
        get: function () {
            if (t._instance) {
                //
            } else {
                t._instance = new t();
            }
            return t._instance;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(a.prototype, "levelCnf", {
        get: function () {
            return this._levelCnf;
        },
        enumerable: !1,
        configurable: !0
    });
    a.prototype.getLevelCnfByKey = function (e) {
        if (void 0 === e) {
            e = null;
        }
        if (null == e) {
            e = this.getCnfLv();
        }
        return this._levelCnf[e];
    };
    a.prototype.getCnfLv = function () {
        for (var e = $gameStorageManager.default.Instance.mineLevel; e > this.levelKeyArr.length; ) {
            e -= this.levelKeyArr.length;
        }
        return e;
    };
    a.prototype.initConfig = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e = this;
            return __generator(this, function () {
                return [
                    2,
                    new Promise(function (t) {
                        return __awaiter(e, void 0, void 0, function () {
                            var e;
                            var n;
                            var a = this;
                            return __generator(this, function (o) {
                                switch (o.label) {
                                    case 0:
                                        if (null != this._levelCnf) {
                                            return [3, 2];
                                        } else {
                                            return (
                                                (this._levelCnf = {}),
                                                [
                                                    4,
                                                    $resourceManager.default.Instance.loadRes(
                                                        "config/mine_config",
                                                        cc.JsonAsset,
                                                        $gameConst.Bundles.GameConfig
                                                    )
                                                ]
                                            );
                                        }
                                    case 1:
                                        e = o.sent();
                                        (n = e.json).level.forEach(function (e) {
                                            a._levelCnf[e.Key] = e;
                                            a.levelKeyArr.push(e.Key);
                                        });
                                        n.config.forEach(function (e) {
                                            a.config[e.Key] = e.Value;
                                        });
                                        console.log(this._levelCnf);
                                        t();
                                        o.label = 2;
                                    case 2:
                                        t();
                                        return [2];
                                }
                            });
                        });
                    })
                ];
            });
        });
    };
    Object.defineProperty(a.prototype, "SweepCells", {
        get: function () {
            return this.sweep_cell;
        },
        set: function (e) {
            this.sweep_cell = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(a.prototype, "GameState", {
        get: function () {
            return this.game_state;
        },
        set: function (e) {
            this.game_state = e;
        },
        enumerable: !1,
        configurable: !0
    });
    a.prototype.resetData = function () {
        var e = this.getLevelCnfByKey();
        this.SweepCells = [];
        this.HP = e.Hp_Init;
        this.GameState = $typeManager.GameState.None;
        this.DoubleCount = 0;
        this.ani_done_count = 0;
        this.select_cell = null;
        this.TipCard = [];
        this.uses = {};
        this.no_uses = {};
        this.next_click = null;
    };
    a.prototype.nextGame = function () {
        this.game_ts.game_group.removeAllChildren();
        this.resetData();
        this.createValue();
        this.game_ts.setDisplayInfo();
        this.game_ts.btnsAni();
    };
    a.prototype.restartGame = function () {
        this.game_ts.game_group.removeAllChildren();
        this.resetData();
        this.createValue();
        this.game_ts.setDisplayInfo();
    };
    a.prototype.revive = function () {
        var e = this.getLevelCnfByKey();
        this.HP = e.Hp_Init;
        this.game_ts.setDisplayInfo();
    };
    a.prototype.checkPointStraight = function (e, t) {
        var n = [];
        if (e.x == t.x) {
            var a;
            if (e.y > t.y) {
                a = e;
            } else {
                a = t;
            }
            var o;
            if (e.y < t.y) {
                o = e;
            } else {
                o = t;
            }
            var i = a.y - 1;
            var r = !1;
            if (i == o.y) {
                return {
                    result: !0,
                    path: n
                };
            }
            for (; i >= 0 && i != o.y; ) {
                if (null != this.SweepCells[i][e.x]) {
                    r = !0;
                    break;
                }
                n.push({
                    x: e.x,
                    y: i
                });
                i--;
            }
            if (0 == r) {
                return {
                    result: !0,
                    path: n
                };
            }
            n = [];
        } else if (e.y == t.y) {
            if (e.x > t.x) {
                a = e;
            } else {
                a = t;
            }
            if (e.x < t.x) {
                o = e;
            } else {
                o = t;
            }
            var s = a.x - 1;
            r = !1;
            if (s == o.x) {
                return {
                    result: !0,
                    path: n
                };
            }
            for (; s >= 0 && s != o.x; ) {
                if (null != this.SweepCells[e.y][s]) {
                    r = !0;
                    break;
                }
                n.push({
                    x: s,
                    y: e.y
                });
                s--;
            }
            if (0 == r) {
                return {
                    result: !0,
                    path: n
                };
            }
            n = [];
        }
        return {
            result: !1,
            path: n
        };
    };
    a.prototype.checkOneInflexionPoint = function (e, t) {
        if (e.x == t.x || e.y == t.y) {
            return {
                result: !1,
                path: []
            };
        }
        var n = {
            x: e.x,
            y: t.y
        };
        var a = {
            x: t.x,
            y: e.y
        };
        var o = this.SweepCells[n.y][n.x];
        var i = this.SweepCells[a.y][a.x];
        var r = [];
        if (null == o) {
            var s = this.checkPointStraight(e, n);
            var l = this.checkPointStraight(n, t);
            if (s.result && l.result) {
                return {
                    result: !0,
                    path: (r = r.concat(s.path, [n], l.path))
                };
            }
            r = [];
        }
        if (null == i) {
            s = this.checkPointStraight(e, a);
            l = this.checkPointStraight(a, t);
            if (s.result && l.result) {
                return {
                    result: !0,
                    path: (r = r.concat(s.path, [a], l.path))
                };
            }
            r = [];
        }
        return {
            result: !1,
            path: r
        };
    };
    a.prototype.checkTwoInflexionPoint = function (e, t) {
        var n = [];
        for (var a = e.x + 1; a < this.SweepCells[0].length && null == this.SweepCells[e.y][a]; ) {
            n.push({
                x: a,
                y: e.y
            });
            if (
                (i = this.checkOneInflexionPoint(
                    {
                        x: a,
                        y: e.y
                    },
                    t
                )).result
            ) {
                return {
                    result: !0,
                    path: (n = n.concat(i.path))
                };
            }
            a++;
        }
        n = [];
        for (a = e.x - 1; a >= 0 && null == this.SweepCells[e.y][a]; ) {
            n.push({
                x: a,
                y: e.y
            });
            if (
                (i = this.checkOneInflexionPoint(
                    {
                        x: a,
                        y: e.y
                    },
                    t
                )).result
            ) {
                return {
                    result: !0,
                    path: (n = n.concat(i.path))
                };
            }
            a--;
        }
        n = [];
        for (var o = e.y + 1; o < this.SweepCells.length && null == this.SweepCells[o][e.x]; ) {
            n.push({
                x: e.x,
                y: o
            });
            if (
                (i = this.checkOneInflexionPoint(
                    {
                        x: e.x,
                        y: o
                    },
                    t
                )).result
            ) {
                return {
                    result: !0,
                    path: (n = n.concat(i.path))
                };
            }
            o++;
        }
        n = [];
        for (o = e.y - 1; o >= 0 && null == this.SweepCells[o][e.x]; ) {
            var i;
            n.push({
                x: e.x,
                y: o
            });
            if (
                (i = this.checkOneInflexionPoint(
                    {
                        x: e.x,
                        y: o
                    },
                    t
                )).result
            ) {
                return {
                    result: !0,
                    path: (n = n.concat(i.path))
                };
            }
            o--;
        }
        return {
            result: !1,
            path: n
        };
    };
    a.prototype.checkRemove = function (e, t, n) {
        if (void 0 === n) {
            n = !1;
        }
        var a = this.checkPointStraight(e, t);
        return (
            (a.result ||
                (a = this.checkOneInflexionPoint(e, t)).result ||
                !!(a = this.checkTwoInflexionPoint(e, t)).result) &&
            (n && this.connectingLine(e, a.path, t), !0)
        );
    };
    a.prototype.connectingLine = function (e, t, a) {
        var o = t;
        o.push(a);
        o.unshift(e);
        var i = function (e) {
            var t = o[e];
            var a = null;
            if (e > 0) {
                a = o[e - 1];
            }
            var i = null;
            if (e < o.length - 1) {
                i = o[e + 1];
            }
            var s = cc.instantiate(r.game_ts.link);
            s.name = "" + e;
            s.parent = r.game_ts.game_group;
            s.zIndex = 14;
            var l = s.getChildByName("straight");
            var c = s.getChildByName("broken");
            s.position = cc.v3(
                exports.STARTPOS.x + t.x * exports.SPACING_X,
                exports.STARTPOS.y - t.y * exports.SPACING_Y
            );
            if (i) {
                if (t.x == i.x) {
                    l.angle = 0;
                } else {
                    t.y == i.y && (l.angle = 90);
                }
                if (a) {
                    if (t.x == a.x && t.x != i.x) {
                        (c.active = !0),
                            (l.active = !1),
                            t.y > a.y
                                ? t.x < i.x
                                    ? (c.angle = 180)
                                    : (c.angle = 270)
                                : t.x < i.x
                                ? (c.angle = 90)
                                : (c.angle = 0);
                    } else {
                        t.y == a.y &&
                            t.y != i.y &&
                            ((c.active = !0),
                            (l.active = !1),
                            t.x < a.x
                                ? t.y < i.y
                                    ? (c.angle = 90)
                                    : (c.angle = 180)
                                : t.y < i.y
                                ? (c.angle = 0)
                                : (c.angle = 270));
                    }
                } else {
                    t.x == i.x
                        ? (l.y = t.y < i.y ? -exports.SPACING_Y / 4 : exports.SPACING_Y / 4)
                        : t.y == i.y && (l.x = t.x < i.x ? exports.SPACING_X / 4 : -exports.SPACING_X / 4),
                        (l.height /= 2);
                }
            } else {
                if (a) {
                    if (t.x == a.x) {
                        (l.angle = 0), (l.y = t.y < a.y ? -exports.SPACING_Y / 4 : exports.SPACING_Y / 4);
                    } else {
                        t.y == a.y &&
                            ((l.angle = 90), (l.x = t.x < a.x ? exports.SPACING_X / 4 : -exports.SPACING_X / 4));
                    }
                    l.height /= 2;
                }
            }
            r.scheduleOnce(function () {
                s.destroy();
            }, 0.2);
        };
        var r = this;
        for (var s = 0; s < o.length; s++) {
            i(s);
        }
    };
    a.prototype.createValue = function () {
        $sDKUtils.SDKUtils.startRec();
        $soundManager.default.Instance.PlaySound("entrance");
        this.GameState = $typeManager.GameState.Aniing;
        var e = this.getLevelCnfByKey();
        var t = e.Brick_Layout.length;
        var a = e.Brick_Layout[0].length;
        var o = 0;
        var i = 0;
        e.Brick_Layout.forEach(function (e) {
            e.forEach(function (e) {
                if (1 == e) {
                    o++;
                } else {
                    if (e > 1) {
                        i++;
                    }
                }
            });
        });
        this.lv_nums = [];
        var r = $linkGameManager.default.Instance.cardIDArr.slice();
        for (var s = 0; s < e.Type_Count; s++) {
            var c = $tools.default.RandomInt(0, r.length);
            this.lv_nums.push(r[c]);
            r.splice(c, 1);
        }
        var u = [];
        var f = this.lv_nums.slice();
        console.log("拿到的卡片数目", f.length);
        this.uses = {};
        this.no_uses = {};
        var d = 0;
        for (s = 0; s < i / 2 + o / 2; s++) {
            var y = f[(c = $tools.default.RandomInt(0, f.length))];
            if (s < i / 2) {
                u.push(y);
            } else {
                if (u.includes(y)) {
                    null == this.uses[y] && (this.uses[y] = 0), (this.uses[y] += 2), (d += 2);
                } else {
                    null == this.no_uses[y] && (this.no_uses[y] = 0), (this.no_uses[y] += 2), (d += 2);
                }
            }
            f.splice(c, 1);
            if (f.length <= 0) {
                f = this.lv_nums.concat(f);
            }
        }
        $sDKUtils.SDKUtils.log("使用中", this.uses, d);
        $sDKUtils.SDKUtils.log("未使用", this.no_uses);
        this.setNumIndex();
        console.log("初始对数", u);
        var m = {};
        var b = [];
        for (var I = 0; I < t; I++) {
            for (var C = 0; C < a; C++) {
                if (null == this.SweepCells[I]) {
                    this.SweepCells[I] = [];
                }
                var S = e.Brick_Layout[I][C];
                if (0 != S) {
                    this.DoubleCount++;
                    var k = cc.instantiate(this.game_ts.sweep_cell);
                    k.parent = this.game_ts.game_group;
                    k.position = cc.v3(
                        exports.STARTPOS.x + C * exports.SPACING_X,
                        exports.STARTPOS.y - I * exports.SPACING_Y
                    );
                    var M = k.getComponent($sweep_cell.default);
                    this.SweepCells[I][C] = M;
                    y = 0;
                    if (S > 1) {
                        if (null == m[S]) {
                            (y = u.shift()), (m[S] = y);
                        } else {
                            (y = m[S]), (m[S] = null);
                        }
                    }
                    M.init(
                        y,
                        {
                            x: C,
                            y: I
                        },
                        e.Brick_Appear[I][C]
                    );
                    var P = Math.pow(e.Brick_Appear[I][C], 1 / 6) - 1;
                    if (0 == b.includes(P)) {
                        this.scheduleOnce(function () {
                            $soundManager.default.Instance.PlaySound("cell_appear");
                        }, P);
                        b.push(P);
                    }
                } else {
                    this.SweepCells[I][C] = null;
                }
            }
        }
    };
    a.prototype.setNumIndex = function () {
        var e = this;
        if (null != this.game_ts) {
            if ($linkGameManager.default.Instance.identify) {
                this.game_ts.num_group.active = !0;
                if (this.game_ts.num_group.children.length > 0) {
                    return;
                }
                var t = this.getLevelCnfByKey();
                var a = t.Brick_Layout.length;
                var o = t.Brick_Layout[0].length;
                var i = [
                    "A",
                    "B",
                    "C",
                    "D",
                    "E",
                    "F",
                    "G",
                    "H",
                    "I",
                    "J",
                    "K",
                    "L",
                    "M",
                    "N",
                    "O",
                    "P",
                    "Q",
                    "R",
                    "S",
                    "T",
                    "U",
                    "V",
                    "W",
                    "X",
                    "Y",
                    "Z"
                ];
                var r = function (t) {
                    $resourceManager.default.Instance.loadRes(
                        "prefab/num_cell",
                        cc.Prefab,
                        $gameConst.Bundles.linkgame
                    ).then(function (a) {
                        var o = cc.instantiate(a);
                        o.parent = e.game_ts.num_group;
                        o.position = cc.v3(exports.STARTPOS.x + 30, exports.STARTPOS.y - t * exports.SPACING_Y);
                        o.getComponentInChildren(cc.Label).string = "" + t;
                    });
                };
                for (var s = 1; s < a - 1; s++) {
                    r(s);
                }
                var l = function (t) {
                    $resourceManager.default.Instance.loadRes(
                        "prefab/num_cell",
                        cc.Prefab,
                        $gameConst.Bundles.linkgame
                    ).then(function (a) {
                        var o = cc.instantiate(a);
                        o.parent = e.game_ts.num_group;
                        o.position = cc.v3(exports.STARTPOS.x + t * exports.SPACING_X, exports.STARTPOS.y - 10);
                        o.getComponentInChildren(cc.Label).string = "" + i[t - 1];
                    });
                };
                for (var c = 1; c < o - 1; c++) {
                    l(c);
                }
            } else {
                this.game_ts.num_group.active = !1;
            }
        }
    };
    a.prototype.aniDone = function () {
        this.ani_done_count++;
        if (this.ani_done_count >= this.DoubleCount) {
            this.GameState = $typeManager.GameState.Gaming;
        }
    };
    a.prototype.resetTips = function () {
        for (var e = 0; e < this.TipCard.length; e++) {
            var t = this.TipCard[e].getComponent($sweep_cell.default);
            if (null != t) {
                t.resetTip();
            }
        }
        this.TipCard = [];
    };
    a.prototype.checkPair = function () {
        var e = [];
        this.SweepCells.forEach(function (t) {
            t.forEach(function (t) {
                if (null != t && 0 != t.value) {
                    e.push(t.value);
                }
            });
        });
        var t = !1;
        for (var n = 0; n < e.length; n++) {
            for (var a = n + 1; a < e.length; a++) {
                if (e[n] === e[a]) {
                    t = !0;
                    break;
                }
            }
            if (t) {
                break;
            }
        }
        var o = {};
        for (var i in this.no_uses) o[i] = this.no_uses[i];
        for (var i in this.uses) o[i] = this.uses[i];
        for (var i in ((this.uses = {}), (this.no_uses = {}), o)) {
            var r = o[i];
            if (e.includes(Number(i))) {
                this.uses[i] = r;
            } else {
                this.no_uses[i] = r;
            }
        }
        return t;
    };
    a.prototype.checkIn = function (e, t) {
        for (var n = 0; n < e.length; n++) {
            var a = e[n];
            if (t.x == a.x && t.y == a.y) {
                return !0;
            }
        }
        return !1;
    };
    a.prototype.TurnAround = function (e) {
        if (this.GameState != $typeManager.GameState.End) {
            var t = [];
            for (var n = 0; n < e.length; n++) {
                var a = e[n];
                var o = a.x + 1;
                if (
                    o < this.SweepCells[0].length &&
                    null != this.SweepCells[a.y][o] &&
                    0 == this.SweepCells[a.y][o].value &&
                    0 ==
                        this.checkIn(t, {
                            x: o,
                            y: a.y
                        })
                ) {
                    t.push({
                        x: o,
                        y: a.y
                    });
                }
                if (
                    (o = a.x - 1) >= 0 &&
                    null != this.SweepCells[a.y][o] &&
                    0 == this.SweepCells[a.y][o].value &&
                    0 ==
                        this.checkIn(t, {
                            x: o,
                            y: a.y
                        })
                ) {
                    t.push({
                        x: o,
                        y: a.y
                    });
                }
                var i = a.y + 1;
                if (
                    i < this.SweepCells.length &&
                    null != this.SweepCells[i][a.x] &&
                    0 == this.SweepCells[i][a.x].value &&
                    0 ==
                        this.checkIn(t, {
                            x: a.x,
                            y: i
                        })
                ) {
                    t.push({
                        x: a.x,
                        y: i
                    });
                }
                if (
                    (i = a.y - 1) >= 0 &&
                    null != this.SweepCells[i][a.x] &&
                    0 == this.SweepCells[i][a.x].value &&
                    0 ==
                        this.checkIn(t, {
                            x: a.x,
                            y: i
                        })
                ) {
                    t.push({
                        x: a.x,
                        y: i
                    });
                }
            }
            var r = [];
            if (0 == this.checkPair() && t.length >= 2) {
                if (null == (c = this.randomInUse())) {
                    for (var s in (console.warn("场上没有相同的 翻开的内容强制两个相同的牌"), this.no_uses))
                        if (this.no_uses[s] >= 2) {
                            this.no_uses[s] -= 2;
                            r.push(Number(s), Number(s));
                            if (0 == this.no_uses[s]) {
                                delete this.no_uses[s];
                            }
                            break;
                        }
                } else {
                    console.warn("场上没有相同的 强制一张场上的牌");
                    r.push(c);
                }
            }
            var l = this.getLevelCnfByKey();
            for (n = r.length; n < t.length; n++) {
                var c = 0;
                if (Math.random() < l.Weight) {
                    if (null == (c = this.randomInUse())) {
                        c = this.randomNotUse();
                    }
                } else {
                    if (null == (c = this.randomNotUse())) {
                        c = this.randomInUse();
                    }
                }
                if (null == c) {
                    console.error("数据错误");
                }
                r.push(c);
            }
            r = $tools.default.shuffleArray(r);
            for (n = 0; n < t.length; n++) {
                var u = t[n];
                c = r[n];
                this.SweepCells[u.y][u.x].turn(c);
            }
            if (0 == this.checkPair()) {
                console.log("场上已经没有成对的牌");
                this.resetLayout();
            }
        }
    };
    a.prototype.randomInUse = function () {
        var e = Object.keys(this.uses);
        if (e.length > 0) {
            var t = Number(e[$tools.default.RandomInt(0, e.length)]);
            if (this.uses[t] <= 0) {
                return console.error("错误1"), null;
            } else {
                return this.uses[t]--, 0 == this.uses[t] && delete this.uses[t], t;
            }
        }
        return null;
    };
    a.prototype.randomNotUse = function () {
        var e = Object.keys(this.no_uses);
        if (e.length > 0) {
            var t = Number(e[$tools.default.RandomInt(0, e.length)]);
            if (this.no_uses[t] <= 0) {
                return console.error("错误2"), null;
            } else {
                return this.no_uses[t]--, 0 == this.no_uses[t] && delete this.no_uses[t], t;
            }
        }
        return null;
    };
    a.prototype.itemslog = function () {};
    a.prototype.refreshCells = function () {
        var e = this;
        this.TipCard = [];
        this.select_cell = null;
        var t = [];
        var a = [];
        for (var o = 0; o < this.SweepCells.length; o++) {
            for (var i = 0; i < this.SweepCells[o].length; i++) {
                var r = this.SweepCells[o][i];
                if (null != r) {
                    if (0 != r.value) {
                        t.push(r);
                    } else {
                        a.push(r);
                    }
                }
            }
        }
        t = $tools.default.shuffleArray(t);
        a = $tools.default.shuffleArray(a);
        var s = !1;
        var l = function (o, i) {
            var r;
            var s = e.SweepCells[i][o];
            if (null != s) {
                s.resetTip();
                if (0 != s.value) {
                    r = t.shift();
                } else {
                    r = a.shift();
                }
                e.SweepCells[i][o] = r;
                e.SweepCells[i][o].index = {
                    x: o,
                    y: i
                };
                e.SweepCells[i][o].move(0, exports.REFRESHMOVETIME);
            }
        };
        for (o = 0; o < this.SweepCells.length; o++) {
            if (s) {
                for (i = 0; i < this.SweepCells[o].length; i++) {
                    l(i, o);
                }
            } else {
                for (i = this.SweepCells[o].length - 1; i >= 0; i--) {
                    l(i, o);
                }
            }
            s = !s;
        }
    };
    a.prototype.resetLayout = function () {
        var e = this;
        var t = {};
        for (var n in this.no_uses) t[n] = this.no_uses[n];
        for (var n in this.uses) t[n] = this.uses[n];
        var a = [];
        for (var o = 0; o < this.SweepCells.length; o++) {
            for (var i = 0; i < this.SweepCells[o].length; i++) {
                var r = this.SweepCells[o][i];
                if (null != r && 0 != r.value) {
                    a.push(r);
                    if (null == t[r.value]) {
                        t[r.value] = 0;
                    }
                    t[r.value]++;
                }
            }
        }
        console.log(t);
        var s = [];
        var l = [];
        var c = !0;
        for (var n in t) {
            for (var f = 0; f < t[n]; f++) {
                if (c) {
                    l.push(Number(n));
                } else {
                    s.push(Number(n));
                }
            }
            c = !1;
        }
        s = $tools.default.shuffleArray(s);
        for (f = 0; f < a.length; f++) {
            var h = a[f];
            if (l.length > 0) {
                h.resetValue(l.shift());
            } else {
                h.resetValue(s.shift());
            }
        }
        this.no_uses = {};
        this.uses = {};
        l.forEach(function (t) {
            if (null == e.no_uses[t]) {
                e.no_uses[t] = 0;
            }
            e.no_uses[t]++;
        });
        s.forEach(function (t) {
            if (null == e.no_uses[t]) {
                e.no_uses[t] = 0;
            }
            e.no_uses[t]++;
        });
        $uIRoot.default.Instance.showToast("当前没有成对的方块，自动为您重置", !1, 3e3);
    };
    a.prototype.removetip = function () {
        var e = this.findRemoveCell(!0);
        if (null != e) {
            var t = e[0];
            var n = e[1];
            t.selectState(2);
            n.selectState(2);
            if (
                null != this.select_cell &&
                ((this.select_cell.x == t.index.x && this.select_cell.y == t.index.y) ||
                    (this.select_cell.x == n.index.x && this.select_cell.y == n.index.y))
            ) {
                this.select_cell = null;
            }
            this.TipCard.push(t.node, n.node);
            $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_tip]--;
        } else {
            $uIRoot.default.Instance.showToast("没有可消除");
            console.warn("没有可以消除的了");
        }
    };
    a.prototype.findRemoveCell = function (e) {
        if (void 0 === e) {
            e = !1;
        }
        for (var t = 0; t < this.SweepCells.length; t++) {
            for (var n = 0; n < this.SweepCells[t].length; n++) {
                var a = this.SweepCells[t][n];
                if (null != a && 0 != a.value) {
                    for (var o = 0; o < this.SweepCells.length; o++) {
                        for (var i = 0; i < this.SweepCells[o].length; i++) {
                            var r = this.SweepCells[o][i];
                            if (
                                null != r &&
                                0 != r.value &&
                                (n != i || t != o) &&
                                a.value == r.value &&
                                this.checkRemove(a.index, r.index, e)
                            ) {
                                return [a, r];
                            }
                        }
                    }
                }
            }
        }
        return null;
    };
    a.prototype.atuoRemove = function () {
        if (this.GameState == $typeManager.GameState.Gaming) {
            this.resetTips();
            for (var e = 0; e < this.SweepCells.length; e++) {
                for (var t = 0; t < this.SweepCells[e].length; t++) {
                    var n = this.SweepCells[e][t];
                    if (null != n && 0 != n.value) {
                        for (var a = 0; a < this.SweepCells.length; a++) {
                            for (var o = 0; o < this.SweepCells[a].length; o++) {
                                var i = this.SweepCells[a][o];
                                if (
                                    null != i &&
                                    0 != i.value &&
                                    (t != o || e != a) &&
                                    n.value == i.value &&
                                    this.checkRemove(n.index, i.index, !0)
                                ) {
                                    $soundManager.default.Instance.PlaySound("link_remove");
                                    n.selectState(1);
                                    i.destroySelf();
                                    n.destroySelf();
                                    this.select_cell = null;
                                    this.DoubleCount -= 2;
                                    if (0 == this.DoubleCount) {
                                        this.GameState = $typeManager.GameState.End;
                                        $uIRoot.default.Instance.openUI(
                                            $uIConfig.default.Instance.SuccPanel,
                                            $uIRoot.GameNode.UIController
                                        );
                                    }
                                    this.TurnAround([n.index, i.index]);
                                    return void (
                                        this.GameState != $typeManager.GameState.End &&
                                        null == this.findRemoveCell() &&
                                        this.game_ts.finger_hint()
                                    );
                                }
                            }
                        }
                    }
                }
            }
            console.warn("没有可以消除的了");
        }
    };
    a.prototype.autoLinkGame = function () {
        var e = this;
        if (0 != $linkGameManager.default.Instance.auto) {
            if (this.GameState == $typeManager.GameState.Gaming) {
                if (null != this.next_click) {
                    this.next_click.click_self();
                    this.next_click = null;
                    return void this.scheduleOnce(function () {
                        e.autoLinkGame();
                    }, 1.5);
                }
                var t = this.findRemoveCell();
                if (null != t) {
                    var n = t[0];
                    var a = t[1];
                    n.click_self();
                    this.next_click = a;
                    this.scheduleOnce(function () {
                        e.autoLinkGame();
                    }, 1);
                } else {
                    this.refreshCells();
                    this.scheduleOnce(function () {
                        e.autoLinkGame();
                    }, 1.5);
                }
            } else {
                this.scheduleOnce(function () {
                    e.autoLinkGame();
                }, 2);
            }
        }
    };
    a._instance = null;
    return (t = __decorate([b], a));
})(cc.Component);
exports.default = I;
