var a;
var $configManager = require("./ConfigManager");
var $gameStorageManager = require("./GameStorageManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $tetrisManager = require("./TetrisManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var $tetris_cell = require("./tetris_cell");
var _ = cc._decorator;
var v = _.ccclass;
var m = _.property;
var b = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.tetris_cell = null;
        t.link = null;
        t.btn_refresh = null;
        t.btn_boom = null;
        t.btn_set = null;
        t.game_group = null;
        t.subline = null;
        t.Graphics = null;
        t.num_group = null;
        t.label_sorce = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        var e = this;
        if (cc.view.getVisibleSize().height > 1334) {
            var t = (cc.view.getVisibleSize().height - 1334) / 2;
            this.btn_refresh.parent.y -= t;
            this.label_sorce.node.parent.y += t;
        }
        $tetrisManager.default.Instance.game_ts = this;
        $tetrisManager.default.Instance.resetData();
        $tetrisManager.default.Instance.createValue();
        var n = $tetrisManager.STARTPOS.y - $tetrisManager.SPACING_Y / 2 + 4;
        for (var a = 0; a <= 18.75; a++) {
            var o = 40 * a - 375;
            this.Graphics.moveTo(o, n);
            this.Graphics.lineTo(o + 30, n);
            this.Graphics.stroke();
        }
        $tetrisManager.default.Instance.createFall();
        this.btnsAni();
        this.subline.active = !1;
        this.setPropCount();
        this.refreshScore();
        $soundManager.default.Instance.loadAndPlayBGM($typeManager.SoundKey.bgm_level, $gameConst.Bundles.Audio);
        if ($configManager.default.Instance.isDaren) {
            $resourceManager.default.Instance.loadRes("toast/prefab/daren_tip", cc.Prefab, null).then(function (t) {
                var n = cc.instantiate(t);
                e.btn_set.parent.addChild(n);
                n.getComponentInChildren(cc.RichText).string =
                    "<b><color=#ffffff>主界面-趣味玩法进入</c><color=#00ff00>俄罗斯连连看</color></b>";
            });
        }
    };
    t.prototype.onUIEnable = function () {
        this.node.on(cc.Node.EventType.TOUCH_START, this.click_start, this);
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this.click_move, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this.click_end, this);
        this.btn_refresh.on(cc.Node.EventType.TOUCH_END, this.click_refresh, this);
        this.btn_boom.on(cc.Node.EventType.TOUCH_END, this.click_boom, this);
        cc.systemEvent.on($typeManager.ReportEventType.refresh_prop, this.setPropCount, this);
        this.btn_set.on(cc.Node.EventType.TOUCH_END, this.click_set, this);
    };
    t.prototype.onUIDestroy = function () {
        $tetrisManager.default.Instance.game_ts = null;
    };
    t.prototype.click_set = function () {
        $uIRoot.default.Instance.openUI(
            $uIConfig.default.Instance.SettingPanel,
            $uIRoot.GameNode.UIController,
            null,
            "init"
        );
    };
    t.prototype.click_refresh = function () {
        if ($tetrisManager.default.Instance.GameState == $typeManager.GameState.None) {
            if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_fresh] > 0) {
                $tetrisManager.default.Instance.refreshCells(),
                    this.setPropCount(),
                    $soundManager.default.Instance.PlaySound("link_refresh");
            } else {
                $uIRoot.default.Instance.openUI(
                    $uIConfig.default.Instance.PropPanel,
                    $uIRoot.GameNode.UIController,
                    null,
                    "init",
                    $typeManager.GameProp.prop_fresh
                );
            }
        } else {
            $uIRoot.default.Instance.showToast("现在还不能操作哦~");
        }
    };
    t.prototype.click_boom = function () {
        if ($tetrisManager.default.Instance.GameState == $typeManager.GameState.None) {
            if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_boom] > 0) {
                $tetrisManager.default.Instance.boom(), this.setPropCount();
            } else {
                $uIRoot.default.Instance.openUI(
                    $uIConfig.default.Instance.PropPanel,
                    $uIRoot.GameNode.UIController,
                    null,
                    "init",
                    $typeManager.GameProp.prop_boom
                );
            }
        } else {
            $uIRoot.default.Instance.showToast("现在还不能操作哦~");
        }
    };
    t.prototype.click_start = function (e) {
        if ($tetrisManager.default.Instance.GameState == $typeManager.GameState.None) {
            if (null != $tetrisManager.default.Instance.FallCell) {
                this.changeFallNode(e);
            } else {
                $tetrisManager.default.Instance.createFall();
            }
        }
    };
    t.prototype.click_move = function (e) {
        if (null != $tetrisManager.default.Instance.FallCell) {
            this.changeFallNode(e);
        }
    };
    t.prototype.click_end = function (e) {
        if (
            null != $tetrisManager.default.Instance.FallCell &&
            $tetrisManager.default.Instance.GameState == $typeManager.GameState.None
        ) {
            var t = this.changeFallNode(e);
            var n = $tetrisManager.default.Instance.FallCell.getComponent($tetris_cell.default);
            console.log("下落x:", t);
            $tetrisManager.default.Instance.TetrisCells[0][t] = n;
            n.startFall({
                x: t,
                y: 0
            });
            $tetrisManager.default.Instance.FallCell = null;
            $tetrisManager.default.Instance.createFall();
            this.subline.active = !1;
            $soundManager.default.Instance.PlaySound("click_btn");
        }
    };
    t.prototype.changeFallNode = function (e) {
        this.subline.active = !0;
        var t = e.getLocation();
        var n = this.game_group.convertToNodeSpaceAR(t);
        var a = $tetrisManager.STARTPOS.x + $tetrisManager.SPACING_X;
        if (n.x > -$tetrisManager.STARTPOS.x - $tetrisManager.SPACING_X) {
            n.x = 324 - $tetrisManager.SPACING_X;
        }
        var o = 0;
        if (n.x < a + $tetrisManager.SPACING_X / 2) {
            n.x = a;
            o = 1;
        } else {
            o = Math.ceil(Math.abs(n.x - $tetrisManager.SPACING_X / 2 - a) / $tetrisManager.SPACING_X) + 1;
            n.x = $tetrisManager.STARTPOS.x + o * $tetrisManager.SPACING_X;
        }
        $tetrisManager.default.Instance.FallCell.x = n.x;
        this.subline.height = 15 * $tetrisManager.SPACING_Y;
        this.subline.position = $tetrisManager.default.Instance.FallCell.position;
        return o;
    };
    t.prototype.btnsAni = function () {
        var e = {};
        e[1] = this.btn_refresh.getComponent(cc.Animation);
        e[2] = this.btn_boom.getComponent(cc.Animation);
        var t = 0;
        var n = function (n) {
            var o = e[n];
            o.setCurrentTime(0, "ani_btn_up");
            a.scheduleOnce(function () {
                o.play();
                o.node.opacity = 255;
            }, 0.1 * t);
            t++;
        };
        var a = this;
        for (var o in e) n(o);
    };
    t.prototype.setPropCount = function () {
        var e = this.btn_boom.getComponentInChildren(cc.Label);
        var t = this.btn_refresh.getComponentInChildren(cc.Label);
        var n = $gameStorageManager.default.Instance.prop;
        if (n[$typeManager.GameProp.prop_boom] > 0) {
            e.string = "" + n[$typeManager.GameProp.prop_boom];
            e.node.parent.active = !0;
        } else {
            e.node.parent.active = !1;
        }
        if (n[$typeManager.GameProp.prop_fresh] > 0) {
            t.string = "" + n[2];
            t.node.parent.active = !0;
        } else {
            t.node.parent.active = !1;
        }
    };
    t.prototype.refreshScore = function () {
        this.label_sorce.string = "分数:" + $tetrisManager.default.Instance.TetrisScore;
    };
    __decorate([m(cc.Prefab)], t.prototype, "tetris_cell", void 0);
    __decorate([m(cc.Prefab)], t.prototype, "link", void 0);
    __decorate([m(cc.Node)], t.prototype, "btn_refresh", void 0);
    __decorate([m(cc.Node)], t.prototype, "btn_boom", void 0);
    __decorate([m(cc.Node)], t.prototype, "btn_set", void 0);
    __decorate([m(cc.Node)], t.prototype, "game_group", void 0);
    __decorate([m(cc.Node)], t.prototype, "subline", void 0);
    __decorate([m(cc.Graphics)], t.prototype, "Graphics", void 0);
    __decorate([m(cc.Node)], t.prototype, "num_group", void 0);
    __decorate([m(cc.Label)], t.prototype, "label_sorce", void 0);
    return __decorate([v], t);
})($uIBase.default);
exports.default = b;
