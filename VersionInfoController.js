var a;
var $configManager = require("./ConfigManager");
var $gameConst = require("./GameConst");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var u = cc._decorator;
var f = u.ccclass;
var h = u.property;
var p = (function (e) {
    var t;

    function n() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.uidLabel = null;
        t.versionLabel = null;
        t._touchTime = 0;
        t._touchCount = 0;
        return t;
    }
    __extends(n, e);
    t = n;
    n.prototype.start = function () {
        var e = this;
        if (null == this.uidLabel) {
            this.uidLabel = this.node.getChildByName("UIDLabel").getComponent(cc.Label);
        }
        if (null == this.versionLabel) {
            this.versionLabel = this.node.getChildByName("VersionLabel").getComponent(cc.Label);
        }
        if ($gameConst.NoNetWork) {
            this.uidLabel && (this.uidLabel.string = "UID:" + t.uid);
            this.versionLabel && (this.versionLabel.string = "V? SDK?");
        } else {
            this.uidLabel && null != t.uid && (this.uidLabel.string = "" + t.uid);
            this.uidLabel && null != $configManager.default.Instance.version && (this.versionLabel.string = "");
        }
        this.node.on(
            cc.Node.EventType.TOUCH_END,
            function () {
                if ($configManager.default.Instance.isDaren) {
                    var t = new Date().getTime() / 1e3;
                    if (t - e._touchTime <= 0.5) {
                        e._touchCount += 1;
                        e._touchCount >= 3 &&
                            ((e._touchCount = 0),
                            $uIRoot.default.Instance.openUI(
                                $uIConfig.default.Instance.DevelopPanel,
                                $uIRoot.GameNode.UIController
                            ));
                    } else {
                        e._touchCount = 1;
                    }
                    e._touchTime = t;
                }
            },
            this
        );
    };
    n.uid = "ZDPBYy9";
    __decorate([h(cc.Label)], n.prototype, "uidLabel", void 0);
    __decorate([h(cc.Label)], n.prototype, "versionLabel", void 0);
    return (t = __decorate([f], n));
})(cc.Component);
exports.default = p;
