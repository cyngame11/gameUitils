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
        t.titleLabel = null;
        t.btnAgain = null;
        t.btnBackMenu = null;
        t.btnShareVideo = null;
        t.btnShareFriend = null;
        t.levelLabel = null;
        t.btnTryNext = null;
        t.tryTipLabel = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        $sDKUtils.SDKUtils.endRec();
        this.btnTryNext.active = !1;
        this.tryTipLabel.node.active = !1;
        $soundManager.default.Instance.PlaySound("fail");
        $gameDataManager.default.Instance.reportAction();
        $gameDataManager.default.Instance.modelReportExitLevel();
        $sDKUtils.SDKUtils.reportEndStage($gameDataManager.default.Instance.getLevel(), 0);
    };
    t.prototype.onUIEnable = function () {
        this.btnAgain.on(cc.Node.EventType.TOUCH_END, this.btnEventAgain, this);
        this.btnBackMenu.on(cc.Node.EventType.TOUCH_END, this.btnEventBackMenu, this);
        this.btnShareVideo.on(cc.Node.EventType.TOUCH_END, this.btnEventShareVideo, this);
        this.btnShareFriend.on(cc.Node.EventType.TOUCH_END, this.btnEventShareFriend, this);
    };
    t.prototype.onUIDisable = function () {
        this.btnAgain.off(cc.Node.EventType.TOUCH_END, this.btnEventAgain, this);
    };
    t.prototype.onUIStart = function () {
        this.levelLabel.string = "今日已闯关" + $gameStorageManager.default.Instance.todayGameCount + "次";
        if (
            $linkGameManager.default.Instance.GameModel != $typeManager.GameModel.None &&
            $linkGameManager.default.Instance.GameModel != $typeManager.GameModel.Endless
        ) {
            this.levelLabel.node.parent.getChildByName("title").active = !1;
            this.levelLabel.node.active = !1;
        }
        if (
            $linkGameManager.default.Instance.GameModel != $typeManager.GameModel.King &&
            $linkGameManager.default.Instance.GameModel != $typeManager.GameModel.Limit
        ) {
            //
        } else {
            this.titleLabel.string = "挑战失败";
        }
        this.checkTryGame();

        console.log("sns====================RESULTPAGEAD");

        if (typeof SdkTool !== 'undefined' && SdkTool && SdkTool.showKSAdPool) {
            try {
                // 调用接口并传入参数
                SdkTool.showKSAdPool("RESULTPAGEAD",(res)=>{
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
    t.prototype.onUIDestroy = function () {};
    t.prototype.onUpdate = function () {};
    t.prototype.btnEventAgain = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            return __generator(this, function () {
                e = function () {
                    switch ($linkGameManager.default.Instance.GameModel) {
                        case $typeManager.GameModel.None:
                            $linkGameManager.default.Instance.restartGame();
                            break;
                        case $typeManager.GameModel.Mine:
                            $mineManager.default.Instance.restartGame();
                            break;
                        case $typeManager.GameModel.King:
                            $kingManager.default.Instance.restartGame();
                            break;
                        case $typeManager.GameModel.Limit:
                            $limitManager.default.Instance.restartGame();
                    }
                    $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.FailPanel);
                };
                if (null == $gameDataManager.default.Instance.tryGameMod) {
                    e();
                } else {
                    $sDKUtils.SDKUtils.doShareOrVideo($gameConst.ShareLoc.challage_again, e);
                }
                return [2];
            });
        });
    };
    t.prototype.btnEventBackMenu = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            return __generator(this, function (t) {
                switch (t.label) {
                    case 0:
                        e = $gameDataManager.default.Instance.tryGameMod;
                        return [
                            4,
                            $uIRoot.default.Instance.openUI(
                                $uIConfig.default.Instance.MenuPanel,
                                $gameConst.Panels.UIController
                            )
                        ];
                    case 1:
                        switch (
                            (t.sent(),
                            null != e &&
                                $uIRoot.default.Instance.openUI(
                                    $uIConfig.default.Instance.GameListPanel,
                                    $gameConst.Panels.UIController
                                ),
                            $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.FailPanel),
                            $linkGameManager.default.Instance.GameModel)
                        ) {
                            case $typeManager.GameModel.None:
                                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LinkGamePanel);
                                break;
                            case $typeManager.GameModel.Mine:
                                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MineSweeperPanel);
                                break;
                            case $typeManager.GameModel.King:
                                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.KingPanel);
                                break;
                            case $typeManager.GameModel.Limit:
                                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LimitGamePanel);
                        }
                        return [2];
                }
            });
        });
    };
    t.prototype.btnEventShareVideo = function () {
        if ($sDKUtils.SDKUtils.CanShare) {
            $sDKUtils.SDKUtils.shareRecVideo(
                $gameConst.ShareLoc.ugc_share,
                function () {},
                function () {}
            );
        } else {
            $uIRoot.default.Instance.showToast("分享失败,录屏时长小于3s");
        }
    };
    t.prototype.btnEventShareFriend = function () {
        $sDKUtils.SDKUtils.showShareMenu($gameConst.ShareLoc.ugc_share, null, null);
    };
    t.prototype.checkTryGame = function () {
        if (null == $gameDataManager.default.Instance.tryGameMod) {
            this.btnTryNext.active = !1;
            return void (this.tryTipLabel.node.active = !1);
        }
        var e = this.btnAgain.getPosition().y;
        var t = this.btnBackMenu.getPosition().y;
        this.btnBackMenu.active = !0;
        this.btnBackMenu.y = e;
        this.btnTryNext.active = !0;
        this.btnAgain.active = !0;
        this.btnAgain.y = t;
        this.tryTipLabel.node.active = !0;
        switch ($gameDataManager.default.Instance.tryGameMod) {
            case $typeManager.GameModel.Mine:
                var n = $gameDataManager.default.Instance.getChapterLevel(
                    $mineManager.default.Instance.config.unlock_level - 1
                );
                this.tryTipLabel.string = "达到主线第" + (n[0] + 2) + "阶即可免费体验该玩法!";
                break;
            case $typeManager.GameModel.King:
                n = $gameDataManager.default.Instance.getChapterLevel(
                    $kingManager.default.Instance.config.unlock_level - 1
                );
                this.tryTipLabel.string = "达到主线第" + (n[0] + 2) + "阶即可免费体验该玩法!";
                break;
            case $typeManager.GameModel.Tetris:
                n = $gameDataManager.default.Instance.getChapterLevel(
                    $tetrisManager.default.Instance.config.unlock_level - 1
                );
                this.tryTipLabel.string = "达到主线第" + (n[0] + 2) + "阶即可免费体验该玩法!";
        }
    };
    __decorate([k(cc.Label)], t.prototype, "titleLabel", void 0);
    __decorate([k(cc.Node)], t.prototype, "btnAgain", void 0);
    __decorate([k(cc.Node)], t.prototype, "btnBackMenu", void 0);
    __decorate([k(cc.Node)], t.prototype, "btnShareVideo", void 0);
    __decorate([k(cc.Node)], t.prototype, "btnShareFriend", void 0);
    __decorate([k(cc.Label)], t.prototype, "levelLabel", void 0);
    __decorate([k(cc.Node)], t.prototype, "btnTryNext", void 0);
    __decorate([k(cc.Label)], t.prototype, "tryTipLabel", void 0);
    return __decorate([S], t);
})($uIBase.default);
exports.default = M;
