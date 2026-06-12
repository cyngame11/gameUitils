var a;
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $kingManager = require("./KingManager");
var $limitManager = require("./LimitManager");
var $linkGameManager = require("./LinkGameManager");
var $mineManager = require("./MineManager");
var $soundManager = require("./SoundManager");
var $tetrisManager = require("./TetrisManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var C = cc._decorator;
var S = C.ccclass;
var k = C.property;
var M = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnClose = null;
        t.itemContent = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {};
    t.prototype.onUIEnable = function () {
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnCloseEvent, this);
        for (var e = 0; e < this.itemContent.childrenCount; e++) {
            this.itemContent.children[e].on(cc.Node.EventType.TOUCH_END, this.itemClick.bind(this, e), this);
        }
    };
    t.prototype.onUIDisable = function () {
        this.btnClose.off(cc.Node.EventType.TOUCH_END, this.btnCloseEvent, this);
        for (var e = 0; e < this.itemContent.childrenCount; e++) {
            this.itemContent.children[e].off(cc.Node.EventType.TOUCH_END, this.itemClick.bind(this, e), this);
        }
    };
    t.prototype.onUIStart = function () {
        for (var e = 0; e < this.itemContent.childrenCount; e++) {
            var t = this.itemContent.children[e];
            var n = e;
            var a = t.getChildByName("NameLabel").getComponent(cc.Label);
            var o = t.getChildByName("Lock");
            o.getChildByName("BtnTry").on(cc.Node.EventType.TOUCH_END, this.btnEventTry.bind(this, e), this);
            var i = t.getChildByName("Score").getComponentInChildren(cc.Label);
            var r =
                ($gameStorageManager.default.Instance.chapter - 1) *
                    $linkGameManager.default.Instance.config.floor_divide +
                $gameStorageManager.default.Instance.level;
            switch (n) {
                case 0:
                    a.string = "一起来扫雷";
                    o.active = r <= $mineManager.default.Instance.config.unlock_level;
                    i.string = "最高关卡:" + $gameStorageManager.default.Instance.mineLevel + "关";
                    break;
                case 1:
                    a.string = "救救国王";
                    o.active = r <= $kingManager.default.Instance.config.unlock_level;
                    i.string = "最高关卡:" + $gameStorageManager.default.Instance.kingLevel + "关";
                    break;
                case 2:
                    a.string = "俄罗斯连连看";
                    o.active = r <= $tetrisManager.default.Instance.config.unlock_level;
                    i.string = "最高分数:" + $gameStorageManager.default.Instance.tetrisScore + "分";
                    break;
                case 3:
                    a.string = "限时挑战";
                    o.active = r <= $limitManager.default.Instance.config.unlock_level;
            }
        }
    };
    t.prototype.onUIDestroy = function () {};
    t.prototype.onUpdate = function () {};
    t.prototype.itemClick = function (e) {
        return __awaiter(this, void 0, void 0, function () {
            var t;
            var n;
            return __generator(this, function () {
                console.log("index:", e);
                t =
                    ($gameStorageManager.default.Instance.chapter - 1) *
                        $linkGameManager.default.Instance.config.floor_divide +
                    $gameStorageManager.default.Instance.level;
                switch (e) {
                    case 0:
                        n = $gameDataManager.default.Instance.getChapterLevel(
                            $mineManager.default.Instance.config.unlock_level - 1
                        );
                        if (t <= $mineManager.default.Instance.config.unlock_level) {
                            $uIRoot.default.Instance.showToast("达到第" + (n[0] + 2) + "阶后解锁");
                            return [2];
                        }
                        $linkGameManager.default.Instance.GameModel = $typeManager.GameModel.Mine;
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.MineSweeperPanel,
                            $uIRoot.GameNode.UIController
                        );
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel);
                        this.btnCloseEvent();
                        break;
                    case 1:
                        n = $gameDataManager.default.Instance.getChapterLevel(
                            $kingManager.default.Instance.config.unlock_level - 1
                        );
                        if (t <= $kingManager.default.Instance.config.unlock_level) {
                            $uIRoot.default.Instance.showToast("达到第" + (n[0] + 2) + "阶后解锁");
                            return [2];
                        }
                        $linkGameManager.default.Instance.GameModel = $typeManager.GameModel.King;
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.KingPanel,
                            $uIRoot.GameNode.UIController
                        );
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel);
                        $soundManager.default.Instance.loadAndPlayBGM(
                            $typeManager.SoundKey.bgm_king,
                            $gameConst.Bundles.Audio
                        );
                        this.btnCloseEvent();
                        break;
                    case 2:
                        n = $gameDataManager.default.Instance.getChapterLevel(
                            $tetrisManager.default.Instance.config.unlock_level - 1
                        );
                        if (t <= $tetrisManager.default.Instance.config.unlock_level) {
                            $uIRoot.default.Instance.showToast("达到第" + (n[0] + 2) + "阶后解锁");
                            return [2];
                        }
                        $linkGameManager.default.Instance.GameModel = $typeManager.GameModel.Tetris;
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.TetrisPanel,
                            $uIRoot.GameNode.UIController
                        );
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel);
                        this.btnCloseEvent();
                }
                return [2];
            });
        });
    };
    t.prototype.btnCloseEvent = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.GameListPanel);
                return [2];
            });
        });
    };
    t.prototype.btnEventTry = function (e) {
        var t = this;
        $sDKUtils.SDKUtils.doShareOrVideo($gameConst.ShareLoc.challage_free, function () {
            switch (e) {
                case 0:
                    $gameDataManager.default.Instance.tryGameMod = $typeManager.GameModel.Mine;
                    $linkGameManager.default.Instance.GameModel = $typeManager.GameModel.Mine;
                    $uIRoot.default.Instance.openUI(
                        $uIConfig.default.Instance.MineSweeperPanel,
                        $uIRoot.GameNode.UIController
                    );
                    $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel);
                    t.btnCloseEvent();
                    break;
                case 1:
                    $gameDataManager.default.Instance.tryGameMod = $typeManager.GameModel.King;
                    $linkGameManager.default.Instance.GameModel = $typeManager.GameModel.King;
                    $uIRoot.default.Instance.openUI(
                        $uIConfig.default.Instance.KingPanel,
                        $uIRoot.GameNode.UIController
                    );
                    $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel);
                    $soundManager.default.Instance.loadAndPlayBGM(
                        $typeManager.SoundKey.bgm_king,
                        $gameConst.Bundles.Audio
                    );
                    t.btnCloseEvent();
                    break;
                case 2:
                    $gameDataManager.default.Instance.tryGameMod = $typeManager.GameModel.Tetris;
                    $linkGameManager.default.Instance.GameModel = $typeManager.GameModel.Tetris;
                    $uIRoot.default.Instance.openUI(
                        $uIConfig.default.Instance.TetrisPanel,
                        $uIRoot.GameNode.UIController
                    );
                    $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel);
                    t.btnCloseEvent();
            }
        });
    };
    __decorate([k(cc.Node)], t.prototype, "btnClose", void 0);
    __decorate([k(cc.Node)], t.prototype, "itemContent", void 0);
    return __decorate([S], t);
})($uIBase.default);
exports.default = M;
