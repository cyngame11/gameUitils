exports.SDKUtils = void 0;
var $configManager = require("./ConfigManager");
var $gameStorageManager = require("./GameStorageManager");
var $soundManager = require("./SoundManager");
var $uIRoot = require("./UIRoot");
var $gameConst = require("./GameConst");
var u = (function() {
    function e() {}
    e.reportLoadingTimeEnd = function() {
        console.log("----->>> record_loading_time_end");
        var e = $gameStorageManager.default.Instance.loadSceneRecode;
        // try {
        //     LWGSDK.recordLoadingTimeEnd({
        //         isFirstLoad: !e,
        //         result: 0,
        //         success: function (e) {
        //             console.log(
        //                 "***第一次进入？" + !$gameStorageManager.default.Instance.loadSceneRecode + ",消耗时间",
        //                 e
        //             );
        //         },
        //         fail: function (e) {
        //             console.log(
        //                 "***第一次进入？" + !$gameStorageManager.default.Instance.loadSceneRecode + ",耗时异常",
        //                 e
        //             );
        //         }
        //     });
        // } catch (e) {
        //     console.log("统计加载时间报错", e);
        // }
        $gameStorageManager.default.Instance.saveLoadSceneRecode();
    };
    e.reportEnterStage = function(e) {
        var t = this;
        if ($gameConst.NoNetWork) {
            //
        } else {
            LWGSDK.reportEnterStage({
                stage: e,
                success: function() {
                    t._stageCostTime = Math.floor(new Date().getTime() / 1e3);
                },
                fail: function(e) {
                    console.log("进入关卡上报异常", e);
                }
            });
        }
    };
    e.reportEndStage = function(e, t, n) {
        if (void 0 === n) {
            n = 0;
        }
        if (!(this._stageCostTime <= 0)) {
            var a = Math.floor(new Date().getTime() / 1e3) - this._stageCostTime;
            if ($gameConst.NoNetWork) {
                //
            } else {
                LWGSDK.reportEndStage({
                    stage: e,
                    status: t,
                    continueTimes: 0,
                    operateTimes: n,
                    costTime: a,
                    success: function(e) {
                        console.log("结束关卡事件上报", e);
                    },
                    fail: function(e) {
                        console.log("结束关卡事件上报异常", e);
                    }
                });
            }
        }
    };
    e.reportUserGuide = function(t) {
        if ($gameConst.NoNetWork) {
            e.log("====report user guide", t);
        } else {
            LWGSDK.reportUserGuide({
                guide_id: t,
                success: function() {},
                fail: function() {}
            });
        }
    };
    e.SetAideoAutomaticTimes = function() {
        e.video_automatic_times = $configManager.default.Instance.VideoAutomaticTimes;
        e.isReShow = !1;
        e.log("重新拉起视频次数：", e.video_automatic_times);
    };
    e.ResetVideoAutomaticController = function() {
        e.video_automatic_times = 0;
        e.isReShow = !1;
    };
    e.doShareOrVideo = function(t, n, a, o, i) {
        if ($gameConst.NoNetWork) {
            // if (n) {
            //     n();
            // }
            console.log("sns====================DEFAULTAD");

            if (typeof SdkTool !== 'undefined' && SdkTool && SdkTool.showKSAdPool) {
                try {
                    // 调用接口并传入参数
                    SdkTool.showKSAdPool("DEFAULTAD",(res)=>{
                        console.log(res.success)
                        console.log(res.msg)
                        console.log(res.code)
                        if(res.code == 60210){
                            n && n();
                            console.log("视频广告播放完成  开始下发奖励");
                        }else{
                            
                            console.log("视频广告播放失败======");
                        }
                    });
                } catch (error) {
                    // 捕获接口调用时的异常（如参数错误等）
                    console.error("调用KS广告池接口失败：", error);
                }
                return;
            }else if(typeof SdkTool !== 'undefined' && SdkTool && SdkTool.showAd){
                    SdkTool.showAd({
                        "adid": 50,
                        "adCallback": (msg) => {
                            if (msg) {
                                console.log("视频广告，当前广告状态为====>", msg);
                                if (msg == 60210) {
                                     n && n();
                                    console.log("视频广告播放完成  开始下发奖励");
                                } else if(msg == 60010) {
                                    window["qg"] && window["qg"].showToast({
                                        title: '视频广告加载失败',
                                        icon: 'none',
                                        duration: 1000
                                    })
                                }
                            }
                        }
                    })
                } else {
                // 接口不存在的降级处理
                n && n();
                console.warn("KS广告池接口未加载完成或不存在");
            }
            
            // SdkTool.showAd({
            //     "adid": 50,
            //     "adCallback": (msg) => {
            //         if (msg) {
            //             if(msg == 60000)
            //             {
            //                 if (o) {
            //                     o();
            //                 }
            //                 return;
            //             }
            //             console.log("视频广告，当前广告状态为====>", msg);
            //             if (msg == 60210) {
            //                 if (n) {
            //                     n();
            //                 }
            //             } else {
            //                 if (a) {
            //                     a();
            //                 }
            //             }
            //         }
            //     }
            // })
            return;
            // return void(n && n());
        }
        this.SetAideoAutomaticTimes();
        this.shareOrVideo(t, n, a, o, i);
    };
    e.shareOrVideo = function(t, n, a, o, r) {
        var c = this;
        if (e.currentLoc != t) {
            e.currentLoc = t;
            e.videoFaultCount = 0;
        }
        e.log("-------video loc:", t);
        console.log("video_automatic_times", e.video_automatic_times);
        cc.game.pause();
        LWGSDK.showShareOrAdByLoc({
            loc: t,
            defaultChoice: 1,
            extra: {},
            preCallback: function() {
                console.log("广告播放前回调");
                if (o) {
                    o();
                }
            },
            success: function(t) {
                cc.game.resume();
                e.ResetVideoAutomaticController();
                if (n) {
                    n();
                }
                $uIRoot.default.Instance.showToast(t.tips);
                $soundManager.default.Instance.pauseBGM();
                $soundManager.default.Instance.resumeBGM();
            },
            fail: function(o) {
                console.log("分享/视频异常", o);
                cc.game.resume();
                var u = $configManager.default.Instance.CloseVideoAutomaticControlLoc;
                if (null != u && u.length > 0) {
                    for (var f = 0; f < u.length; f++) {
                        if (null != u[f] && u[f] == t) {
                            c.isReShow = !0;
                            break;
                        }
                    }
                }
                if (c.video_automatic_times > 0 && c.isReShow && !$configManager.default.Instance.Report_Err) {
                    c.video_automatic_times -= 1;
                    setTimeout(function() {
                        c.shareOrVideo(t, n, a);
                    }, 10);
                } else {
                    null != o.extra &&
                        ((1004 != o.extra.errCode && 120002 != o.extra.errCode && 1003 != o.extra.errCode) ||
                            (++e.videoFaultCount,
                                e.videoFaultCount >= $configManager.default.Instance.VideoAutomaticTimes &&
                                ((e.videoFaultCount = 0), r && r())));
                    $uIRoot.default.Instance.showToast(o.tips);
                    e.ResetVideoAutomaticController();
                    $soundManager.default.Instance.pauseBGM();
                    $soundManager.default.Instance.resumeBGM();
                    a && a();
                }
            }
        });
    };
    e.showShareMenu = function(e, t, n, a) {
        if (void 0 === a) {
            a = "";
        }
        if ($gameConst.NoNetWork) {
            if (t) {
                t();
            }
        } else {
            LWGSDK.showShareMenu({
                loc: e,
                channel: a,
                extra: {},
                callback: function(e) {
                    console.log("res:", e);
                    if (e && null != e.share_status && 0 != e.share_status) {
                        if (t) {
                            t();
                        }
                    } else {
                        if (n) {
                            n();
                        }
                    }
                }
            });
        }
    };
    e.getInviteRecords = function(e) {
        if ($gameConst.NoNetWork) {
            if (e) {
                e({
                    items: [1, 1, 1]
                });
            }
        } else {
            LWGSDK.getInviteRecords({
                page: 1,
                page_size: 50,
                success: function(t) {
                    console.log("获取被邀请记录", t);
                    if (t && t.items) {
                        e(t);
                    }
                },
                fail: function(e) {
                    console.log("获取被邀请记录异常", e);
                }
            });
        }
    };
    e.getRandom = function(e, t) {
        return Math.random() * (t - e) + e;
    };
    e.getRandomInt = function(e, t) {
        e = Math.ceil(e);
        t = Math.floor(t);
        return Math.floor(Math.random() * (t - e)) + e;
    };
    e.getRecing = function() {
        return e._recing;
    };
    e.startRec = function() {
        console.log("················startRec··················");
        if (!$gameConst.NoNetWork && !cc.sys.isBrowser && !e._recing) {
            e._recing = !0;
            console.log("---开始录屏");
            try {
                LWGSDK.startGameRecorder({
                    duration: 300,
                    timeRange: [20, 0],
                    success: function(e) {
                        console.log("完成录屏", e);
                    },
                    fail: function(e) {
                        console.log("录屏异常", e);
                    }
                });
            } catch (e) {
                console.log(e);
            }
            e._share_time = new Date().getTime();
        }
    };
    e.endRec = function() {
        console.log("················endRec··················", e._recing);
        if (!$gameConst.NoNetWork && !cc.sys.isBrowser && e._recing) {
            e._recing = !1;
            LWGSDK.stopGameRecorder();
            var t = new Date().getTime();
            console.log("录屏时间====", t - e._share_time);
            e._dur_share_time = t - e._share_time;
            if (t - e._share_time >= 3e3 && 0 == this.show_share_once) {
                e._canShare = !0;
            } else {
                e._canShare = !1;
            }
            console.log("canShare:", e.CanShare);
        }
    };
    e.shareRecVideo = function(t, n, a) {
        if ($gameConst.NoNetWork || cc.sys.isBrowser) {
            if (n) {
                n();
            }
        } else {
            if (0 != $configManager.default.Instance.Report_Err) {
                LWGSDK.showShareMenu({
                    loc: t,
                    channel: "video",
                    callback: function(t) {
                        console.log("分享录屏回调参数", t);
                        if (1 == t.share_status || 1 == t.fake_callback_status) {
                            n();
                            console.log("录屏分享成功", t);
                            $uIRoot.default.Instance.showToast(t.tips);
                        } else {
                            if (!t.tips) {
                                return void(e._dur_share_time < 3e3 ?
                                    ($uIRoot.default.Instance.showToast("分享失败,录屏时长小于3s"),
                                        console.log("分享失败,录屏时长小于3s")) :
                                    ($uIRoot.default.Instance.showToast("分享失败，请重试"),
                                        console.log("分享失败，请重试")));
                            }
                            $uIRoot.default.Instance.showToast(t.tips);
                            console.log("分享失败====", t.tips);
                            if (a) {
                                a();
                            }
                        }
                    }
                });
            }
        }
    };
    Object.defineProperty(e, "CanShare", {
        get: function() {
            return e._canShare;
        },
        enumerable: !1,
        configurable: !0
    });
    e.getRequest = function(e, t, n, a) {
        if (void 0 === n) {
            n = "POST";
        }
        if (void 0 === a) {
            a = !0;
        }
        return new Promise(function(o) {
            LWGSDK.request({
                method: n,
                url: e,
                data: t || {},
                crypto: a,
                success: function(e) {
                    o(e);
                },
                fail: function(e) {
                    console.log("失败回调", e);
                    o(null);
                }
            });
        });
    };
    e.timerFormat = function(e) {
        if (void 0 === e) {
            e = 0;
        }
        var t = Math.floor(e / 60);
        var n = Math.floor(e % 60);
        if (0 == t) {
            if (n < 10) {
                return "00:0" + n;
            } else {
                return "00:" + n;
            }
        } else {
            if (t < 10) {
                if (n < 10) {
                    return "0" + t + ":0" + n;
                } else {
                    return "0" + t + ":" + n;
                }
            } else {
                if (n < 10) {
                    return t + ":0" + n;
                } else {
                    return t + ":" + n;
                }
            }
        }
    };
    e.formatTime4 = function(e) {
        var t = Math.floor(e / 3600);
        var n;
        if (t < 10) {
            n = "0" + t;
        } else {
            n = "" + t;
        }
        var a = ":";
        if (0 == t) {
            n = "";
            a = "";
        }
        var o = Math.floor((e - 3600 * t) / 60);
        var i;
        if (o < 10) {
            i = "0" + o;
        } else {
            i = "" + o;
        }
        var r = Math.floor(e - 3600 * t - 60 * o);
        return n + a + i + ":" + (r < 10 ? "0" + r : "" + r);
    };
    e.formatTimeC = function(e) {
        var t = Math.floor(e / 3600);
        e %= 3600;
        var n = Math.floor(e / 60);
        var a = e % 60;
        var o;
        if (n < 10) {
            o = "0" + n;
        } else {
            o = "" + n;
        }
        var i;
        if (a < 10) {
            i = "0" + a;
        } else {
            i = "" + a;
        }
        if (t > 0) {
            return t + "时" + o + "分" + i + "秒";
        } else {
            if (n > 0) {
                return o + "分" + i + "秒";
            } else {
                return i + "秒";
            }
        }
    };
    Object.defineProperty(e, "OnlineTime", {
        get: function() {
            if (0 == e._onlineTime) {
                e._onlineTime = new Date().getTime() / 1e3;
            }
            return this._onlineTime;
        },
        enumerable: !1,
        configurable: !0
    });
    e.getServeTime = function() {
        return __awaiter(this, void 0, void 0, function() {
            var e = this;
            return __generator(this, function() {
                console.log("-----获取服务器时间");
                return $gameConst.NoNetWork ? [2, new Date().getTime() / 1e3] : [
                    2,
                    new Promise(function(t) {
                        LWGSDK.getServeTime({
                            success: function(n) {
                                console.log("获取服务器时间", n);
                                e._onlineTime = n;
                                t(!0);
                            },
                            fail: function(n) {
                                console.log("获取服务器时间失败", n);
                                e._onlineTime = new Date().getTime() / 1e3;
                                t(!1);
                            }
                        });
                    })
                ];
            });
        });
    };
    e.getTimeByServe = function() {
        console.log("-----获取服务器时间");
        return $gameConst.NoNetWork ?
            new Date() :
            new Promise(function(e) {
                LWGSDK.getServeTime({
                    success: function(t) {
                        console.log("获取服务器时间", t);
                        e(new Date(1e3 * t));
                    },
                    fail: function(t) {
                        console.log("获取服务器时间失败", t);
                        e(new Date());
                    }
                });
            });
    };
    e.getLoacalTime = function() {
        return new Date().getTime() / 1e3;
    };
    e.vibrateShort = function() {
        return;
        if ($gameConst.plt && $gameStorageManager.default.Instance.vibrate) {
            wx.vibrateShort();
        }
    };
    e.vibrateLong = function() {
        return;
        if ($gameConst.plt && $gameStorageManager.default.Instance.vibrate) {
            wx.vibrateLong();
        }
    };
    e.log = function() {
        var t = [];
        for (var n = 0; n < arguments.length; n++) {
            t[n] = arguments[n];
        }
        if (e.webConsole && ($gameConst.ShowConsole || $gameConst.NoNetWork)) {
            console.log.apply(console, t);
        }
    };
    e.error = function() {
        var e = [];
        for (var t = 0; t < arguments.length; t++) {
            e[t] = arguments[t];
        }
        if ($gameConst.ShowConsole || $gameConst.NoNetWork) {
            console.error.apply(console, e);
        }
    };
    e.warn = function() {
        var t = [];
        for (var n = 0; n < arguments.length; n++) {
            t[n] = arguments[n];
        }
        if (e.webConsole && ($gameConst.ShowConsole || $gameConst.NoNetWork)) {
            console.warn.apply(console, t);
        }
    };
    e.recordTimeCostStart = function(e) {
        try {
            LWGSDK.recordTimeCostStart(e);
        } catch (e) {}
    };
    e.recordTimeCostEnd = function(e, t) {
        if (void 0 === t) {
            t = 0;
        }
        try {
            LWGSDK.recordTimeCostEnd({
                action: e,
                result: 0,
                success: function() {},
                fail: function() {}
            });
        } catch (e) {}
    };
    e.getTTUserInfo = function(t, n) {
        if (!e.checkPlatform()) {
            if (n) {
                n();
            }
            return void console.warn("平台校验不通过");
        }
        if ($configManager.default.Instance.nick_name && $configManager.default.Instance.avatar_url) {
            if (t) {
                t();
            }
        } else {
            LWGSDK.getTTUserInfo({
                success: function(e) {
                    console.log("tt获取授权用户信息成功:", e);
                    if (e.nickname) {
                        $configManager.default.Instance.nick_name = e.nickname;
                    }
                    if (e.avatar_url) {
                        $configManager.default.Instance.avatar_url = e.avatar_url;
                    }
                    if (t) {
                        t();
                    }
                },
                fail: function(e) {
                    console.log("tt获取授权用户信息异常:", e);
                    if (n) {
                        n();
                    }
                }
            });
        }
    };
    e.checkPlatform = function(e) {
        var t = ["wx", "qq", "tt", "qg"];
        var n = !1;
        if (e) {
            if (window[e]) {
                n = "wx" !== e || (window.tt, !0);
            }
        } else {
            for (var a = 0; a < t.length; a++) {
                if (window[t[a]]) {
                    n = !0;
                }
            }
        }
        return n;
    };
    e.keepShowScerrn = function() {
        if ($gameConst.plt && $gameConst.plt.setKeepScreenOn) {
            console.log("开启屏幕常亮");
            $gameConst.plt.setKeepScreenOn({
                keepScreenOn: !0,
                fail: function() {
                    setTimeout(function() {
                        $gameConst.plt.setKeepScreenOn({
                            keepScreenOn: !0
                        });
                    }, 500);
                }
            });
        }
    };
    e.reportModuleEnter = function(e, t, n) {
        if (void 0 === t) {
            t = null;
        }
        if (void 0 === n) {
            n = null;
        }
        console.log("reportModule", "---Enter:   ", e);
        if ($gameConst.NoNetWork) {
            if (t) {
                t();
            }
        } else {
            LWGSDK.reportModuleEnter({
                module: e,
                success: function() {
                    if (t) {
                        t();
                    }
                },
                fail: function() {
                    if (n) {
                        n();
                    }
                }
            });
        }
    };
    e.reportModuleAction = function(e, t) {
        console.log("reportModule", "---Action:   ", e + ":" + t);
        if ($gameConst.NoNetWork) {
            //
        } else {
            LWGSDK.reportModuleAction({
                module: e,
                index: t,
                modValue: 1,
                success: function() {},
                fail: function() {}
            });
        }
    };
    e.reportModuleExit = function(e, t, n) {
        if (void 0 === t) {
            t = null;
        }
        if (void 0 === n) {
            n = null;
        }
        console.log("reportModule", "---Exit:   ", e);
        if ($gameConst.NoNetWork) {
            if (t) {
                t();
            }
        } else {
            LWGSDK.reportModuleExit({
                module: e,
                success: function() {
                    if (t) {
                        t();
                    }
                },
                fail: function() {
                    if (n) {
                        n();
                    }
                }
            });
        }
    };
    e._stageCostTime = 0;
    e.video_automatic_times = 0;
    e.isReShow = !1;
    e.currentLoc = "";
    e.videoFaultCount = 0;
    e._share_time = 0;
    e._dur_share_time = 0;
    e._recing = !1;
    e.recShareTime = 0;
    e._canShare = !1;
    e.show_share_once = !1;
    e._onlineTime = 0;
    e.webConsole = !0;
    return e;
})();
exports.SDKUtils = u;