var a;
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $kingManager = require("./KingManager");
var $limitManager = require("./LimitManager");
var $linkGameManager = require("./LinkGameManager");
var $mineManager = require("./MineManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var v = cc._decorator;
var m = v.ccclass;
var b =
    (v.property,
    (function (e) {
        function t() {
            return (null !== e && e.apply(this, arguments)) || this;
        }
        __extends(t, e);
        t.prototype.onLoad = function () {};
        t.prototype.start = function () {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function () {
                    this.openMenuPanel();
                    return [2];
                });
            });
        };
        t.prototype.onEnable = function () {
            cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
            $uIRoot.default.Instance.addInstance($gameConst.Panels.UIController, this);
        };
        t.prototype.onDisable = function () {
            cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
            $uIRoot.default.Instance.removeInstance($gameConst.Panels.UIController);
        };
        t.prototype.onDestroy = function () {};
        t.prototype.onKeyDown = function (e) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function () {
                    switch (e.keyCode) {
                        case cc.macro.KEY.q:
                            $linkGameManager.default.Instance.endlessNextWave();
                            break;
                        case cc.macro.KEY.r:
                            switch ($linkGameManager.default.Instance.GameModel) {
                                case $typeManager.GameModel.None:
                                    $linkGameManager.default.Instance.atuoRemove();
                                    break;
                                case $typeManager.GameModel.Mine:
                                    $mineManager.default.Instance.atuoRemove();
                                    break;
                                case $typeManager.GameModel.King:
                                    $kingManager.default.Instance.atuoRemove();
                                    break;
                                case $typeManager.GameModel.Limit:
                                    $limitManager.default.Instance.atuoRemove();
                            }
                            break;
                        case cc.macro.KEY.t:
                            $gameStorageManager.default.Instance.prop[1] += 10;
                            cc.systemEvent.emit($typeManager.ReportEventType.refresh_prop);
                            break;
                        case cc.macro.KEY.n:
                            $gameDataManager.default.Instance.levelSucc();
                            $uIRoot.default.Instance.openUI(
                                $uIConfig.default.Instance.SuccPanel,
                                $uIRoot.GameNode.UIController
                            );
                            break;
                        case cc.macro.KEY.a:
                            $uIRoot.default.Instance.openUI(
                                $uIConfig.default.Instance.RevivePanel,
                                $uIRoot.GameNode.UIController
                            );
                            break;
                        case cc.macro.KEY.s:
                            $gameStorageManager.default.Instance.syncData();
                            break;
                        case cc.macro.KEY.c:
                            $gameStorageManager.default.Instance.syncNullData();
                            break;
                        case cc.macro.KEY.v:
                            $gameStorageManager.default.Instance.syncNullDataLocal();
                    }
                    return [2];
                });
            });
        };
        t.prototype.openMenuPanel = function () {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (e) {
                    switch (e.label) {
                        case 0:
                            return [
                                4,
                                $uIRoot.default.Instance.openUI($uIConfig.default.Instance.MenuPanel, this.node)
                            ];
                        case 1:
                            e.sent().setSiblingIndex(0);
                            return [2];
                    }
                });
            });
        };
        return __decorate([m], t);
    })(cc.Component));
exports.default = b;
