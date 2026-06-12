var a;
exports.REFRESHMOVETIME =
    exports.MOVETIME =
    exports.WAITTIME =
    exports.STARTPOS =
    exports.SPACING_Y =
    exports.SPACING_X =
        void 0;
var $king_cell = require("./king_cell");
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
    x: -396,
    y: 240
};
exports.WAITTIME = 0.2;
exports.MOVETIME = 0.2;
exports.REFRESHMOVETIME = 0.4;
var I = (function (e) {
    var t;

    function a() {
        var t = e.call(this) || this;
        t._levelCnf = null;
        t.config = {
            unlock_level: 20
        };
        t.game_ts = null;
        t.link_cells = [];
        t.game_state = $typeManager.GameState.None;
        t.DoubleCount = 0;
        t.ani_done_count = 0;
        t.select_cell = null;
        t.TipCard = [];
        t.score = 0;
        t.rigidBodys = [];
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
        if (
            null == e &&
            0 == (e = $gameStorageManager.default.Instance.kingLevel % Object.keys(this.levelCnf).length)
        ) {
            e = Object.keys(this.levelCnf).length;
        }
        return this._levelCnf[e];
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
                                                        "config/king_config",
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
                                        });
                                        n.config.forEach(function (e) {
                                            a.config[e.Key] = e.Value;
                                        });
                                        t();
                                        o.label = 2;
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
    Object.defineProperty(a.prototype, "LinkCells", {
        get: function () {
            return this.link_cells;
        },
        set: function (e) {
            this.link_cells = e;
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
    Object.defineProperty(a.prototype, "KingScore", {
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
        this.rigidBodys.forEach(function (e) {
            e.destroy();
        });
        this.DoubleCount = 0;
        this.ani_done_count = 0;
        this.LinkCells = [];
        this.GameState = $typeManager.GameState.None;
        this.select_cell = null;
        this.rigidBodys = [];
        this.next_click = null;
    };
    a.prototype.resetTips = function () {
        for (var e = 0; e < this.TipCard.length; e++) {
            var t = this.TipCard[e].getComponent($king_cell.default);
            if (null != t) {
                t.resetTip();
            }
        }
        this.TipCard = [];
    };
    a.prototype.nextGame = function () {
        this.restartGame();
        this.game_ts.refreshLv();
        this.game_ts.btnsAni();
    };
    a.prototype.restartGame = function () {
        this.LinkCells.forEach(function (e) {
            e.forEach(function (e) {
                if (e) {
                    e.node.destroy();
                }
            });
        });
        this.resetData();
        this.game_ts.KingGenerateCtr.reset();
        this.createValue();
        this.game_ts.KingGenerateCtr.init();
    };
    a.prototype.revive = function () {};
    a.prototype.win = function () {
        this.GameState = $typeManager.GameState.End;
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.SuccPanel, $uIRoot.GameNode.UIController);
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
                if (null != (l = this.LinkCells[i][e.x]) && 0 != l.value) {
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
                var l;
                if (null != (l = this.LinkCells[e.y][s]) && 0 != l.value) {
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
        var o = this.LinkCells[n.y][n.x];
        var i = this.LinkCells[a.y][a.x];
        var r = [];
        if (null == o || 0 == o.value) {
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
        if (null == i || 0 == i.value) {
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
        for (
            var a = e.x + 1;
            a < this.LinkCells[0].length && (null == this.LinkCells[e.y][a] || 0 == this.LinkCells[e.y][a].value);

        ) {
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
        for (a = e.x - 1; a >= 0 && (null == this.LinkCells[e.y][a] || 0 == this.LinkCells[e.y][a].value); ) {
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
        for (
            var o = e.y + 1;
            o < this.LinkCells.length && (null == this.LinkCells[o][e.x] || 0 == this.LinkCells[o][e.x].value);

        ) {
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
        for (o = e.y - 1; o >= 0 && (null == this.LinkCells[o][e.x] || 0 == this.LinkCells[o][e.x].value); ) {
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
    a.prototype.checkMove = function (e, t) {
        var a;
        var o;
        var i;
        var r;
        var s = this.getLevelCnfByKey();
        for (var l = 0; l < this.LinkCells.length; l++) {
            for (var c = 0; c < this.LinkCells[l].length; c++) {
                if (null != this.LinkCells[l][c] && (l == e.y || l == t.y || c == e.x || c == t.x)) {
                    switch (s.Brick_Move[l][c]) {
                        case 1:
                            for (
                                var u = 0, f = c - 1;
                                f > 0 && s.Brick_Move[l][c] == s.Brick_Move[l][f] && null == this.LinkCells[l][f];

                            ) {
                                u++;
                                f--;
                            }
                            for (var h = 0; h < u; h++) {
                                this.LinkCells[l][c - h].index = {
                                    x: c - h - 1,
                                    y: l
                                };
                                this.LinkCells[l][c - h].move(exports.WAITTIME);
                                a = [this.LinkCells[l][c - h - 1], this.LinkCells[l][c - h]];
                                this.LinkCells[l][c - h] = a[0];
                                this.LinkCells[l][c - h - 1] = a[1];
                            }
                            break;
                        case 2:
                            u = 0;
                            for (
                                var p = l - 1;
                                p > 0 && null == this.LinkCells[p][c] && s.Brick_Move[l][c] == s.Brick_Move[p][c];

                            ) {
                                u++;
                                p--;
                            }
                            for (h = 0; h < u; h++) {
                                var d = l - h;
                                var g = l - h - 1;
                                this.LinkCells[d][c].index = {
                                    x: c,
                                    y: g
                                };
                                this.LinkCells[d][c].move(exports.WAITTIME);
                                o = [this.LinkCells[g][c], this.LinkCells[d][c]];
                                this.LinkCells[d][c] = o[0];
                                this.LinkCells[g][c] = o[1];
                            }
                    }
                }
            }
        }
        for (l = this.LinkCells.length - 1; l >= 0; l--) {
            for (c = this.LinkCells[l].length - 1; c >= 0; c--) {
                if (null != this.LinkCells[l][c] && (l == e.y || l == t.y || c == e.x || c == t.x)) {
                    switch (s.Brick_Move[l][c]) {
                        case 3:
                            for (
                                u = 0, f = c + 1;
                                f < this.LinkCells[l].length - 1 &&
                                s.Brick_Move[l][c] == s.Brick_Move[l][f] &&
                                null == this.LinkCells[l][f];

                            ) {
                                u++;
                                f++;
                            }
                            for (h = 0; h < u; h++) {
                                this.LinkCells[l][c + h].index = {
                                    x: c + h + 1,
                                    y: l
                                };
                                this.LinkCells[l][c + h].move(exports.WAITTIME);
                                i = [this.LinkCells[l][c + h + 1], this.LinkCells[l][c + h]];
                                this.LinkCells[l][c + h] = i[0];
                                this.LinkCells[l][c + h + 1] = i[1];
                            }
                            break;
                        case 4:
                            for (
                                u = 0, p = l + 1;
                                p < this.LinkCells.length - 1 &&
                                null == this.LinkCells[p][c] &&
                                s.Brick_Move[l][c] == s.Brick_Move[p][c];

                            ) {
                                u++;
                                p++;
                            }
                            for (h = 0; h < u; h++) {
                                d = l + h;
                                g = l + h + 1;
                                this.LinkCells[d][c].index = {
                                    x: c,
                                    y: g
                                };
                                this.LinkCells[d][c].move(exports.WAITTIME);
                                r = [this.LinkCells[g][c], this.LinkCells[d][c]];
                                this.LinkCells[d][c] = r[0];
                                this.LinkCells[g][c] = r[1];
                            }
                    }
                }
            }
        }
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
        var e = this;
        $sDKUtils.SDKUtils.startRec();
        $soundManager.default.Instance.PlaySound("entrance");
        this.GameState = $typeManager.GameState.Aniing;
        var t = [];
        var a = this.getLevelCnfByKey();
        var o = a.Brick_Layout.length;
        var i = a.Brick_Layout[0].length;
        var r = this.initValue().datas;
        t = this.fill_data(o, i, r, t);
        for (var s = 0; s < o; s++) {
            for (var c = 0; c < i; c++) {
                null == this.LinkCells[s] && (this.LinkCells[s] = []);
                if (0 != s && s != o - 1 && 0 != c && c != i - 1) {
                    if (null != t[s][c]) {
                        var u = cc.instantiate(this.game_ts.link_cell);
                        u.parent = this.game_ts.game_group;
                        u.position = cc.v3(
                            exports.STARTPOS.x + c * exports.SPACING_X,
                            exports.STARTPOS.y - s * exports.SPACING_Y
                        );
                        var p = u.getComponent($king_cell.default);
                        this.LinkCells[s][c] = p;
                        p.init(
                            t[s][c],
                            {
                                x: c,
                                y: s
                            },
                            a.Brick_Appear[s][c]
                        );
                    } else {
                        this.LinkCells[s][c] = null;
                    }
                } else {
                    this.LinkCells[s][c] = null;
                }
            }
        }
        this.scheduleOnce(function () {
            var t = function (t) {
                $resourceManager.default.Instance.loadRes(
                    "prefab/rigidBody",
                    cc.Prefab,
                    $gameConst.Bundles.kinggame
                ).then(function (a) {
                    var o = cc.instantiate(a);
                    o.parent = e.game_ts.game_group;
                    e.rigidBodys.push(o);
                    o.position = cc.v3(
                        exports.STARTPOS.x + t * exports.SPACING_X,
                        exports.STARTPOS.y - exports.SPACING_Y + exports.SPACING_Y / 2
                    );
                    o.getComponent(cc.RigidBody).syncPosition(!0);
                    o.getComponent(cc.PhysicsBoxCollider).apply();
                });
            };
            for (var a = 1; a < i - 1; a++) {
                t(a);
            }
        });
        this.setNumIndex();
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
    a.prototype.fill_data = function (e, t, n, a) {
        var o = this.getLevelCnfByKey();
        var i = [];
        var r = n.concat([]);
        for (var s = 0; s < e; s++) {
            for (var l = 0; l < t; l++) {
                null == i[s] && (i[s] = []);
                if (0 != s && s != e - 1 && 0 != l && l != t - 1) {
                    if (null != a[s] && l <= a[s].length - 1 && null != a[s][l]) {
                        i[s][l] = a[s][l];
                    } else if (1 == o.Brick_Layout[s][l]) {
                        var c = r.shift();
                        i[s][l] = c;
                    } else {
                        i[s][l] = null;
                    }
                } else {
                    i[s][l] = null;
                }
            }
        }
        return i;
    };
    a.prototype.initValue = function () {
        var e = this.getLevelCnfByKey();
        var t = 0;
        e.Brick_Layout.forEach(function (e) {
            e.forEach(function (e) {
                if (1 == e) {
                    t++;
                }
            });
        });
        this.DoubleCount = t / 2;
        var n = [];
        var a = $linkGameManager.default.Instance.cardIDArr.slice();
        for (var o = 0; o < e.Type_Count; o++) {
            var i = $tools.default.RandomInt(0, a.length);
            n.push(a[i]);
            a.splice(i, 1);
        }
        var r = [];
        var s = n.slice();
        console.log("拿到的卡片数目", s.length);
        for (o = 0; o < t / 2; o++) {
            var l = s[(i = $tools.default.RandomInt(0, s.length))];
            r.push(l);
            s.splice(i, 1);
            if (s.length <= 0) {
                s = n.concat(s);
            }
        }
        r = r.concat(r);
        return {
            datas: (r = $tools.default.shuffleArray(r))
        };
    };
    a.prototype.aniDone = function () {
        this.ani_done_count++;
        if (this.ani_done_count >= 2 * this.DoubleCount) {
            this.GameState = $typeManager.GameState.Gaming;
        }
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
        for (var t = this.LinkCells.length - 1; t >= 0; t--) {
            for (var n = this.LinkCells[t].length - 1; n >= 0; n--) {
                var a = this.LinkCells[t][n];
                if (null != a) {
                    for (var o = this.LinkCells.length - 1; o >= 0; o--) {
                        for (var i = this.LinkCells[t].length - 1; i >= 0; i--) {
                            var r = this.LinkCells[o][i];
                            if (
                                null != r &&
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
        var e = this;
        if (this.GameState == $typeManager.GameState.Gaming) {
            this.resetTips();
            for (var t = this.LinkCells.length - 1; t >= 0; t--) {
                for (var a = this.LinkCells[t].length - 1; a >= 0; a--) {
                    var o = this.LinkCells[t][a];
                    if (null != o) {
                        for (var i = 0; i < this.LinkCells.length; i++) {
                            for (var r = 0; r < this.LinkCells[i].length; r++) {
                                var s = this.LinkCells[i][r];
                                if (
                                    null != s &&
                                    (a != r || t != i) &&
                                    o.value == s.value &&
                                    this.checkRemove(o.index, s.index, !0)
                                ) {
                                    $soundManager.default.Instance.PlaySound("link_remove");
                                    o.selectState(1);
                                    s.selectState(1);
                                    s.destroySelf();
                                    o.destroySelf();
                                    this.checkMove(o.index, s.index);
                                    this.select_cell = null;
                                    this.DoubleCount--;
                                    if (this.DoubleCount > 0 && null == this.findRemoveCell()) {
                                        this.game_ts.showHint();
                                    }
                                    return void this.scheduleOnce(function () {
                                        e.refreshRigidBody();
                                    }, exports.WAITTIME);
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
                    }, 1);
                }
                var t = this.findRemoveCell();
                if (null != t) {
                    var n = t[0];
                    var a = t[1];
                    n.click_self();
                    this.next_click = a;
                    this.scheduleOnce(function () {
                        e.autoLinkGame();
                    }, 0.5);
                } else {
                    this.refreshCards();
                    this.scheduleOnce(function () {
                        e.autoLinkGame();
                    }, 1);
                }
            } else {
                this.scheduleOnce(function () {
                    e.autoLinkGame();
                }, 2);
            }
        }
    };
    a.prototype.refreshCards = function () {
        var e = this;
        this.TipCard = [];
        this.select_cell = null;
        var t = [];
        for (var a = 0; a < this.LinkCells.length; a++) {
            for (var o = 0; o < this.LinkCells[a].length; o++) {
                var i = this.LinkCells[a][o];
                if (null != i) {
                    t.push(i);
                }
            }
        }
        if (4 == t.length) {
            t.sort(function (e, t) {
                return e.value - t.value;
            });
            var r = t.splice(0, 2);
            (t = $tools.default.shuffleArray(t)).splice($tools.default.RandomInt(0, t.length), 0, r[0], r[1]);
        } else {
            t = $tools.default.shuffleArray(t);
        }
        var s = !1;
        var l = function (a, o) {
            var i = e.LinkCells[o][a];
            if (null != i) {
                i.resetTip();
                e.LinkCells[o][a] = t.shift();
                e.LinkCells[o][a].index = {
                    x: a,
                    y: o
                };
                e.LinkCells[o][a].move(0, exports.REFRESHMOVETIME);
            }
        };
        for (a = 0; a < this.LinkCells.length; a++) {
            if (s) {
                for (o = 0; o < this.LinkCells[a].length; o++) {
                    l(o, a);
                }
            } else {
                for (o = this.LinkCells[a].length - 1; o >= 0; o--) {
                    l(o, a);
                }
            }
            s = !s;
        }
    };
    a.prototype.deleltSelet = function () {
        if (null != this.select_cell) {
            this.LinkCells[this.select_cell.y][this.select_cell.x].selectState(0);
            this.select_cell = null;
        }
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
            var k;
            var M;
            var P = this;
            return __generator(this, function (s) {
                switch (s.label) {
                    case 0:
                        for (
                            this.deleltSelet(), this.GameState = $typeManager.GameState.Booming, e = [], t = {}, n = 0;
                            n < this.LinkCells.length;
                            n++
                        ) {
                            for (a = 0; a < this.LinkCells[n].length; a++) {
                                if (null != (l = this.LinkCells[n][a])) {
                                    if (null == t[l.value]) {
                                        t[l.value] = [];
                                    }
                                    t[l.value].push({
                                        x: a,
                                        y: n
                                    });
                                    e.push(l);
                                }
                            }
                        }
                        if (0 == e.length) {
                            $uIRoot.default.Instance.showToast("全部都炸完了哟~");
                            this.win();
                            return [2];
                        }
                        $soundManager.default.Instance.PlaySound("boom_cast");
                        $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_boom]--;
                        o = [];
                        i = [];
                        r = !1;
                        if (e.length < 4) {
                            o = e;
                            e.forEach(function (e) {
                                i.push(e.index);
                                var t = e.index;
                                var n = t.x;
                                var a = t.y;
                                P.LinkCells[a][n] = null;
                            });
                            r = !0;
                        } else {
                            for (g in t)
                                if ((l = t[g]).length <= 1) {
                                    delete t[g];
                                }
                            c = Object.keys(t);
                            c = $tools.default.shuffleArray(c);
                            for (h = 0; h < 2 && c.length > 0; ) {
                                g = c[0];
                                (m = t[g]).length >= 2 &&
                                    ((b = m[0]),
                                    (I = m[1]),
                                    e.splice(e.indexOf(this.LinkCells[b.y][b.x]), 1),
                                    e.splice(e.indexOf(this.LinkCells[I.y][I.x]), 1),
                                    o.push(this.LinkCells[b.y][b.x]),
                                    i.push(this.LinkCells[b.y][b.x].index),
                                    (this.LinkCells[b.y][b.x] = null),
                                    o.push(this.LinkCells[I.y][I.x]),
                                    i.push(this.LinkCells[I.y][I.x].index),
                                    (this.LinkCells[I.y][I.x] = null),
                                    t[g].splice(0, 2),
                                    h++);
                                t[g].length <= 1 && (delete t[g], c.shift());
                            }
                            C = [];
                            if (0 == h) {
                                C = $tools.default.shuffleArray(e).slice(0, 4);
                            } else {
                                if (1 == h) {
                                    C = $tools.default.shuffleArray(e).slice(0, 2);
                                }
                            }
                            C.forEach(function (e) {
                                var t = e.index;
                                var n = t.x;
                                var a = t.y;
                                o.push(e);
                                i.push(e.index);
                                P.LinkCells[a][n] = null;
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
                            S = s.sent(),
                                k = function (e) {
                                    var t = o[e];
                                    $resourceManager.default.Instance.loadRes(
                                        "prefab/zhadan",
                                        cc.Prefab,
                                        $gameConst.Bundles.tetris
                                    ).then(function (n) {
                                        if (n) {
                                            var a = cc.instantiate(n);
                                            a.parent = P.game_ts.game_group;
                                            a.zIndex = 20;
                                            a.position = $tools.default.convertNodeSpaceAR(a, P.game_ts.btn_boom);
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
                                                        var n = cc.instantiate(S);
                                                        n.parent = P.game_ts.game_group;
                                                        n.position = a.position;
                                                        n.zIndex = 20;
                                                        n.getComponentInChildren(cc.Animation).play();
                                                        if (0 == e) {
                                                            if (r) {
                                                                P.win();
                                                            }
                                                            $soundManager.default.Instance.PlaySound("boom");
                                                        }
                                                        a.destroy();
                                                        P.scheduleOnce(function () {
                                                            if (P.TipCard.includes(t.node)) {
                                                                P.resetTips();
                                                            }
                                                            t.node.destroy();
                                                        }, 0.3);
                                                        P.scheduleOnce(function () {
                                                            n.destroy();
                                                        }, 0.4);
                                                    }
                                                })
                                                .start();
                                        }
                                    });
                                },
                                M = 0;
                            M < o.length;
                            M++
                        ) {
                            k(M);
                        }
                        this.scheduleOnce(function () {
                            P.checkMove(i[0], i[1]);
                            P.DoubleCount--;
                            if (i.length > 2) {
                                P.checkMove(i[2], i[3]);
                                P.DoubleCount--;
                            }
                            P.refreshRigidBody();
                            P.GameState = $typeManager.GameState.Gaming;
                        }, 1);
                        return [2];
                }
            });
        });
    };
    a.prototype.refreshRigidBody = function () {
        for (var e = 1; e < this.LinkCells[0].length - 1; e++) {
            var t = 0;
            for (var a = !1; t < this.LinkCells.length; ) {
                if (null != this.LinkCells[t][e]) {
                    a = !0;
                    break;
                }
                t++;
            }
            if (a) {
                this.rigidBodys[e - 1].position = cc.v3(
                    exports.STARTPOS.x + e * exports.SPACING_X,
                    exports.STARTPOS.y - exports.SPACING_Y * t + exports.SPACING_Y / 2
                );
                this.rigidBodys[e - 1].getComponent(cc.RigidBody).syncPosition(!0);
                this.rigidBodys[e - 1].getComponent(cc.PhysicsBoxCollider).apply();
            } else {
                this.rigidBodys[e - 1].active = !1;
            }
        }
    };
    a._instance = null;
    return (t = __decorate([b], a));
})(cc.Component);
exports.default = I;
