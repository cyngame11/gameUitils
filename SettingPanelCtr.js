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
        t.bg = null;
        t.btnFeeback = null;
        t.btnBackMenu = null;
        t.btnClose = null;
        t.btnRestart = null;
        t.audio = null;
        t.audioEff = null;
        t.vibrate = null;
        t._gaming = !1;
        t._change = !1;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnCloseEvent, this);
        this.btnBackMenu.on(cc.Node.EventType.TOUCH_END, this.btnEventBackMenu, this);
        this.audio.on(cc.Node.EventType.TOUCH_END, this.btnAudioEvent, this);
        this.audioEff.on(cc.Node.EventType.TOUCH_END, this.btnAudioEffEvent, this);
        this.vibrate.on(cc.Node.EventType.TOUCH_END, this.btnVibrateEvent, this);
        this.btnFeeback.on(cc.Node.EventType.TOUCH_END, this.btnEventFeeback, this);
        this.btnRestart.on(cc.Node.EventType.TOUCH_END, this.btnEventReset, this);
    };
    t.prototype.onUIEnable = function () {
        this.openPanelAnim();
    };
    t.prototype.onUIDisable = function () {
        this.btnClose.off(cc.Node.EventType.TOUCH_END, this.btnCloseEvent, this);
        this.btnBackMenu.off(cc.Node.EventType.TOUCH_END, this.btnEventBackMenu, this);
        this.audio.off(cc.Node.EventType.TOUCH_END, this.btnAudioEvent, this);
        this.audioEff.off(cc.Node.EventType.TOUCH_END, this.btnAudioEffEvent, this);
        this.vibrate.off(cc.Node.EventType.TOUCH_END, this.btnVibrateEvent, this);
        this.btnFeeback.off(cc.Node.EventType.TOUCH_END, this.btnEventFeeback, this);
        this.btnRestart.off(cc.Node.EventType.TOUCH_END, this.btnEventReset, this);
        if (this._change) {
            $gameStorageManager.default.Instance.syncData();
        }
    };
    t.prototype.onUIStart = function () {
        this.updateAudio();
        this.updateAudioEff();
        this.updateVibrate();

        console.log("sns====================SETTINGPAGEAD");

        if (typeof SdkTool !== 'undefined' && SdkTool && SdkTool.showKSAdPool) {
            try {
                // 调用接口并传入参数
                SdkTool.showKSAdPool("SETTINGPAGEAD",(res)=>{
                    console.log(res.success)
                    console.log(res.msg)
                    console.log(res.code)
                });
            } catch (error) {
                // 捕获接口调用时的异常（如参数错误等）
                console.error("调用KS广告池接口失败：", error);
            }
        } else {
            // 接口不存在的降级处理
            console.warn("KS广告池接口未加载完成或不存在");
    }
    };
    t.prototype.init = function (e) {
        if (void 0 === e) {
            e = !0;
        }
        $sDKUtils.SDKUtils.log("setting gaming:", e);
        this._gaming = e;
        this.btnBackMenu.active = this._gaming;
        this.btnRestart.active = this._gaming;
        if (this._gaming) {
            this.bg.height = 590;
        } else {
            this.bg.height = 450;
        }
        $linkGameManager.default.Instance.GameState = $typeManager.GameState.Pause;
    };
    t.prototype.onUIDestroy = function () {};
    t.prototype.onUpdate = function () {};
    t.prototype.btnCloseEvent = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.SettingPanel);
                if (this._gaming) {
                    $linkGameManager.default.Instance.GameState = $typeManager.GameState.Gaming;
                    $mineManager.default.Instance.GameState = $typeManager.GameState.Gaming;
                    $limitManager.default.Instance.GameState = $typeManager.GameState.Gaming;
                    $kingManager.default.Instance.GameState = $typeManager.GameState.Gaming;
                }
                return [2];
            });
        });
    };
    t.prototype.btnEventBackMenu = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (e) {
                switch (e.label) {
                    case 0:
                        switch ($linkGameManager.default.Instance.GameModel) {
                            case $typeManager.GameModel.Endless:
                                return [3, 1];
                            case $typeManager.GameModel.None:
                                return [3, 2];
                            case $typeManager.GameModel.Mine:
                                return [3, 3];
                            case $typeManager.GameModel.Tetris:
                                return [3, 5];
                            case $typeManager.GameModel.King:
                                return [3, 7];
                            case $typeManager.GameModel.Limit:
                                return [3, 9];
                        }
                        return [3, 10];
                    case 1:
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.EndlessPanel,
                            $gameConst.Panels.UIController
                        );
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel);
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LinkGamePanel);
                        $gameDataManager.default.Instance.checkNewBestScore();
                        $linkGameManager.default.Instance.unscheduleAllCallbacks();
                        return [3, 11];
                    case 2:
                        $uIRoot.default.Instance.getInstance($gameConst.Panels.UIController).openMenuPanel();
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LinkGamePanel);
                        $linkGameManager.default.Instance.unscheduleAllCallbacks();
                        return [3, 11];
                    case 3:
                    case 5:
                    case 7:
                        return [
                            4,
                            $uIRoot.default.Instance.getInstance($gameConst.Panels.UIController).openMenuPanel()
                        ];
                    case 4:
                        e.sent();
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.GameListPanel,
                            $gameConst.Panels.UIController
                        );
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MineSweeperPanel);
                        $mineManager.default.Instance.unscheduleAllCallbacks();
                        return [3, 11];
                    case 6:
                        e.sent();
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.GameListPanel,
                            $gameConst.Panels.UIController
                        );
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.TetrisPanel);
                        $tetrisManager.default.Instance.unscheduleAllCallbacks();
                        return [3, 11];
                    case 8:
                        e.sent();
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.GameListPanel,
                            $gameConst.Panels.UIController
                        );
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.KingPanel);
                        $kingManager.default.Instance.unscheduleAllCallbacks();
                        return [3, 11];
                    case 9:
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.LimitPanel,
                            $gameConst.Panels.UIController
                        );
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MenuPanel);
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LimitGamePanel);
                        $limitManager.default.Instance.unscheduleAllCallbacks();
                        return [3, 11];
                    case 10:
                        return [3, 11];
                    case 11:
                        $gameDataManager.default.Instance.reportAction();
                        $gameDataManager.default.Instance.modelReportExitLevel();
                        $sDKUtils.SDKUtils.reportEndStage($gameDataManager.default.Instance.getLevel(), 0);
                        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.SettingPanel);
                        if (this._gaming) {
                            $sDKUtils.SDKUtils.endRec();
                        }
                        return [2];
                }
            });
        });
    };
    t.prototype.btnAudioEvent = function () {
        $gameStorageManager.default.Instance.audio = !$gameStorageManager.default.Instance.audio;
        this.updateAudio();
        if ($gameStorageManager.default.Instance.audio) {
            if (
                $uIRoot.default.Instance.getInstance($uIConfig.default.Instance.MenuPanel.object) ||
                $uIRoot.default.Instance.getInstance($uIConfig.default.Instance.EndlessPanel.object)
            ) {
                $soundManager.default.Instance.loadAndPlayBGM($typeManager.SoundKey.bgm, $gameConst.Bundles.Audio);
            } else {
                if ($uIRoot.default.Instance.getInstance($uIConfig.default.Instance.KingPanel.object)) {
                    $soundManager.default.Instance.loadAndPlayBGM(
                        $typeManager.SoundKey.bgm_king,
                        $gameConst.Bundles.Audio
                    );
                } else {
                    $soundManager.default.Instance.loadAndPlayBGM(
                        $typeManager.SoundKey.bgm_level,
                        $gameConst.Bundles.Audio
                    );
                }
            }
        } else {
            $soundManager.default.Instance.stopBGM();
        }
        this._change = !0;
    };
    t.prototype.updateAudio = function () {
        var e = this.audio.getChildByName("Close");
        var t = this.audio.getChildByName("Open");
        e.active = !$gameStorageManager.default.Instance.audio;
        t.active = $gameStorageManager.default.Instance.audio;
    };
    t.prototype.btnAudioEffEvent = function () {
        $gameStorageManager.default.Instance.audioEff = !$gameStorageManager.default.Instance.audioEff;
        this.updateAudioEff();
        this._change = !0;
    };
    t.prototype.updateAudioEff = function () {
        var e = this.audioEff.getChildByName("Close");
        var t = this.audioEff.getChildByName("Open");
        e.active = !$gameStorageManager.default.Instance.audioEff;
        t.active = $gameStorageManager.default.Instance.audioEff;
    };
    t.prototype.btnVibrateEvent = function () {
        $gameStorageManager.default.Instance.vibrate = !$gameStorageManager.default.Instance.vibrate;
        this.updateVibrate();
        this._change = !0;
    };
    t.prototype.updateVibrate = function () {
        var e = this.vibrate.getChildByName("Close");
        var t = this.vibrate.getChildByName("Open");
        e.active = !$gameStorageManager.default.Instance.vibrate;
        t.active = $gameStorageManager.default.Instance.vibrate;
    };
    t.prototype.btnEventFeeback = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.FeedBackPanel, $gameConst.Panels.UIController);
    };
    t.prototype.btnEventReset = function () {
        switch ($linkGameManager.default.Instance.GameModel) {
            case $typeManager.GameModel.Endless:
            case $typeManager.GameModel.None:
                $linkGameManager.default.Instance.restartGame();
                break;
            case $typeManager.GameModel.Mine:
                $mineManager.default.Instance.restartGame();
                break;
            case $typeManager.GameModel.Tetris:
                $tetrisManager.default.Instance.restartGame();
                break;
            case $typeManager.GameModel.King:
                $kingManager.default.Instance.restartGame();
                break;
            case $typeManager.GameModel.Limit:
                $limitManager.default.Instance.restartGame();
        }
        this.btnCloseEvent();
    };
    __decorate([k(cc.Node)], t.prototype, "bg", void 0);
    __decorate([k(cc.Node)], t.prototype, "btnFeeback", void 0);
    __decorate([k(cc.Node)], t.prototype, "btnBackMenu", void 0);
    __decorate([k(cc.Node)], t.prototype, "btnClose", void 0);
    __decorate([k(cc.Node)], t.prototype, "btnRestart", void 0);
    __decorate([k(cc.Node)], t.prototype, "audio", void 0);
    __decorate([k(cc.Node)], t.prototype, "audioEff", void 0);
    __decorate([k(cc.Node)], t.prototype, "vibrate", void 0);
    return __decorate([S], t);
})($uIBase.default);
exports.default = M;
