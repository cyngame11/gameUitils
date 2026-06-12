var a;
var $gameManager = require("./GameManager");
var $sDKUtils = require("./SDKUtils");
var l = cc._decorator;
var c = l.ccclass;
var u =
    (l.property,
    (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            t._time = 0;
            t._rig = null;
            t._active = !0;
            t._genCtr = null;
            return t;
        }
        __extends(t, e);
        t.prototype.start = function () {};
        t.prototype.init = function (e, t) {
            this._genCtr = t;
            this._rig = this.node.getComponent(cc.RigidBody);
            this._time = 2;
            var n = $sDKUtils.SDKUtils.getRandom(0.5, 1);
            this.node.scale = n;
        };
        t.prototype.update = function (e) {
            if (this._active) {
                if (this._rig && this._time > 0) {
                    this._time -= e;
                    var t = cc.v2(300, 0);
                    this._rig.applyForceToCenter(t, !0);
                }
                if (this.node.y < -$gameManager.default.Instance.screenInfo.height / 2) {
                    this._active = !1;
                    this._genCtr.addDes();
                    this.node.destroy();
                }
            }
        };
        return __decorate([c], t);
    })(cc.Component));
exports.default = u;
