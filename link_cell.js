var a;
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $linkGameManager = require("./LinkGameManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var $link_score = require("./link_score");
var _ = cc._decorator;
var v = _.ccclass;
var m = _.property;
var b = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.image_value = null;
        t.card_bg = null;
        t.ani = null;
        t.PT_shatter = null;
        t.PT_down = null;
        t.value = 0;
        t._index = {
            x: 0,
            y: 0
        };
        t.is_tip = !1;
        t.event_on = !1;
        return t;
    }
    __extends(t, e);
    Object.defineProperty(t.prototype, "index", {
        get: function () {
            return this._index;
        },
        set: function (e) {
            this._index = e;
            this.node.zIndex = this._index.y;
        },
        enumerable: !1,
        configurable: !0
    });
    t.prototype.init = function (e, t, n) {
        var a = this;
        this.value = e;
        this.index = t;
        $resourceManager.default.Instance.loadRes(
            "sprite/cards/tile_" + $gameStorageManager.default.Instance.sceneSkin + "_" + this.value,
            cc.SpriteFrame,
            $gameConst.Bundles.linkgame
        ).then(function (e) {
            if (e && a.image_value) {
                a.image_value.spriteFrame = e;
            }
        });
        if (n) {
            this.node.scale = 0;
            var o = Math.pow(n, 1 / 6);
            this.scheduleOnce(this.showAni, o - 1);
        }
    };
    t.prototype.onEnable = function () {
        if (0 == $linkGameManager.default.Instance.auto) {
            this.cell_on();
        }
        cc.systemEvent.on($typeManager.ReportEventType.cell_on, this.cell_on, this);
        cc.systemEvent.on($typeManager.ReportEventType.cell_off, this.cell_off, this);
    };
    t.prototype.cell_on = function () {
        if (0 == this.event_on) {
            this.event_on = !0;
            this.node.on(cc.Node.EventType.TOUCH_END, this.click_self, this);
        }
    };
    t.prototype.cell_off = function () {
        if (this.event_on) {
            this.event_on = !1;
            this.node.off(cc.Node.EventType.TOUCH_END, this.click_self, this);
        }
    };
    t.prototype.showAni = function () {
        this.ani.play();
        $linkGameManager.default.Instance.aniDone();
    };
    t.prototype.click_self = function () {
        var e = this;
        if ($gameStorageManager.default.Instance.guide == $typeManager.GameGuide.End) {
            $linkGameManager.default.Instance.resetAtuoTips();
        }
        $linkGameManager.default.Instance.setOperationTime();
        if ($linkGameManager.default.Instance.GameState != $typeManager.GameState.Falling) {
            if ($linkGameManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
                $soundManager.default.Instance.PlaySound("link_click");
                var t = $linkGameManager.default.Instance.select_cell;
                this.ani.setCurrentTime(0, "ani_hint");
                this.ani.play("ani_choose");
                if (null == t) {
                    $linkGameManager.default.Instance.select_cell = this.index;
                    this.selectState(1);
                } else if (t.x == this.index.x && this.index.y == t.y) {
                    this.selectState(0);
                    $linkGameManager.default.Instance.select_cell = null;
                } else {
                    var n = $linkGameManager.default.Instance.LinkCells[t.y][t.x];
                    console.log("选中", t.x, t.y);
                    if (n.value == this.value && $linkGameManager.default.Instance.checkRemove(t, this.index, !0)) {
                        $soundManager.default.Instance.PlaySound("link_remove");
                        if (
                            $gameStorageManager.default.Instance.guide != $typeManager.GameGuide.End &&
                            $linkGameManager.default.Instance.AtuoTipCard.includes(this)
                        ) {
                            if ($linkGameManager.default.Instance.game_ts.finger) {
                                $linkGameManager.default.Instance.game_ts.finger.destroy();
                            }
                            $linkGameManager.default.Instance.resetAtuoTips();
                            $gameStorageManager.default.Instance.guide = $typeManager.GameGuide.End;
                            $gameStorageManager.default.Instance.syncData();
                        }
                        this.selectState(1);
                        n.destroySelf();
                        this.destroySelf();
                        $linkGameManager.default.Instance.checkMove(t, this.index);
                        $linkGameManager.default.Instance.select_cell = null;
                        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Endless) {
                            $resourceManager.default.Instance.loadRes(
                                "prefab/score",
                                cc.Prefab,
                                $gameConst.Bundles.linkgame
                            ).then(function (t) {
                                if (t) {
                                    var n = cc.instantiate(t);
                                    n.parent = e.node.parent;
                                    n.position = e.node.position;
                                    n.getComponent($link_score.default).init(
                                        $linkGameManager.default.Instance.endless_config.connect_score
                                    );
                                }
                            });
                            $linkGameManager.default.Instance.EndlessScore +=
                                $linkGameManager.default.Instance.endless_config.connect_score;
                            this.stepEnd();
                            cc.systemEvent.emit($typeManager.ReportEventType.refresh_hp);
                            cc.systemEvent.emit($typeManager.ReportEventType.refresh_target);
                        } else {
                            $linkGameManager.default.Instance.DoubleCount--;
                            0 == $linkGameManager.default.Instance.DoubleCount &&
                                (($linkGameManager.default.Instance.GameState = $typeManager.GameState.End),
                                1 == $linkGameManager.default.Instance.getConfByLV().NewBie
                                    ? $linkGameManager.default.Instance.game_ts.showDifficulty()
                                    : ($gameDataManager.default.Instance.levelSucc(),
                                      $uIRoot.default.Instance.openUI(
                                          $uIConfig.default.Instance.SuccPanel,
                                          $uIRoot.GameNode.UIController
                                      )));
                        }
                        $linkGameManager.default.Instance.RemoveCount++;
                        if (1 == $gameStorageManager.default.Instance.chapter) {
                            switch ($gameStorageManager.default.Instance.level) {
                                case 1:
                                    switch ($linkGameManager.default.Instance.RemoveCount) {
                                        case 1:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_4);
                                            break;
                                        case 2:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_5);
                                            break;
                                        case 3:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_6);
                                            break;
                                        case 4:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_7);
                                            break;
                                        case 5:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_8);
                                            break;
                                        case 6:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_9);
                                    }
                                    break;
                                case 2:
                                    switch ($linkGameManager.default.Instance.RemoveCount) {
                                        case 1:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_11);
                                            break;
                                        case 5:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_12);
                                            break;
                                        case 10:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_13);
                                            break;
                                        case 20:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_14);
                                            break;
                                        case 30:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_15);
                                            break;
                                        case 40:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_16);
                                            break;
                                        case 50:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_17);
                                    }
                                    break;
                                case 3:
                                    switch ($linkGameManager.default.Instance.RemoveCount) {
                                        case 1:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_20);
                                            break;
                                        case 10:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_21);
                                            break;
                                        case 25:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_22);
                                            break;
                                        case 50:
                                            $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_23);
                                    }
                            }
                        }
                    } else {
                        $sDKUtils.SDKUtils.vibrateShort();
                        $soundManager.default.Instance.PlaySound("link_err");
                        $linkGameManager.default.Instance.select_cell = null;
                        n.selectState(0);
                        $linkGameManager.default.Instance.HP--;
                        $linkGameManager.default.Instance.HP <= 0 &&
                            $uIRoot.default.Instance.openUI(
                                $uIConfig.default.Instance.RevivePanel,
                                $uIRoot.GameNode.UIController
                            );
                        $linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Endless && this.stepEnd();
                        cc.systemEvent.emit($typeManager.ReportEventType.refresh_hp);
                    }
                    $linkGameManager.default.Instance.line_time = new Date().getTime();
                    $linkGameManager.default.Instance.finger_show = !1;
                    if (
                        $linkGameManager.default.Instance.GameState != $typeManager.GameState.End &&
                        null == $linkGameManager.default.Instance.findRemoveCell()
                    ) {
                        $linkGameManager.default.Instance.game_ts.finger_hint(!0);
                    }
                }
            }
        } else {
            $uIRoot.default.Instance.showToast("砖块生成中，不能操作哦~");
        }
    };
    t.prototype.stepEnd = function () {
        $linkGameManager.default.Instance.StepCount--;
        if (0 == $linkGameManager.default.Instance.checkCellCount()) {
            $linkGameManager.default.Instance.StepCount = 0;
        }
        if (0 == $linkGameManager.default.Instance.StepCount) {
            $linkGameManager.default.Instance.endlessNextWave();
        }
    };
    t.prototype.destroySelf = function () {
        var e = this;
        $linkGameManager.default.Instance.LinkCells[this.index.y][this.index.x] = null;
        if ($linkGameManager.default.Instance.TipCard.includes(this.node)) {
            $linkGameManager.default.Instance.resetTips();
        }
        this.PT_shatter.active = !0;
        this.PT_shatter.parent = this.node.parent;
        this.PT_shatter.position = this.node.position;
        this.PT_shatter.zIndex = 16;
        this.PT_shatter.getComponentsInChildren(cc.ParticleSystem).forEach(function (e) {
            e.resetSystem();
        });
        $linkGameManager.default.Instance.GameState = $typeManager.GameState.Destroy;
        this.scheduleOnce(function () {
            if ($linkGameManager.default.Instance.GameState == $typeManager.GameState.Destroy) {
                $linkGameManager.default.Instance.GameState = $typeManager.GameState.Gaming;
            }
            e.node.destroy();
        }, $linkGameManager.WAITTIME);
    };
    t.prototype.selectState = function (e) {
        var t = this;
        if (2 == e) {
            this.is_tip = !0;
        }
        if (this.is_tip && 0 == e) {
            e = 2;
        }
        switch (e) {
            case 0:
                $resourceManager.default.Instance.loadRes(
                    "sprite/card_bg",
                    cc.SpriteFrame,
                    $gameConst.Bundles.linkgame
                ).then(function (e) {
                    if (e && t.card_bg) {
                        t.card_bg.spriteFrame = e;
                    }
                });
                break;
            case 1:
                $resourceManager.default.Instance.loadRes(
                    "sprite/card_select",
                    cc.SpriteFrame,
                    $gameConst.Bundles.linkgame
                ).then(function (e) {
                    if (e && t.card_bg) {
                        t.card_bg.spriteFrame = e;
                    }
                });
                break;
            case 2:
                this.ani.play("ani_hint");
                $resourceManager.default.Instance.loadRes(
                    "sprite/card_tip",
                    cc.SpriteFrame,
                    $gameConst.Bundles.linkgame
                ).then(function (e) {
                    if (e && t.card_bg) {
                        t.card_bg.spriteFrame = e;
                    }
                });
        }
    };
    t.prototype.resetTip = function () {
        this.is_tip = !1;
        this.selectState(0);
        this.ani.stop();
        this.ani.setCurrentTime(0, "ani_hint");
    };
    t.prototype.move = function (e, t) {
        if (void 0 === t) {
            t = $linkGameManager.MOVETIME;
        }
        cc.tween(this.node)
            .delay(e)
            .to(t, {
                position: cc.v3(
                    $linkGameManager.STARTPOS.x + this.index.x * $linkGameManager.SPACING_X,
                    $linkGameManager.STARTPOS.y - this.index.y * $linkGameManager.SPACING_Y
                )
            })
            .start();
    };
    t.prototype.showDownEff = function () {
        this.PT_down.active = !0;
        this.PT_down.getComponentsInChildren(cc.ParticleSystem).forEach(function (e) {
            e.resetSystem();
        });
    };
    t.prototype.hideDownEff = function () {
        this.PT_down.active = !1;
    };
    __decorate([m(cc.Sprite)], t.prototype, "image_value", void 0);
    __decorate([m(cc.Sprite)], t.prototype, "card_bg", void 0);
    __decorate([m(cc.Animation)], t.prototype, "ani", void 0);
    __decorate([m(cc.Node)], t.prototype, "PT_shatter", void 0);
    __decorate([m(cc.Node)], t.prototype, "PT_down", void 0);
    return __decorate([v], t);
})(cc.Component);
exports.default = b;
