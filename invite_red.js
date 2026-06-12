var a;
var $monitorManager = require("./MonitorManager");
var $redDotManager = require("./RedDotManager");
var $redBase = require("./RedBase");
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
            $monitorManager.MonitorManager.Instance.addEventListener(
                $monitorManager.MonitorType.RedDot_Invite,
                this.reset,
                this
            );
            $redDotManager.default.Instance.getInviteRedDot();
        };
        t.prototype.reset = function () {
            if ($redDotManager.default.Instance.InviteRedShow) {
                this.node.opacity = 255;
            } else {
                this.node.opacity = 0;
            }
        };
        return __decorate([u], t);
    })($redBase.default));
exports.default = f;
