var a;
var $configManager = require("./ConfigManager");
var $gameStorageManager = require("./GameStorageManager");
var $limitManager = require("./LimitManager");
var $linkGameManager = require("./LinkGameManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $tools = require("./Tools");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var v = cc._decorator;
var m = v.ccclass;
var b = v.property;
var I = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.limit_cell = null;
        t.link = null;
        t.btn_tip = null;
        t.btn_boom = null;
        t.btn_refresh = null;
        t.btn_set = null;
        t.btn_decs = null;
        t.game_group = null;
        t.bg = null;
        t.label_lv = null;
        t.label_time = null;
        t.image_move = null;
        t.num_group = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        var e = this;
        this.loadScene();
        if (cc.view.getVisibleSize().height > 1334) {
            var t = (cc.view.getVisibleSize().height - 1334) / 2;
            this.btn_boom.parent.y -= t;
            this.label_lv.node.parent.y += t;
            this.label_time.node.parent.y += t;
            this.image_move.node.y += t;
            this.btn_set.y += t;
            this.game_group.scale = 1.1;
            this.num_group.scale = 1.1;
        }
        $limitManager.default.Instance.game_ts = this;
        $limitManager.default.Instance.resetData();
        this.btnsAni();
        $limitManager.default.Instance.createValue();
        this.setDisplayInfo();
        this.setPropCount();
        this.setTime();
        if ($configManager.default.Instance.isDaren) {
            $resourceManager.default.Instance.loadRes("toast/prefab/daren_tip", cc.Prefab, null).then(function (t) {
                var n = cc.instantiate(t);
                e.btn_set.parent.addChild(n);
                n.getComponentInChildren(cc.RichText).string =
                    "<b><color=#ffffff>主界面进入</c><color=#00ff00>限时挑战</color></b>";
            });
        }
    };
    t.prototype.onUIEnable = function () {
        if ($linkGameManager.default.Instance.auto) {
            $limitManager.default.Instance.autoLinkGame();
        } else {
            this.btn_tip.on(cc.Node.EventType.TOUCH_END, this.click_tip, this);
            this.btn_boom.on(cc.Node.EventType.TOUCH_END, this.click_boom, this);
            this.btn_refresh.on(cc.Node.EventType.TOUCH_END, this.click_refresh, this);
            this.btn_decs.on(cc.Node.EventType.TOUCH_END, this.click_decs, this);
        }
        this.btn_set.on(cc.Node.EventType.TOUCH_END, this.click_set, this);
        cc.systemEvent.on($typeManager.ReportEventType.refresh_hp, this.setDisplayInfo, this);
        cc.systemEvent.on($typeManager.ReportEventType.refresh_prop, this.setPropCount, this);
        cc.systemEvent.on($typeManager.ReportEventType.ani_video_btn, this.aniBtn, this);
    };
    t.prototype.onDestroy = function () {
        $limitManager.default.Instance.game_ts = null;
    };
    t.prototype.click_set = function () {
        $limitManager.default.Instance.GameState = $typeManager.GameState.Pause;
        $uIRoot.default.Instance.openUI(
            $uIConfig.default.Instance.SettingPanel,
            $uIRoot.GameNode.UIController,
            null,
            "init"
        );
    };
    t.prototype.click_tip = function () {
        if ($limitManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
            if ($limitManager.default.Instance.TipCard.length >= 2) {
                $uIRoot.default.Instance.showToast("先消除高亮的砖块");
            } else {
                if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_tip] > 0) {
                    $limitManager.default.Instance.removetip(),
                        this.setPropCount(),
                        $soundManager.default.Instance.PlaySound("link_tip");
                } else {
                    $uIRoot.default.Instance.openUI(
                        $uIConfig.default.Instance.PropPanel,
                        $uIRoot.GameNode.UIController,
                        null,
                        "init",
                        1
                    );
                }
            }
        }
    };
    t.prototype.click_refresh = function () {
        if ($limitManager.default.Instance.GameState != $typeManager.GameState.Falling) {
            if ($limitManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
                if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_fresh] > 0) {
                    $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_fresh]--,
                        $limitManager.default.Instance.refreshCards(),
                        this.setPropCount(),
                        $soundManager.default.Instance.PlaySound("link_refresh");
                } else {
                    $uIRoot.default.Instance.openUI(
                        $uIConfig.default.Instance.PropPanel,
                        $uIRoot.GameNode.UIController,
                        null,
                        "init",
                        2
                    );
                }
            }
        } else {
            $uIRoot.default.Instance.showToast("砖块生成中，不能操作哦~");
        }
    };
    t.prototype.click_boom = function () {
        if ($limitManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
            if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_boom] > 0) {
                $limitManager.default.Instance.boom(), this.setPropCount();
            } else {
                $uIRoot.default.Instance.openUI(
                    $uIConfig.default.Instance.PropPanel,
                    $uIRoot.GameNode.UIController,
                    null,
                    "init",
                    $typeManager.GameProp.prop_boom
                );
            }
        }
    };
    t.prototype.click_decs = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.DescPanel, $uIRoot.GameNode.UIController);
    };
    t.prototype.setDisplayInfo = function () {
        var e = this;
        var t = $limitManager.default.Instance.getLevelCnfByKey();
        this.label_lv.string = "第" + $gameStorageManager.default.Instance.limitLevel + "关";
        if (t.Rule_Icon) {
            $resourceManager.default.Instance.loadRes(
                "sprite/move_icon/" + t.Rule_Icon,
                cc.SpriteFrame,
                $gameConst.Bundles.linkgame
            ).then(function (t) {
                if (t && e.image_move) {
                    e.image_move.spriteFrame = t;
                }
            });
        } else {
            this.image_move.spriteFrame = null;
        }
    };
    t.prototype.setPropCount = function () {
        var e = this.btn_tip.getComponentInChildren(cc.Label);
        var t = this.btn_refresh.getComponentInChildren(cc.Label);
        var n = this.btn_boom.getComponentInChildren(cc.Label);
        var a = $gameStorageManager.default.Instance.prop;
        if (a[$typeManager.GameProp.prop_tip] > 0) {
            e.string = "" + a[$typeManager.GameProp.prop_tip];
            e.node.parent.active = !0;
        } else {
            e.node.parent.active = !1;
        }
        if (a[$typeManager.GameProp.prop_fresh] > 0) {
            t.string = "" + a[$typeManager.GameProp.prop_fresh];
            t.node.parent.active = !0;
        } else {
            t.node.parent.active = !1;
        }
        if (a[$typeManager.GameProp.prop_boom] > 0) {
            n.string = "" + a[$typeManager.GameProp.prop_boom];
            n.node.parent.active = !0;
        } else {
            n.node.parent.active = !1;
        }
    };
    t.prototype.loadScene = function () {
        var e = this;
        var t = $gameStorageManager.default.Instance.sceneSkin;
        $resourceManager.default.Instance.loadRes(
            "sprite/sceneBg/scene_" + t,
            cc.SpriteFrame,
            $gameConst.Bundles.MainPack
        ).then(function (t) {
            if (t && e.bg) {
                e.bg.getComponent(cc.Sprite).spriteFrame = t;
            }
        });
    };
    t.prototype.aniBtn = function (e) {
        switch (e) {
            case 1:
                this.btn_tip.getComponentInChildren(cc.Animation).play();
                break;
            case 2:
                this.btn_refresh.getComponentInChildren(cc.Animation).play();
                break;
            case 5:
                this.btn_boom.getComponentInChildren(cc.Animation).play();
        }
    };
    t.prototype.btnsAni = function () {
        var e = {};
        e[1] = this.btn_refresh.getComponent(cc.Animation);
        e[2] = this.btn_tip.getComponent(cc.Animation);
        e[3] = this.btn_boom.getComponent(cc.Animation);
        var t = function (t) {
            e[t].setCurrentTime(0, "ani_btn_up");
            n.scheduleOnce(function () {
                e[t].play();
                e[t].node.opacity = 255;
            }, 0.1 * t);
        };
        var n = this;
        for (var a = 1; a < 4; a++) {
            t(a);
        }
    };
    t.prototype.setTime = function () {
        var e = $limitManager.default.Instance.GameTime;
        if (e <= 0) {
            $limitManager.default.Instance.fail();
            e = 0;
            $limitManager.default.Instance.unTimer();
        }
        var t = $tools.default.timeToString(e);
        this.label_time.string = t;
    };
    __decorate([b(cc.Prefab)], t.prototype, "limit_cell", void 0);
    __decorate([b(cc.Prefab)], t.prototype, "link", void 0);
    __decorate([b(cc.Node)], t.prototype, "btn_tip", void 0);
    __decorate([b(cc.Node)], t.prototype, "btn_boom", void 0);
    __decorate([b(cc.Node)], t.prototype, "btn_refresh", void 0);
    __decorate([b(cc.Node)], t.prototype, "btn_set", void 0);
    __decorate([b(cc.Node)], t.prototype, "btn_decs", void 0);
    __decorate([b(cc.Node)], t.prototype, "game_group", void 0);
    __decorate([b(cc.Node)], t.prototype, "bg", void 0);
    __decorate([b(cc.Label)], t.prototype, "label_lv", void 0);
    __decorate([b(cc.Label)], t.prototype, "label_time", void 0);
    __decorate([b(cc.Sprite)], t.prototype, "image_move", void 0);
    __decorate([b(cc.Node)], t.prototype, "num_group", void 0);
    return __decorate([m], t);
})($uIBase.default);
exports.default = I;
