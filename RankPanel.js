var a;
var $configManager = require("./ConfigManager");
var $gameStorageManager = require("./GameStorageManager");
var $monitorManager = require("./MonitorManager");
var $rankManager = require("./RankManager");
var $resourceManager = require("./ResourceManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $tools = require("./Tools");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var $versionInfoController = require("./VersionInfoController");
var $rank_item = require("./rank_item");
var I = cc._decorator;
var C = I.ccclass;
var S = I.property;
var k = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btn_shouquan = null;
        t.btn_clsoe = null;
        t.nodellScrollview = null;
        t.icon_user_self = null;
        t.label_name_self = null;
        t.label_score_self = null;
        t.label_rank_self = null;
        t.rank_bg_self = null;
        t.rank_item = null;
        t.Content = null;
        t.btn_today = null;
        t.btn_world = null;
        t.select = null;
        t.my_today_data = null;
        t.today_all_data = {};
        t.today_data = null;
        t.my_world_data = null;
        t.world_all_data = {};
        t.world_data = null;
        t._randType = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        this.btn_clsoe.on(cc.Node.EventType.TOUCH_END, this.click_close, this);
        this.btn_today.on(cc.Node.EventType.TOUCH_END, this.initTodayData, this);
        this.btn_world.on(cc.Node.EventType.TOUCH_END, this.initWorld, this);
        this.btn_shouquan.on(cc.Node.EventType.TOUCH_END, this.btnEventShouquan, this);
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
        this.nodellScrollview.on("bounce-bottom", this.OnScrollEnd, this);
        this.initTodayData();
        this.ttFirstShouquan();
        this.cbShouquan();
    };
    t.prototype.onDestroy = function () {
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
        this.nodellScrollview.off("bounce-bottom", this.OnScrollEnd, this);
    };
    t.prototype.onUIStart = function () {
        this.rank_item.active = !1;
    };
    t.prototype.initWorld = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            var t;
            var n;
            var a = this;
            return __generator(this, function () {
                if (this._randType == $rankManager.RankCategory.World) {
                    return [2];
                }
                this._randType = $rankManager.RankCategory.World;
                this.select.setParent(this.btn_world);
                this.select.setPosition(0, 0);
                this.select.setSiblingIndex(0);
                this.Content.children.forEach(function (e) {
                    e.active = !1;
                });
                if (null != this.world_data) {
                    this.initData();
                    return [2];
                }
                e = function (e) {
                    if (null == t.world_all_data[e]) {
                        $rankManager.RankManager.Instance.getBigNumRankList(
                            {
                                category: $rankManager.RankCategory.World,
                                key_formats: $rankManager.key_format.this_week,
                                page: e
                            },
                            function (t) {
                                a.world_all_data[e] = t;
                                a.world_all_data[e] = $rankManager.RankManager.Instance.sortRankData(
                                    a.world_all_data[e]
                                );
                                if (null == a.world_data && 1 == e) {
                                    a.world_data = a.world_all_data[1];
                                    a.initData();
                                }
                                console.log("页码:", e, "活动排行榜查询成功 data:", JSON.stringify(t));
                            },
                            function () {
                                console.warn("活动排行榜查询 失败页码", e);
                            }
                        );
                    }
                };
                t = this;
                for (n = 1; n <= 2; n++) {
                    e(n);
                }
                return [2];
            });
        });
    };
    t.prototype.initTodayData = function () {
        var e = this;
        if (this._randType != $rankManager.RankCategory.Today) {
            this._randType = $rankManager.RankCategory.Today;
            this.select.setParent(this.btn_today);
            this.select.setPosition(0, 0);
            this.select.setSiblingIndex(0);
            this.Content.children.forEach(function (e) {
                e.active = !1;
            });
            if (null == this.today_data) {
                var t = function (t) {
                    if (null == n.today_all_data[t]) {
                        $rankManager.RankManager.Instance.getBigNumRankList(
                            {
                                category: $rankManager.RankCategory.Today,
                                key_formats: $rankManager.key_format.today,
                                page: t
                            },
                            function (n) {
                                e.today_all_data[t] = n;
                                e.today_all_data[t] = $rankManager.RankManager.Instance.sortRankData(
                                    e.today_all_data[t]
                                );
                                if (null == e.today_data && 1 == t) {
                                    e.today_data = e.today_all_data[1];
                                    e.initData();
                                }
                                console.log("页码:", t, "活动排行榜查询成功 data:", n);
                            },
                            function () {
                                console.warn("活动排行榜查询 失败页码", t);
                            }
                        );
                    }
                };
                var n = this;
                for (var a = 1; a <= 2; a++) {
                    t(a);
                }
            } else {
                this.initData();
            }
        }
    };
    t.prototype.initData = function () {
        var e = null;
        if (this._randType == $rankManager.RankCategory.World) {
            e = this.world_data;
            if (null == this.my_world_data) {
                for (var t in this.world_all_data)
                    for (var n = 0; n < this.world_all_data[t].length; n++) {
                        if ((a = this.world_all_data[t][n]).user.hashed_uid == $versionInfoController.default.uid) {
                            this.my_world_data = a;
                            break;
                        }
                    }
            }
        } else if (((e = this.today_data), null == this.my_today_data)) {
            for (var t in this.today_all_data)
                for (n = 0; n < this.today_all_data[t].length; n++) {
                    var a;
                    if ((a = this.today_all_data[t][n]).user.hashed_uid == $versionInfoController.default.uid) {
                        this.my_today_data = a;
                        break;
                    }
                }
        }
        this.setMyNameAndHead();
        this.Content.height = 93 * e.length;
        for (var o = 0; o < e.length; o++) {
            var i = e[o];
            var r = null;
            (r = null == this.Content.children[o] ? cc.instantiate(this.rank_item) : this.Content.children[o]).active =
                !0;
            r.setParent(this.Content);
            r.getComponent($rank_item.default).init(i, this._randType);
        }
    };
    t.prototype.click_close = function () {
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.RankPanel);
    };
    t.prototype.setMyNameAndHead = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            var t;
            return __generator(this, function (n) {
                switch (n.label) {
                    case 0:
                        this.label_name_self.string = "";
                        e = this.my_world_data;
                        if (this._randType == $rankManager.RankCategory.Today) {
                            e = this.my_today_data;
                        }
                        if (!e) {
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
                            this._randType == $rankManager.RankCategory.Today
                                ? (this.label_score_self.string =
                                      "通过" + $gameStorageManager.default.Instance.todaySuccChapter + "阶")
                                : (this.label_score_self.string =
                                      "通过" + $gameStorageManager.default.Instance.weekSuccChapter + "阶"),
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
                        if (this._randType == $rankManager.RankCategory.Today) {
                            this.label_score_self.string =
                                "通过" + $gameStorageManager.default.Instance.todaySuccChapter + "阶";
                        } else {
                            this.label_score_self.string =
                                "通过" + $gameStorageManager.default.Instance.weekSuccChapter + "阶";
                        }
                        n.label = 6;
                    case 6:
                        return [2];
                }
            });
        });
    };
    t.prototype.ttFirstShouquan = function () {
        var e = this;
        if (!window.tt || $configManager.default.Instance.nick_name || $configManager.default.Instance.avatar_url) {
            //
        } else {
            $sDKUtils.SDKUtils.getTTUserInfo(
                function () {
                    $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.UpdateUserInfo);
                    $rankManager.RankManager.Instance.reportWorld();
                    $rankManager.RankManager.Instance.reportToday();
                },
                function () {
                    e.cbShouquan();
                }
            );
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
        $rankManager.RankManager.Instance.reportWorld();
        $rankManager.RankManager.Instance.reportToday();
    };
    t.prototype.OnScrollEnd = function () {
        console.log("触摸到底");
        switch (this._randType) {
            case $rankManager.RankCategory.World:
                if (this.world_data.length >= 50) {
                    return;
                }
                this.world_data = this.world_data.concat(this.world_all_data[this.world_data.length / 25 + 1]);
                break;
            case $rankManager.RankCategory.Today:
                if (this.today_data.length >= 50) {
                    return;
                }
                this.today_data = this.today_data.concat(this.today_all_data[this.today_data.length / 25 + 1]);
        }
        this.initData();
    };
    __decorate([S(cc.Node)], t.prototype, "btn_shouquan", void 0);
    __decorate([S(cc.Node)], t.prototype, "btn_clsoe", void 0);
    __decorate([S(cc.Node)], t.prototype, "nodellScrollview", void 0);
    __decorate([S(cc.Sprite)], t.prototype, "icon_user_self", void 0);
    __decorate([S(cc.Label)], t.prototype, "label_name_self", void 0);
    __decorate([S(cc.Label)], t.prototype, "label_score_self", void 0);
    __decorate([S(cc.Label)], t.prototype, "label_rank_self", void 0);
    __decorate([S(cc.Sprite)], t.prototype, "rank_bg_self", void 0);
    __decorate([S(cc.Node)], t.prototype, "rank_item", void 0);
    __decorate([S(cc.Node)], t.prototype, "Content", void 0);
    __decorate([S(cc.Node)], t.prototype, "btn_today", void 0);
    __decorate([S(cc.Node)], t.prototype, "btn_world", void 0);
    __decorate([S(cc.Node)], t.prototype, "select", void 0);
    return __decorate([C], t);
})($uIBase.default);
exports.default = k;
