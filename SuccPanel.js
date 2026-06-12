var a;
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $kingManager = require("./KingManager");
var $limitManager = require("./LimitManager");
var $linkGameManager = require("./LinkGameManager");
var $mineManager = require("./MineManager");
var $resourceManager = require("./ResourceManager");
var $skinManager = require("./SkinManager");
var $soundManager = require("./SoundManager");
var $tetrisManager = require("./TetrisManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var k = cc._decorator;
var M = k.ccclass;
var P = k.property;
var T = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnShare = null;
        t.btnNext = null;
        t.btnBackMenu = null;
        t.succLabel = null;
        t.timeLabel = null;
        t.lightEff = null;
        t.iconNew = null;
        t.iconHas = null;
        t.iconReward = null;
        t.progressMask = null;
        t.labelLayout = null;
        t.victory = null;
        t.tetrisNew = null;
        t.btnTryNext = null;
        t.tryTipLabel = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        var e = this;
        $sDKUtils.SDKUtils.endRec();
        if (1 == $gameStorageManager.default.Instance.chapter) {
            switch ($gameStorageManager.default.Instance.level) {
                case 2:
                    $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_18);
                    break;
                case 3:
                    $sDKUtils.SDKUtils.reportUserGuide($gameConst.UserGuide.guide_24);
            }
        }
        $gameStorageManager.default.Instance.passLv();
        $gameStorageManager.default.Instance.passMineLevel();
        $gameStorageManager.default.Instance.updateTetrisScore();
        $gameStorageManager.default.Instance.passLimitLevel();
        $gameStorageManager.default.Instance.passKingLevel();
        $gameDataManager.default.Instance.reportAction();
        $gameDataManager.default.Instance.modelReportExitLevel();
        $sDKUtils.SDKUtils.reportEndStage($gameDataManager.default.Instance.getLevel(), 1);
        $gameStorageManager.default.Instance.syncData(!0);
        $soundManager.default.Instance.PlaySound("win");
        this.btnTryNext.active = !1;
        this.tryTipLabel.node.active = !1;
        if ($linkGameManager.default.Instance.auto) {
            this.scheduleOnce(function () {
                e.btnEventNext();
            }, 1);
        }
    };
    t.prototype.onUIEnable = function () {
        this.btnShare.on(cc.Node.EventType.TOUCH_END, this.btnEventShare, this);
        this.btnNext.on(cc.Node.EventType.TOUCH_END, this.btnEventNext, this);
        this.btnBackMenu.on(cc.Node.EventType.TOUCH_END, this.btnEventBackMenu, this);
    };
    t.prototype.onUIDisable = function () {
        this.btnShare.off(cc.Node.EventType.TOUCH_END, this.btnEventShare, this);
        this.btnNext.off(cc.Node.EventType.TOUCH_END, this.btnEventNext, this);
        this.btnBackMenu.off(cc.Node.EventType.TOUCH_END, this.btnEventBackMenu, this);
    };
    t.prototype.onUIStart = function () {
        var e = this;
        $sDKUtils.SDKUtils.log("GameModel:", $linkGameManager.default.Instance.GameModel);
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.None) {
            var t =
                $gameDataManager.default.Instance.curLevel < $linkGameManager.default.Instance.config.floor_divide ||
                $linkGameManager.default.Instance.auto;
            if (t) {
                var n = $linkGameManager.default.Instance.GameTime;
                this.succLabel.string = "恭喜通关";
                this.timeLabel.string = "耗时" + $sDKUtils.SDKUtils.formatTimeC(n) + "通关";
            } else {
                this.succLabel.string = "今日已通关";
                this.timeLabel.string = "恭喜升至" + $gameStorageManager.default.Instance.chapter + "阶";
            }
            this.iconNew.active = $gameDataManager.default.Instance.newSkinReward;
            this.iconHas.active = $gameDataManager.default.Instance.skinHas;
            this.btnNext.active = t;
            this.btnBackMenu.active = !t;
            var a = $gameStorageManager.default.Instance.curCollectSkin;
            var o = $gameDataManager.default.Instance.curSkinRewardId;
            $resourceManager.default.Instance.loadRes(
                "sprite/cards/tile_" + a + "_" + o,
                cc.SpriteFrame,
                $gameConst.Bundles.linkgame
            ).then(function (t) {
                if (t && e.node && e.node.isValid) {
                    e.iconReward.spriteFrame = t;
                }
            });
            $skinManager.default.Instance.addSkinId(o);
            var i = $skinManager.default.Instance.getSkinDataById(a);
            var r = $skinManager.default.Instance.getSkinCnfByKey(a);
            this.labelLayout.getChildByName("NeedCount").getComponent(cc.Label).string =
                "" + ($gameDataManager.default.Instance.skinTypeCount - i.SkinId.length);
            this.labelLayout.getChildByName("Name").getComponent(cc.Label).string = "" + r.Name;
            this.labelLayout.getChildByName("CurCount").getComponent(cc.Label).string = "" + i.SkinId.length;
            this.labelLayout.getChildByName("MaxCount").getComponent(cc.Label).string =
                "/" + $gameDataManager.default.Instance.skinTypeCount + ")";
            var s = i.SkinId.length / $gameDataManager.default.Instance.skinTypeCount;
            var u = this.progressMask.children[0].width * s;
            this.progressMask.width = 0;
            cc.tween(this.progressMask)
                .to(0.5, {
                    width: u
                })
                .start();
            this.victory.active = !1;
            this.tetrisNew.active = !1;
        } else if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Tetris) {
            this.victory.active = !0;
            this.lightEff.y = this.victory.y;
            this.iconReward.node.parent.active = !1;
            this.succLabel.node.parent.getChildByName("New Label").active = !1;
            this.succLabel.node.y = 0;
            this.succLabel.node.color = cc.Color.WHITE.fromHEX("#FFE400");
            this.succLabel.string = "挑战结束";
            this.succLabel.fontSize = 120;
            this.succLabel.lineHeight = 120;
            var p = $tetrisManager.default.Instance.TetrisScore;
            this.timeLabel.string = "当前分数:" + p + "分";
            this.iconNew.active = !1;
            this.iconHas.active = !1;
            this.progressMask.parent.active = !1;
            this.btnBackMenu.active = !0;
            this.btnNext.active = !1;
            this.tetrisNew.active = $gameDataManager.default.Instance.tetrisNewBestScore;
        } else {
            if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Limit) {
                this.victory.active = !0;
                this.lightEff.y = this.victory.y;
                this.iconNew.active = !1;
                this.iconHas.active = !1;
                this.btnNext.active = !0;
                this.btnBackMenu.active = !1;
                this.progressMask.parent.active = !1;
                this.iconReward.node.parent.active = !1;
                this.timeLabel.string = "耗时:" + $limitManager.default.Instance.PlayTime + "秒通关";
                this.tetrisNew.active = !1;
            } else {
                this.victory.active = !0;
                this.lightEff.y = this.victory.y;
                this.iconReward.node.parent.active = !1;
                this.succLabel.node.parent.getChildByName("title").active = !1;
                this.succLabel.node.parent.getChildByName("New Label").active = !1;
                this.succLabel.node.parent.getChildByName("TimeLabel").active = !1;
                this.succLabel.node.y = 0;
                this.succLabel.node.color = cc.Color.WHITE.fromHEX("#FFE400");
                this.succLabel.string = "挑战成功";
                this.succLabel.fontSize = 120;
                this.succLabel.lineHeight = 120;
                this.iconNew.active = !1;
                this.iconHas.active = !1;
                this.progressMask.parent.active = !1;
                this.btnBackMenu.active = !1;
                this.btnNext.active = !0;
                this.tetrisNew.active = !1;
            }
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
    t.prototype.btnEventShare = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                if ($sDKUtils.SDKUtils.CanShare) {
                    return (
                        $sDKUtils.SDKUtils.shareRecVideo(
                            $gameConst.ShareLoc.ugc_share,
                            function () {},
                            function () {}
                        ),
                        [2]
                    );
                } else {
                    return $uIRoot.default.Instance.showToast("分享失败,录屏时长小于3s"), [2];
                }
            });
        });
    };
    t.prototype.btnEventNext = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            var t;
            return __generator(this, function () {
                e = function () {
                    switch ($linkGameManager.default.Instance.GameModel) {
                        case $typeManager.GameModel.None:
                            $linkGameManager.default.Instance.nextGame();
                            break;
                        case $typeManager.GameModel.Mine:
                            $mineManager.default.Instance.nextGame();
                            break;
                        case $typeManager.GameModel.King:
                            $kingManager.default.Instance.nextGame();
                            break;
                        case $typeManager.GameModel.Tetris:
                            $tetrisManager.default.Instance.restartGame();
                            break;
                        case $typeManager.GameModel.Limit:
                            $limitManager.default.Instance.nextGame();
                    }
                    $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.SuccPanel);
                };
                if (null == $gameDataManager.default.Instance.tryGameMod) {
                    e();
                } else {
                    t = $gameConst.ShareLoc.challage_next;
                    $gameDataManager.default.Instance.tryGameMod == $typeManager.GameModel.Tetris &&
                        (t = $gameConst.ShareLoc.challage_again);
                    $sDKUtils.SDKUtils.doShareOrVideo(t, e);
                }
                return [2];
            });
        });
    };
    t.prototype.btnEventBackMenu = function () {
        var e = $gameDataManager.default.Instance.tryGameMod;
        $uIRoot.default.Instance.getInstance($gameConst.Panels.UIController).openMenuPanel();
        if (null != e) {
            $uIRoot.default.Instance.openUI($uIConfig.default.Instance.GameListPanel, $gameConst.Panels.UIController);
        }
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.SuccPanel);
        switch ($linkGameManager.default.Instance.GameModel) {
            case $typeManager.GameModel.None:
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LinkGamePanel);
                break;
            case $typeManager.GameModel.Mine:
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.MineSweeperPanel);
                break;
            case $typeManager.GameModel.Tetris:
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.TetrisPanel);
                break;
            case $typeManager.GameModel.King:
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.KingPanel);
                break;
            case $typeManager.GameModel.Limit:
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.LimitGamePanel);
        }
    };
    t.prototype.checkTryGame = function () {
        if (null == $gameDataManager.default.Instance.tryGameMod) {
            this.btnTryNext.active = !1;
            return void (this.tryTipLabel.node.active = !1);
        }
        this.btnNext.active = !0;
        this.btnShare.active = !1;
        var e = this.btnShare.getPosition().y;
        var t = this.btnBackMenu.getPosition().y;
        this.btnBackMenu.active = !0;
        this.btnBackMenu.y = e;
        this.btnTryNext.active = !0;
        this.btnNext.y = t;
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
                this.btnTryNext.getChildByName("New Label").getComponent(cc.Label).string = "再来一次";
        }
    };
    __decorate([P(cc.Node)], t.prototype, "btnShare", void 0);
    __decorate([P(cc.Node)], t.prototype, "btnNext", void 0);
    __decorate([P(cc.Node)], t.prototype, "btnBackMenu", void 0);
    __decorate([P(cc.Label)], t.prototype, "succLabel", void 0);
    __decorate([P(cc.Label)], t.prototype, "timeLabel", void 0);
    __decorate([P(cc.Node)], t.prototype, "lightEff", void 0);
    __decorate([P(cc.Node)], t.prototype, "iconNew", void 0);
    __decorate([P(cc.Node)], t.prototype, "iconHas", void 0);
    __decorate([P(cc.Sprite)], t.prototype, "iconReward", void 0);
    __decorate([P(cc.Node)], t.prototype, "progressMask", void 0);
    __decorate([P(cc.Node)], t.prototype, "labelLayout", void 0);
    __decorate([P(cc.Node)], t.prototype, "victory", void 0);
    __decorate([P(cc.Node)], t.prototype, "tetrisNew", void 0);
    __decorate([P(cc.Node)], t.prototype, "btnTryNext", void 0);
    __decorate([P(cc.Label)], t.prototype, "tryTipLabel", void 0);
    return __decorate([M], t);
})($uIBase.default);
exports.default = T;
