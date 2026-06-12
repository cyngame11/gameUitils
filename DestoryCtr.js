var a;
var r = cc._decorator;
var s = r.ccclass;
var l = r.property;
var c = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.label = null;
        t.text = "hello";
        return t;
    }
    __extends(t, e);
    t.prototype.start = function () {};
    t.prototype.init = function (e) {
        var t = this;
        this.scheduleOnce(function () {
            if (t.node && t.node.isValid) {
                t.node.destroy();
            }
        }, e);
    };
    __decorate([l(cc.Label)], t.prototype, "label", void 0);
    __decorate([l], t.prototype, "text", void 0);
    return __decorate([s], t);
})(cc.Component);
exports.default = c;
