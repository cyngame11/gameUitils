var a;
var $gameStorageManager = require("./GameStorageManager");
var $linkGameManager = require("./LinkGameManager");
var $mineManager = require("./MineManager");
var $mineManager = require("./MineManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var _ = cc._decorator;
var v = _.ccclass;
var m = _.property;
var b = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.value = 0;
        t.image_value = null;
        t.card_bg = null;
        t.ani = null;
        t.ani_turn = null;
        t.PT_shatter = null;
        t.PT_down = null;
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
        if (this.value > 0) {
            $resourceManager.default.Instance.loadRes(
                "sprite/cards/tile_" + $gameStorageManager.default.Instance.sceneSkin + "_" + this.value,
                cc.SpriteFrame,
                $gameConst.Bundles.linkgame
            ).then(function (e) {
                if (e && a.image_value) {
                    a.image_value.spriteFrame = e;
                }
            });
        } else {
            $resourceManager.default.Instance.loadRes(
                "sprite/card_back",
                cc.SpriteFrame,
                $gameConst.Bundles.linkgame
            ).then(function (e) {
                if (e && a.card_bg) {
                    a.card_bg.spriteFrame = e;
                }
            });
        }
        this.selectState(0);
        if (n) {
            this.node.scale = 0;
            var o = Math.pow(n, 1 / 6);
            this.scheduleOnce(this.showAni, o - 1);
        }
    };
    t.prototype.turn = function (e) {
        var t = this;
        if (0 == this.value) {
            this.ani_turn.play();
            this.value = e;
            $resourceManager.default.Instance.loadRes(
                "sprite/cards/tile_" + $gameStorageManager.default.Instance.sceneSkin + "_" + this.value,
                cc.SpriteFrame,
                $gameConst.Bundles.linkgame
            ).then(function (e) {
                if (e && t.image_value) {
                    t.image_value.spriteFrame = e;
                }
            });
            $resourceManager.default.Instance.loadRes(
                "sprite/card_bg",
                cc.SpriteFrame,
                $gameConst.Bundles.linkgame
            ).then(function (e) {
                if (e && t.card_bg) {
                    t.card_bg.spriteFrame = e;
                }
            });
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
        $mineManager.default.Instance.aniDone();
    };
    t.prototype.click_self = function () {
        if (0 != this.value && $mineManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
            $soundManager.default.Instance.PlaySound("link_click");
            var e = $mineManager.default.Instance.select_cell;
            this.ani.setCurrentTime(0, "ani_hint");
            this.ani.play("ani_choose");
            if (null == e) {
                $mineManager.default.Instance.select_cell = this.index;
                this.selectState(1);
            } else if (e.x == this.index.x && this.index.y == e.y) {
                this.selectState(0);
                $mineManager.default.Instance.select_cell = null;
            } else {
                var t = $mineManager.default.Instance.SweepCells[e.y][e.x];
                console.log("选中", e.x, e.y);
                if (t.value == this.value && $mineManager.default.Instance.checkRemove(e, this.index, !0)) {
                    $soundManager.default.Instance.PlaySound("link_remove");
                    this.selectState(1);
                    t.destroySelf();
                    this.destroySelf();
                    $mineManager.default.Instance.select_cell = null;
                    $mineManager.default.Instance.DoubleCount -= 2;
                    0 == $mineManager.default.Instance.DoubleCount &&
                        (($mineManager.default.Instance.GameState = $typeManager.GameState.End),
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.SuccPanel,
                            $uIRoot.GameNode.UIController
                        ));
                    $mineManager.default.Instance.TurnAround([this.index, t.index]);
                } else {
                    $sDKUtils.SDKUtils.vibrateShort();
                    $soundManager.default.Instance.PlaySound("link_err");
                    $mineManager.default.Instance.select_cell = null;
                    t.selectState(0);
                    $mineManager.default.Instance.HP--;
                    $mineManager.default.Instance.HP <= 0 &&
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.RevivePanel,
                            $uIRoot.GameNode.UIController
                        );
                    $mineManager.default.Instance.game_ts.setDisplayInfo();
                }
                if (
                    $mineManager.default.Instance.GameState != $typeManager.GameState.End &&
                    null == $mineManager.default.Instance.findRemoveCell()
                ) {
                    $mineManager.default.Instance.game_ts.finger_hint();
                }
            }
        }
    };
    t.prototype.destroySelf = function () {
        var e = this;
        this.value = 0;
        $mineManager.default.Instance.SweepCells[this.index.y][this.index.x] = null;
        if ($mineManager.default.Instance.TipCard.includes(this.node)) {
            $mineManager.default.Instance.resetTips();
        }
        this.PT_shatter.active = !0;
        this.PT_shatter.parent = this.node.parent;
        this.PT_shatter.position = this.node.position;
        this.PT_shatter.zIndex = 16;
        this.PT_shatter.getComponentsInChildren(cc.ParticleSystem).forEach(function (e) {
            e.resetSystem();
        });
        $mineManager.default.Instance.GameState = $typeManager.GameState.Destroy;
        this.scheduleOnce(function () {
            if ($mineManager.default.Instance.GameState == $typeManager.GameState.Destroy) {
                $mineManager.default.Instance.GameState = $typeManager.GameState.Gaming;
            }
            e.node.destroy();
        }, $mineManager.WAITTIME);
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
                if (this.value > 0) {
                    $resourceManager.default.Instance.loadRes(
                        "sprite/card_bg",
                        cc.SpriteFrame,
                        $gameConst.Bundles.linkgame
                    ).then(function (e) {
                        if (e && t.card_bg) {
                            t.card_bg.spriteFrame = e;
                        }
                    });
                }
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
            t = $mineManager.MOVETIME;
        }
        cc.tween(this.node)
            .delay(e)
            .to(t, {
                position: cc.v3(
                    $mineManager.STARTPOS.x + this.index.x * $mineManager.SPACING_X,
                    $mineManager.STARTPOS.y - this.index.y * $mineManager.SPACING_Y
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
    t.prototype.resetValue = function (e) {
        var t = this;
        if (this.value > 0) {
            this.value = e;
            this.ani_turn.play();
            console.log("重置牌值", this.value);
            $resourceManager.default.Instance.loadRes(
                "sprite/cards/tile_" + $gameStorageManager.default.Instance.sceneSkin + "_" + this.value,
                cc.SpriteFrame,
                $gameConst.Bundles.linkgame
            ).then(function (e) {
                if (e && t.image_value) {
                    t.image_value.spriteFrame = e;
                }
            });
        }
    };
    __decorate([m(cc.Sprite)], t.prototype, "image_value", void 0);
    __decorate([m(cc.Sprite)], t.prototype, "card_bg", void 0);
    __decorate([m(cc.Animation)], t.prototype, "ani", void 0);
    __decorate([m(cc.Animation)], t.prototype, "ani_turn", void 0);
    __decorate([m(cc.Node)], t.prototype, "PT_shatter", void 0);
    __decorate([m(cc.Node)], t.prototype, "PT_down", void 0);
    return __decorate([v], t);
})(cc.Component);
exports.default = b;
