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
        t.btnAgain = null;
        t.btnBackMenu = null;
        t.btnShareVideo = null;
        t.btnShareFriend = null;
        t.levelLabel = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        $sDKUtils.SDKUtils.endRec();
        $soundManager.default.Instance.PlaySound("fail");
        $gameDataManager.default.Instance.reportAction();
        $gameDataManager.default.Instance.modelReportExitLevel();
        $sDKUtils.SDKUtils.reportEndStage($gameDataManager.default.Instance.getLevel(), 0);
        $gameDataManager.default.Instance.checkNewBestScore();
    };
    t.prototype.onUIEnable = function () {
        this.btnAgain.on(cc.Node.EventType.TOUCH_END, this.btnEventAgain, this);
        this.btnBackMenu.on(cc.Node.EventType.TOUCH_END, this.btnEventBackMenu, this);
        this.btnShareVideo.on(cc.Node.EventType.TOUCH_END, this.btnEventShareVideo, this);
        this.btnShareFriend.on(cc.Node.EventType.TOUCH_END, this.btnEventShareFriend, this);
    };
    t.prototype.onUIDisable = function () {
        this.btnAgain.off(cc.Node.EventType.TOUCH_END, this.btnEventAgain, this);
    };
    t.prototype.onUIStart = function () {
        this.levelLabel.string = "今日已闯关" + $gameStorageManager.default.Instance.todayGameCount + "次";
    };
    t.prototype.onUIDestroy = function () {};
    t.prototype.onUpdate = function () {};
    t.prototype.btnEventAgain = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                $linkGameManager.default.Instance.restartGame();
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.EndlessFailPanel);
                return [2];
            });
        });
    };
    t.prototype.btnEventBackMenu = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (e) {
                switch (e.label) {
                    case 0:
                        return [
                            4,
                            $uIRoot.default.Instance.openUI(
                                $uIConfig.default.Instance.MenuPanel,
                                $gameConst.Panels.UIController
                            )
                        ];
                    case 1:
                        e.sent();
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.EndlessFailPanel);
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LinkGamePanel);
                        return [2];
                }
            });
        });
    };
    t.prototype.btnEventShareVideo = function () {
        if ($sDKUtils.SDKUtils.CanShare) {
            $sDKUtils.SDKUtils.shareRecVideo(
                $gameConst.ShareLoc.ugc_share,
                function () {},
                function () {}
            );
        } else {
            $uIRoot.default.Instance.showToast("分享失败,录屏时长小于3s");
        }
    };
    t.prototype.btnEventShareFriend = function () {
        $sDKUtils.SDKUtils.showShareMenu($gameConst.ShareLoc.ugc_share, null, null);
    };
    __decorate([m(cc.Node)], t.prototype, "btnAgain", void 0);
    __decorate([m(cc.Node)], t.prototype, "btnBackMenu", void 0);
    __decorate([m(cc.Node)], t.prototype, "btnShareVideo", void 0);
    __decorate([m(cc.Node)], t.prototype, "btnShareFriend", void 0);
    __decorate([m(cc.Label)], t.prototype, "levelLabel", void 0);
    return __decorate([v], t);
})($uIBase.default);
exports.default = b;
