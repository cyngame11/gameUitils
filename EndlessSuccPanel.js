var a;
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $linkGameManager = require("./LinkGameManager");
var $soundManager = require("./SoundManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var _ = cc._decorator;
var v = _.ccclass;
var m = _.property;
var b = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnShare = null;
        t.btnBackMenu = null;
        t.timeLabel = null;
        t.iconNew = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        $sDKUtils.SDKUtils.endRec();
        $gameDataManager.default.Instance.reportAction();
        $gameDataManager.default.Instance.modelReportExitLevel();
        $sDKUtils.SDKUtils.reportEndStage($gameDataManager.default.Instance.getLevel(), 1);
        $gameStorageManager.default.Instance.syncData(!0);
        $soundManager.default.Instance.PlaySound("win");
        $gameDataManager.default.Instance.checkNewBestScore();
    };
    t.prototype.onUIEnable = function () {
        this.btnShare.on(cc.Node.EventType.TOUCH_END, this.btnEventShare, this);
        this.btnBackMenu.on(cc.Node.EventType.TOUCH_END, this.btnEventBackMenu, this);
    };
    t.prototype.onUIDisable = function () {
        this.btnShare.off(cc.Node.EventType.TOUCH_END, this.btnEventShare, this);
        this.btnBackMenu.off(cc.Node.EventType.TOUCH_END, this.btnEventBackMenu, this);
    };
    t.prototype.onUIStart = function () {
        this.timeLabel.string = "当前分数: " + $linkGameManager.default.Instance.EndlessScore;
        this.iconNew.active = $gameDataManager.default.Instance.endlessNewBestScore;
    };
    t.prototype.onUIDestroy = function () {};
    t.prototype.onUpdate = function () {};
    t.prototype.btnEventShare = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                if ($sDKUtils.SDKUtils.CanShare) {
                    return (
                        $sDKUtils.SDKUtils.shareRecVideo(
                            $gameConst.ShareLoc.ugc_share,
                            function () {},
                            function () {}
                        ),
                        [2]
                    );
                } else {
                    return $uIRoot.default.Instance.showToast("分享失败,录屏时长小于3s"), [2];
                }
            });
        });
    };
    t.prototype.btnEventBackMenu = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.EndlessPanel, $gameConst.Panels.UIController);
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LinkGamePanel);
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.EndlessSuccPanel);
    };
    __decorate([m(cc.Node)], t.prototype, "btnShare", void 0);
    __decorate([m(cc.Node)], t.prototype, "btnBackMenu", void 0);
    __decorate([m(cc.Label)], t.prototype, "timeLabel", void 0);
    __decorate([m(cc.Node)], t.prototype, "iconNew", void 0);
    return __decorate([v], t);
})($uIBase.default);
exports.default = b;
