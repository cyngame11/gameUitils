var a;
var $gameStorageManager = require("./GameStorageManager");
var $kingManager = require("./KingManager");
var $linkGameManager = require("./LinkGameManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var d = cc._decorator;
var g = d.ccclass;
var y = d.property;
var _ = (function (e) {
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
    t.prototype.showAni = function () {
        this.ani.play();
        $kingManager.default.Instance.aniDone();
    };
    t.prototype.move = function (e, t) {
        if (void 0 === t) {
            t = $kingManager.MOVETIME;
        }
        cc.tween(this.node)
            .delay(e)
            .to(t, {
                position: cc.v3(
                    $kingManager.STARTPOS.x + this.index.x * $kingManager.SPACING_X,
                    $kingManager.STARTPOS.y - this.index.y * $kingManager.SPACING_Y
                )
            })
            .start();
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
    t.prototype.click_self = function () {
        if ($kingManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
            $soundManager.default.Instance.PlaySound("link_click");
            var e = $kingManager.default.Instance.select_cell;
            this.ani.setCurrentTime(0, "ani_hint");
            this.ani.play("ani_choose");
            if (null == e) {
                $kingManager.default.Instance.select_cell = this.index;
                this.selectState(1);
            } else if (e.x == this.index.x && this.index.y == e.y) {
                this.selectState(0);
                $kingManager.default.Instance.select_cell = null;
            } else {
                var t = $kingManager.default.Instance.LinkCells[e.y][e.x];
                console.log("选中", e.x, e.y);
                if (t.value == this.value && $kingManager.default.Instance.checkRemove(e, this.index, !0)) {
                    $soundManager.default.Instance.PlaySound("link_remove");
                    this.selectState(1);
                    t.destroySelf();
                    this.destroySelf();
                    $kingManager.default.Instance.checkMove(e, this.index);
                    $kingManager.default.Instance.select_cell = null;
                    $kingManager.default.Instance.DoubleCount--;
                    this.scheduleOnce(function () {
                        $kingManager.default.Instance.refreshRigidBody();
                    }, $kingManager.WAITTIME);
                } else {
                    $sDKUtils.SDKUtils.vibrateShort();
                    $soundManager.default.Instance.PlaySound("link_err");
                    $kingManager.default.Instance.select_cell = null;
                    t.selectState(0);
                    cc.systemEvent.emit($typeManager.ReportEventType.refresh_hp);
                }
                if (
                    $kingManager.default.Instance.DoubleCount > 0 &&
                    null == $kingManager.default.Instance.findRemoveCell()
                ) {
                    $kingManager.default.Instance.game_ts.showHint();
                }
            }
        }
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
    t.prototype.destroySelf = function () {
        var e = this;
        $kingManager.default.Instance.LinkCells[this.index.y][this.index.x] = null;
        if ($kingManager.default.Instance.TipCard.includes(this.node)) {
            $kingManager.default.Instance.resetTips();
        }
        this.PT_shatter.active = !0;
        this.PT_shatter.parent = this.node.parent;
        this.PT_shatter.position = this.node.position;
        this.PT_shatter.zIndex = 16;
        this.PT_shatter.getComponentsInChildren(cc.ParticleSystem).forEach(function (e) {
            e.resetSystem();
        });
        $kingManager.default.Instance.GameState = $typeManager.GameState.Destroy;
        this.scheduleOnce(function () {
            if ($kingManager.default.Instance.GameState == $typeManager.GameState.Destroy) {
                $kingManager.default.Instance.GameState = $typeManager.GameState.Gaming;
            }
            e.node.destroy();
        }, $kingManager.WAITTIME);
    };
    t.prototype.resetTip = function () {
        this.is_tip = !1;
        this.selectState(0);
        this.ani.stop();
        this.ani.setCurrentTime(0, "ani_hint");
    };
    __decorate([y(cc.Sprite)], t.prototype, "image_value", void 0);
    __decorate([y(cc.Sprite)], t.prototype, "card_bg", void 0);
    __decorate([y(cc.Animation)], t.prototype, "ani", void 0);
    __decorate([y(cc.Node)], t.prototype, "PT_shatter", void 0);
    __decorate([y(cc.Node)], t.prototype, "PT_down", void 0);
    return __decorate([g], t);
})(cc.Component);
exports.default = _;
