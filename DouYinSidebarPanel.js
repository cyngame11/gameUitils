var a;
var $gameStorageManager = require("./GameStorageManager");
var $skinManager = require("./SkinManager");
var $gameConst = require("./GameConst");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var d = cc._decorator;
var g = d.ccclass;
var y = d.property;
var _ = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btn_close = null;
        t.btn_jump = null;
        t.btn_reward = null;
        t.geted = null;
        t.sceneNum = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        return __awaiter(this, void 0, Promise, function () {
            var e;
            return __generator(this, function (t) {
                switch (t.label) {
                    case 0:
                        e = this;
                        return [4, LWGSDK.getScene()];
                    case 1:
                        e.sceneNum = t.sent();
                        console.log("场景值：：", this.sceneNum);
                        this.btn_jump.active =
                            "021036" != this.sceneNum && !$gameStorageManager.default.Instance.DouYinReward;
                        this.btn_reward.active =
                            "021036" == this.sceneNum && !$gameStorageManager.default.Instance.DouYinReward;
                        this.geted.active = $gameStorageManager.default.Instance.DouYinReward;
                        return [2];
                }
            });
        });
    };
    t.prototype.onUIEnable = function () {
        this.btn_close.on(cc.Node.EventType.TOUCH_END, this.closeEvent, this);
        this.btn_jump.on(cc.Node.EventType.TOUCH_END, this.navigateToScene, this);
        this.btn_reward.on(cc.Node.EventType.TOUCH_END, this.rewardEvent, this);
    };
    t.prototype.rewardEvent = function () {
        if ($gameStorageManager.default.Instance.DouYinReward) {
            $uIRoot.default.Instance.showToast("奖励已领取");
            return void this.closeEvent();
        }
        if ("021036" == this.sceneNum) {
            $gameStorageManager.default.Instance.DouYinReward = !0;
            var e = $skinManager.default.Instance.getRandSkinRewardData(1);
            $skinManager.default.Instance.addSkinRewards(e);
            $uIRoot.default.Instance.openUI(
                $uIConfig.default.Instance.RewardPanel,
                $gameConst.Panels.UIController,
                null,
                "init",
                e
            );
            $uIRoot.default.Instance.showToast("奖励领取成功，请开始游戏吧~");
            cc.systemEvent.emit("sidebar");
            $gameStorageManager.default.Instance.syncData(!0);
            this.closeEvent();
        } else {
            $uIRoot.default.Instance.showToast("请从侧边栏进入游戏");
        }
    };
    t.prototype.closeEvent = function () {
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.DouYinSidebarPanel);
    };
    t.prototype.navigateToScene = function () {
        if (window.tt && window.tt.navigateToScene) {
            window.tt.navigateToScene({
                scene: "sidebar",
                success: function () {
                    console.log("navigate to scene success");
                },
                fail: function (e) {
                    console.log("navigate to scene fail: ", e);
                    $uIRoot.default.Instance.showToast("跳转失败,请查看步骤手动打开");
                }
            });
        } else {
            $uIRoot.default.Instance.showToast("跳转失败,请查看步骤手动打开");
        }
    };
    __decorate([y(cc.Node)], t.prototype, "btn_close", void 0);
    __decorate([y(cc.Node)], t.prototype, "btn_jump", void 0);
    __decorate([y(cc.Node)], t.prototype, "btn_reward", void 0);
    __decorate([y(cc.Node)], t.prototype, "geted", void 0);
    return __decorate([g], t);
})($uIBase.default);
exports.default = _;
