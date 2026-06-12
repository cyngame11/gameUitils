var a;
var $configManager = require("./ConfigManager");
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $inviteGiftManager = require("./InviteGiftManager");
var $limitManager = require("./LimitManager");
var $linkGameManager = require("./LinkGameManager");
var $monitorManager = require("./MonitorManager");
var $skinManager = require("./SkinManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var S = cc._decorator;
var k = S.ccclass;
var M = S.property;
var P = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.levelLabel = null;
        t.btnStart = null;
        t.btnUnlockChapter = null;
        t.tipUnlock = null;
        t.btnSetting = null;
        t.btnFeeback = null;
        t.btnReward = null;
        t.btnDesktop = null;
        t.btnRank = null;
        t.btnSkin = null;
        t.btnInvite = null;
        t.btnEndless = null;
        t.btnGameLimit = null;
        t.btnGameList = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        $gameDataManager.default.Instance.tryGameMod = null;
    };
    t.prototype.onUIEnable = function () {
        this.btnStart.on(cc.Node.EventType.TOUCH_END, this.btnEventStart, this);
        this.btnUnlockChapter.on(cc.Node.EventType.TOUCH_END, this.btnEventUnlockChapter, this);
        this.btnSetting.on(cc.Node.EventType.TOUCH_END, this.btnEventSetting, this);
        this.btnFeeback.on(cc.Node.EventType.TOUCH_END, this.btnEventFeeback, this);
        this.btnReward.on(cc.Node.EventType.TOUCH_END, this.btnEventReward, this);
        this.btnDesktop.on(cc.Node.EventType.TOUCH_END, this.btnEventDesktop, this);
        this.btnRank.on(cc.Node.EventType.TOUCH_END, this.btnEventRank, this);
        this.btnSkin.on(cc.Node.EventType.TOUCH_END, this.btnEventSkin, this);
        this.btnInvite.on(cc.Node.EventType.TOUCH_END, this.btnEventInvite, this);
        this.btnEndless.on(cc.Node.EventType.TOUCH_END, this.btnEventEndless, this);
        this.btnGameLimit.on(cc.Node.EventType.TOUCH_END, this.btnEventGameLimit, this);
        this.btnGameList.on(cc.Node.EventType.TOUCH_END, this.btnEventGameList, this);
        $monitorManager.MonitorManager.Instance.addEventListener(
            $monitorManager.MonitorType.UpdateChapterLevel,
            this.setLevelLabel,
            this
        );
        $monitorManager.MonitorManager.Instance.addEventListener(
            $monitorManager.MonitorType.UpdateChapterLevel,
            this.setBtnShow,
            this
        );

        console.log("sns====================MAINPAGEAD");

        if (typeof SdkTool !== 'undefined' && SdkTool && SdkTool.showKSAdPool) {
            try {
                // 调用接口并传入参数
                SdkTool.showKSAdPool("MAINPAGEAD",(res)=>{
                    console.log(res.success)
                    console.log(res.msg)
                    console.log(res.code)
                });
            } catch (error) {
                // 捕获接口调用时的异常（如参数错误等）
                console.error("调用KS广告池接口失败：", error);
            }
        } else {
            // 接口不存在的降级处理
            console.warn("KS广告池接口未加载完成或不存在");
        }
    };
    t.prototype.onUIDisable = function () {
        this.btnStart.off(cc.Node.EventType.TOUCH_END, this.btnEventStart, this);
        this.btnUnlockChapter.off(cc.Node.EventType.TOUCH_END, this.btnEventUnlockChapter, this);
        this.btnSetting.off(cc.Node.EventType.TOUCH_END, this.btnEventSetting, this);
        this.btnFeeback.off(cc.Node.EventType.TOUCH_END, this.btnEventFeeback, this);
        this.btnReward.off(cc.Node.EventType.TOUCH_END, this.btnEventReward, this);
        this.btnDesktop.off(cc.Node.EventType.TOUCH_END, this.btnEventDesktop, this);
        this.btnRank.off(cc.Node.EventType.TOUCH_END, this.btnEventRank, this);
        this.btnSkin.off(cc.Node.EventType.TOUCH_END, this.btnEventSkin, this);
        this.btnInvite.off(cc.Node.EventType.TOUCH_END, this.btnEventInvite, this);
        this.btnEndless.off(cc.Node.EventType.TOUCH_END, this.btnEventEndless, this);
        this.btnGameLimit.off(cc.Node.EventType.TOUCH_END, this.btnEventGameLimit, this);
        this.btnGameList.off(cc.Node.EventType.TOUCH_END, this.btnEventGameList, this);
        $monitorManager.MonitorManager.Instance.removeEventListener(
            $monitorManager.MonitorType.UpdateChapterLevel,
            this.setLevelLabel,
            this
        );
        $monitorManager.MonitorManager.Instance.removeEventListener(
            $monitorManager.MonitorType.UpdateChapterLevel,
            this.setBtnShow,
            this
        );
    };
    t.prototype.onUIStart = function () {
        this.setLevelLabel();
        this.setBtnShow();
        this.refreshBtnEndless();
        $soundManager.default.Instance.loadAndPlayBGM($typeManager.SoundKey.bgm, $gameConst.Bundles.Audio);
        var e =
            $gameStorageManager.default.Instance.InviteReward[$inviteGiftManager.default.Instance.InviteConf.length];
        var t =
            $gameStorageManager.default.Instance.InviteCount >=
            $inviteGiftManager.default.Instance.InviteConf[$inviteGiftManager.default.Instance.InviteConf.length - 1]
                .Count;
        // this.btnInvite.active = !(null != e && 1 == e && t) && 0 == $configManager.default.Instance.Report_Err;
        // this.btnDesktop.active =
        //     !$gameStorageManager.default.Instance.desktopExist && 0 == $configManager.default.Instance.Report_Err;
        this.checkTipUnlockSkin();
        this.btnRank.active = !$configManager.default.Instance.Report_Err;
        this.checkBtnLimitState();
        this.btnInvite.active = false;
        this.btnDesktop.active = false;
        this.btnRank.active = false;
        this.btnReward.active = false;
        this.btnEndless.active = false;
        this.btnGameLimit.active = false;
    };
    t.prototype.onUIDestroy = function () {};
    t.prototype.onUpdate = function () {};
    t.prototype.setLevelLabel = function () {
        this.levelLabel.string =
            "当前进度:第" +
            $gameStorageManager.default.Instance.chapter +
            "阶-第" +
            $gameStorageManager.default.Instance.level +
            "关";
    };
    t.prototype.setBtnShow = function () {
        this.btnStart.active = !$gameStorageManager.default.Instance.todayChapterFinish;
        this.btnUnlockChapter.active = $gameStorageManager.default.Instance.todayChapterFinish;
        this.tipUnlock.active = this.btnUnlockChapter.active;
        if (this.tipUnlock.active) {
            this.tipUnlock.getComponent(cc.Label).string =
                "明天自动解锁第" + $gameStorageManager.default.Instance.chapter + "阶关卡";
        }
    };
    t.prototype.btnEventStart = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                $linkGameManager.default.Instance.GameModel = $typeManager.GameModel.None;
                $gameDataManager.default.Instance.startLevel();
                $uIRoot.default.Instance.openUI(
                    $uIConfig.default.Instance.LinkGamePanel,
                    $uIRoot.GameNode.UIController
                );
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel);
                $soundManager.default.Instance.loadAndPlayBGM(
                    $typeManager.SoundKey.bgm_level,
                    $gameConst.Bundles.Audio
                );
                return [2];
            });
        });
    };
    t.prototype.btnEventUnlockChapter = function () {
        var e = this;
        $sDKUtils.SDKUtils.doShareOrVideo($gameConst.ShareLoc.challage_unlock, function () {
            $gameStorageManager.default.Instance.todayChapterFinish = !1;
            e.setBtnShow();
            $gameStorageManager.default.Instance.syncData(!0);
        });
    };
    t.prototype.btnEventSetting = function () {
        $uIRoot.default.Instance.openUI(
            $uIConfig.default.Instance.SettingPanel,
            $uIRoot.GameNode.UIController,
            null,
            "init",
            !1
        );
    };
    t.prototype.btnEventFeeback = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.FeedBackPanel, $gameConst.Panels.UIController);
    };
    t.prototype.btnEventReward = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.DouYinSidebarPanel, $gameConst.Panels.UIController);
    };
    t.prototype.btnEventDesktop = function () {
        var e = this;
        var t = function () {
            e.btnDesktop.active = !1;
            $gameStorageManager.default.Instance.desktopExist = !0;
            var t = $skinManager.default.Instance.getRandSkinRewardData(1);
            $skinManager.default.Instance.addSkinRewards(t);
            $uIRoot.default.Instance.openUI(
                $uIConfig.default.Instance.RewardPanel,
                $gameConst.Panels.UIController,
                null,
                "init",
                t
            );
            $gameStorageManager.default.Instance.syncData(!0);
        };
        if (window.tt) {
            window.tt.addShortcut({
                success: function () {
                    console.log("添加桌面成功");
                    t();
                },
                fail: function (e) {
                    console.log("添加桌面失败", e.errMsg);
                }
            });
        } else {
            t();
        }
    };
    t.prototype.btnEventRank = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.RankPanel, $gameConst.Panels.UIController);
    };
    t.prototype.btnEventSkin = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.SkinPanel, $gameConst.Panels.UIController);
    };
    t.prototype.btnEventInvite = function () {
        $uIRoot.default.Instance.openUI(
            $uIConfig.default.Instance.InviteGiftPanel,
            $uIRoot.GameNode.UIController,
            null
        );
    };
    t.prototype.checkTipUnlockSkin = function () {
        var e = -1;
        for (var t = 0; t < $skinManager.default.Instance.skinIdArr.length; t++) {
            var n = $skinManager.default.Instance.skinIdArr[t];
            if (!$gameStorageManager.default.Instance.tipSkinUnlckCache[n]) {
                var a = $skinManager.default.Instance.getSkinDataById(n);
                var o = !0;
                for (var i = 1; i < $gameDataManager.default.Instance.skinTypeCount + 1; i++) {
                    if (-1 == a.SkinId.indexOf(i)) {
                        o = !1;
                        break;
                    }
                }
                if (o) {
                    e = n;
                    break;
                }
            }
        }
        if (-1 != e) {
            $gameStorageManager.default.Instance.tipSkinUnlckCache[e] = !0;
            $uIRoot.default.Instance.openUI(
                $uIConfig.default.Instance.SkinUnlockSuccPanel,
                $gameConst.Panels.UIController,
                null,
                "init",
                e
            );
        }
    };
    t.prototype.btnEventEndless = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            var t;
            return __generator(this, function () {
                e =
                    ($gameStorageManager.default.Instance.chapter - 1) *
                        $linkGameManager.default.Instance.config.floor_divide +
                    $gameStorageManager.default.Instance.level;
                t = $gameDataManager.default.Instance.getChapterLevel(
                    $linkGameManager.default.Instance.endless_config.unlock_level - 1
                );
                return e <= $linkGameManager.default.Instance.endless_config.unlock_level
                    ? ($uIRoot.default.Instance.showToast("达到第" + (t[0] + 2) + "阶后解锁"), [2])
                    : ($uIRoot.default.Instance.openUI(
                          $uIConfig.default.Instance.EndlessPanel,
                          $gameConst.Panels.UIController
                      ),
                      $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel),
                      [2]);
            });
        });
    };
    t.prototype.refreshBtnEndless = function () {
        var e =
            ($gameStorageManager.default.Instance.chapter - 1) * $linkGameManager.default.Instance.config.floor_divide +
            $gameStorageManager.default.Instance.level;
        var t = this.btnEndless.getChildByName("Mask");
        t.active = e <= $linkGameManager.default.Instance.endless_config.unlock_level;
        if (!t.active) {
            var n = this.btnEndless.getChildByName("Eff_Mask");
            if (n) {
                n.active = !0;
            }
            if (!$gameStorageManager.default.Instance.showEndlessUnlockEff) {
                $gameStorageManager.default.Instance.showEndlessUnlockEff = !0;
                var a = this.btnEndless.getChildByName("PT_star");
                if (a) {
                    a.active = !0;
                }
                var o = this.btnEndless.getChildByName("PT_spot");
                if (o) {
                    o.active = !0;
                }
                var i = this.btnEndless.getChildByName("ani_Endless");
                if (i) {
                    o.active = !0;
                    i.getComponent(cc.Animation).play("ani_Endless");
                }
            }
        }
    };
    t.prototype.btnEventGameLimit = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            var t;
            return __generator(this, function (n) {
                switch (n.label) {
                    case 0:
                        e =
                            ($gameStorageManager.default.Instance.chapter - 1) *
                                $linkGameManager.default.Instance.config.floor_divide +
                            $gameStorageManager.default.Instance.level;
                        t = $gameDataManager.default.Instance.getChapterLevel(
                            $limitManager.default.Instance.config.unlock_level - 1
                        );
                        return e < $limitManager.default.Instance.config.unlock_level
                            ? ($uIRoot.default.Instance.showToast("达到第" + (t[0] + 2) + "阶后解锁"), [2])
                            : [
                                  4,
                                  $uIRoot.default.Instance.openUI(
                                      $uIConfig.default.Instance.LimitPanel,
                                      $uIRoot.GameNode.UIController,
                                      null
                                  )
                              ];
                    case 1:
                        n.sent();
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel);
                        return [2];
                }
            });
        });
    };
    t.prototype.checkBtnLimitState = function () {
        var e =
            ($gameStorageManager.default.Instance.chapter - 1) * $linkGameManager.default.Instance.config.floor_divide +
            $gameStorageManager.default.Instance.level;
        var t = this.btnGameLimit.getChildByName("Mask");
        var n = e <= $limitManager.default.Instance.config.unlock_level;
        t.active = n;
        if (!n) {
            var a = this.btnGameLimit.getComponentInChildren(cc.Animation);
            if (a) {
                a.play("ani_BtnGameLimit");
            }
        }
    };
    t.prototype.btnEventGameList = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.GameListPanel, $uIRoot.GameNode.UIController, null);
    };
    __decorate([M(cc.Label)], t.prototype, "levelLabel", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnStart", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnUnlockChapter", void 0);
    __decorate([M(cc.Node)], t.prototype, "tipUnlock", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnSetting", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnFeeback", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnReward", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnDesktop", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnRank", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnSkin", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnInvite", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnEndless", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnGameLimit", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnGameList", void 0);
    return __decorate([k], t);
})($uIBase.default);
exports.default = P;
