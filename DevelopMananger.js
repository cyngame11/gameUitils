var o = cc._decorator;
var i = o.ccclass;
var r =
    (o.property,
    (function () {
        var e;

        function t() {
            this.randNoHaveSkin = !1;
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
        t._instance = null;
        return (e = __decorate([i], t));
    })());
exports.default = r;
