var a;
exports.REFRESHMOVETIME =
    exports.MOVETIME =
    exports.WAITTIME =
    exports.STARTPOS =
    exports.SPACING_Y =
    exports.SPACING_X =
        void 0;
var $link_cell = require("./link_cell");
var $link_score = require("./link_score");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $tools = require("./Tools");
var $configManager = require("./ConfigManager");
var $detectionManager = require("./DetectionManager");
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var C = cc._decorator;
var S = C.ccclass;
C.property;
exports.SPACING_X = 72;
exports.SPACING_Y = 72;
exports.STARTPOS = {
    x: -324,
    y: 525
};
exports.WAITTIME = 0.2;
exports.MOVETIME = 0.2;
exports.REFRESHMOVETIME = 0.4;
var k = (function (e) {
    var t;

    function a() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.game_conf = null;
        t.auto = !1;
        t.cardIDArr = [];
        t.endless_lv_conf = {};
        t.endless_config = {
            unlock_level: 6,
            connect_score: 1,
            goal_text_1: "",
            goal_text_3: "",
            goal_text_2: "",
            item_step_count: 0,
            init_refresh_count: 0
        };
        t.config = {
            floor_divide: 6,
            floor_challage_count: 1,
            item_revive_recover: 2,
            item_hpadd_count: 2,
            item_revive_text: "",
            item_tips_text: "",
            item_refresh_text: "",
            item_hpadd_text: "",
            item_boom_text: ""
        };
        t.identify = !1;
        t.link_cells = [];
        t.game_ts = null;
        t.select_cell = null;
        t.DoubleCount = 0;
        t.RemoveCount = 0;
        t.ani_done_count = 0;
        t.HP = 0;
        t.game_model = $typeManager.GameModel.None;
        t.game_state = $typeManager.GameState.None;
        t.movestate = null;
        t.TipCard = [];
        t.AtuoTipCard = [];
        t.GameTime = 0;
        t.step_count = 0;
        t.endless_score = 0;
        t.waveCount = 1;
        t.operation_time = 0;
        t.finger_show = !1;
        t.line_time = 0;
        t.next_click = null;
        t.full_count = 0;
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
    Object.defineProperty(a.prototype, "GameConf", {
        get: function () {
            return this.game_conf;
        },
        enumerable: !1,
        configurable: !0
    });
    a.prototype.getConfByLV = function (e) {
        if (this.GameModel == $typeManager.GameModel.Endless) {
            return this.GameConf[6];
        }
        if (e) {
            return this.GameConf[e];
        }
        var t = this.config.floor_divide;
        var n = Object.keys(this.GameConf).length;
        return this.GameConf[
            ((($gameStorageManager.default.Instance.chapter - 1) * t) % n) + $gameStorageManager.default.Instance.level
        ];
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
    Object.defineProperty(a.prototype, "GameModel", {
        get: function () {
            return this.game_model;
        },
        set: function (e) {
            this.game_model = e;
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
    Object.defineProperty(a.prototype, "StepCount", {
        get: function () {
            return this.step_count;
        },
        set: function (e) {
            this.step_count = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(a.prototype, "EndlessScore", {
        get: function () {
            return this.endless_score;
        },
        set: function (e) {
            this.endless_score = e;
        },
        enumerable: !1,
        configurable: !0
    });
    a.prototype.setOperationTime = function () {
        if (0 != $configManager.default.Instance.newbie) {
            var e = this.getConfByLV();
            if (
                e.Tips &&
                1 == e.Tips &&
                $gameStorageManager.default.Instance.chapter <=
                    Object.keys(this.GameConf).length / this.config.floor_challage_count
            ) {
                this.operation_time = new Date().getTime();
            }
        }
    };
    a.prototype.initConfig = function (e) {
        return __awaiter(this, void 0, void 0, function () {
            var t = this;
            return __generator(this, function () {
                if (this.game_conf) {
                    return [2];
                } else {
                    return (
                        (this.game_conf = {}),
                        console.log("初始化配置"),
                        [
                            2,
                            new Promise(function (n) {
                                return __awaiter(t, void 0, void 0, function () {
                                    var t;
                                    var a;
                                    var o;
                                    var i;
                                    var r;
                                    var l;
                                    var c;
                                    var u = this;
                                    return __generator(this, function (s) {
                                        switch (s.label) {
                                            case 0:
                                                return [
                                                    4,
                                                    $resourceManager.default.Instance.loadRes(
                                                        "config/endless_config",
                                                        cc.JsonAsset,
                                                        $gameConst.Bundles.GameConfig
                                                    )
                                                ];
                                            case 1:
                                                for (
                                                    t = s.sent(),
                                                        (a = t.json).config.forEach(function (e) {
                                                            u.endless_config[e.Key] = e.Value;
                                                        }),
                                                        o = 0;
                                                    o < a.level.length;
                                                    o++
                                                ) {
                                                    i = a.level[o];
                                                    this.endless_lv_conf[i.Key] = i;
                                                }
                                                r = function (e) {
                                                    var t = e.json;
                                                    for (var a = 0; a < t.level.length; a++) {
                                                        var o = t.level[a];
                                                        u.game_conf[o.Key] = o;
                                                    }
                                                    for (a = 1; a <= 32; a++) {
                                                        u.cardIDArr.push(a);
                                                    }
                                                    t.config.forEach(function (e) {
                                                        u.config[e.Key] = e.Value;
                                                    });
                                                    n();
                                                };
                                                l = function () {
                                                    var e = "config/mainline_config";
                                                    switch ($configManager.default.Instance.difficult) {
                                                        case 0:
                                                            e = "config/mainline_easy_config";
                                                            break;
                                                        case 2:
                                                            e = "config/mainline_difficult_config";
                                                    }
                                                    $sDKUtils.SDKUtils.log("加载ab关卡配置:", e);
                                                    $resourceManager.default.Instance.loadRes(
                                                        e,
                                                        cc.JsonAsset,
                                                        $gameConst.Bundles.GameConfig
                                                    ).then(function (e) {
                                                        console.log("本地加载");
                                                        r(e);
                                                    });
                                                };
                                                c = function () {
                                                    $resourceManager.default.Instance.loadRemote(e, cc.JsonAsset).then(
                                                        function (e) {
                                                            console.log("远程加载");
                                                            if (e) {
                                                                r(e);
                                                            } else {
                                                                l();
                                                            }
                                                        }
                                                    );
                                                };
                                                if (e && "" != e) {
                                                    c();
                                                } else {
                                                    l();
                                                }
                                                return [2];
                                        }
                                    });
                                });
                            })
                        ]
                    );
                }
            });
        });
    };
    a.prototype.resetData = function () {
        var e = this.getConfByLV();
        this.HP = e.Hp_Init;
        this.DoubleCount = 0;
        this.ani_done_count = 0;
        this.select_cell = null;
        this.LinkCells = [];
        this.movestate = null;
        this.TipCard = [];
        this.AtuoTipCard = [];
        this.GameTime = 0;
        this.unschedule(this.timer);
        this.RemoveCount = 0;
        this.next_click = null;
        this.StepCount = 0;
        this.waveCount = 1;
        this.GameState = $typeManager.GameState.None;
        this.endless_score = 0;
        this.setOperationTime();
        this.finger_show = !1;
        this.line_time = new Date().getTime();
    };
    a.prototype.nextGame = function () {
        $gameDataManager.default.Instance.startLevel();
        this.game_ts.Graphics.node.parent = this.game_ts.game_group.parent;
        this.game_ts.game_group.removeAllChildren();
        this.game_ts.fingerHide();
        this.game_ts.Graphics.node.parent = this.game_ts.game_group;
        this.resetData();
        if (this.GameModel == $typeManager.GameModel.Endless) {
            this.createValuebyEndless();
        } else {
            this.createValue();
        }
        cc.systemEvent.emit($typeManager.ReportEventType.refresh_hp);
        this.game_ts.btnsAni();
    };
    a.prototype.restartGame = function () {
        this.game_ts.Graphics.node.parent = this.game_ts.game_group.parent;
        this.game_ts.game_group.removeAllChildren();
        this.game_ts.fingerHide();
        this.game_ts.Graphics.node.parent = this.game_ts.game_group;
        this.resetData();
        if (this.GameModel == $typeManager.GameModel.Endless) {
            this.createValuebyEndless();
        } else {
            this.createValue();
        }
        cc.systemEvent.emit($typeManager.ReportEventType.refresh_hp);
    };
    a.prototype.revive = function () {
        this.HP = this.config.item_revive_recover;
        cc.systemEvent.emit($typeManager.ReportEventType.refresh_hp, !0);
        $gameDataManager.default.Instance.levelFailCount++;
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
                var s = this.LinkCells[i][e.x];
                if (null != s && 0 != s.value) {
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
            var l = a.x - 1;
            r = !1;
            if (l == o.x) {
                return {
                    result: !0,
                    path: n
                };
            }
            for (; l >= 0 && l != o.x; ) {
                var c = this.LinkCells[e.y][l];
                if (null != c && 0 != c.value) {
                    r = !0;
                    break;
                }
                n.push({
                    x: l,
                    y: e.y
                });
                l--;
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
        var s = this.getConfByLV();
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
                                for (var p = 0; p < f; p++) {
                                    this.LinkCells[c][u - p].index = {
                                        x: u - p - 1,
                                        y: c
                                    };
                                    this.LinkCells[c][u - p].move(exports.WAITTIME);
                                    a = [this.LinkCells[c][u - p - 1], this.LinkCells[c][u - p]];
                                    this.LinkCells[c][u - p] = a[0];
                                    this.LinkCells[c][u - p - 1] = a[1];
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
                                for (p = 0; p < f; p++) {
                                    var y = c - p;
                                    var _ = c - p - 1;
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
                                for (p = 0; p < f; p++) {
                                    this.LinkCells[c][u + p].index = {
                                        x: u + p + 1,
                                        y: c
                                    };
                                    this.LinkCells[c][u + p].move(exports.WAITTIME);
                                    i = [this.LinkCells[c][u + p + 1], this.LinkCells[c][u + p]];
                                    this.LinkCells[c][u + p] = i[0];
                                    this.LinkCells[c][u + p + 1] = i[1];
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
                                for (p = 0; p < f; p++) {
                                    y = c + p;
                                    _ = c + p + 1;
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
        var t = this.getConfByLV();
        var a = t.Brick_Layout.length;
        var o = t.Brick_Layout[0].length;
        if (null == t.Check) {
            var i = this.initValue().datas;
            e = this.fill_data(a, o, i, e);
        } else if (0 == t.Check) {
            for (var r = 1; r <= 20; r++) {
                i = this.initValue().datas;
                var s = $detectionManager.default.Instance.removeCheck(i);
                e = s.Start_LinkNums;
                if (1 == s.result) {
                    console.warn(r + "次找到消除最优");
                    break;
                }
                console.log("未找到消除最优");
            }
        } else if (Math.random() <= t.Check) {
            var c = this.initValue(!1);
            var u = ((i = c.datas), this.find2x2Blocks());
            var f = u[$tools.default.RandomInt(0, u.length)];
            var g = f.x;
            var _ = f.y;
            if (null == e[_]) {
                e[_] = [];
            }
            if (null == e[_ + 1]) {
                e[_ + 1] = [];
            }
            e[_][g] = c.once[0];
            e[_][g + 1] = c.once[1];
            e[_ + 1][g] = c.once[1];
            e[_ + 1][g + 1] = c.once[0];
            console.log("无法消除位置", _, g, i, c.once, u);
            i = i.concat(i);
            i = $tools.default.shuffleArray(i);
            e = this.fill_data(a, o, i, e);
        } else {
            i = this.initValue().datas;
            e = this.fill_data(a, o, i, e);
        }
        this.setNumIndex();
        var m = [];
        for (var C = 0; C < a; C++) {
            for (var S = 0; S < o; S++) {
                null == this.LinkCells[C] && (this.LinkCells[C] = []);
                if (0 != C && C != a - 1 && 0 != S && S != o - 1) {
                    if (null != e[C][S]) {
                        var k = cc.instantiate(this.game_ts.link_cell);
                        k.parent = this.game_ts.game_group;
                        k.position = cc.v3(
                            exports.STARTPOS.x + S * exports.SPACING_X,
                            exports.STARTPOS.y - C * exports.SPACING_Y
                        );
                        var M = k.getComponent($link_cell.default);
                        this.LinkCells[C][S] = M;
                        M.init(
                            e[C][S],
                            {
                                x: S,
                                y: C
                            },
                            t.Brick_Appear[C][S]
                        );
                        var P = Math.pow(t.Brick_Appear[C][S], 1 / 6) - 1;
                        if (0 == m.includes(P)) {
                            this.scheduleOnce(function () {
                                $soundManager.default.Instance.PlaySound("cell_appear");
                            }, P);
                            m.push(P);
                        }
                    } else {
                        this.LinkCells[C][S] = null;
                    }
                } else {
                    this.LinkCells[C][S] = null;
                }
            }
        }
        this.unschedule(this.timer);
        this.schedule(this.timer, 1);
        if (1 == $gameStorageManager.default.Instance.chapter) {
            switch ($gameStorageManager.default.Instance.level) {
                case 1:
                    $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_03);
                    break;
                case 2:
                    $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_10);
                    break;
                case 3:
                    $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_19);
            }
        }
    };
    a.prototype.setNumIndex = function () {
        var e = this;
        if (null != this.game_ts) {
            if (this.identify) {
                this.game_ts.num_group.active = !0;
                if (this.game_ts.num_group.children.length > 0) {
                    return;
                }
                var t = this.getConfByLV();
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
    a.prototype.find2x2Blocks = function () {
        var e = [];
        var t = this.getConfByLV();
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
        var n = this.getConfByLV();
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
        var o = this.getConfByLV();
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
    a.prototype.initValue = function (e) {
        if (void 0 === e) {
            e = !0;
        }
        var t = this.getConfByLV();
        var n = 0;
        t.Brick_Layout.forEach(function (e) {
            e.forEach(function (e) {
                if (1 == e) {
                    n++;
                }
            });
        });
        this.DoubleCount = n / 2;
        var a = [];
        var o = this.cardIDArr.slice();
        for (var i = 0; i < t.Type_Count; i++) {
            var r = $tools.default.RandomInt(0, o.length);
            a.push(o[r]);
            o.splice(r, 1);
        }
        var s = [];
        var l = a.slice();
        console.log("拿到的卡片数目", l.length);
        var c = [];
        var u = !1;
        for (i = 0; i < n / 2; i++) {
            var f = l[(r = $tools.default.RandomInt(0, l.length))];
            if (0 == e && c.length < 2) {
                c.push(f);
                1 == $configManager.default.Instance.abba_lock && a.splice(a.indexOf(f), 1);
            } else {
                s.push(f);
            }
            if (0 != u && 1 != $configManager.default.Instance.grid_create) {
                //
            } else {
                l.splice(r, 1);
            }
            if (l.length <= 0) {
                u = !0;
                l = a.concat(l);
            }
        }
        if (0 == e) {
            return {
                datas: s,
                once: c
            };
        } else {
            return (
                (s = s.concat(s)),
                {
                    datas: (s = $tools.default.shuffleArray(s))
                }
            );
        }
    };
    a.prototype.timer = function () {
        if (this.GameState == $typeManager.GameState.Gaming || this.GameState == $typeManager.GameState.Destroy) {
            this.GameTime++;
            $gameDataManager.default.Instance.gameTime(this.GameTime);
            var e = new Date().getTime();
            if (this.finger_show) {
                this.line_time = e;
            }
            var t = e - this.line_time;
            if (0 == this.finger_show && t > 1e4) {
                this.finger_show = !0;
                this.game_ts.finger_hint();
            }
            var n = this.getConfByLV();
            if (
                1 == $configManager.default.Instance.newbie &&
                n.Tips &&
                1 == n.Tips &&
                $gameStorageManager.default.Instance.chapter <=
                    Object.keys(this.GameConf).length / this.config.floor_challage_count
            ) {
                var a = e - this.operation_time;
                if (0 == this.AtuoTipCard.length && a >= 1e4) {
                    var o = this.findRemoveCell();
                    if (null != o) {
                        var i = o[0];
                        var r = o[1];
                        i.ani.play("ani_hint");
                        r.ani.play("ani_hint");
                        if (
                            null != this.select_cell &&
                            ((this.select_cell.x == i.index.x && this.select_cell.y == i.index.y) ||
                                (this.select_cell.x == r.index.x && this.select_cell.y == r.index.y))
                        ) {
                            this.select_cell = null;
                        }
                        this.AtuoTipCard.push(i, r);
                    }
                }
            }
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
            this.game_ts.guide();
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
            var t = this.TipCard[e].getComponent($link_cell.default);
            if (null != t) {
                t.resetTip();
            }
        }
        this.TipCard = [];
    };
    a.prototype.resetAtuoTips = function () {
        for (var e = 0; e < this.AtuoTipCard.length; e++) {
            var t = this.AtuoTipCard[e];
            if (null != t) {
                t.resetTip();
            }
        }
        this.AtuoTipCard = [];
    };
    a.prototype.atuoRemove = function () {
        var e = this;
        if (this.GameState == $typeManager.GameState.Gaming) {
            this.resetTips();
            for (var n = 0; n < this.LinkCells.length; n++) {
                var a = function (a) {
                    var i = o.LinkCells[n][a];
                    if (null == i) {
                        return "continue";
                    }
                    for (var r = 0; r < o.LinkCells.length; r++)
                        for (var s = 0; s < o.LinkCells[r].length; s++) {
                            var l = o.LinkCells[r][s];
                            if (
                                null != l &&
                                (a != s || n != r) &&
                                i.value == l.value &&
                                o.checkRemove(i.index, l.index, !0)
                            ) {
                                $soundManager.default.Instance.PlaySound("link_remove");
                                i.selectState(1);
                                l.selectState(1);
                                l.destroySelf();
                                i.destroySelf();
                                o.checkMove(i.index, l.index);
                                o.select_cell = null;
                                if (o.GameModel == $typeManager.GameModel.Endless) {
                                    $resourceManager.default.Instance.loadRes(
                                        "prefab/score",
                                        cc.Prefab,
                                        $gameConst.Bundles.linkgame
                                    ).then(function (t) {
                                        if (t) {
                                            var n = cc.instantiate(t);
                                            n.parent = i.node.parent;
                                            n.position = i.node.position;
                                            n.getComponent($link_score.default).init(e.endless_config.connect_score);
                                        }
                                    });
                                    o.EndlessScore += o.endless_config.connect_score;
                                    cc.systemEvent.emit($typeManager.ReportEventType.refresh_target);
                                    i.stepEnd();
                                } else {
                                    o.DoubleCount--;
                                    0 == o.DoubleCount &&
                                        ((o.GameState = $typeManager.GameState.End),
                                        1 == o.getConfByLV().NewBie
                                            ? o.game_ts.showDifficulty()
                                            : ($gameDataManager.default.Instance.levelSucc(),
                                              $uIRoot.default.Instance.openUI(
                                                  $uIConfig.default.Instance.SuccPanel,
                                                  $uIRoot.GameNode.UIController
                                              )));
                                }
                                o.line_time = new Date().getTime();
                                o.finger_show = !1;
                                if (t.Instance.GameState != $typeManager.GameState.End && null == o.findRemoveCell()) {
                                    o.game_ts.finger_hint(!0);
                                }
                                return {
                                    value: void 0
                                };
                            }
                        }
                };
                var o = this;
                for (var i = 0; i < this.LinkCells[n].length; i++) {
                    var r = a(i);
                    if ("object" == typeof r) {
                        return r.value;
                    }
                }
            }
            console.warn("没有可以消除的了");
        }
    };
    a.prototype.autoLinkGame = function () {
        var e = this;
        if (0 != this.auto) {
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
    a.prototype.createValuebyEndless = function () {
        var e;
        var t = this;
        $sDKUtils.SDKUtils.startRec();
        $soundManager.default.Instance.PlaySound("entrance");
        this.GameState = $typeManager.GameState.Falling;
        var a = this.endless_lv_conf[1];
        this.StepCount += a.Step;
        var o = this.getConfByLV();
        this.DoubleCount = this.endless_config.init_refresh_count;
        var i = [];
        var r = this.cardIDArr.slice();
        console.log("拿到的卡片数目", r.length);
        for (var s = 0; s < this.DoubleCount; s++) {
            var c = $tools.default.RandomInt(0, r.length);
            i.push(r[c]);
            r.splice(c, 1);
            if (r.length <= 0) {
                r = this.cardIDArr.slice();
            }
        }
        for (var u = (i = i.concat(i)).length - 1; u > 0; u--) {
            var f = Math.floor(Math.random() * (u + 1));
            e = [i[f], i[u]];
            i[u] = e[0];
            i[f] = e[1];
        }
        var h = o.Brick_Layout.length;
        var g = o.Brick_Layout[0].length;
        var y = 0;
        this.full_count = i.length;
        for (var _ = h - 1; _ >= 0; _--) {
            for (var v = 0; v < g; v++) {
                null == this.LinkCells[_] && (this.LinkCells[_] = []);
                (0 != _ && _ != h - 1 && 0 != v && v != g - 1) || (this.LinkCells[_][v] = null);
            }
        }
        var m = [];
        for (var C = 1; C <= g - 2; C++) {
            m.push(C);
        }
        var S = function () {
            for (
                var e = $tools.default.RandomInt(0, m.length), a = m[e], o = k.LinkCells.length - 2;
                null != k.LinkCells[o][a] && !(--o <= 0);

            );
            if (o > 0) {
                var r = cc.instantiate(k.game_ts.link_cell);
                r.parent = k.game_ts.game_group;
                var s = r.getComponent($link_cell.default);
                k.LinkCells[o][a] = s;
                s.init(i.shift(), {
                    x: a,
                    y: o
                });
                var c = cc.v3(exports.STARTPOS.x + a * exports.SPACING_X, exports.STARTPOS.y - o * exports.SPACING_Y);
                r.position = cc.v3(c.x, exports.STARTPOS.y);
                r.scale = 0;
                var u = cc.Vec2.distance(cc.v2(0, r.y), cc.v2(0, c.y)) / 1e3;
                cc.tween(r)
                    .delay(0.1 * y)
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
                            y: c.y
                        },
                        {
                            easing: "sineIn"
                        }
                    )
                    .call(function () {
                        t.full_count--;
                        if (0 == t.full_count) {
                            t.GameState = $typeManager.GameState.Gaming;
                        }
                        s.hideDownEff();
                    })
                    .start();
                y++;
            }
        };
        for (var k = this; i.length > 0; ) {
            S();
        }
        this.setNumIndex();
        this.itemslog();
    };
    a.prototype.endlessNextWave = function () {
        var e = this;
        this.resetTips();
        $uIRoot.default.Instance.showToast("进入下一波");
        if (null == this.endless_lv_conf[this.waveCount]) {
            this.waveCount = 1;
        }
        var t = this.endless_lv_conf[this.waveCount];
        this.waveCount++;
        this.StepCount += t.Step;
        var a = [];
        var o = this.cardIDArr.slice();
        for (var i = 0; i < t.Count; i++) {
            var r = $tools.default.RandomInt(0, o.length);
            a.push(o[r]);
        }
        a = a.concat(a);
        a = $tools.default.shuffleArray(a);
        this.full_count = a.length;
        this.GameState = $typeManager.GameState.Falling;
        var s = [];
        var c = function (t) {
            var o = {};
            for (var i = 1; i <= h.LinkCells[0].length - 2; i++) {
                s.push(i);
                for (
                    var r = 1;
                    null == h.LinkCells[r][i] &&
                    (r++, null == o[i] && (o[i] = 0), o[i]++, !(r > h.LinkCells.length - 2));

                ) {}
            }
            var c = h.randomByWeight(o);
            for (var p = h.LinkCells.length - 2; null != h.LinkCells[p][c] && !(--p < 0); ) {}
            var g = cc.instantiate(h.game_ts.link_cell);
            g.parent = h.game_ts.game_group;
            var y = cc.v3(exports.STARTPOS.x + c * exports.SPACING_X, exports.STARTPOS.y - p * exports.SPACING_Y);
            g.position = cc.v3(y.x, exports.STARTPOS.y);
            var _ = g.getComponent($link_cell.default);
            _.init(a[t], {
                x: c,
                y: p
            });
            g.scale = 0;
            if (p < 0 || null == c || c <= 0) {
                var v = cc.v3(
                    exports.STARTPOS.x + $tools.default.RandomInt(1, 8) * exports.SPACING_X,
                    exports.STARTPOS.y - p * exports.SPACING_Y
                );
                g.position = cc.v3(v.x, exports.STARTPOS.y);
                cc.tween(g)
                    .delay(0.1 * t)
                    .to(0.1, {
                        scale: 1
                    })
                    .call(function () {
                        e.GameState = $typeManager.GameState.End;
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.EndlessSuccPanel,
                            $uIRoot.GameNode.UIController
                        );
                    })
                    .start();
                return {
                    value: void 0
                };
            }
            h.LinkCells[p][c] = _;
            var m = cc.Vec2.distance(cc.v2(0, g.y), cc.v2(0, y.y)) / 1e3;
            cc.tween(g)
                .delay(0.1 * t)
                .call(function () {
                    _.showDownEff();
                    $soundManager.default.Instance.PlaySound("cell_appear");
                })
                .to(0.1, {
                    scale: 1
                })
                .to(
                    m,
                    {
                        y: y.y
                    },
                    {
                        easing: "sineIn"
                    }
                )
                .call(function () {
                    e.full_count--;
                    if (0 == e.full_count) {
                        e.GameState = $typeManager.GameState.Gaming;
                    }
                    _.hideDownEff();
                })
                .start();
        };
        var h = this;
        for (i = 0; i < a.length; i++) {
            var p = c(i);
            if ("object" == typeof p) {
                return p.value;
            }
        }
    };
    a.prototype.randomByWeight = function (e) {
        var t = 0;
        for (var n in e) t += e[n];
        var a = Math.random() * t;
        var o = 0;
        for (var n in e)
            if (a <= (o += e[n])) {
                return Number(n);
            }
        $sDKUtils.SDKUtils.warn("权重错误");
        return null;
    };
    a.prototype.checkCellCount = function () {
        var e = this.LinkCells.flat();
        var t = $tools.default.shuffleArray(e);
        var n = 0;
        for (var a = 0; a < t.length; a++) {
            if (null != t[a]) {
                n++;
            }
        }
        return n;
    };
    a._instance = null;
    return (t = __decorate([S], a));
})(cc.Component);
exports.default = k;
