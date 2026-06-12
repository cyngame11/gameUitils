var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var r = cc._decorator.ccclass;
var s = (function () {
    var e;

    function t() {
        this._screenInfo = null;
        this.touchIdCache = {};
        this.cleanStorageTime = 0;
        this.curPowerTime = 0;
        this._safeAreatop = 0;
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
    Object.defineProperty(t.prototype, "screenInfo", {
        get: function () {
            if (this._screenInfo) {
                //
            } else {
                this._screenInfo = {
                    width: cc.view.getVisibleSize().width,
                    height: cc.view.getVisibleSize().height
                };
            }
            return this._screenInfo;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(t.prototype, "safeAreatop", {
        get: function () {
            return this._safeAreatop;
        },
        set: function (e) {
            this._safeAreatop = e;
        },
        enumerable: !1,
        configurable: !0
    });
    t.prototype.init = function () {
        this.setDesignResolutionSize();
        if ($gameConst.plt && $gameConst.plt.getSystemInfo) {
            $gameConst.plt.getSystemInfo({
                success: function (t) {
                    console.log("getSystemInfo", t);
                    e.Instance.safeAreatop = t.safeArea.top;
                },
                fail: function () {
                    console.log("getSystemInfo 调用失败");
                }
            });
        } else {
            e.Instance.safeAreatop = 0;
        }
        console.log("safeAreatop:", e.Instance.safeAreatop);
    };
    t.prototype.setDesignResolutionSize = function () {
        cc.view.setDesignResolutionSize(750, 1624, cc.ResolutionPolicy.SHOW_ALL);
        var t = cc.director.getScene();
        if (t) {
            var n = t.getChildByName("Canvas");
            if (n) {
                n.height = e.Instance.screenInfo.height;
            }
        }
    };
    t.prototype.getCanvas = function () {
        return cc.director.getScene().getChildByName("Canvas");
    };
    t.prototype.canTouch = function (e) {
        if (!e) {
            return !1;
        }
        var t = e.getID();
        $sDKUtils.SDKUtils.log("[触屏ID]", t);
        return null != this.touchIdCache[0] && -1 != this.touchIdCache[0] && this.touchIdCache[0] != t
            ? ($sDKUtils.SDKUtils.warn("多指触屏了", " 当前触屏id:", t, " 上一个触屏id:", this.touchIdCache[0]), !1)
            : ((this.touchIdCache[0] = t), $sDKUtils.SDKUtils.log("[触屏ID]", t, " 允许触屏"), !0);
    };
    t.prototype.resetTouch = function () {
        this.touchIdCache[0] = -1;
        $sDKUtils.SDKUtils.log("[重置触屏ID]", " -1");
    };
    t._instance = null;
    return (e = __decorate([r], t));
})();
exports.default = s;
