var a;
var $gameDataManager = require("./GameDataManager");
var $limitManager = require("./LimitManager");
var $linkGameManager = require("./LinkGameManager");
var $mineManager = require("./MineManager");
var $resourceManager = require("./ResourceManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var m = cc._decorator;
var b = m.ccclass;
var I = m.property;
var C = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnClose = null;
        t.btnVideo = null;
        t.icon = null;
        t.descLabel = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {};
    t.prototype.onUIEnable = function () {
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnCloseEvent, this);
        this.btnVideo.on(cc.Node.EventType.TOUCH_END, this.btnEventVideo, this);
    };
    t.prototype.onUIDisable = function () {
        this.btnClose.off(cc.Node.EventType.TOUCH_END, this.btnCloseEvent, this);
        this.btnVideo.off(cc.Node.EventType.TOUCH_END, this.btnEventVideo, this);
    };
    t.prototype.onUIStart = function () {
        var e = this;
        if ($linkGameManager.default.Instance.GameModel === $typeManager.GameModel.Limit) {
            $linkGameManager.default.Instance.revive();
            this.descLabel.string = "" + $limitManager.default.Instance.config.item_revive_text;
            $resourceManager.default.Instance.loadRes(
                "sprite/prop/icon_prop_time",
                cc.SpriteFrame,
                $gameConst.Bundles.MainPack
            ).then(function (t) {
                e.icon.spriteFrame = t;
            });
        } else {
            this.descLabel.string = "" + $linkGameManager.default.Instance.config.item_revive_text;
        }
    };
    t.prototype.onUIDestroy = function () {};
    t.prototype.onUpdate = function () {};
    t.prototype.btnCloseEvent = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Endless) {
                    $uIRoot.default.Instance.openUI(
                        $uIConfig.default.Instance.EndlessSuccPanel,
                        $uIRoot.GameNode.UIController
                    );
                } else {
                    $uIRoot.default.Instance.openUI(
                        $uIConfig.default.Instance.FailPanel,
                        $uIRoot.GameNode.UIController
                    );
                }
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.RevivePanel);
                return [2];
            });
        });
    };
    t.prototype.btnEventVideo = function () {
        var e = $gameConst.ShareLoc.revive;
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Limit) {
            e = $gameConst.ShareLoc.revive_time;
        }
        $sDKUtils.SDKUtils.doShareOrVideo(e, function () {
            $gameDataManager.default.Instance.gameReportVideoCount++;
            switch ($linkGameManager.default.Instance.GameModel) {
                case $typeManager.GameModel.None:
                    $linkGameManager.default.Instance.revive();
                    break;
                case $typeManager.GameModel.Mine:
                    $mineManager.default.Instance.revive();
                    break;
                case $typeManager.GameModel.Limit:
                    var e = $limitManager.default.Instance.config.item_revive_time;
                    $limitManager.default.Instance.revive(e);
            }
            $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.RevivePanel);
        });
    };
    __decorate([I(cc.Node)], t.prototype, "btnClose", void 0);
    __decorate([I(cc.Node)], t.prototype, "btnVideo", void 0);
    __decorate([I(cc.Sprite)], t.prototype, "icon", void 0);
    __decorate([I(cc.Label)], t.prototype, "descLabel", void 0);
    return __decorate([b], t);
})($uIBase.default);
exports.default = C;
