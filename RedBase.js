var a;
var r = cc._decorator;
var s = r.ccclass;
var l =
    (r.property,
    (function (e) {
        function t() {
            return (null !== e && e.apply(this, arguments)) || this;
        }
        __extends(t, e);
        t.prototype.onLoad = function () {
            cc.tween(this.node)
                .repeatForever(
                    cc
                        .tween(this.node)
                        .to(0.4, {
                            scale: 1.1
                        })
                        .to(0.4, {
                            scale: 1
                        })
                        .start()
                )
                .start();
        };
        return __decorate([s], t);
    })(cc.Component));
exports.default = l;
