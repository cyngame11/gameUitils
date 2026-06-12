var a;
var $configManager = require("./ConfigManager");
var $gameStorageManager = require("./GameStorageManager");
var $linkGameManager = require("./LinkGameManager");
var $monitorManager = require("./MonitorManager");
var $rankManager = require("./RankManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $tools = require("./Tools");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var $versionInfoController = require("./VersionInfoController");
var $limitRankItem = require("./LimitRankItem");
var S = cc._decorator;
var k = S.ccclass;
var M = S.property;
var P = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnSetting = null;
        t.btnStart = null;
        t.btnBack = null;
        t.btnDesc = null;
        t.btn_shouquan = null;
        t.btnjiangtai = null;
        t.nodellScrollview = null;
        t.icon_user_self = null;
        t.label_name_self = null;
        t.label_score_self = null;
        t.label_rank_self = null;
        t.rank_bg_self = null;
        t.rank_item = null;
        t.Content = null;
        t._itemCache = {};
        return t;
    }
    __extends(t, e);
    t.prototype.onLoad = function () {
        $rankManager.RankManager.Instance.my_limit_data = null;
        $rankManager.RankManager.Instance.limit_all_data = {};
        $rankManager.RankManager.Instance.limit_data = null;
        for (var e = 0; e < 3; e++) {
            this._itemCache[e] = this.btnjiangtai.children[e];
        }
    };
    t.prototype.onEnable = function () {
        this.btnStart.on(cc.Node.EventType.TOUCH_END, this.btnEventStart, this);
        this.btnBack.on(cc.Node.EventType.TOUCH_END, this.btnEventBack, this);
        this.btnDesc.on(cc.Node.EventType.TOUCH_END, this.btnEventDesc, this);
        this.nodellScrollview.on("bounce-bottom", this.OnScrollEnd, this);
        this.btn_shouquan.on(cc.Node.EventType.TOUCH_END, this.btnEventShouquan, this);
        this.btnSetting.on(cc.Node.EventType.TOUCH_END, this.btnEventSetting, this);
        $monitorManager.MonitorManager.Instance.addEventListener(
            $monitorManager.MonitorType.UpdateUserInfo,
            this.cbShouquan,
            this
        );
        $monitorManager.MonitorManager.Instance.addEventListener(
            $monitorManager.MonitorType.UpdateUserInfo,
            this.shouquanSuccCb,
            this
        );
    };
    t.prototype.onDisable = function () {
        this.btnStart.off(cc.Node.EventType.TOUCH_END, this.btnEventStart, this);
        this.btnBack.off(cc.Node.EventType.TOUCH_END, this.btnEventBack, this);
        this.btnDesc.off(cc.Node.EventType.TOUCH_END, this.btnEventDesc, this);
        this.nodellScrollview.off("bounce-bottom", this.OnScrollEnd, this);
        this.btn_shouquan.off(cc.Node.EventType.TOUCH_END, this.btnEventShouquan, this);
        this.btnSetting.off(cc.Node.EventType.TOUCH_END, this.btnEventSetting, this);
        $monitorManager.MonitorManager.Instance.removeEventListener(
            $monitorManager.MonitorType.UpdateUserInfo,
            this.cbShouquan,
            this
        );
        $monitorManager.MonitorManager.Instance.removeEventListener(
            $monitorManager.MonitorType.UpdateUserInfo,
            this.shouquanSuccCb,
            this
        );
        $soundManager.default.Instance.stopSound("count_down");
    };
    t.prototype.start = function () {
        $soundManager.default.Instance.loadAndPlayBGM($typeManager.SoundKey.bgm, $gameConst.Bundles.Audio);
        this.initTodayData();
        this.cbShouquan();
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
    t.prototype.btnEventStart = function () {
        $soundManager.default.Instance.loadAndPlayBGM($typeManager.SoundKey.bgm_level, $gameConst.Bundles.Audio);
        $linkGameManager.default.Instance.GameModel = $typeManager.GameModel.Limit;
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.LimitGamePanel, $uIRoot.GameNode.UIController);
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LimitPanel);
        $gameStorageManager.default.Instance.todayLimitGameCount++;
    };
    t.prototype.btnEventBack = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.MenuPanel, $gameConst.Panels.UIController);
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LimitPanel);
    };
    t.prototype.btnEventDesc = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.LimitDescPanel, $gameConst.Panels.UIController);
    };
    t.prototype.initTodayData = function () {
        var e = this;
        this.Content.children.forEach(function (e) {
            e.active = !1;
        });
        if (null == $rankManager.RankManager.Instance.limit_data) {
            var t = function (t) {
                if (null == $rankManager.RankManager.Instance.limit_all_data[t]) {
                    $rankManager.RankManager.Instance.getBigNumRankList(
                        {
                            category: $rankManager.RankCategory.Limit,
                            key_formats: $rankManager.key_format.today,
                            page_size: 25,
                            page: t
                        },
                        function (n) {
                            $rankManager.RankManager.Instance.limit_all_data[t] = n;
                            $rankManager.RankManager.Instance.limit_all_data[t] =
                                $rankManager.RankManager.Instance.sortRankData(
                                    $rankManager.RankManager.Instance.limit_all_data[t]
                                );
                            if (null == $rankManager.RankManager.Instance.limit_data && 1 == t) {
                                $rankManager.RankManager.Instance.limit_data =
                                    $rankManager.RankManager.Instance.limit_all_data[1];
                                e.initData();
                            }
                            console.log("页码:", t, "限时排行榜查询成功 data:", n);
                        },
                        function () {
                            console.warn("限时排行榜查询 失败页码", t);
                        }
                    );
                }
            };
            for (var n = 1; n <= 2; n++) {
                t(n);
            }
        } else {
            this.initData();
        }
    };
    t.prototype.initData = function () {
        var e;
        e = $rankManager.RankManager.Instance.limit_data;
        if (null == $rankManager.RankManager.Instance.my_limit_data) {
            for (var t in $rankManager.RankManager.Instance.limit_all_data)
                for (var n = 0; n < $rankManager.RankManager.Instance.limit_all_data[t].length; n++) {
                    var a = $rankManager.RankManager.Instance.limit_all_data[t][n];
                    if (a.user.hashed_uid == $versionInfoController.default.uid) {
                        $rankManager.RankManager.Instance.my_limit_data = a;
                        break;
                    }
                }
        }
        this.setMyNameAndHead();
        var o = e.length - 3;
        if (o < 0) {
            o = 0;
        }
        this.Content.height = 103 * o;
        for (var i = 0; i < e.length; i++) {
            var r = e[i];
            var s = this._itemCache[i];
            if (s) {
                //
            } else {
                (s = cc.instantiate(this.rank_item)).active = !0;
                s.setParent(this.Content);
                s.x = 0;
                this._itemCache[i] = s;
            }
            s.getComponent($limitRankItem.default).init(r);
        }
    };
    t.prototype.setMyNameAndHead = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            var t;
            return __generator(this, function (n) {
                switch (n.label) {
                    case 0:
                        this.label_name_self.string = "";
                        if (!(e = $rankManager.RankManager.Instance.my_limit_data)) {
                            return [3, 5];
                        }
                        switch (
                            (console.warn("data:", e),
                            (this.label_rank_self.string = "" + e.rank),
                            e.user && e.user.nickname
                                ? ((this.label_name_self.string =
                                      "" + $tools.default.getStrForNum(e.user.nickname, 20)),
                                  $configManager.default.Instance.nick_name ||
                                      ($configManager.default.Instance.nick_name = e.user.nickname))
                                : (this.label_name_self.string =
                                      null != $configManager.default.Instance.nick_name
                                          ? $tools.default.getStrForNum($configManager.default.Instance.nick_name, 20)
                                          : "" + $versionInfoController.default.uid),
                            (this.label_score_self.string =
                                "第" + $gameStorageManager.default.Instance.limitLevel + "关"),
                            e.user && e.user.avatar_url
                                ? $resourceManager.default.Instance.setHeadCrossDomain(
                                      e.user.avatar_url,
                                      this.icon_user_self
                                  )
                                : $configManager.default.Instance.avatar_url &&
                                  $resourceManager.default.Instance.setHeadCrossDomain(
                                      $configManager.default.Instance.avatar_url,
                                      this.icon_user_self
                                  ),
                            e.rank)
                        ) {
                            case 1:
                            case 2:
                            case 3:
                                return [3, 1];
                        }
                        return [3, 3];
                    case 1:
                        this.label_rank_self.string = "";
                        t = this.rank_bg_self;
                        return [
                            4,
                            $resourceManager.default.Instance.loadRes(
                                "sprite/rank/Ranking_" + e.rank,
                                cc.SpriteFrame,
                                $gameConst.Bundles.MainPack
                            )
                        ];
                    case 2:
                        t.spriteFrame = n.sent();
                        return [3, 4];
                    case 3:
                        return [3, 4];
                    case 4:
                        return [3, 6];
                    case 5:
                        this.rank_bg_self.spriteFrame = null;
                        this.label_rank_self.string = "未上榜";
                        this.label_name_self.string =
                            null != $configManager.default.Instance.nick_name
                                ? $tools.default.getStrForNum($configManager.default.Instance.nick_name, 20)
                                : "" + $versionInfoController.default.uid;
                        if ($configManager.default.Instance.avatar_url) {
                            $resourceManager.default.Instance.setHeadCrossDomain(
                                $configManager.default.Instance.avatar_url,
                                this.icon_user_self
                            );
                        }
                        this.label_score_self.string = "第" + $gameStorageManager.default.Instance.limitLevel + "关";
                        n.label = 6;
                    case 6:
                        return [2];
                }
            });
        });
    };
    t.prototype.OnScrollEnd = function () {
        console.log("触摸到底");
        if ($rankManager.RankManager.Instance.limit_data.length >= 50) {
            //
        } else {
            $rankManager.RankManager.Instance.limit_data = $rankManager.RankManager.Instance.limit_data.concat(
                $rankManager.RankManager.Instance.limit_all_data[
                    $rankManager.RankManager.Instance.limit_data.length / 25 + 1
                ]
            );
            this.initData();
        }
    };
    t.prototype.cbShouquan = function () {
        this.setMyNameHead();
        this.btn_shouquan.active = null == $configManager.default.Instance.nick_name;
        if (window.tt) {
            this.btn_shouquan.active =
                !$configManager.default.Instance.avatar_url && !$configManager.default.Instance.nick_name;
        } else {
            if (!cc.sys.isBrowser && $configManager.default.Instance.Report_Err) {
                (this.btn_shouquan.active = !1), console.warn("微信report err");
            } else {
                this.btn_shouquan.active =
                    !$configManager.default.Instance.avatar_url && !$configManager.default.Instance.nick_name;
            }
        }
    };
    t.prototype.setMyNameHead = function () {
        if ($configManager.default.Instance.nick_name) {
            this.label_name_self.string =
                "" + $tools.default.getStrForNum($configManager.default.Instance.nick_name, 20);
        }
        if ($configManager.default.Instance.avatar_url) {
            $resourceManager.default.Instance.setHeadCrossDomain(
                $configManager.default.Instance.avatar_url,
                this.icon_user_self
            );
        }
    };
    t.prototype.btnEventShouquan = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e = this;
            return __generator(this, function () {
                if (window.tt) {
                    $sDKUtils.SDKUtils.getTTUserInfo(
                        function () {
                            $monitorManager.MonitorManager.Instance.dispatchEvent(
                                $monitorManager.MonitorType.UpdateUserInfo
                            );
                        },
                        function () {
                            e.cbShouquan();
                        }
                    );
                } else {
                    if (window.wx) {
                        console.log("----wx addUserInfoButton");
                        LWGSDK.addUserInfoButton(!0);
                    }
                }
                return [2];
            });
        });
    };
    t.prototype.shouquanSuccCb = function () {
        console.log("wx授权成功回调");
        $rankManager.RankManager.Instance.reportLimitLevel();
    };
    __decorate([M(cc.Node)], t.prototype, "btnSetting", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnStart", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnBack", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnDesc", void 0);
    __decorate([M(cc.Node)], t.prototype, "btn_shouquan", void 0);
    __decorate([M(cc.Node)], t.prototype, "btnjiangtai", void 0);
    __decorate([M(cc.Node)], t.prototype, "nodellScrollview", void 0);
    __decorate([M(cc.Sprite)], t.prototype, "icon_user_self", void 0);
    __decorate([M(cc.Label)], t.prototype, "label_name_self", void 0);
    __decorate([M(cc.Label)], t.prototype, "label_score_self", void 0);
    __decorate([M(cc.Label)], t.prototype, "label_rank_self", void 0);
    __decorate([M(cc.Sprite)], t.prototype, "rank_bg_self", void 0);
    __decorate([M(cc.Node)], t.prototype, "rank_item", void 0);
    __decorate([M(cc.Node)], t.prototype, "Content", void 0);
    return __decorate([k], t);
})(cc.Component);
exports.default = P;
