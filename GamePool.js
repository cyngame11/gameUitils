var a;
var r = cc._decorator;
var s = r.ccclass;
var l =
    (r.property,
    (function (e) {
        var t;

        function n() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            t.nodePoolCache = {};
            return t;
        }
        __extends(n, e);
        t = n;
        Object.defineProperty(n, "Instance", {
            get: function () {
                if (t._instance) {
                    //
                } else {
                    t._instance = new t();
                }
                return t._instance;
            },
            enumerable: !1,
            configurable: !0
        });
        n.prototype.getPools = function (e) {
            if (this.nodePoolCache[e]) {
                if (this.nodePoolCache[e].size() > 0) {
                    return this.nodePoolCache[e].get();
                } else {
                    return null;
                }
            } else {
                return (this.nodePoolCache[e] = new cc.NodePool()), null;
            }
        };
        n.prototype.putPools = function (e, t) {
            if (this.nodePoolCache[e]) {
                //
            } else {
                this.nodePoolCache[e] = new cc.NodePool();
            }
            this.nodePoolCache[e].put(t);
        };
        n._instance = null;
        return (t = __decorate([s], n));
    })(cc.Component));
exports.default = l;
