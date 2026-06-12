var a;
var $configManager = require("./ConfigManager");
var $gameStorageManager = require("./GameStorageManager");
var $kingManager = require("./KingManager");
var $linkGameManager = require("./LinkGameManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var $kingGenerateCtr = require("./KingGenerateCtr");
var b = cc._decorator;
var I = b.ccclass;
var C = b.property;
var S = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.link_cell = null;
        t.link = null;
        t.btn_tip = null;
        t.btn_refresh = null;
        t.btn_set = null;
        t.btn_boom = null;
        t.game_group = null;
        t.num_group = null;
        t.label_lv = null;
        t.KingGenerateCtr = null;
        t.hint = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        var e = this;
        if (cc.view.getVisibleSize().height > 1334) {
            var t = (cc.view.getVisibleSize().height - 1334) / 2;
            this.btn_boom.parent.y -= t;
            this.label_lv.node.parent.y += t;
            this.btn_set.y += t;
        }
        $kingManager.default.Instance.game_ts = this;
        $kingManager.default.Instance.resetData();
        $kingManager.default.Instance.createValue();
        $resourceManager.default.Instance.loadRes("prefab/KingGenerate", cc.Prefab, $gameConst.Bundles.kinggame).then(
            function (t) {
                if (t) {
                    e.scheduleOnce(function () {
                        var n = cc.instantiate(t);
                        n.parent = e.game_group;
                        e.KingGenerateCtr = n.getComponent($kingGenerateCtr.default);
                        e.KingGenerateCtr.init();
                    });
                }
            }
        );
        this.refreshLv();
        this.btnsAni();
        this.hideHint();
        this.setPropCount();
        if ($configManager.default.Instance.isDaren) {
            $resourceManager.default.Instance.loadRes("toast/prefab/daren_tip", cc.Prefab, null).then(function (t) {
                var n = cc.instantiate(t);
                e.btn_set.parent.addChild(n);
                n.getComponentInChildren(cc.RichText).string =
                    "<b><color=#ffffff>主界面-趣味玩法进入</c><color=#00ff00>救救国王</color></b>";
            });
        }
    };
    t.prototype.onUIEnable = function () {
        if ($linkGameManager.default.Instance.auto) {
            $kingManager.default.Instance.autoLinkGame();
        } else {
            this.btn_tip.on(cc.Node.EventType.TOUCH_END, this.click_tip, this);
            this.btn_refresh.on(cc.Node.EventType.TOUCH_END, this.click_refresh, this);
            this.btn_boom.on(cc.Node.EventType.TOUCH_END, this.click_boom, this);
        }
        this.btn_set.on(cc.Node.EventType.TOUCH_END, this.click_set, this);
        cc.systemEvent.on($typeManager.ReportEventType.refresh_prop, this.setPropCount, this);
        cc.systemEvent.on($typeManager.ReportEventType.ani_video_btn, this.aniBtn, this);
    };
    t.prototype.onUIDestroy = function () {
        $kingManager.default.Instance.game_ts = null;
    };
    t.prototype.click_set = function () {
        $kingManager.default.Instance.GameState = $typeManager.GameState.Pause;
        $uIRoot.default.Instance.openUI(
            $uIConfig.default.Instance.SettingPanel,
            $uIRoot.GameNode.UIController,
            null,
            "init"
        );
    };
    t.prototype.click_tip = function () {
        if ($linkGameManager.default.Instance.auto) {
            //
        } else {
            if ($kingManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
                if ($kingManager.default.Instance.TipCard.length >= 2) {
                    $uIRoot.default.Instance.showToast("先消除高亮的砖块");
                } else {
                    if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_tip] > 0) {
                        $kingManager.default.Instance.removetip(),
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
        }
    };
    t.prototype.click_refresh = function () {
        if ($linkGameManager.default.Instance.auto) {
            //
        } else {
            if ($kingManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
                if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_fresh] > 0) {
                    $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_fresh]--,
                        $kingManager.default.Instance.refreshCards(),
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
        }
    };
    t.prototype.click_boom = function () {
        if ($linkGameManager.default.Instance.auto) {
            //
        } else {
            if ($kingManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
                if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_boom] > 0) {
                    $kingManager.default.Instance.boom(), this.setPropCount();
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
        }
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
    t.prototype.setPropCount = function () {
        var e = this.btn_tip.getComponentInChildren(cc.Label);
        var t = this.btn_refresh.getComponentInChildren(cc.Label);
        var n = this.btn_boom.getComponentInChildren(cc.Label);
        var a = $gameStorageManager.default.Instance.prop;
        if (a[1] > 0) {
            e.string = "" + a[1];
            e.node.parent.active = !0;
        } else {
            e.node.parent.active = !1;
        }
        if (a[2] > 0) {
            t.string = "" + a[2];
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
    t.prototype.refreshLv = function () {
        this.label_lv.string = "关卡:" + $gameStorageManager.default.Instance.kingLevel;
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
    t.prototype.showHint = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                if ($kingManager.default.Instance.GameState == $typeManager.GameState.End) {
                    //
                } else {
                    this.hint.active = !0;
                    this.hint.getComponentInChildren(cc.Label).string = "卡住了，试下刷新道具吧";
                    this.hint.parent = this.btn_refresh;
                    this.hint.children[0].width = 330;
                    this.hint.position = cc.v3(0, 95);
                    if (null != this.hint.getComponentInChildren(cc.Animation)) {
                        this.hint.getComponentInChildren(cc.Animation).play();
                    }
                }
                return [2];
            });
        });
    };
    t.prototype.hideHint = function () {
        if (this.hint) {
            this.hint.active = !1;
        }
    };
    __decorate([C(cc.Prefab)], t.prototype, "link_cell", void 0);
    __decorate([C(cc.Prefab)], t.prototype, "link", void 0);
    __decorate([C(cc.Node)], t.prototype, "btn_tip", void 0);
    __decorate([C(cc.Node)], t.prototype, "btn_refresh", void 0);
    __decorate([C(cc.Node)], t.prototype, "btn_set", void 0);
    __decorate([C(cc.Node)], t.prototype, "btn_boom", void 0);
    __decorate([C(cc.Node)], t.prototype, "game_group", void 0);
    __decorate([C(cc.Node)], t.prototype, "num_group", void 0);
    __decorate([C(cc.Label)], t.prototype, "label_lv", void 0);
    __decorate([C(cc.Node)], t.prototype, "hint", void 0);
    return __decorate([I], t);
})($uIBase.default);
exports.default = S;
