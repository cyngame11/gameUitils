var $gameConst = require("./GameConst");
var $inviteGiftManager = require("./InviteGiftManager");
var $kingManager = require("./KingManager");
var $limitManager = require("./LimitManager");
var $linkGameManager = require("./LinkGameManager");
var $mineManager = require("./MineManager");
var $skinManager = require("./SkinManager");
var $tetrisManager = require("./TetrisManager");
var d = cc._decorator;
var g = d.ccclass;
var y =
    (d.property,
        (function() {
            var e;

            function t() {
                this._chn = "g121-1-toutiao2";
                this._resourceUrl = "https://static.abc4game.com";
                this._host = "https://gma.abc4game.com";
                this._version = "";
                this._report_err = 0;
                this._avatar_url = null;
                this._nick_name = null;
                this.isDaren = !1;
            }
            e = t;
            Object.defineProperty(t, "Instance", {
                get: function() {
                    if (e._instance) {
                        //
                    } else {
                        e._instance = new e();
                    }
                    return e._instance;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "version", {
                get: function() {
                    return this._version;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "Chn", {
                get: function() {
                    return this._chn;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "ResourceUrl", {
                get: function() {
                    return this._resourceUrl;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "Host", {
                get: function() {
                    return this._host;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "DebugHost", {
                get: function() {
                    return this._debugHost;
                },
                enumerable: !1,
                configurable: !0
            });
            t.prototype.loadversion = function() {
                return __awaiter(this, void 0, void 0, function() {
                    var e = this;
                    return __generator(this, function() {
                        return [
                            2,
                            new Promise(function(t, n) {
                                cc.loader.loadRes("lw_version", function(a, o) {
                                    if (a) {
                                        console.log("loadversion err code", a);
                                        n();
                                    } else {
                                        e._version = o.version;
                                        console.log("version", e._version);
                                        t(!0);
                                    }
                                });
                            })
                        ];
                    });
                });
            };
            t.prototype.ServerInit = function(e) {
                var t = this;
                try {
                    this._report_err = e.report_err;
                    this._share_status = e.share_status;
                    this._banner_config = e.banner_conf;
                    this._ad_config = e.ad_conf;
                    this._game_value = {};
                    e.game_conf.forEach(function(e) {
                        t._game_value[e.key] = e;
                    });
                    if (null != e.interstitial_ad_conf && e.interstitial_ad_conf.length > 0) {
                        this.TableScreenId = e.interstitial_ad_conf[0].ad_id;
                    }
                } catch (e) {}
            };
            t.prototype.initConfig = function() {
                return __awaiter(this, void 0, void 0, function() {
                    var e;
                    var t;
                    var n;
                    var a;
                    return __generator(this, function(o) {
                        switch (o.label) {
                            case 0:
                                e = [];
                                if ($gameConst.NoNetWork || cc.sys.isBrowser) {
                                    e.push($linkGameManager.default.Instance.initConfig());
                                    e.push($skinManager.default.Instance.initConfig());
                                    e.push($inviteGiftManager.default.Instance.initConfig());
                                    e.push($mineManager.default.Instance.initConfig());
                                    e.push($tetrisManager.default.Instance.initConfig());
                                    e.push($kingManager.default.Instance.initConfig());
                                    e.push($limitManager.default.Instance.initConfig());
                                } else {
                                    t = null;
                                    if (
                                        1 == this.difficult &&
                                        this._game_value &&
                                        this._game_value.config_url &&
                                        this._game_value.config_url.value &&
                                        this._game_value.config_url.value.mainline_config
                                    ) {
                                        t = this._game_value.config_url.value.mainline_config;
                                    } else {
                                        if (
                                            0 == this.difficult &&
                                            this._game_value &&
                                            this._game_value.config_url &&
                                            this._game_value.config_url.value &&
                                            this._game_value.config_url.value.mainline_easy_config
                                        ) {
                                            t = this._game_value.config_url.value.mainline_easy_config;
                                        } else {
                                            2 == this.difficult &&
                                                this._game_value &&
                                                this._game_value.config_url &&
                                                this._game_value.config_url.value &&
                                                this._game_value.config_url.value.mainline_difficult_config &&
                                                (t = this._game_value.config_url.value.mainline_difficult_config);
                                        }
                                    }
                                    e.push($linkGameManager.default.Instance.initConfig(t));
                                    e.push($skinManager.default.Instance.initConfig());
                                    e.push($inviteGiftManager.default.Instance.initConfig());
                                    e.push($mineManager.default.Instance.initConfig());
                                    e.push($tetrisManager.default.Instance.initConfig());
                                    e.push($kingManager.default.Instance.initConfig());
                                    e.push($limitManager.default.Instance.initConfig());
                                }
                                n = new Date().getTime() / 1e3;
                                return e.length > 0 ? [4, Promise.all(e)] : [3, 2];
                            case 1:
                                o.sent();
                                o.label = 2;
                            case 2:
                                a = new Date().getTime() / 1e3;
                                console.log("[时间]加载配置花费时间:", a - n);
                                return [2];
                        }
                    });
                });
            };
            Object.defineProperty(t.prototype, "avatar_url", {
                get: function() {
                    return this._avatar_url;
                },
                set: function(e) {
                    this._avatar_url = e;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "nick_name", {
                get: function() {
                    return this._nick_name;
                },
                set: function(e) {
                    this._nick_name = e;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "Report_Err", {
                get: function() {
                    if ($gameConst.NoNetWork) {
                        return 0;
                    } else {
                        return this._report_err;
                    }
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "ShareStatus", {
                get: function() {
                    return this._share_status;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "GameValue", {
                get: function() {
                    return this._game_value;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "BannerConfig", {
                get: function() {
                    return this._banner_config;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "VideoAutomaticTimes", {
                get: function() {
                    return this.getRemoteValue("close_video_automatic_control", "video_automatic_times", 0);
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "CloseVideoAutomaticControlLoc", {
                get: function() {
                    return this.getRemoteValue("close_video_automatic_control", "target_loc", []);
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "game_control", {
                get: function() {
                    return (this._game_value && this._game_value.game_control) || null;
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "test_combine_line", {
                get: function() {
                    return this.getRemoteValue("test_grid", "test_combine_line", 1);
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "test_refresh_get_grid", {
                get: function() {
                    return this.getRemoteValue("test_grid", "test_refresh_get_grid", 1);
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "test_get_grid", {
                get: function() {
                    return this.getRemoteValue("test_grid", "test_get_grid", 1);
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "newbie", {
                get: function() {
                    return this.getRemoteValue("difficult_test", "newbie", 1);
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "difficult", {
                get: function() {
                    return this.getRemoteValue("difficult_test", "difficult", 2);
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "abba_lock", {
                get: function() {
                    return this.getRemoteValue("difficult_test", "abba_lock", 0);
                },
                enumerable: !1,
                configurable: !0
            });
            Object.defineProperty(t.prototype, "grid_create", {
                get: function() {
                    return this.getRemoteValue("difficult_test", "grid_create", 0);
                },
                enumerable: !1,
                configurable: !0
            });
            t.prototype.getRemoteValue = function(e, t, n) {
                try {
                    var a = this._game_value[e].value[t];
                    if (null == a) {
                        return n;
                    } else {
                        return a;
                    }
                } catch (e) {
                    return n;
                }
            };
            t._instance = null;
            return (e = __decorate([g], t));
        })());
exports.default = y;