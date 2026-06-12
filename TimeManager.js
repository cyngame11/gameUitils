var $sDKUtils = require("./SDKUtils");
var $gameStorageManager = require("./GameStorageManager");
var $globalManager = require("./GlobalManager");
var $monitorManager = require("./MonitorManager");
var u = cc._decorator;
var f = u.ccclass;
var h =
    (u.property,
    (function () {
        var e;

        function t() {
            this._lastOnlineTime = 0;
            this._lastLoginDayTime = 0;
            this._weekDay = -1;
            this.registerDayTimes = 1;
            this.intervalId = null;
        }
        e = t;
        Object.defineProperty(t, "Instance", {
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
        Object.defineProperty(t.prototype, "LastOnlineTime", {
            get: function () {
                return this._lastOnlineTime;
            },
            set: function (e) {
                this._lastOnlineTime = e;
            },
            enumerable: !1,
            configurable: !0
        });
        Object.defineProperty(t.prototype, "LastLoginDayTime", {
            get: function () {
                return this._lastLoginDayTime;
            },
            set: function (e) {
                this._lastLoginDayTime = e;
            },
            enumerable: !1,
            configurable: !0
        });
        Object.defineProperty(t.prototype, "weekday", {
            get: function () {
                return this._weekDay;
            },
            enumerable: !1,
            configurable: !0
        });
        t.prototype.init = function () {
            return __awaiter(this, void 0, void 0, function () {
                var e;
                return __generator(this, function () {
                    this.LastOnlineTime = $gameStorageManager.default.Instance.LastOnlineTime;
                    this.LastLoginDayTime = $gameStorageManager.default.Instance.LastLoginDayTime;
                    this._weekDay = this.getWeekDay();
                    e = new Date(1e3 * $sDKUtils.SDKUtils.OnlineTime).setHours(0, 0, 0, 0) / 1e3;
                    console.log("---------", e, "  ", this.LastLoginDayTime, " st:", e - this.LastLoginDayTime);
                    console.log("星期:", this.getWeekDay());
                    if (e > this.LastLoginDayTime) {
                        console.log("----------新一天登录");
                        this.LastLoginDayTime = e;
                        $gameStorageManager.default.Instance.todayChapterFinish = !1;
                        $gameStorageManager.default.Instance.DouYinReward = !1;
                        $gameStorageManager.default.Instance.level = 1;
                        $gameStorageManager.default.Instance.todaySuccChapter = 0;
                        $gameStorageManager.default.Instance.todayGameCount = 0;
                        $gameStorageManager.default.Instance.reportTodayChapter = 0;
                        if (1 == this.getWeekDay()) {
                            $gameStorageManager.default.Instance.weekSuccChapter = 0;
                        }
                        $gameStorageManager.default.Instance.todayEndlessGameCount = 0;
                        $gameStorageManager.default.Instance.endlessScore = 0;
                        $gameStorageManager.default.Instance.todayLimitGameCount = 0;
                    }
                    this.startGameTime();
                    this.checkReturnGameDayTimes(e);
                    return [2];
                });
            });
        };
        t.prototype.checkReturnGameDayTimes = function (e) {
            if (0 == $gameStorageManager.default.Instance.registerTime) {
                $gameStorageManager.default.Instance.registerTime = e;
            } else {
                var t = Math.abs(e - $gameStorageManager.default.Instance.registerTime);
                var n = Math.floor(t / 86400);
                this.registerDayTimes += n;
            }
        };
        t.prototype.getWeekDay = function () {
            var e = new Date(1e3 * $sDKUtils.SDKUtils.OnlineTime).getDay();
            console.log("星期", e);
            return e;
        };
        t.prototype.startGameTime = function () {
            var e = this;
            this.intervalId = window.setInterval(function () {
                if ($globalManager.default.enterBackstage) {
                    //
                } else {
                    $gameStorageManager.default.Instance.lastExitGameTime = new Date().getTime() / 1e3;
                    if (
                        new Date(1e3 * $sDKUtils.SDKUtils.OnlineTime).setHours(0, 0, 0, 0) / 1e3 ==
                        e.LastLoginDayTime + 86400
                    ) {
                        $gameStorageManager.default.Instance.todayChapterFinish = !1;
                        $gameStorageManager.default.Instance.level = 1;
                        $monitorManager.MonitorManager.Instance.dispatchEvent(
                            $monitorManager.MonitorType.UpdateChapterLevel
                        );
                        $gameStorageManager.default.Instance.todaySuccChapter = 0;
                        $gameStorageManager.default.Instance.todayGameCount = 0;
                        $gameStorageManager.default.Instance.reportTodayChapter = 0;
                        if (1 == e.getWeekDay()) {
                            $gameStorageManager.default.Instance.weekSuccChapter = 0;
                        }
                        $gameStorageManager.default.Instance.todayEndlessGameCount = 0;
                        $gameStorageManager.default.Instance.endlessScore = 0;
                        $gameStorageManager.default.Instance.todayLimitGameCount = 0;
                    }
                    $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.SecondsEvent);
                }
            }, 1e3);
        };
        t._instance = null;
        return (e = __decorate([f], t));
    })());
exports.default = h;
