var a;
var $gameStorageManager = require("./GameStorageManager");
var $monitorManager = require("./MonitorManager");
var $unitManager = require("./UnitManager");
var c = cc._decorator;
var u = c.ccclass;
var f = c.property;
var h = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.goldLabel = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onEnable = function () {
        $monitorManager.MonitorManager.Instance.addEventListener(
            $monitorManager.MonitorType.UpdateGold,
            this.updateGoldLabel,
            this
        );
        this.updateGoldLabel();
    };
    t.prototype.onDisable = function () {
        $monitorManager.MonitorManager.Instance.removeEventListener(
            $monitorManager.MonitorType.UpdateGold,
            this.updateGoldLabel,
            this
        );
    };
    t.prototype.updateGoldLabel = function () {
        this.goldLabel.string =
            "" + $unitManager.default.Instance.getMoneyUnit($gameStorageManager.default.Instance.gold);
    };
    __decorate([f(cc.Label)], t.prototype, "goldLabel", void 0);
    return __decorate([u], t);
})(cc.Component);
exports.default = h;
