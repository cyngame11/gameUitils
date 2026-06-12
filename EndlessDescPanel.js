var a;
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var l = cc._decorator;
var c = l.ccclass;
var u = l.property;
var f = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnClose = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onEnable = function () {
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnEventClose, this);
    };
    t.prototype.onDisable = function () {
        this.btnClose.off(cc.Node.EventType.TOUCH_END, this.btnEventClose, this);
    };
    t.prototype.start = function () {};
    t.prototype.btnEventClose = function () {
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.EndlessDescPanel);
    };
    __decorate([u(cc.Node)], t.prototype, "btnClose", void 0);
    return __decorate([c], t);
})(cc.Component);
exports.default = f;
