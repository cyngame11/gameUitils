var a;
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var f = cc._decorator;
var h = f.ccclass;
var p = f.property;
var d = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnClose = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {};
    t.prototype.onUIEnable = function () {
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnEventClose, this);
    };
    t.prototype.onUIDisable = function () {
        this.btnClose.off(cc.Node.EventType.TOUCH_END, this.btnEventClose, this);
    };
    t.prototype.onUIStart = function () {};
    t.prototype.btnEventClose = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.DescPanel);
                return [2];
            });
        });
    };
    __decorate([p(cc.Node)], t.prototype, "btnClose", void 0);
    return __decorate([h], t);
})($uIBase.default);
exports.default = d;
