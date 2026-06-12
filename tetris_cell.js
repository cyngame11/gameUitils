var a;
var $gameStorageManager = require("./GameStorageManager");
var $mineManager = require("./MineManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $tetrisManager = require("./TetrisManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var g = cc._decorator;
var y = g.ccclass;
var _ = g.property;
var v = (function (e) {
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
        t.falling = !1;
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
    t.prototype.init = function (e, t) {
        this.index = t;
        this.initValue(e);
    };
    t.prototype.initValue = function (e) {
        var t = this;
        this.value = e;
        if (this.value > 0) {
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
    t.prototype.startFall = function (e) {
        this.falling = !0;
        $tetrisManager.default.Instance.GameState = $typeManager.GameState.Falling;
        this.index = e;
        this.showDownEff();
    };
    t.prototype.update = function (e) {
        if (
            this.falling &&
            ((this.node.y -= $tetrisManager.FALLSPEED * e),
            this.node.y <= $tetrisManager.STARTPOS.y - this.index.y * $mineManager.SPACING_Y)
        ) {
            this.node.y = $tetrisManager.STARTPOS.y - this.index.y * $mineManager.SPACING_Y;
            if (
                this.index.y + 1 < $tetrisManager.default.Instance.TetrisCells.length - 1 &&
                null == $tetrisManager.default.Instance.TetrisCells[this.index.y + 1][this.index.x]
            ) {
                $tetrisManager.default.Instance.TetrisCells[this.index.y][this.index.x] = null;
                $tetrisManager.default.Instance.TetrisCells[this.index.y + 1][this.index.x] = this;
                this.index = {
                    x: this.index.x,
                    y: this.index.y + 1
                };
            } else if (
                ($soundManager.default.Instance.PlaySound("cell_appear"),
                (this.falling = !1),
                this.hideDownEff(),
                ($tetrisManager.default.Instance.GameState = $typeManager.GameState.None),
                0 == this.index.y)
            ) {
                $tetrisManager.default.Instance.GameState = $typeManager.GameState.End;
                $uIRoot.default.Instance.openUI($uIConfig.default.Instance.SuccPanel, $uIRoot.GameNode.UIController);
            } else {
                var t = $tetrisManager.default.Instance.checkMove(this.index);
                console.log(t);
                if (null != t) {
                    $tetrisManager.default.Instance.RemoveByIndex(t);
                }
            }
        }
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
    t.prototype.destroySelf = function () {
        var e = this;
        this.PT_shatter.active = !0;
        this.PT_shatter.parent = this.node.parent;
        this.PT_shatter.position = this.node.position;
        this.PT_shatter.zIndex = 16;
        this.PT_shatter.getComponentsInChildren(cc.ParticleSystem).forEach(function (e) {
            e.resetSystem();
        });
        $tetrisManager.default.Instance.GameState = $typeManager.GameState.Destroy;
        this.scheduleOnce(function () {
            if ($tetrisManager.default.Instance.GameState == $typeManager.GameState.Destroy) {
                $tetrisManager.default.Instance.GameState = $typeManager.GameState.None;
            }
            e.node.destroy();
        }, $tetrisManager.WAITTIME);
    };
    t.prototype.moveByDis = function () {
        cc.tween(this.node)
            .to($tetrisManager.MOVETIME, {
                position: cc.v3(
                    $tetrisManager.STARTPOS.x + this.index.x * $tetrisManager.SPACING_X,
                    $tetrisManager.STARTPOS.y - this.index.y * $mineManager.SPACING_Y
                )
            })
            .start();
    };
    t.prototype.moveByTime = function (e) {
        cc.tween(this.node)
            .to(e, {
                position: cc.v3(
                    $tetrisManager.STARTPOS.x + this.index.x * $tetrisManager.SPACING_X,
                    $tetrisManager.STARTPOS.y - this.index.y * $mineManager.SPACING_Y
                )
            })
            .start();
    };
    __decorate([_(cc.Sprite)], t.prototype, "image_value", void 0);
    __decorate([_(cc.Sprite)], t.prototype, "card_bg", void 0);
    __decorate([_(cc.Animation)], t.prototype, "ani", void 0);
    __decorate([_(cc.Animation)], t.prototype, "ani_turn", void 0);
    __decorate([_(cc.Node)], t.prototype, "PT_shatter", void 0);
    __decorate([_(cc.Node)], t.prototype, "PT_down", void 0);
    return __decorate([y], t);
})(cc.Component);
exports.default = v;
