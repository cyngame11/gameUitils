var a;
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var g = cc._decorator;
var y = g.ccclass;
var _ = g.property;
var v = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnClose = null;
        t.item = null;
        t.content = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnCloseEvent, this);
    };
    t.prototype.onUIEnable = function () {};
    t.prototype.onUIDisable = function () {
        this.btnClose.off(cc.Node.EventType.TOUCH_END, this.btnCloseEvent, this);
    };
    t.prototype.onUIStart = function () {
        $soundManager.default.Instance.PlaySound("gongxi", !1, $gameConst.Bundles.Audio);
        this.item.active = !1;
    };
    t.prototype.onUIDestroy = function () {};
    t.prototype.init = function (e) {
        var t = this;
        $sDKUtils.SDKUtils.log("rewardData:", e);
        var n = function (n) {
            var o = cc.instantiate(a.item);
            o.active = !0;
            o.setParent(a.content);
            $resourceManager.default.Instance.loadRes(
                "sprite/reward/prop_" + e[n].id,
                cc.SpriteFrame,
                $gameConst.Bundles.MainPack
            ).then(function (e) {
                if (e && t.node && t.node.isValid) {
                    o.getComponentInChildren(cc.Sprite).spriteFrame = e;
                }
            });
            o.getComponentInChildren(cc.Label).string = "x" + e[n].count;
        };
        var a = this;
        for (var o = 0; o < e.length; o++) {
            n(o);
        }
    };
    t.prototype.onUpdate = function () {};
    t.prototype.btnCloseEvent = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.RewardPanel);
                return [2];
            });
        });
    };
    __decorate([_(cc.Node)], t.prototype, "btnClose", void 0);
    __decorate([_(cc.Node)], t.prototype, "item", void 0);
    __decorate([_(cc.Node)], t.prototype, "content", void 0);
    return __decorate([y], t);
})($uIBase.default);
exports.default = v;
