var $bignumber = require("./bignumber");
var i = cc._decorator;
var r = i.ccclass;
var s =
    (i.property,
    (function () {
        var e;

        function t() {
            this.unit = [];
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
        t.prototype.init = function () {
            $bignumber.BigNumber.config({
                DECIMAL_PLACES: 2
            });
        };
        t.prototype.getDivNum = function (e) {
            return Math.pow(1e3, e);
        };
        t.prototype.getMoneyUnit = function (e, t) {
            if (void 0 === t) {
                t = 2;
            }
            var n = new $bignumber.BigNumber(e);
            if (n.toNumber() < 1e3) {
                return "" + e;
            }
            var a = -1;
            var i = -1;
            for (var r = this.unit.length - 1; r >= 0; r--) {
                var s = this.getDivNum(r);
                var l = new $bignumber.BigNumber(s);
                if ((i = n.div(l).toNumber()) >= 1) {
                    a = r;
                    break;
                }
            }
            return this.dp("" + i, t) + "" + this.unit[a];
        };
        t.prototype.plus = function (e, t, n) {
            if (void 0 === n) {
                n = 2;
            }
            var a = new $bignumber.BigNumber(e);
            var i = new $bignumber.BigNumber(t);
            return a.plus(i).dp(n).toString();
        };
        t.prototype.minus = function (e, t, n) {
            if (void 0 === n) {
                n = 2;
            }
            var a = new $bignumber.BigNumber(e);
            var i = new $bignumber.BigNumber(t);
            return a.minus(i).dp(n).toString();
        };
        t.prototype.times = function (e, t, n) {
            if (void 0 === n) {
                n = 2;
            }
            var a = new $bignumber.BigNumber(e);
            var i = new $bignumber.BigNumber(t);
            return a.times(i).dp(n).toString();
        };
        t.prototype.div = function (e, t, n) {
            if (void 0 === n) {
                n = 2;
            }
            var a = new $bignumber.BigNumber(e);
            var i = new $bignumber.BigNumber(t).toString();
            return a.div(i).dp(n).toString();
        };
        t.prototype.mod = function (e, t, n) {
            if (void 0 === n) {
                n = 2;
            }
            var a = new $bignumber.BigNumber(e);
            var i = new $bignumber.BigNumber(t).toNumber();
            return a.mod(i).dp(n).toString();
        };
        t.prototype.getNum = function (e, t) {
            if (void 0 === t) {
                t = -1;
            }
            return -1 == t ? new $bignumber.BigNumber(e).toNumber() : new $bignumber.BigNumber(e).dp(t).toNumber();
        };
        t.prototype.getString = function (e) {
            return new $bignumber.BigNumber(e).toString();
        };
        t.prototype.dp = function (e, t) {
            return new $bignumber.BigNumber(e).dp(t).toString();
        };
        t.prototype.comparedTo = function (e, t) {
            return $bignumber.BigNumber(e).comparedTo(t);
        };
        t.prototype.testBignumber = function () {};
        t._instance = null;
        return (e = __decorate([r], t));
    })());
exports.default = s;
