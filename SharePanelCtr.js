var a;
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var f = cc._decorator;
var h = f.ccclass;
var p = f.property;
var d = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnClose = null;
        t.btnShare = null;
        t.btnPlay = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnEventClose, this);
        this.btnShare.on(cc.Node.EventType.TOUCH_END, this.btnEventSahre, this);
        this.btnPlay.on(cc.Node.EventType.TOUCH_END, this.btnEventSahre, this);
    };
    t.prototype.onUIEnable = function () {
        this.openPanelAnim();
    };
    t.prototype.onUIDisable = function () {};
    t.prototype.onUIStart = function () {};
    t.prototype.btnEventClose = function () {
        this.closePanelAnim(function () {
            $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.SharePanel);
        });
    };
    t.prototype.btnEventSahre = function () {
        var e = this;
        if (!$sDKUtils.SDKUtils.CanShare) {
            $uIRoot.default.Instance.showToast("分享失败,录屏时长小于3s");
            return void this.btnEventClose();
        }
        $sDKUtils.SDKUtils.shareRecVideo(
            $gameConst.ShareLoc.ugc_share,
            function () {
                e.btnEventClose();
            },
            function () {
                e.btnEventClose();
            }
        );
    };
    __decorate([p(cc.Node)], t.prototype, "btnClose", void 0);
    __decorate([p(cc.Node)], t.prototype, "btnShare", void 0);
    __decorate([p(cc.Node)], t.prototype, "btnPlay", void 0);
    return __decorate([h], t);
})($uIBase.default);
exports.default = d;
