var a;
var $configManager = require("./ConfigManager");
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $linkGameManager = require("./LinkGameManager");
var $mineManager = require("./MineManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var b = cc._decorator;
var I = b.ccclass;
var C = b.property;
var S = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.sweep_cell = null;
        t.link = null;
        t.btn_tip = null;
        t.btn_hp = null;
        t.btn_refresh = null;
        t.btn_set = null;
        t.btn_decs = null;
        t.game_group = null;
        t.HPs = null;
        t.bg = null;
        t.game_bg = null;
        t.label_lv = null;
        t.num_group = null;
        t.hint_finger = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        var e = this;
        $mineManager.default.Instance.game_ts = this;
        $mineManager.default.Instance.resetData();
        $mineManager.default.Instance.createValue();
        this.loadScene();
        this.HPs.children.forEach(function (e) {
            e.active = !1;
        });
        if (cc.view.getVisibleSize().height > 1334) {
            var t = (cc.view.getVisibleSize().height - 1334) / 2;
            this.btn_hp.parent.y -= t;
            this.HPs.y += t;
            this.label_lv.node.parent.y += t;
            this.btn_set.y += t;
        }
        var n = this.game_bg.getComponent(cc.Sprite).spriteFrame.insetTop;
        var a = this.game_bg.getComponent(cc.Sprite).spriteFrame.insetLeft;
        this.game_bg.y = $mineManager.STARTPOS.y + n - $mineManager.SPACING_Y / 2;
        this.game_bg.height = 15 * $mineManager.SPACING_Y + 2 * n;
        this.game_bg.width = 10 * $mineManager.SPACING_X + 2 * a;
        this.btnsAni();
        this.setDisplayInfo();
        this.setPropCount();
        $soundManager.default.Instance.loadAndPlayBGM($typeManager.SoundKey.bgm_level, $gameConst.Bundles.Audio);
        if ($configManager.default.Instance.isDaren) {
            $resourceManager.default.Instance.loadRes("toast/prefab/daren_tip", cc.Prefab, null).then(function (t) {
                var n = cc.instantiate(t);
                e.btn_set.parent.addChild(n);
                n.getComponentInChildren(cc.RichText).string =
                    "<b><color=#ffffff>主界面-趣味玩法进入</c><color=#00ff00>一起来扫雷</color></b>";
            });
        }
    };
    t.prototype.onUIEnable = function () {
        if ($linkGameManager.default.Instance.auto) {
            $mineManager.default.Instance.autoLinkGame();
        } else {
            this.btn_tip.on(cc.Node.EventType.TOUCH_END, this.click_tip, this);
            this.btn_hp.on(cc.Node.EventType.TOUCH_END, this.click_hp, this);
            this.btn_refresh.on(cc.Node.EventType.TOUCH_END, this.click_refresh, this);
            this.btn_decs.on(cc.Node.EventType.TOUCH_END, this.click_decs, this);
        }
        this.btn_set.on(cc.Node.EventType.TOUCH_END, this.click_set, this);
        cc.systemEvent.on($typeManager.ReportEventType.refresh_prop, this.setPropCount, this);
        cc.systemEvent.on($typeManager.ReportEventType.ani_video_btn, this.aniBtn, this);
    };
    t.prototype.onDestroy = function () {
        $mineManager.default.Instance.game_ts = null;
    };
    t.prototype.click_set = function () {
        $mineManager.default.Instance.GameState = $typeManager.GameState.Pause;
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
            if ($mineManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
                if ($mineManager.default.Instance.TipCard.length >= 2) {
                    $uIRoot.default.Instance.showToast("先消除高亮的砖块");
                } else {
                    if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_tip] > 0) {
                        $mineManager.default.Instance.removetip(),
                            this.setPropCount(),
                            $soundManager.default.Instance.PlaySound("link_tip"),
                            ($gameDataManager.default.Instance.levelPropCountCahce[1] += 1);
                    } else {
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.PropPanel,
                            $uIRoot.GameNode.UIController,
                            null,
                            "init",
                            $typeManager.GameProp.prop_tip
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
            if ($mineManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
                if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_fresh] > 0) {
                    $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_fresh]--,
                        $mineManager.default.Instance.refreshCells(),
                        this.setPropCount(),
                        $soundManager.default.Instance.PlaySound("link_refresh"),
                        ($gameDataManager.default.Instance.levelPropCountCahce[2] += 1);
                } else {
                    $uIRoot.default.Instance.openUI(
                        $uIConfig.default.Instance.PropPanel,
                        $uIRoot.GameNode.UIController,
                        null,
                        "init",
                        $typeManager.GameProp.prop_fresh
                    );
                }
            }
        }
    };
    t.prototype.click_hp = function () {
        if (
            !$linkGameManager.default.Instance.auto &&
            $mineManager.default.Instance.GameState == $typeManager.GameState.Gaming
        ) {
            if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_hp] > 0) {
                var e = $mineManager.default.Instance.getLevelCnfByKey();
                if ($mineManager.default.Instance.HP >= e.Hp_Max) {
                    return void $uIRoot.default.Instance.showToast("生命值已达上限");
                }
                $mineManager.default.Instance.HP += $linkGameManager.default.Instance.config.item_hpadd_count;
                if ($mineManager.default.Instance.HP > e.Hp_Max) {
                    $mineManager.default.Instance.HP = e.Hp_Max;
                }
                $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_hp]--;
                this.setPropCount();
                this.setDisplayInfo(!0);
                $gameDataManager.default.Instance.levelPropCountCahce[3] += 1;
            } else {
                $uIRoot.default.Instance.openUI(
                    $uIConfig.default.Instance.PropPanel,
                    $uIRoot.GameNode.UIController,
                    null,
                    "init",
                    $typeManager.GameProp.prop_hp
                );
            }
        }
    };
    t.prototype.click_decs = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.DescPanel, $uIRoot.GameNode.UIController);
    };
    t.prototype.setDisplayInfo = function (e) {
        if (void 0 === e) {
            e = !1;
        }
        this.label_lv.string = "第" + $gameStorageManager.default.Instance.mineLevel + "关";
        var t = 0;
        var n = function (n) {
            var o = a.HPs.children[n];
            var i = o.getComponent(cc.Animation);
            if (n < $mineManager.default.Instance.HP) {
                if (0 == o.active || (null != i.currentClip && "ani_hphit" == i.currentClip.name)) {
                    o.active = !0;
                    o.scale = 0;
                    i.stop();
                    i.setCurrentTime(0, "ani_hphit");
                    if (i) {
                        a.scheduleOnce(function () {
                            i.play("ani_tongyongtanchuang_1");
                            if (e) {
                                $soundManager.default.Instance.PlaySound("link_hp");
                            }
                        }, 0.2 * t);
                        t++;
                    }
                }
            } else {
                if (o.active || (null != i.currentClip && "ani_tongyongtanchuang_1" == i.currentClip.name)) {
                    i.stop();
                    o.scale = 1;
                    i.play("ani_hphit");
                    a.scheduleOnce(function () {
                        if (null != i.currentClip && "ani_hphit" == i.currentClip.name) {
                            o.active = !1;
                        }
                    }, 0.7);
                }
            }
        };
        var a = this;
        for (var o = 0; o < this.HPs.children.length; o++) {
            n(o);
        }
    };
    t.prototype.setPropCount = function () {
        var e = this.btn_tip.getComponentInChildren(cc.Label);
        var t = this.btn_refresh.getComponentInChildren(cc.Label);
        var n = this.btn_hp.getComponentInChildren(cc.Label);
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
        if (a[3] > 0) {
            n.string = "" + a[3];
            n.node.parent.active = !0;
        } else {
            n.node.parent.active = !1;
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
            case 3:
                this.btn_hp.getComponentInChildren(cc.Animation).play();
        }
    };
    t.prototype.btnsAni = function () {
        var e = {};
        e[1] = this.btn_refresh.getComponent(cc.Animation);
        e[2] = this.btn_tip.getComponent(cc.Animation);
        e[3] = this.btn_hp.getComponent(cc.Animation);
        var t = function (t) {
            e[t].setCurrentTime(0, "ani_btn_up");
            n.scheduleOnce(function () {
                e[t].play();
                e[t].node.opacity = 255;
            }, 0.1 * t);
        };
        var n = this;
        for (var a = 1; a <= 3; a++) {
            t(a);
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
    t.prototype.finger_hint = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                if ($mineManager.default.Instance.GameState == $typeManager.GameState.End) {
                    //
                } else {
                    this.hint_finger.active = !0;
                    this.hint_finger.getComponentInChildren(cc.Label).string = "卡住了，试下刷新道具吧";
                    this.hint_finger.parent = this.btn_refresh;
                    this.hint_finger.children[0].width = 330;
                    this.hint_finger.position = cc.v3(0, 95);
                    if (null != this.hint_finger.getComponentInChildren(cc.Animation)) {
                        this.hint_finger.getComponentInChildren(cc.Animation).play();
                    }
                }
                return [2];
            });
        });
    };
    t.prototype.fingerHide = function () {
        if (this.hint_finger) {
            this.hint_finger.active = !1;
        }
    };
    __decorate([C(cc.Prefab)], t.prototype, "sweep_cell", void 0);
    __decorate([C(cc.Prefab)], t.prototype, "link", void 0);
    __decorate([C(cc.Node)], t.prototype, "btn_tip", void 0);
    __decorate([C(cc.Node)], t.prototype, "btn_hp", void 0);
    __decorate([C(cc.Node)], t.prototype, "btn_refresh", void 0);
    __decorate([C(cc.Node)], t.prototype, "btn_set", void 0);
    __decorate([C(cc.Node)], t.prototype, "btn_decs", void 0);
    __decorate([C(cc.Node)], t.prototype, "game_group", void 0);
    __decorate([C(cc.Node)], t.prototype, "HPs", void 0);
    __decorate([C(cc.Node)], t.prototype, "bg", void 0);
    __decorate([C(cc.Node)], t.prototype, "game_bg", void 0);
    __decorate([C(cc.Label)], t.prototype, "label_lv", void 0);
    __decorate([C(cc.Node)], t.prototype, "num_group", void 0);
    __decorate([C(cc.Node)], t.prototype, "hint_finger", void 0);
    return __decorate([I], t);
})($uIBase.default);
exports.default = S;
