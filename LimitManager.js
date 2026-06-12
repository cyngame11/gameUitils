var a;
exports.REFRESHMOVETIME =
    exports.MOVETIME =
    exports.WAITTIME =
    exports.STARTPOS =
    exports.SPACING_Y =
    exports.SPACING_X =
        void 0;
var $limit_cell = require("./limit_cell");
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
    x: -324,
    y: 525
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
            unlock_level: 10,
            item_revive_time: 120,
            item_revive_text: ""
        };
        t.game_ts = null;
        t.link_cells = [];
        t.game_state = $typeManager.GameState.None;
        t.movestate = null;
        t.TipCard = [];
        t.DoubleCount = 0;
        t.GameTime = 0;
        t.PlayTime = 0;
        t.ani_done_count = 0;
        t.select_cell = null;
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
            0 == (e = $gameStorageManager.default.Instance.limitLevel % Object.keys(this.levelCnf).length)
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
                                                        "config/limit_config",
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
    a.prototype.resetData = function () {
        this.DoubleCount = 0;
        this.ani_done_count = 0;
        this.select_cell = null;
        this.LinkCells = [];
        this.movestate = null;
        this.TipCard = [];
        this.GameTime = this.getLevelCnfByKey().Limit_Time;
        this.PlayTime = 0;
        this.unTimer();
        this.next_click = null;
        this.GameState = $typeManager.GameState.None;
    };
    a.prototype.nextGame = function () {
        this.game_ts.game_group.removeAllChildren();
        this.resetData();
        this.createValue();
        cc.systemEvent.emit($typeManager.ReportEventType.refresh_hp);
        this.game_ts.btnsAni();
        this.game_ts.setTime();
        this.schedule(this.timer, 1);
    };
    a.prototype.restartGame = function () {
        this.game_ts.game_group.removeAllChildren();
        this.resetData();
        this.createValue();
        cc.systemEvent.emit($typeManager.ReportEventType.refresh_hp);
        this.game_ts.setTime();
    };
    a.prototype.revive = function (e) {
        this.GameState = $typeManager.GameState.Gaming;
        this.GameTime = e;
        this.game_ts.setTime();
        this.schedule(this.timer, 1);
    };
    a.prototype.win = function () {
        this.unTimer();
        this.GameState = $typeManager.GameState.End;
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.SuccPanel, $uIRoot.GameNode.UIController);
        $soundManager.default.Instance.stopSound("count_down");
    };
    a.prototype.fail = function () {
        this.GameState = $typeManager.GameState.End;
        this.unTimer();
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.RevivePanel, $uIRoot.GameNode.UIController);
        $soundManager.default.Instance.stopSound("count_down");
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
    a.prototype.leftRigth = function () {
        if (this.movestate == $typeManager.MoveDir.left || this.movestate == $typeManager.MoveDir.right) {
            for (var e = 1; e < this.LinkCells.length - 1; e++) {
                var t = [];
                var a = [];
                for (var o = 1; o < this.LinkCells[e].length - 1; o++) {
                    if (null != (r = this.LinkCells[e][o])) {
                        t.push(r);
                    } else {
                        a.push(null);
                    }
                }
                this.LinkCells[e] = [];
                if (this.movestate == $typeManager.MoveDir.left) {
                    this.LinkCells[e] = this.LinkCells[e].concat(null, t, a, null);
                } else {
                    this.LinkCells[e] = this.LinkCells[e].concat(null, a, t, null);
                }
                for (var i = 0; i < this.LinkCells[e].length; i++) {
                    var r;
                    if (null != (r = this.LinkCells[e][i])) {
                        this.LinkCells[e][i].index = {
                            x: i,
                            y: e
                        };
                        this.LinkCells[e][i].move(exports.WAITTIME);
                    }
                }
            }
        }
    };
    a.prototype.upDown = function () {
        for (var e = 1; e < this.LinkCells[0].length - 1; e++) {
            var t = [];
            for (var a = 1; a < this.LinkCells.length - 1; a++) {
                var o = this.LinkCells[a][e];
                if (null != o) {
                    t.push(o);
                }
            }
            if (this.movestate == $typeManager.MoveDir.up) {
                for (a = 1; a < this.LinkCells.length - 1; a++) {
                    if ((i = t.shift())) {
                        this.LinkCells[a][e] = i;
                        this.LinkCells[a][e].index = {
                            x: e,
                            y: a
                        };
                        this.LinkCells[a][e].move(exports.WAITTIME);
                    } else {
                        this.LinkCells[a][e] = null;
                    }
                }
            } else {
                for (a = this.LinkCells.length - 2; a > 0; a--) {
                    var i;
                    if ((i = t.pop())) {
                        this.LinkCells[a][e] = i;
                        this.LinkCells[a][e].index = {
                            x: e,
                            y: a
                        };
                        this.LinkCells[a][e].move(exports.WAITTIME);
                    } else {
                        this.LinkCells[a][e] = null;
                    }
                }
            }
        }
    };
    a.prototype.checkMove = function (e, t) {
        var a;
        var o;
        var i;
        var r;
        var s = this.getLevelCnfByKey();
        var l = s.Brick_Move[1][1];
        if (l > 4) {
            if (null == this.movestate) {
                if (6 == l) {
                    this.movestate = $typeManager.MoveDir.down;
                } else {
                    if (9 == l) {
                        this.movestate = $tools.default.RandomInt(0, 4);
                    } else {
                        this.movestate = $typeManager.MoveDir.left;
                    }
                }
            }
            switch (this.movestate) {
                case $typeManager.MoveDir.left:
                case $typeManager.MoveDir.right:
                    this.leftRigth();
                    break;
                case $typeManager.MoveDir.down:
                case $typeManager.MoveDir.up:
                    this.upDown();
            }
            switch (l) {
                case 5:
                    if (this.movestate == $typeManager.MoveDir.left) {
                        this.movestate = $typeManager.MoveDir.right;
                    } else {
                        this.movestate = $typeManager.MoveDir.left;
                    }
                    break;
                case 6:
                    if (this.movestate == $typeManager.MoveDir.down) {
                        this.movestate = $typeManager.MoveDir.up;
                    } else {
                        this.movestate = $typeManager.MoveDir.down;
                    }
                    break;
                case 7:
                    if (this.movestate == $typeManager.MoveDir.left) {
                        this.movestate = $typeManager.MoveDir.up;
                    } else {
                        if (this.movestate == $typeManager.MoveDir.up) {
                            this.movestate = $typeManager.MoveDir.right;
                        } else {
                            if (this.movestate == $typeManager.MoveDir.right) {
                                this.movestate = $typeManager.MoveDir.down;
                            } else {
                                this.movestate == $typeManager.MoveDir.down &&
                                    (this.movestate = $typeManager.MoveDir.left);
                            }
                        }
                    }
                    break;
                case 8:
                    if (this.movestate == $typeManager.MoveDir.left) {
                        this.movestate = $typeManager.MoveDir.down;
                    } else {
                        if (this.movestate == $typeManager.MoveDir.down) {
                            this.movestate = $typeManager.MoveDir.right;
                        } else {
                            if (this.movestate == $typeManager.MoveDir.right) {
                                this.movestate = $typeManager.MoveDir.up;
                            } else {
                                this.movestate == $typeManager.MoveDir.up &&
                                    (this.movestate = $typeManager.MoveDir.left);
                            }
                        }
                    }
                    break;
                case 9:
                    this.movestate = $tools.default.RandomInt(0, 4);
            }
            this.itemslog();
        } else {
            for (var c = 0; c < this.LinkCells.length; c++) {
                for (var u = 0; u < this.LinkCells[c].length; u++) {
                    if (null != this.LinkCells[c][u] && (c == e.y || c == t.y || u == e.x || u == t.x)) {
                        switch (s.Brick_Move[c][u]) {
                            case 1:
                                for (
                                    var f = 0, h = u - 1;
                                    h > 0 && s.Brick_Move[c][u] == s.Brick_Move[c][h] && null == this.LinkCells[c][h];

                                ) {
                                    f++;
                                    h--;
                                }
                                for (var d = 0; d < f; d++) {
                                    this.LinkCells[c][u - d].index = {
                                        x: u - d - 1,
                                        y: c
                                    };
                                    this.LinkCells[c][u - d].move(exports.WAITTIME);
                                    a = [this.LinkCells[c][u - d - 1], this.LinkCells[c][u - d]];
                                    this.LinkCells[c][u - d] = a[0];
                                    this.LinkCells[c][u - d - 1] = a[1];
                                }
                                break;
                            case 2:
                                f = 0;
                                for (
                                    var g = c - 1;
                                    g > 0 && null == this.LinkCells[g][u] && s.Brick_Move[c][u] == s.Brick_Move[g][u];

                                ) {
                                    f++;
                                    g--;
                                }
                                for (d = 0; d < f; d++) {
                                    var y = c - d;
                                    var _ = c - d - 1;
                                    this.LinkCells[y][u].index = {
                                        x: u,
                                        y: _
                                    };
                                    this.LinkCells[y][u].move(exports.WAITTIME);
                                    o = [this.LinkCells[_][u], this.LinkCells[y][u]];
                                    this.LinkCells[y][u] = o[0];
                                    this.LinkCells[_][u] = o[1];
                                }
                        }
                    }
                }
            }
            for (c = this.LinkCells.length - 1; c >= 0; c--) {
                for (u = this.LinkCells[c].length - 1; u >= 0; u--) {
                    if (null != this.LinkCells[c][u] && (c == e.y || c == t.y || u == e.x || u == t.x)) {
                        switch (s.Brick_Move[c][u]) {
                            case 3:
                                for (
                                    f = 0, h = u + 1;
                                    h < this.LinkCells[c].length - 1 &&
                                    s.Brick_Move[c][u] == s.Brick_Move[c][h] &&
                                    null == this.LinkCells[c][h];

                                ) {
                                    f++;
                                    h++;
                                }
                                for (d = 0; d < f; d++) {
                                    this.LinkCells[c][u + d].index = {
                                        x: u + d + 1,
                                        y: c
                                    };
                                    this.LinkCells[c][u + d].move(exports.WAITTIME);
                                    i = [this.LinkCells[c][u + d + 1], this.LinkCells[c][u + d]];
                                    this.LinkCells[c][u + d] = i[0];
                                    this.LinkCells[c][u + d + 1] = i[1];
                                }
                                break;
                            case 4:
                                for (
                                    f = 0, g = c + 1;
                                    g < this.LinkCells.length - 1 &&
                                    null == this.LinkCells[g][u] &&
                                    s.Brick_Move[c][u] == s.Brick_Move[g][u];

                                ) {
                                    f++;
                                    g++;
                                }
                                for (d = 0; d < f; d++) {
                                    y = c + d;
                                    _ = c + d + 1;
                                    this.LinkCells[y][u].index = {
                                        x: u,
                                        y: _
                                    };
                                    this.LinkCells[y][u].move(exports.WAITTIME);
                                    r = [this.LinkCells[_][u], this.LinkCells[y][u]];
                                    this.LinkCells[y][u] = r[0];
                                    this.LinkCells[_][u] = r[1];
                                }
                        }
                    }
                }
            }
            this.itemslog();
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
        $sDKUtils.SDKUtils.startRec();
        $soundManager.default.Instance.PlaySound("entrance");
        this.GameState = $typeManager.GameState.Aniing;
        var e = [];
        var t = this.getLevelCnfByKey();
        var a = t.Brick_Layout.length;
        var o = t.Brick_Layout[0].length;
        var i = this.initValue().datas;
        e = this.fill_data(a, o, i, e);
        var r = [];
        for (var s = 0; s < a; s++) {
            for (var c = 0; c < o; c++) {
                null == this.LinkCells[s] && (this.LinkCells[s] = []);
                if (0 != s && s != a - 1 && 0 != c && c != o - 1) {
                    if (null != e[s][c]) {
                        var u = cc.instantiate(this.game_ts.limit_cell);
                        u.parent = this.game_ts.game_group;
                        u.position = cc.v3(
                            exports.STARTPOS.x + c * exports.SPACING_X,
                            exports.STARTPOS.y - s * exports.SPACING_Y
                        );
                        var f = u.getComponent($limit_cell.default);
                        this.LinkCells[s][c] = f;
                        f.init(
                            e[s][c],
                            {
                                x: c,
                                y: s
                            },
                            t.Brick_Appear[s][c]
                        );
                        var p = Math.pow(t.Brick_Appear[s][c], 1 / 6) - 1;
                        if (0 == r.includes(p)) {
                            this.scheduleOnce(function () {
                                $soundManager.default.Instance.PlaySound("cell_appear");
                            }, p);
                            r.push(p);
                        }
                    } else {
                        this.LinkCells[s][c] = null;
                    }
                } else {
                    this.LinkCells[s][c] = null;
                }
            }
        }
        this.setNumIndex();
        this.unTimer();
        this.schedule(this.timer, 1);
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
    a.prototype.unTimer = function () {
        this.unschedule(this.timer);
    };
    a.prototype.find2x2Blocks = function () {
        var e = [];
        var t = this.getLevelCnfByKey();
        var n = t.Brick_Layout.length;
        var a = t.Brick_Layout[0].length;
        for (var o = 0; o < n - 1; o++) {
            for (var i = 0; i < a - 1; i++) {
                if (this.is2x2BlockAllOnes(i, o)) {
                    e.push({
                        x: i,
                        y: o
                    });
                }
            }
        }
        return e;
    };
    a.prototype.is2x2BlockAllOnes = function (e, t) {
        var n = this.getLevelCnfByKey();
        for (var a = 0; a < 2; a++) {
            for (var o = 0; o < 2; o++) {
                var i = n.Brick_Layout[t + a][e + o];
                if (null == i || 1 !== i) {
                    return !1;
                }
            }
        }
        return !0;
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
    a.prototype.timer = function () {
        if (this.GameState != $typeManager.GameState.Gaming && this.GameState != $typeManager.GameState.Destroy) {
            //
        } else {
            this.GameTime--;
            if (10 == this.GameTime) {
                $soundManager.default.Instance.PlaySound("count_down", !0);
            } else {
                0 == this.GameTime && $soundManager.default.Instance.stopSound("count_down");
            }
            this.PlayTime++;
            this.game_ts.setTime();
        }
    };
    a.prototype.findRemoveCell = function (e) {
        if (void 0 === e) {
            e = !1;
        }
        for (var t = 0; t < this.LinkCells.length; t++) {
            for (var n = 0; n < this.LinkCells[t].length; n++) {
                var a = this.LinkCells[t][n];
                if (null != a) {
                    for (var o = 0; o < this.LinkCells.length; o++) {
                        for (var i = 0; i < this.LinkCells[o].length; i++) {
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
    a.prototype.aniDone = function () {
        this.ani_done_count++;
        if (this.ani_done_count >= 2 * this.DoubleCount) {
            this.GameState = $typeManager.GameState.Gaming;
        }
    };
    a.prototype.itemslog = function () {};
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
    a.prototype.resetTips = function () {
        for (var e = 0; e < this.TipCard.length; e++) {
            var t = this.TipCard[e].getComponent($limit_cell.default);
            if (null != t) {
                t.resetTip();
            }
        }
        this.TipCard = [];
    };
    a.prototype.atuoRemove = function () {
        if (this.GameState == $typeManager.GameState.Gaming) {
            this.resetTips();
            for (var e = 0; e < this.LinkCells.length; e++) {
                for (var n = 0; n < this.LinkCells[e].length; n++) {
                    var a = this.LinkCells[e][n];
                    if (null != a) {
                        for (var o = 0; o < this.LinkCells.length; o++) {
                            for (var i = 0; i < this.LinkCells[o].length; i++) {
                                var r = this.LinkCells[o][i];
                                if (
                                    null != r &&
                                    (n != i || e != o) &&
                                    a.value == r.value &&
                                    this.checkRemove(a.index, r.index, !0)
                                ) {
                                    $soundManager.default.Instance.PlaySound("link_remove");
                                    a.selectState(1);
                                    r.selectState(1);
                                    r.destroySelf();
                                    a.destroySelf();
                                    this.checkMove(a.index, r.index);
                                    this.select_cell = null;
                                    this.DoubleCount--;
                                    if (0 == this.DoubleCount) {
                                        this.win();
                                    }
                                    return void (
                                        t.Instance.GameState != $typeManager.GameState.End &&
                                        null == this.findRemoveCell() &&
                                        (this.refreshCards(),
                                        $uIRoot.default.Instance.showToast("当前已无可连接砖块，自动为您刷新"))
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
                            if (P.DoubleCount <= 0) {
                                P.win();
                            }
                            P.GameState = $typeManager.GameState.Gaming;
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
