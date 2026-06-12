var a;
var r = cc._decorator;
var s = r.ccclass;
var l = r.property;
var c = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.moveNode = null;
        t.label = null;
        return t;
    }
    __extends(t, e);
    t.prototype.start = function () {
        this.moveNode.opacity = 0;
    };
    t.prototype.reuse = function () {
        this.moveNode.opacity = 0;
        this.moveNode.y = 0;
    };
    t.prototype.showToast = function (e, t) {
        var n = this;
        if (void 0 === t) {
            t = 2;
        }
        this.label.string = e;
        cc.tween(this.moveNode)
            .by(
                t / 2,
                {
                    y: 100
                },
                {
                    easing: "quadOut"
                }
            )
            .by(
                t / 2,
                {
                    y: 100
                },
                {
                    easing: "quadIn"
                }
            )
            .start();
        cc.tween(this.moveNode)
            .to(0.2 * t, {
                opacity: 255
            })
            .delay(0.6 * t)
            .to(0.2 * t, {
                opacity: 0
            })
            .call(function () {
                if (n.node && n.node.isValid) {
                    n.node.destroy();
                }
            })
            .start();
    };
    __decorate([l(cc.Node)], t.prototype, "moveNode", void 0);
    __decorate([l(cc.RichText)], t.prototype, "label", void 0);
    return __decorate([s], t);
})(cc.Component);
exports.default = c;
