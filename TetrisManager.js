var a;
exports.FALLSPEED =
    exports.MOVETIME =
    exports.WAITTIME =
    exports.STARTPOS =
    exports.SPACING_Y =
    exports.SPACING_X =
        void 0;
var $link_score = require("./link_score");
var $tetris_cell = require("./tetris_cell");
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
    x: -324,
    y: 525
};
exports.WAITTIME = 0.2;
exports.MOVETIME = 0.2;
exports.FALLSPEED = 1500;
var I = (function (e) {
    var t;

    function a() {
        var t = e.call(this) || this;
        t._cnfInit = !1;
        t.config = {
            type_count: 0,
            unlock_level: 20,
            connect_score: 10,
            init_refresh_count: 30,
            brick_layout: [],
            brick_move: []
        };
        t.game_ts = null;
        t.fall_cell = null;
        t.tetris_cells = [];
        t.game_state = $typeManager.GameState.None;
        t.score = 0;
        t.full_count = 0;
        t.lv_nums = [];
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
    a.prototype.initConfig = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e = this;
            return __generator(this, function () {
                return [
                    2,
                    new Promise(function (t) {
                        return __awaiter(e, void 0, void 0, function () {
                            var e = this;
                            return __generator(this, function (n) {
                                switch (n.label) {
                                    case 0:
                                        if (this._cnfInit) {
                                            return [3, 2];
                                        } else {
                                            return (
                                                (this._cnfInit = !0),
                                                [
                                                    4,
                                                    $resourceManager.default.Instance.loadRes(
                                                        "config/tetris_config",
                                                        cc.JsonAsset,
                                                        $gameConst.Bundles.GameConfig
                                                    )
                                                ]
                                            );
                                        }
                                    case 1:
                                        n.sent().json.config.forEach(function (t) {
                                            e.config[t.Key] = t.Value;
                                        });
                                        t();
                                        n.label = 2;
                                    case 2:
                                        return [2];
                                }
                            });
                        });
                    })
                ];
            });
        });
    };
    Object.defineProperty(a.prototype, "FallCell", {
        get: function () {
            return this.fall_cell;
        },
        set: function (e) {
            this.fall_cell = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(a.prototype, "TetrisCells", {
        get: function () {
            return this.tetris_cells;
        },
        set: function (e) {
            this.tetris_cells = e;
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
    Object.defineProperty(a.prototype, "TetrisScore", {
        get: function () {
            return this.score;
        },
        set: function (e) {
            this.score = e;
        },
        enumerable: !1,
        configurable: !0
    });
    a.prototype.resetData = function () {
        this.GameState = $typeManager.GameState.None;
        this.TetrisScore = 0;
        this.TetrisCells = [];
        this.FallCell = null;
        this.lv_nums = [];
        this.full_count = 0;
    };
    a.prototype.nextGame = function () {};
    a.prototype.restartGame = function () {
        this.game_ts.subline.parent = this.game_ts.Graphics.node.parent = this.game_ts.game_group.parent;
        this.game_ts.game_group.removeAllChildren();
        this.game_ts.subline.parent = this.game_ts.Graphics.node.parent = this.game_ts.game_group;
        this.resetData();
        this.createValue();
        this.createFall();
        this.game_ts.refreshScore();
    };
    a.prototype.revive = function () {};
    a.prototype.createValue = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            var t;
            var a;
            var o;
            var i;
            var r;
            var l;
            var u;
            var f;
            var d;
            var y;
            var m;
            var b;
            var I;
            var C;
            var S;
            var k;
            var M = this;
            return __generator(this, function () {
                $sDKUtils.SDKUtils.startRec();
                $soundManager.default.Instance.PlaySound("entrance");
                this.GameState = $typeManager.GameState.Falling;
                e = this.config;
                t = e.brick_layout.length;
                a = e.brick_layout[0].length;
                this.lv_nums = [];
                o = $linkGameManager.default.Instance.cardIDArr.slice();
                for (i = 0; i < e.type_count; i++) {
                    f = $tools.default.RandomInt(0, o.length);
                    this.lv_nums.push(o[f]);
                    o.splice(f, 1);
                }
                r = [];
                l = this.lv_nums.slice();
                console.log("拿到的卡片数目", l.length);
                for (u = 0; u < e.init_refresh_count; u++) {
                    f = $tools.default.RandomInt(0, l.length);
                    d = l[f];
                    r.push(d);
                }
                r = r.concat(r);
                r = $tools.default.shuffleArray(r);
                for (y = t - 1; y >= 0; y--) {
                    for (m = 0; m < a; m++) {
                        null == this.TetrisCells[y] && (this.TetrisCells[y] = []);
                        (0 != y && y != t - 1 && 0 != m && m != a - 1) || (this.TetrisCells[y][m] = null);
                    }
                }
                this.full_count = r.length;
                b = [];
                for (I = 1; I <= a - 2; I++) {
                    b.push(I);
                }
                C = 0;
                S = function () {
                    for (
                        var e = $tools.default.RandomInt(0, b.length), t = b[e], a = k.TetrisCells.length - 2;
                        null != k.TetrisCells[a][t] && !(--a <= 0);

                    );
                    if (a > 0) {
                        var o = cc.instantiate(k.game_ts.tetris_cell);
                        o.scale = 0;
                        o.parent = k.game_ts.game_group;
                        var i = cc.v3(
                            exports.STARTPOS.x + t * exports.SPACING_X,
                            exports.STARTPOS.y - a * exports.SPACING_Y
                        );
                        var s = o.getComponent($tetris_cell.default);
                        k.TetrisCells[a][t] = s;
                        var l = r.shift();
                        s.init(l, {
                            x: t,
                            y: a
                        });
                        o.position = cc.v3(i.x, exports.STARTPOS.y + exports.SPACING_Y / 2);
                        var u = cc.Vec2.distance(cc.v2(0, o.y), cc.v2(0, i.y)) / exports.FALLSPEED;
                        cc.tween(o)
                            .delay(0.1 * C)
                            .to(0.1, {
                                scale: 1
                            })
                            .call(function () {
                                s.showDownEff();
                                $soundManager.default.Instance.PlaySound("cell_appear");
                            })
                            .to(
                                u,
                                {
                                    y: i.y
                                },
                                {
                                    easing: "sineIn"
                                }
                            )
                            .call(function () {
                                M.full_count--;
                                if (0 == M.full_count) {
                                    M.GameState = $typeManager.GameState.None;
                                    M.checkRemove();
                                }
                                s.hideDownEff();
                            })
                            .start();
                        C++;
                    }
                };
                for (k = this; r.length > 0; ) {
                    S();
                }
                this.setNumIndex();
                return [2];
            });
        });
    };
    a.prototype.setNumIndex = function () {
        var e = this;
        if (null != this.game_ts) {
            if ($linkGameManager.default.Instance.identify) {
                this.game_ts.num_group.active = !0;
                if (this.game_ts.num_group.children.length > 0) {
                    return;
                }
                var t = this.config;
                var a = t.brick_layout.length;
                var o = t.brick_layout[0].length;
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
                        o.position = cc.v3(exports.STARTPOS.x, exports.STARTPOS.y - t * exports.SPACING_Y);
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
                        o.position = cc.v3(exports.STARTPOS.x + t * exports.SPACING_X, exports.STARTPOS.y);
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
    a.prototype.createFall = function () {
        this.fall_cell = cc.instantiate(this.game_ts.tetris_cell);
        this.fall_cell.parent = this.game_ts.game_group;
        this.fall_cell.position = cc.v3(0, exports.STARTPOS.y + exports.SPACING_Y / 2);
        var e = this.fall_cell.getComponent($tetris_cell.default);
        var t = this.lv_nums[$tools.default.RandomInt(0, this.lv_nums.length)];
        e.initValue(t);
    };
    a.prototype.checkMove = function (e) {
        var t = this.TetrisCells[e.y][e.x].value;
        var n = e.y + 1;
        for (
            var a = [e];
            n < this.TetrisCells.length - 1 && null != this.TetrisCells[n][e.x] && this.TetrisCells[n][e.x].value == t;

        ) {
            a.push({
                x: e.x,
                y: n
            });
            if (a.length >= 2) {
                return a;
            }
            n++;
        }
        for (n = e.y - 1; n > 0 && null != this.TetrisCells[n][e.x] && this.TetrisCells[n][e.x].value == t; ) {
            a.push({
                x: e.x,
                y: n
            });
            if (a.length >= 2) {
                return a;
            }
            n--;
        }
        a = [e];
        for (
            var o = e.x + 1;
            o < this.TetrisCells[0].length - 1 &&
            null != this.TetrisCells[e.y][o] &&
            this.TetrisCells[e.y][o].value == t;

        ) {
            a.push({
                x: o,
                y: e.y
            });
            if (a.length >= 2) {
                return a;
            }
            o++;
        }
        for (o = e.x - 1; o > 0 && null != this.TetrisCells[e.y][o] && this.TetrisCells[e.y][o].value == t; ) {
            a.push({
                x: o,
                y: e.y
            });
            if (a.length >= 2) {
                return a;
            }
            o--;
        }
        return null;
    };
    a.prototype.connectingLine = function (e) {
        var t = e;
        var a = function (e) {
            var a = t[e];
            var i = null;
            if (e > 0) {
                i = t[e - 1];
            }
            var r = null;
            if (e < t.length - 1) {
                r = t[e + 1];
            }
            var s = cc.instantiate(o.game_ts.link);
            s.name = "" + e;
            s.parent = o.game_ts.game_group;
            s.zIndex = 14;
            var l = s.getChildByName("straight");
            var c = s.getChildByName("broken");
            s.position = cc.v3(
                exports.STARTPOS.x + a.x * exports.SPACING_X,
                exports.STARTPOS.y - a.y * exports.SPACING_Y
            );
            if (r) {
                if (a.x == r.x) {
                    l.angle = 0;
                } else {
                    a.y == r.y && (l.angle = 90);
                }
                if (i) {
                    if (a.x == i.x && a.x != r.x) {
                        (c.active = !0),
                            (l.active = !1),
                            a.y > i.y
                                ? a.x < r.x
                                    ? (c.angle = 180)
                                    : (c.angle = 270)
                                : a.x < r.x
                                ? (c.angle = 90)
                                : (c.angle = 0);
                    } else {
                        a.y == i.y &&
                            a.y != r.y &&
                            ((c.active = !0),
                            (l.active = !1),
                            a.x < i.x
                                ? a.y < r.y
                                    ? (c.angle = 90)
                                    : (c.angle = 180)
                                : a.y < r.y
                                ? (c.angle = 0)
                                : (c.angle = 270));
                    }
                } else {
                    a.x == r.x
                        ? (l.y = a.y < r.y ? -exports.SPACING_Y / 4 : exports.SPACING_Y / 4)
                        : a.y == r.y && (l.x = a.x < r.x ? exports.SPACING_X / 4 : -exports.SPACING_X / 4),
                        (l.height /= 2);
                }
            } else {
                if (i) {
                    if (a.x == i.x) {
                        (l.angle = 0), (l.y = a.y < i.y ? -exports.SPACING_Y / 4 : exports.SPACING_Y / 4);
                    } else {
                        a.y == i.y &&
                            ((l.angle = 90), (l.x = a.x < i.x ? exports.SPACING_X / 4 : -exports.SPACING_X / 4));
                    }
                    l.height /= 2;
                }
            }
            o.scheduleOnce(function () {
                s.destroy();
            }, 0.2);
        };
        var o = this;
        for (var i = 0; i < t.length; i++) {
            a(i);
        }
    };
    a.prototype.createScore = function (e) {
        var t = this;
        $resourceManager.default.Instance.loadRes("prefab/score", cc.Prefab, $gameConst.Bundles.linkgame).then(
            function (n) {
                if (n) {
                    var a = cc.instantiate(n);
                    a.parent = e.parent;
                    a.position = e.position;
                    a.getComponent($link_score.default).init(t.config.connect_score);
                }
            }
        );
    };
    a.prototype.RemoveByIndex = function (e) {
        var t = this;
        var a = {};
        this.createScore(this.TetrisCells[e[0].y][e[0].x].node);
        for (var o = 0; o < e.length; o++) {
            var i = e[o];
            this.TetrisCells[i.y][i.x].destroySelf();
            this.TetrisCells[i.y][i.x] = null;
            if (null == a[i.x]) {
                a[i.x] = i.y;
            } else {
                a[i.x] = Math.max(i.y, a[i.x]);
            }
        }
        this.TetrisScore += this.config.connect_score;
        $soundManager.default.Instance.PlaySound("link_remove");
        this.connectingLine(e);
        this.game_ts.refreshScore();
        this.scheduleOnce(function () {
            var e;
            for (var o in a) {
                var i = {
                    x: Number(o),
                    y: a[o]
                };
                var r = 1;
                var s = !1;
                for (
                    var l = {
                        x: i.x,
                        y: i.y - 1
                    };
                    l.y > 0 && 0 == s;

                ) {
                    if (null == t.TetrisCells[l.y][l.x]) {
                        r++;
                        l.y--;
                    } else {
                        s = !0;
                    }
                }
                if (s) {
                    for (var c = i.y; c > 0 && null != t.TetrisCells[c - r][i.x]; ) {
                        e = [t.TetrisCells[c - r][i.x], t.TetrisCells[c][i.x]];
                        t.TetrisCells[c][i.x] = e[0];
                        t.TetrisCells[c - r][i.x] = e[1];
                        var u = t.TetrisCells[c][i.x];
                        u.index = {
                            x: i.x,
                            y: c
                        };
                        u.moveByDis();
                        c--;
                    }
                }
            }
            t.scheduleOnce(function () {
                t.checkRemove();
            }, exports.MOVETIME);
        }, exports.WAITTIME);
    };
    a.prototype.checkRemove = function () {
        var e = this;
        this.GameState = $typeManager.GameState.Falling;
        var t = !1;
        for (var a = 0; a < this.TetrisCells.length; a++) {
            for (var o = 0; o < this.TetrisCells[a].length; o++) {
                if (null != this.TetrisCells[a][o]) {
                    var i = this.checkMove({
                        x: o,
                        y: a
                    });
                    if (null != i) {
                        t = !0;
                        for (var r = 0; r < i.length; r++) {
                            var s = i[r];
                            this.TetrisCells[s.y][s.x].destroySelf();
                            this.TetrisCells[s.y][s.x] = null;
                        }
                    }
                }
            }
        }
        $soundManager.default.Instance.PlaySound("link_remove");
        this.scheduleOnce(function () {
            for (var a = 1; a < e.TetrisCells[0].length - 1; a++) {
                var o = [];
                for (var i = 1; i < e.TetrisCells.length - 1; i++) {
                    var r = e.TetrisCells[i][a];
                    if (null != r) {
                        o.push(r);
                    }
                }
                for (i = e.TetrisCells.length - 2; i > 0; i--) {
                    var s = o.pop();
                    if (s) {
                        e.TetrisCells[i][a] = s;
                        e.TetrisCells[i][a].index = {
                            x: a,
                            y: i
                        };
                        e.TetrisCells[i][a].moveByDis();
                    } else {
                        e.TetrisCells[i][a] = null;
                    }
                }
            }
            if (t) {
                e.scheduleOnce(function () {
                    e.checkRemove();
                }, exports.MOVETIME);
            } else {
                e.GameState = $typeManager.GameState.None;
            }
        }, exports.WAITTIME);
    };
    a.prototype.itemslog = function () {};
    a.prototype.refreshCells = function () {
        var e = this;
        this.GameState = $typeManager.GameState.Refresh;
        var t = [];
        for (var n = 0; n < this.TetrisCells.length; n++) {
            for (var a = 0; a < this.TetrisCells[n].length; a++) {
                var o = this.TetrisCells[n][a];
                if (null != o) {
                    t.push(o);
                }
            }
        }
        if (t.length <= 0) {
            $uIRoot.default.Instance.showToast("暂时没有砖块刷新哟~");
            return void (this.GameState = $typeManager.GameState.None);
        }
        $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_fresh]--;
        t = $tools.default.shuffleArray(t);
        var i;
        var r;
        for (n = 0; n < this.TetrisCells.length; n++) {
            for (a = 0; a < this.TetrisCells[n].length; a++) {
                i = a;
                r = n;
                null != e.TetrisCells[r][i] &&
                    ((e.TetrisCells[r][i] = t.shift()),
                    (e.TetrisCells[r][i].index = {
                        x: i,
                        y: r
                    }),
                    e.TetrisCells[r][i].moveByTime(0.3));
            }
        }
        this.scheduleOnce(function () {
            e.checkRemove();
        }, 0.3);
    };
    a.prototype.boom = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            var t;
            var n;
            var a;
            var o;
            var i;
            var r;
            var l;
            var c;
            var h;
            var g;
            var m;
            var b;
            var I;
            var C;
            var S;
            var k = this;
            return __generator(this, function (s) {
                switch (s.label) {
                    case 0:
                        for (
                            this.GameState = $typeManager.GameState.Booming, e = [], t = {}, n = 0;
                            n < this.TetrisCells.length;
                            n++
                        ) {
                            for (a = 0; a < this.TetrisCells[n].length; a++) {
                                if (null != (i = this.TetrisCells[n][a])) {
                                    if (null == t[i.value]) {
                                        t[i.value] = [];
                                    }
                                    t[i.value].push({
                                        x: a,
                                        y: n
                                    });
                                    e.push(i);
                                }
                            }
                        }
                        if (0 == e.length) {
                            $uIRoot.default.Instance.showToast("全部都炸完了哟~");
                            this.GameState = $typeManager.GameState.None;
                            return [2];
                        }
                        $soundManager.default.Instance.PlaySound("boom_cast");
                        $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_boom]--;
                        o = [];
                        if (e.length < 4) {
                            o = e;
                            e.forEach(function (e) {
                                var t = e.index;
                                var n = t.x;
                                var a = t.y;
                                k.TetrisCells[a][n] = null;
                            });
                        } else {
                            for (c in t)
                                if ((i = t[c]).length <= 1) {
                                    delete t[c];
                                }
                            r = Object.keys(t);
                            r = $tools.default.shuffleArray(r);
                            for (l = 0; l < 2 && r.length > 0; ) {
                                c = r[0];
                                (h = t[c]).length >= 2 &&
                                    ((g = h[0]),
                                    (m = h[1]),
                                    e.splice(e.indexOf(this.TetrisCells[g.y][g.x]), 1),
                                    e.splice(e.indexOf(this.TetrisCells[m.y][m.x]), 1),
                                    o.push(this.TetrisCells[g.y][g.x]),
                                    (this.TetrisCells[g.y][g.x] = null),
                                    o.push(this.TetrisCells[m.y][m.x]),
                                    (this.TetrisCells[m.y][m.x] = null),
                                    t[c].splice(0, 2),
                                    l++);
                                t[c].length <= 1 && (delete t[c], r.shift());
                            }
                            b = [];
                            if (0 == l) {
                                b = $tools.default.shuffleArray(e).slice(0, 4);
                            } else {
                                if (1 == l) {
                                    b = $tools.default.shuffleArray(e).slice(0, 2);
                                }
                            }
                            b.forEach(function (e) {
                                var t = e.index;
                                var n = t.x;
                                var a = t.y;
                                o.push(e);
                                k.TetrisCells[a][n] = null;
                            });
                        }
                        return [
                            4,
                            $resourceManager.default.Instance.loadRes(
                                "prefab/zhadan_boom",
                                cc.Prefab,
                                $gameConst.Bundles.tetris
                            )
                        ];
                    case 1:
                        for (
                            I = s.sent(),
                                C = function (e) {
                                    var t = o[e];
                                    $resourceManager.default.Instance.loadRes(
                                        "prefab/zhadan",
                                        cc.Prefab,
                                        $gameConst.Bundles.tetris
                                    ).then(function (n) {
                                        if (n) {
                                            var a = cc.instantiate(n);
                                            a.parent = k.game_ts.game_group;
                                            a.zIndex = 20;
                                            a.position = $tools.default.convertNodeSpaceAR(a, k.game_ts.btn_boom);
                                            a.scale = 0;
                                            cc.tween(a)
                                                .parallel(
                                                    cc
                                                        .tween(a)
                                                        .to(0.3, {
                                                            scale: 1.5
                                                        })
                                                        .to(0.3, {
                                                            scale: 1
                                                        })
                                                        .start(),
                                                    cc
                                                        .tween(a)
                                                        .to(0.6, {
                                                            position: t.node.position
                                                        })
                                                        .start()
                                                )
                                                .call(function () {
                                                    if (a) {
                                                        var n = cc.instantiate(I);
                                                        n.parent = k.game_ts.game_group;
                                                        n.position = a.position;
                                                        n.zIndex = 20;
                                                        n.getComponentInChildren(cc.Animation).play();
                                                        if (0 == e) {
                                                            $soundManager.default.Instance.PlaySound("boom");
                                                        }
                                                        a.destroy();
                                                        k.scheduleOnce(function () {
                                                            t.node.destroy();
                                                        }, 0.3);
                                                        k.scheduleOnce(function () {
                                                            n.destroy();
                                                        }, 0.4);
                                                    }
                                                })
                                                .start();
                                        }
                                    });
                                },
                                S = 0;
                            S < o.length;
                            S++
                        ) {
                            C(S);
                        }
                        this.scheduleOnce(function () {
                            k.checkRemove();
                        }, 1);
                        return [2];
                }
            });
        });
    };
    a._instance = null;
    return (t = __decorate([b], a));
})(cc.Component);
exports.default = I;
