exports.RankManager = exports.RankCategory = exports.key_format = void 0;
var $gameConst = require("./GameConst");
var i;
var r;
var s;
var $gameStorageManager = require("./GameStorageManager");
(s = i = exports.key_format || (exports.key_format = {})).chn = "chn";
s.game_code = "game_code";
s.today = "today";
s.yesterday = "yesterday";
s.this_week = "this_week";
s.last_week = "last_week";
s.recent_days = "recent_days";
(function (e) {
    e.World = "World";
    e.Today = "Today";
    e.Endless = "Endless";
    e.Limit = "limit";
})((r = exports.RankCategory || (exports.RankCategory = {})));
var c = (function () {
    function e() {
        this.rank_size = 25;
        this.my_endless_data = null;
        this.endless_all_data = {};
        this.endless_data = null;
        this.my_limit_data = null;
        this.limit_all_data = {};
        this.limit_data = null;
    }
    Object.defineProperty(e, "Instance", {
        get: function () {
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
    e.prototype.init = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e = this;
            return __generator(this, function () {
                setTimeout(function () {
                    e.reportToday();
                    e.reportWorld();
                    e.reportEndlessScore();
                    e.reportLimitLevel();
                }, 0.5);
                return [2];
            });
        });
    };
    e.prototype.reportBigNumScore = function (e, t, n) {
        if (void 0 === t) {
            t = null;
        }
        if (void 0 === n) {
            n = null;
        }
        var a = e.category;
        var o = e.key_formats;
        var r = e.score_str;
        var s = "{" + i.chn + "}|{" + o + "}";
        if (cc.sys.isBrowser) {
            if (t) {
                t();
            }
        } else {
            console.log("排行榜上报", a);
            LWGSDK.request({
                method: "POST",
                url: "/api/bignum_rank/report_score",
                data: {
                    category: a,
                    key_format: s,
                    score_str: r
                },
                crypto: !0,
                success: function (e) {
                    console.log("上报成功");
                    if (t) {
                        t(e);
                    }
                },
                fail: function (e) {
                    console.log("上报失败", e);
                    if (n) {
                        n(e);
                    }
                }
            });
        }
    };
    e.prototype.getBigNumRankList = function (e, t, n) {
        if (void 0 === t) {
            t = null;
        }
        if (void 0 === n) {
            n = null;
        }
        var a = e.category;
        var o = e.key_formats;
        var r;
        if (e.page) {
            r = e.page;
        } else {
            r = 1;
        }
        var s;
        if (e.page_size) {
            s = e.page_size;
        } else {
            s = this.rank_size;
        }
        var l = "{" + i.chn + "}|{" + o + "}";
        LWGSDK.request({
            method: "POST",
            url: "/api/bignum_rank/get_ranks",
            data: {
                category: a,
                key_format: l,
                page: r,
                page_size: s
            },
            crypto: !0,
            success: function (e) {
                var n;
                n = e.items;
                console.log("获取排行榜成功", n);
                if (t) {
                    t(n);
                }
            },
            fail: function () {
                console.log("获取排行榜失败");
                if (n) {
                    n(null);
                }
            }
        });
    };
    e.prototype.sortRankData = function (e) {
        var t = e.length;
        for (var n = 0; n < t - 1; n++) {
            for (var a = 0; a < t - n - 1; a++) {
                if (e[a].rank > e[a + 1].rank) {
                    var o = e[a];
                    e[a] = e[a + 1];
                    e[a + 1] = o;
                }
            }
        }
        return e;
    };
    e.prototype.reportWorld = function () {
        if ($gameConst.NoNetWork) {
            return;
        }
        var e = $gameStorageManager.default.Instance.weekSuccChapter;
        this.reportBigNumScore({
            category: r.World,
            key_formats: i.this_week,
            score_str: e.toString()
        });
    };
    e.prototype.reportToday = function () {
        if ($gameConst.NoNetWork) {
            return;
        }
        var e = $gameStorageManager.default.Instance.todaySuccChapter;
        this.reportBigNumScore({
            category: r.Today,
            key_formats: i.today,
            score_str: e.toString()
        });
    };
    e.prototype.reportEndlessScore = function () {
        if ($gameConst.NoNetWork) {
            return;
        }
        var e = $gameStorageManager.default.Instance.endlessScore;
        this.reportBigNumScore({
            category: r.Endless,
            key_formats: i.today,
            score_str: e.toString()
        });
    };
    e.prototype.reportLimitLevel = function () {
        if ($gameConst.NoNetWork) {
            return;
        }
        var e = $gameStorageManager.default.Instance.limitLevel;
        this.reportBigNumScore({
            category: r.Limit,
            key_formats: i.today,
            score_str: e.toString()
        });
    };
    return e;
})();
exports.RankManager = c;
