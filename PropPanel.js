var a;
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $linkGameManager = require("./LinkGameManager");
var $monitorManager = require("./MonitorManager");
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
        t.nameLabel = null;
        t.icon = null;
        t.descLabel = null;
        t._propId = 0;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {};
    t.prototype.onUIEnable = function () {
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnEventClose, this);
        this.btnVideo.on(cc.Node.EventType.TOUCH_END, this.btnEventVideo, this);
    };
    t.prototype.onUIDisable = function () {
        this.btnClose.off(cc.Node.EventType.TOUCH_END, this.btnEventClose, this);
        this.btnVideo.off(cc.Node.EventType.TOUCH_END, this.btnEventVideo, this);
    };
    t.prototype.onUIStart = function () {};
    t.prototype.init = function (e) {
        var t = this;
        this._propId = e;
        $sDKUtils.SDKUtils.log("propid:", e);
        var n = "";
        switch (e) {
            case $typeManager.GameProp.prop_tip:
                n = $linkGameManager.default.Instance.config.item_tips_text;
                break;
            case $typeManager.GameProp.prop_fresh:
                n = $linkGameManager.default.Instance.config.item_refresh_text;
                break;
            case $typeManager.GameProp.prop_hp:
                n = $linkGameManager.default.Instance.config.item_hpadd_text;
                break;
            case $typeManager.GameProp.prop_boom:
                n = $linkGameManager.default.Instance.config.item_boom_text;
        }
        this.descLabel.string = "" + n;
        this.nameLabel.string = "" + $uIConfig.default.Instance.PropName[e];
        $resourceManager.default.Instance.loadRes(
            "sprite/prop/icon_prop" + e,
            cc.SpriteFrame,
            $gameConst.Bundles.MainPack
        ).then(function (e) {
            if (e && t.icon && t.icon.node) {
                t.icon.spriteFrame = e;
            }
        });
    };
    t.prototype.onUIDestroy = function () {};
    t.prototype.onUpdate = function () {};
    t.prototype.btnEventClose = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.PropPanel);
                return [2];
            });
        });
    };
    t.prototype.btnEventVideo = function () {
        var e = this;
        var t = $gameConst.ShareLoc.item_tips;
        switch (this._propId) {
            case $typeManager.GameProp.prop_tip:
                t = $gameConst.ShareLoc.item_tips;
                break;
            case $typeManager.GameProp.prop_fresh:
                t = $gameConst.ShareLoc.item_refresh;
                break;
            case $typeManager.GameProp.prop_hp:
                t = $gameConst.ShareLoc.item_hpadd;
                break;
            case $typeManager.GameProp.prop_boom:
                t = $gameConst.ShareLoc.item_boom;
        }
        $sDKUtils.SDKUtils.doShareOrVideo(t, function () {
            $gameDataManager.default.Instance.gameReportVideoCount++;
            if ($gameStorageManager.default.Instance.prop[e._propId] < 0) {
                $gameStorageManager.default.Instance.prop[e._propId] = 0;
            }
            if (1 == e._propId) {
                $gameStorageManager.default.Instance.prop[e._propId] += 2;
            } else {
                $gameStorageManager.default.Instance.prop[e._propId] += 1;
            }
            $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.UpdatePropCount);
            cc.systemEvent.emit($typeManager.ReportEventType.refresh_prop);
            $gameStorageManager.default.Instance.syncData(!0);
            e.btnEventClose();
            cc.systemEvent.emit($typeManager.ReportEventType.ani_video_btn, e._propId);
        });
    };
    __decorate([I(cc.Node)], t.prototype, "btnClose", void 0);
    __decorate([I(cc.Node)], t.prototype, "btnVideo", void 0);
    __decorate([I(cc.Label)], t.prototype, "nameLabel", void 0);
    __decorate([I(cc.Sprite)], t.prototype, "icon", void 0);
    __decorate([I(cc.Label)], t.prototype, "descLabel", void 0);
    return __decorate([b], t);
})($uIBase.default);
exports.default = C;
