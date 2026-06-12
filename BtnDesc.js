var a;
var $gameConst = require("./GameConst");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var c = cc._decorator;
var u = c.ccclass;
var f =
    (c.property,
    (function (e) {
        function t() {
            return (null !== e && e.apply(this, arguments)) || this;
        }
        __extends(t, e);
        t.prototype.onEnable = function () {
            this.node.on(cc.Node.EventType.TOUCH_END, this.opneDesc, this);
        };
        t.prototype.onDisable = function () {
            this.node.off(cc.Node.EventType.TOUCH_END, this.opneDesc, this);
        };
        t.prototype.opneDesc = function () {
            $uIRoot.default.Instance.openUI($uIConfig.default.Instance.DescPanel, $gameConst.Panels.UIController);
        };
        return __decorate([u], t);
    })(cc.Component));
exports.default = f;
