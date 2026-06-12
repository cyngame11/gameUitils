var a;
var $gameStorageManager = require("./GameStorageManager");
var $inviteGiftManager = require("./InviteGiftManager");
var $monitorManager = require("./MonitorManager");
var c = cc._decorator;
var u = c.ccclass;
var f =
    (c.property,
    (function (e) {
        var t;

        function n() {
            var t = e.call(this) || this;
            t.InviteRedShow = !1;
            return t;
        }
        __extends(n, e);
        t = n;
        Object.defineProperty(n, "Instance", {
            get: function () {
                if (t._instance) {
                    //
                } else {
                    t._instance = new t();
                }
                return t._instance;
            },
            enumerable: !1,
            configurable: !0
        });
        n.prototype.getInviteRedDot = function () {
            this.InviteRedShow = !1;
            var e = $gameStorageManager.default.Instance.InviteCount;
            for (var t = 0; t < $inviteGiftManager.default.Instance.InviteConf.length; t++) {
                var n = $inviteGiftManager.default.Instance.InviteConf[t];
                if (null == $gameStorageManager.default.Instance.InviteReward[n.Key]) {
                    $gameStorageManager.default.Instance.InviteReward[n.Key] = !1;
                }
                if (e - n.Count < 0 || 0 == $gameStorageManager.default.Instance.InviteReward[n.Key]) {
                    if (e >= n.Count) {
                        this.InviteRedShow = !0;
                    } else {
                        this.InviteRedShow = !1;
                    }
                    break;
                }
                if (t == $inviteGiftManager.default.Instance.InviteConf.length - 1) {
                    this.InviteRedShow = !1;
                    break;
                }
            }
            $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.RedDot_Invite);
        };
        n._instance = null;
        return (t = __decorate([u], n));
    })(cc.Component));
exports.default = f;
