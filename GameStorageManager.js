var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $configManager = require("./ConfigManager");
var $gameDataManager = require("./GameDataManager");
var $gameManager = require("./GameManager");
var $linkGameManager = require("./LinkGameManager");
var $rankManager = require("./RankManager");
var $tetrisManager = require("./TetrisManager");
var $timeManager = require("./TimeManager");
var $typeManager = require("./TypeManager");
var p = (function() {
    function e() {
        this._version = 0;
        this.lastOnlineTime = 0;
        this.canSave = !1;
        this.audio = !0;
        this.audio_volume = 1;
        this.audioEff = !0;
        this.audio_eff_volume = 1;
        this.vibrate = !0;
        this._registerTime = 0;
        this._lastLoginDayTime = 0;
        this._lastExitGameTime = 0;
        this.reportedGameStay = !1;
        this._loadSceneRecode = !1;
        this.DouYinReward = !1;
        this._gold = 100;
        this._chapter = 1;
        this._level = 1;
        this._todaySuccChapter = 0;
        this._weekSuccChapter = 0;
        this._todayChapterFinish = !1;
        this._todayGameCount = 0;
        this._prop = {
            1: 0,
            2: 0,
            3: 0,
            4: 0,
            5: 0
        };
        this._sceneSkin = 1;
        this._skinData = {};
        this._curCollectSkin = 2;
        this.invite_count = 0;
        this.invite_reward = {};
        this.desktopExist = !1;
        this.reportTodayChapter = 0;
        this.reportWorldChapter = 0;
        this.tipSkinUnlckCache = {
            1: !0
        };
        this._todayEndlessGameCount = 0;
        this._endlessScore = 0;
        this.showEndlessUnlockEff = !1;
        this._guide = $typeManager.GameGuide.Step1;
        this.mineLevel = 1;
        this.tetrisScore = 0;
        this.limitLevel = 1;
        this.todayLimitGameCount = 0;
        this.kingLevel = 1;
    }
    Object.defineProperty(e, "Instance", {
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
    Object.defineProperty(e.prototype, "CanSave", {
        set: function(e) {
            this.canSave = e;
        },
        enumerable: !1,
        configurable: !0
    });
    e.prototype.syncData = function(e, t) {
        if (void 0 === e) {
            e = !1;
        }
        if (void 0 === t) {
            t = "";
        }
        if (!(new Date().getTime() / 1e3 - $gameManager.default.Instance.cleanStorageTime <= 15) && this.canSave) {
            console.log("存档--", t);
            ++this._version;
            this.lastOnlineTime = $sDKUtils.SDKUtils.OnlineTime;
            var n = {
                version: this._version,
                registerTime: this.registerTime,
                lastOnlineTime: this.lastOnlineTime,
                serveTimeStamp: $timeManager.default.Instance.LastLoginDayTime,
                lastLoginDayTime: $timeManager.default.Instance.LastLoginDayTime,
                reportedGameStay: this.reportedGameStay,
                lastPowerRecoverTime: Math.floor(new Date().getTime() / 1e3),
                audio: this.audio,
                audio_volume: this.audio_volume,
                audioEff: this.audioEff,
                audio_eff_volume: this.audio_eff_volume,
                vibrate: this.vibrate,
                gold: this.gold,
                DouYinReward: this.DouYinReward,
                chapter: this.chapter,
                level: this.level,
                sceneSkin: this.sceneSkin,
                todayChapterFinish: this.todayChapterFinish,
                prop: this.prop,
                todaySuccChapter: this.todaySuccChapter,
                skinData: this.skinData,
                todayGameCount: this.todayGameCount,
                InviteCount: this.InviteCount,
                InviteReward: this.InviteReward,
                desktopExist: this.desktopExist,
                reportTodayChapter: this.reportTodayChapter,
                reportWorldChapter: this.reportWorldChapter,
                curCollectSkin: this.curCollectSkin,
                tipSkinUnlckCache: this.tipSkinUnlckCache,
                weekSuccChapter: this.weekSuccChapter,
                todayEndlessGameCount: this.todayEndlessGameCount,
                endlessScore: this.endlessScore,
                showEndlessUnlockEff: this.showEndlessUnlockEff,
                guide: this.guide,
                mineLevel: this.mineLevel,
                tetrisScore: this.tetrisScore,
                limitLevel: this.limitLevel,
                todayLimitGameCount: this.todayLimitGameCount,
                kingLevel: this.kingLevel
            };
            if ($gameConst.NoNetWork) {
                cc.sys.localStorage.setItem($configManager.default.Instance.Chn, JSON.stringify(n));
                console.log("本地储存数据成功:", [JSON.stringify(n)]);
            } else {
                console.log("save storage");
                LWGSDK.updateUserArchive({
                    version: this._version,
                    ext: n,
                    force: e,
                    success: function() {
                        console.log("储存数据成功");
                    },
                    fail: function(e) {
                        console.log("储存数据失败", e);
                    }
                });
            }
        }
    };
    e.prototype.syncNullData = function() {
        $gameManager.default.Instance.cleanStorageTime = new Date().getTime() / 1e3;
        this.lastOnlineTime = Math.floor(Date.now() / 1e3);
        ++this._version;
        var e = {
            lastOnlineTime: this.lastOnlineTime
        };
        if ($gameConst.NoNetWork) {
            cc.sys.localStorage.setItem($configManager.default.Instance.Chn, JSON.stringify(e));
            $sDKUtils.SDKUtils.log("本地储存数据成功:", [JSON.stringify(e)]);
        } else {
            LWGSDK.updateUserArchive({
                version: this._version,
                ext: e,
                success: function() {
                    $sDKUtils.SDKUtils.log("储存数据成功");
                },
                fail: function(e) {
                    console.log("储存数据失败", e);
                }
            });
        }
    };
    e.prototype.syncNullDataLocal = function() {
        $gameManager.default.Instance.cleanStorageTime = new Date().getTime() / 1e3;
        this.lastOnlineTime = Math.floor(Date.now() / 1e3);
        ++this._version;
        var e = {
            lastOnlineTime: this.lastOnlineTime
        };
        if ($gameConst.plt.setStorage) {
            $gameConst.plt.setStorageSync($configManager.default.Instance.Chn, JSON.stringify(e));
        }
        cc.sys.localStorage.setItem($configManager.default.Instance.Chn, JSON.stringify(e));
        $sDKUtils.SDKUtils.log("本地清档成功:", [JSON.stringify(e)]);
    };
    e.prototype.initData = function(e) {
        var t;
        var n = null;
        var a = null;
        $sDKUtils.SDKUtils.log("存档初始化");
        var r = 0;
        var s = 0;
        // if (e && e.userConf && e.userConf.asset) {
        //     if ((a = null == e.userConf.asset.ext ? {} : e.userConf.asset.ext).version) {
        //         r = a.version;
        //     }
        //     if (null == e.userConf.asset.version) {
        //         s = 0;
        //     } else {
        //         s = e.userConf.asset.version;
        //     }
        // }
        // if (s >= r) {
        //     t = s;
        // } else {
        //     t = r;
        // }
        // n = a;
        // this._version = t;
        n = cc.sys.localStorage.getItem($configManager.default.Instance.Chn);
        console.log("server");
        if (n) {
            //
            n = JSON.parse(n);
        } else {
            n = {};
        }
        if (n) {
            if (null != n.registerTime) {
                this.registerTime = n.registerTime;
            } else {
                this.registerTime = this.registerTime;
            }
            if (null != n.lastOnlineTime) {
                this.lastOnlineTime = n.lastOnlineTime;
            } else {
                this.lastOnlineTime = this.lastOnlineTime;
            }
            if (null != n.lastLoginDayTime) {
                this._lastLoginDayTime = n.lastLoginDayTime;
            } else {
                this._lastLoginDayTime = this._lastLoginDayTime;
            }
            if (null != n.reportedGameStay) {
                this.reportedGameStay = n.reportedGameStay;
            } else {
                this.reportedGameStay = this.reportedGameStay;
            }
            if (null != n.audio) {
                this.audio = n.audio;
            } else {
                this.audio = this.audio;
            }
            if (null != n.audio_volume) {
                this.audio_volume = n.audio_volume;
            } else {
                this.audio_volume = this.audio_volume;
            }
            if (null != n.audioEff) {
                this.audioEff = n.audioEff;
            } else {
                this.audioEff = this.audioEff;
            }
            if (null != n.audio_eff_volume) {
                this.audio_eff_volume = n.audio_eff_volume;
            } else {
                this.audio_eff_volume = this.audio_eff_volume;
            }
            if (null != n.vibrate) {
                this.vibrate = n.vibrate;
            } else {
                this.vibrate = this.vibrate;
            }
            if (null != n.gold) {
                this.gold = n.gold;
            } else {
                this.gold = this.gold;
            }
            if (null != n.DouYinReward) {
                this.DouYinReward = n.DouYinReward;
            } else {
                this.DouYinReward = this.DouYinReward;
            }
            if (null != n.chapter) {
                this.chapter = n.chapter;
            } else {
                this.chapter = this.chapter;
            }
            if (null != n.level) {
                this.level = n.level;
            } else {
                this.level = this.level;
            }
            if (null != n.sceneSkin) {
                this.sceneSkin = n.sceneSkin;
            } else {
                this.sceneSkin = this.sceneSkin;
            }
            if (null != n.todayChapterFinish) {
                this.todayChapterFinish = n.todayChapterFinish;
            } else {
                this.todayChapterFinish = this.todayChapterFinish;
            }
            if (null != n.prop) {
                this.prop = n.prop;
            } else {
                this.prop = {
                    1: 1,
                    2: 1,
                    3: 0,
                    4: 0
                };
            }
            if (null != n.todaySuccChapter) {
                this.todaySuccChapter = n.todaySuccChapter;
            } else {
                this.todaySuccChapter = this.todaySuccChapter;
            }
            if (null != n.skinData) {
                this.skinData = n.skinData;
            } else {
                this.skinData = this.skinData;
            }
            if (null != n.todayGameCount) {
                this.todayGameCount = n.todayGameCount;
            } else {
                this.todayGameCount = this.todayGameCount;
            }
            if (null != n.InviteCount) {
                this.InviteCount = n.InviteCount;
            } else {
                this.InviteCount = this.InviteCount;
            }
            if (null != n.InviteReward) {
                this.InviteReward = n.InviteReward;
            } else {
                this.InviteReward = this.InviteReward;
            }
            if (null != n.desktopExist) {
                this.desktopExist = n.desktopExist;
            } else {
                this.desktopExist = this.desktopExist;
            }
            if (null != n.reportTodayChapter) {
                this.reportTodayChapter = n.reportTodayChapter;
            } else {
                this.reportTodayChapter = this.reportTodayChapter;
            }
            if (null != n.reportWorldChapter) {
                this.reportWorldChapter = n.reportWorldChapter;
            } else {
                this.reportWorldChapter = this.reportWorldChapter;
            }
            if (null != n.curCollectSkin) {
                this.curCollectSkin = n.curCollectSkin;
            } else {
                this.curCollectSkin = this.curCollectSkin;
            }
            if (null != n.tipSkinUnlckCache) {
                this.tipSkinUnlckCache = n.tipSkinUnlckCache;
            } else {
                this.tipSkinUnlckCache = this.tipSkinUnlckCache;
            }
            if (null != n.weekSuccChapter) {
                this.weekSuccChapter = n.weekSuccChapter;
            } else {
                this.weekSuccChapter = this.weekSuccChapter;
            }
            if (null != n.todayEndlessGameCount) {
                this.todayEndlessGameCount = n.todayEndlessGameCount;
            } else {
                this.todayEndlessGameCount = this.todayEndlessGameCount;
            }
            if (null != n.endlessScore) {
                this.endlessScore = n.endlessScore;
            } else {
                this.endlessScore = this.endlessScore;
            }
            if (null != n.showEndlessUnlockEff) {
                this.showEndlessUnlockEff = n.showEndlessUnlockEff;
            } else {
                this.showEndlessUnlockEff = this.showEndlessUnlockEff;
            }
            if (null != n.guide) {
                this.guide = n.guide;
            } else {
                this.guide = this.guide;
            }
            if (null != n.mineLevel) {
                this.mineLevel = n.mineLevel;
            } else {
                this.mineLevel = this.mineLevel;
            }
            if (null != n.tetrisScore) {
                this.tetrisScore = n.tetrisScore;
            } else {
                this.tetrisScore = this.tetrisScore;
            }
            if (null != n.limitLevel) {
                this.limitLevel = n.limitLevel;
            } else {
                this.limitLevel = this.limitLevel;
            }
            if (null != n.todayLimitGameCount) {
                this.todayLimitGameCount = n.todayLimitGameCount;
            } else {
                this.todayLimitGameCount = this.todayLimitGameCount;
            }
            if (null != n.kingLevel) {
                this.kingLevel = n.kingLevel;
            } else {
                this.kingLevel = this.kingLevel;
            }
        }
        if (0 == $configManager.default.Instance.newbie) {
            this.guide = $typeManager.GameGuide.End;
        }
        var l = cc.sys.localStorage.getItem("g121_loadSceneRecode");
        if (null != l) {
            this._loadSceneRecode = l;
        }
        $sDKUtils.SDKUtils.log("User Storage", n);
    };
    e.prototype.saveLoadSceneRecode = function() {
        this._loadSceneRecode = !0;
        cc.sys.localStorage.setItem("g121_loadSceneRecode", this._loadSceneRecode);
    };
    Object.defineProperty(e.prototype, "registerTime", {
        get: function() {
            return this._registerTime;
        },
        set: function(e) {
            this._registerTime = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "LastOnlineTime", {
        get: function() {
            return this.lastOnlineTime;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "LastLoginDayTime", {
        get: function() {
            return this._lastLoginDayTime;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "lastExitGameTime", {
        get: function() {
            return this._lastExitGameTime;
        },
        set: function(e) {
            this._lastExitGameTime = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "ReportedGameStay", {
        get: function() {
            return this.reportedGameStay;
        },
        set: function(e) {
            this.reportedGameStay = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "loadSceneRecode", {
        get: function() {
            return this._loadSceneRecode;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "gold", {
        get: function() {
            return this._gold;
        },
        set: function(e) {
            this._gold = e;
            cc.systemEvent.emit($typeManager.ReportEventType.refresh_gold);
        },
        enumerable: !1,
        configurable: !0
    });
    e.prototype.passLv = function() {
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.None) {
            this.level++;
            if (this.level > $linkGameManager.default.Instance.config.floor_divide) {
                this.level = 1;
                this.chapter++;
                ++this.todaySuccChapter;
                ++this.weekSuccChapter;
                if (this.todaySuccChapter >= $linkGameManager.default.Instance.config.floor_challage_count) {
                    this.todayChapterFinish = !0;
                }
            }
            setTimeout(function() {
                console.warn("【上报排行榜】");
                $rankManager.RankManager.Instance.reportToday();
                $rankManager.RankManager.Instance.reportWorld();
            }, 0);
        }
    };
    e.prototype.passMineLevel = function() {
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Mine) {
            this.mineLevel++;
        }
    };
    e.prototype.updateTetrisScore = function() {
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Tetris) {
            var e = $tetrisManager.default.Instance.TetrisScore;
            $gameDataManager.default.Instance.tetrisNewBestScore = this.tetrisScore < e;
            if (this.tetrisScore < e) {
                this.tetrisScore = e;
            }
        }
    };
    e.prototype.passKingLevel = function() {
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.King) {
            this.kingLevel++;
        }
    };
    e.prototype.passLimitLevel = function() {
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Limit) {
            this.limitLevel++;
            setTimeout(function() {
                $rankManager.RankManager.Instance.reportLimitLevel();
            }, 0);
        }
    };
    Object.defineProperty(e.prototype, "chapter", {
        get: function() {
            return this._chapter;
        },
        set: function(e) {
            this._chapter = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "level", {
        get: function() {
            return this._level;
        },
        set: function(e) {
            this._level = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "todaySuccChapter", {
        get: function() {
            return this._todaySuccChapter;
        },
        set: function(e) {
            this._todaySuccChapter = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "weekSuccChapter", {
        get: function() {
            return this._weekSuccChapter;
        },
        set: function(e) {
            this._weekSuccChapter = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "todayChapterFinish", {
        get: function() {
            return this._todayChapterFinish;
        },
        set: function(e) {
            this._todayChapterFinish = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "todayGameCount", {
        get: function() {
            return this._todayGameCount;
        },
        set: function(e) {
            this._todayGameCount = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "prop", {
        get: function() {
            return this._prop;
        },
        set: function(e) {
            this._prop = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "sceneSkin", {
        get: function() {
            return this._sceneSkin;
        },
        set: function(e) {
            this._sceneSkin = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "skinData", {
        get: function() {
            return this._skinData;
        },
        set: function(e) {
            this._skinData = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "curCollectSkin", {
        get: function() {
            return this._curCollectSkin;
        },
        set: function(e) {
            this._curCollectSkin = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "InviteCount", {
        get: function() {
            return this.invite_count;
        },
        set: function(e) {
            this.invite_count = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "InviteReward", {
        get: function() {
            return this.invite_reward;
        },
        set: function(e) {
            this.invite_reward = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "todayEndlessGameCount", {
        get: function() {
            return this._todayEndlessGameCount;
        },
        set: function(e) {
            this._todayEndlessGameCount = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "endlessScore", {
        get: function() {
            return this._endlessScore;
        },
        set: function(e) {
            this._endlessScore = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "guide", {
        get: function() {
            return this._guide;
        },
        set: function(e) {
            this._guide = e;
        },
        enumerable: !1,
        configurable: !0
    });
    e._instance = null;
    return e;
})();
exports.default = p;