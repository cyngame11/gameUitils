var a;
var $gameManager = require("./GameManager");
var $gameStorageManager = require("./GameStorageManager");
var $monitorManager = require("./MonitorManager");
var $resourceManager = require("./ResourceManager");
var $uIRoot = require("./UIRoot");
var $gameConst = require("./GameConst");
var d = cc._decorator;
var g = d.ccclass;
var y =
    (d.property,
    (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            t._bgContent = null;
            return t;
        }
        __extends(t, e);
        t.prototype.onLoad = function () {
            $gameManager.default.Instance.setDesignResolutionSize();
            this._bgContent = $gameManager.default.Instance.getCanvas().getChildByName("BG");
        };
        t.prototype.onEnable = function () {
            $uIRoot.default.Instance.addInstance($gameConst.Panels.GameController, this);
            $monitorManager.MonitorManager.Instance.addEventListener(
                $monitorManager.MonitorType.UpdateSceneBg,
                this.loadScene,
                this
            );
        };
        t.prototype.onDisable = function () {
            $uIRoot.default.Instance.removeInstance($gameConst.Panels.GameController);
            $monitorManager.MonitorManager.Instance.addEventListener(
                $monitorManager.MonitorType.UpdateSceneBg,
                this.loadScene,
                this
            );
        };
        t.prototype.start = function () {
            SdkTool.showPrivacyIcon(-310, 585);
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function () {
                    $resourceManager.default.Instance.loadOtherBundle();
                    $resourceManager.default.Instance.preloadRes_Gaming();
                    this.loadScene();
                    return [2];
                });
            });
        };
        t.prototype.loadScene = function () {
            var e = this;
            var t = $gameStorageManager.default.Instance.sceneSkin;
            $resourceManager.default.Instance.loadRes(
                "sprite/sceneBg/scene_" + t,
                cc.SpriteFrame,
                $gameConst.Bundles.MainPack
            ).then(function (t) {
                if (t) {
                    e._bgContent.getComponent(cc.Sprite).spriteFrame = t;
                }
            });
        };
        return __decorate([g], t);
    })(cc.Component));
exports.default = y;
