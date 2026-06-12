var a;
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var c = cc._decorator;
var u = c.ccclass;
var f = c.menu;
var h =
    (c.property,
    (function (e) {
        function t() {
            return (null !== e && e.apply(this, arguments)) || this;
        }
        __extends(t, e);
        t.prototype.start = function () {
            this.node.on(cc.Node.EventType.TOUCH_END, function () {
                $soundManager.default.Instance.PlaySound($typeManager.SoundKey.btn_click, !1, $gameConst.Bundles.Audio);
            });
        };
        return __decorate([u, f("tools/BtnClickAudioController")], t);
    })(cc.Component));
exports.default = h;
