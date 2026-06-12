var a;
var $resourceManager = require("./ResourceManager");
var $skinManager = require("./SkinManager");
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
        t.btnShare = null;
        t.btnSkin = null;
        t.nameLabel = null;
        t.iconNew = null;
        t.iconReward = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {};
    t.prototype.onUIEnable = function () {
        this.btnShare.on(cc.Node.EventType.TOUCH_END, this.btnEventShare, this);
        this.btnSkin.on(cc.Node.EventType.TOUCH_END, this.btnEventSkin, this);
    };
    t.prototype.onUIDisable = function () {
        this.btnShare.off(cc.Node.EventType.TOUCH_END, this.btnEventShare, this);
        this.btnSkin.off(cc.Node.EventType.TOUCH_END, this.btnEventSkin, this);
    };
    t.prototype.onUIStart = function () {};
    t.prototype.onUIDestroy = function () {};
    t.prototype.onUpdate = function () {};
    t.prototype.init = function (e) {
        var t = this;
        var n = $skinManager.default.Instance.getSkinCnfByKey(e);
        this.nameLabel.string = "" + n.Name;
        $resourceManager.default.Instance.loadRes(
            "sprite/skin/skin_" + e,
            cc.SpriteFrame,
            $gameConst.Bundles.MainPack
        ).then(function (e) {
            if (e && t.node && t.node.isValid) {
                t.iconReward.spriteFrame = e;
            }
        });
    };
    t.prototype.btnEventShare = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                $sDKUtils.SDKUtils.showShareMenu($gameConst.ShareLoc.ugc_share, null, null);
                return [2];
            });
        });
    };
    t.prototype.btnEventSkin = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.SkinPanel, $gameConst.Panels.UIController);
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.SkinUnlockSuccPanel);
    };
    __decorate([_(cc.Node)], t.prototype, "btnShare", void 0);
    __decorate([_(cc.Node)], t.prototype, "btnSkin", void 0);
    __decorate([_(cc.Label)], t.prototype, "nameLabel", void 0);
    __decorate([_(cc.Node)], t.prototype, "iconNew", void 0);
    __decorate([_(cc.Sprite)], t.prototype, "iconReward", void 0);
    return __decorate([y], t);
})($uIBase.default);
exports.default = v;
