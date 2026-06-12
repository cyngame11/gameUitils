var a;
var $gameDataManager = require("./GameDataManager");
var $typeManager = require("./TypeManager");
var l = cc._decorator;
var c = l.ccclass;
var u = l.property;
var f = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.rotationSpeed = 100;
        t.dir = 1;
        t.addSpeed = !0;
        return t;
    }
    __extends(t, e);
    t.prototype.start = function () {
        if ("eff" == this.node.name) {
            this.addSpeed = !1;
        }
    };
    t.prototype.update = function (e) {
        if (this.addSpeed && $gameDataManager.default.Instance.gameState != $typeManager.GameState.Gaming) {
            //
        } else {
            if (1 == this.dir) {
                (this.node.angle -= e * this.rotationSpeed), this.node.angle <= 360 && (this.node.angle += 360);
            } else {
                2 == this.dir &&
                    ((this.node.angle += e * this.rotationSpeed), this.node.angle >= 360 && (this.node.angle -= 360));
            }
        }
    };
    __decorate([u], t.prototype, "rotationSpeed", void 0);
    __decorate([u], t.prototype, "dir", void 0);
    __decorate([u], t.prototype, "addSpeed", void 0);
    return __decorate([c], t);
})(cc.Component);
exports.default = f;
