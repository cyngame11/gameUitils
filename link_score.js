var a;
var r = cc._decorator;
var s = r.ccclass;
var l = r.property;
var c = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.label = null;
        t.ani = null;
        return t;
    }
    __extends(t, e);
    t.prototype.init = function (e) {
        var t = this;
        this.node.zIndex = 100;
        this.label.string = "+" + e;
        this.ani.play();
        this.ani.on(
            cc.Animation.EventType.FINISHED,
            function () {
                t.node.destroy();
            },
            this
        );
    };
    __decorate([l(cc.Label)], t.prototype, "label", void 0);
    __decorate([l(cc.Animation)], t.prototype, "ani", void 0);
    return __decorate([s], t);
})(cc.Component);
exports.default = c;
