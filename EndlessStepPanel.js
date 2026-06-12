var a;
var $gameStorageManager = require("./GameStorageManager");
var $linkGameManager = require("./LinkGameManager");
var $monitorManager = require("./MonitorManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var d = cc._decorator;
var g = d.ccclass;
var y = d.property;
var _ = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnVideo = null;
        t.btnClose = null;
        t.descLabel = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onEnable = function () {
        this.btnVideo.on(cc.Node.EventType.TOUCH_END, this.btnEventVideo, this);
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnEventClose, this);
    };
    t.prototype.onDisable = function () {
        this.btnVideo.off(cc.Node.EventType.TOUCH_END, this.btnEventVideo, this);
        this.btnClose.off(cc.Node.EventType.TOUCH_END, this.btnEventClose, this);
    };
    t.prototype.start = function () {
        this.descLabel.string = "增加" + $linkGameManager.default.Instance.endless_config.item_step_count + "次步数";
    };
    t.prototype.btnEventVideo = function () {
        var e = this;
        $sDKUtils.SDKUtils.doShareOrVideo($gameConst.ShareLoc.item_step, function () {
            $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_step]++;
            $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.UpdatePropCount);
            cc.systemEvent.emit($typeManager.ReportEventType.refresh_prop);
            $gameStorageManager.default.Instance.syncData(!0);
            cc.systemEvent.emit($typeManager.ReportEventType.ani_video_btn, 4);
            e.btnEventClose();
        });
    };
    t.prototype.btnEventClose = function () {
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.EndlessStepPanel);
    };
    __decorate([y(cc.Node)], t.prototype, "btnVideo", void 0);
    __decorate([y(cc.Node)], t.prototype, "btnClose", void 0);
    __decorate([y(cc.Label)], t.prototype, "descLabel", void 0);
    return __decorate([g], t);
})(cc.Component);
exports.default = _;
