var a;
var r = cc._decorator;
var s = r.ccclass;
var l = r.menu;
var c = r.property;
var u = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.change = !0;
        return t;
    }
    __extends(t, e);
    t.prototype.start = function () {
        if (1 == this.change) {
            this.transition = cc.Button.Transition.SCALE;
        } else {
            this.transition = cc.Button.Transition.NONE;
        }
        this.duration = 0.1;
        this.zoomScale = 0.9;
        this.node.on(cc.Node.EventType.TOUCH_START, this._down, this);
    };
    t.prototype._down = function () {};
    __decorate([c()], t.prototype, "change", void 0);
    return __decorate([s, l("tools/ButtonEffect")], t);
})(cc.Button);
exports.default = u;
