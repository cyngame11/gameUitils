exports.MonitorType = exports.MonitorManager = void 0;
var o;
var i = (function () {
    function e() {
        this.events = {};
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
    e.prototype.addEventListener = function (e, t, n) {
        var a = this.events[e];
        if (a) {
            //
        } else {
            a = {
                funcArr: []
            };
            this.events[e] = a;
        }
        for (var o = 0; o < a.funcArr.length; o++) {
            var i = a.funcArr[o];
            if (i.func === t && i.thisObject === n) {
                return;
            }
        }
        var r = {
            func: t,
            thisObject: n
        };
        a.funcArr.push(r);
    };
    e.prototype.dispatchEvent = function (e) {
        var t = [];
        for (var n = 1; n < arguments.length; n++) {
            t[n - 1] = arguments[n];
        }
        var o = this.events[e];
        if (o) {
            o.funcArr.forEach(function (e) {
                var n = e.func;
                var o = e.thisObject;
                n.call.apply(n, __spreadArrays([o], t));
            });
        }
    };
    e.prototype.removeEventListener = function (e, t, n) {
        var a = this.events[e];
        if (a) {
            var o = -1;
            for (var i = 0; i < a.funcArr.length; i++) {
                var r = a.funcArr[i];
                if (r.func === t && r.thisObject === n) {
                    o = i;
                }
            }
            if (o > -1) {
                a.funcArr.splice(o, 1);
            }
        }
    };
    e.prototype.getEvents = function () {
        return this.events;
    };
    e._instance = null;
    return e;
})();
exports.MonitorManager = i;
(o = exports.MonitorType || (exports.MonitorType = {}))[(o.None = 0)] = "None";
o[(o.SecondsEvent = 1)] = "SecondsEvent";
o[(o.UpdateUserInfo = 2)] = "UpdateUserInfo";
o[(o.UpdateGold = 3)] = "UpdateGold";
o[(o.UpdateChapterLevel = 4)] = "UpdateChapterLevel";
o[(o.UpdatePropCount = 5)] = "UpdatePropCount";
o[(o.UpdateSceneBg = 6)] = "UpdateSceneBg";
o[(o.CheckSceneSkinCur = 7)] = "CheckSceneSkinCur";
o[(o.RefreshCurSelect = 8)] = "RefreshCurSelect";
o[(o.RedDot_Invite = 9)] = "RedDot_Invite";
