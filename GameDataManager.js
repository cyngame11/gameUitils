var $sDKUtils = require("./SDKUtils");
var $developMananger = require("./DevelopMananger");
var $gameStorageManager = require("./GameStorageManager");
var $linkGameManager = require("./LinkGameManager");
var $rankManager = require("./RankManager");
var $skinManager = require("./SkinManager");
var $typeManager = require("./TypeManager");
var f = cc._decorator;
var h = f.ccclass;
var p =
    (f.property,
    (function () {
        var e;

        function t() {
            this._curChapter = 1;
            this._curLevel = 1;
            this._curSkinRewardId = -1;
            this.newSkinReward = !1;
            this.skinHas = !1;
            this.skinTypeCount = 32;
            this.gameReportVideoCount = 0;
            this.levelFailCount = 0;
            this.levelPropCountCahce = {
                1: 0,
                2: 0,
                3: 0
            };
            this.endlessNewBestScore = !1;
            this.tetrisNewBestScore = !1;
            this.limitNewBestScore = !1;
            this.tryGameMod = null;
        }
        e = t;
        Object.defineProperty(t, "Instance", {
            get: function () {
                if (e._instance) {
                    //
                } else {
                    e._instance = new e();
                }
                return e._instance;
            },
            enumerable: !1,
            configurable: !0
        });
        t.prototype.init = function () {
            for (var e = 0; e < 6; e++) {
                if ($gameStorageManager.default.Instance.prop[e]) {
                    //
                } else {
                    $gameStorageManager.default.Instance.prop[e] = 0;
                }
            }
        };
        t.prototype.startLevel = function () {
            this.curChapter = $gameStorageManager.default.Instance.chapter;
            this.curLevel = $gameStorageManager.default.Instance.level;
            this.curSkinRewardId = -1;
            $gameStorageManager.default.Instance.todayGameCount++;
            this.newSkinReward = !1;
            this.skinHas = !1;
            this.gameReportVideoCount = 0;
            this.levelFailCount = 0;
            this.levelPropCountCahce = {
                1: 0,
                2: 0,
                3: 0
            };
            $sDKUtils.SDKUtils.reportEnterStage(this.curLevel);
            this.modelReportEnterLevel();
        };
        t.prototype.getSkinReward = function () {
            if ($developMananger.default.Instance.randNoHaveSkin) {
                var t = $skinManager.default.Instance.getSkinDataById(
                    $gameStorageManager.default.Instance.curCollectSkin
                );
                if (!t.Unlock && t.SkinId.length < e.Instance.skinTypeCount) {
                    for (var n = 1; n < e.Instance.skinTypeCount + 1; n++) {
                        if (-1 == t.SkinId.indexOf(n)) {
                            return n;
                        }
                    }
                }
            }
            return $sDKUtils.SDKUtils.getRandomInt(1, 33);
        };
        t.prototype.levelSucc = function () {
            this.curSkinRewardId = this.getSkinReward();
            var e = $skinManager.default.Instance.getSkinDataById($gameStorageManager.default.Instance.curCollectSkin);
            this.newSkinReward = -1 == e.SkinId.indexOf(this.curSkinRewardId);
            this.skinHas = e.SkinId.indexOf(this.curSkinRewardId) >= 0;
        };
        t.prototype.getLevel = function () {
            var e = Object.keys($linkGameManager.default.Instance.GameConf).length;
            return (
                (((this.curChapter - 1) * $linkGameManager.default.Instance.config.floor_divide) % e) + this.curLevel
            );
        };
        t.prototype.getChapterLevel = function (e) {
            return [
                Math.floor(e / $linkGameManager.default.Instance.config.floor_divide),
                e % $linkGameManager.default.Instance.config.floor_divide
            ];
        };
        t.prototype.gameTime = function () {};
        t.prototype.modelReportEnterLevel = function () {
            var e = this.getLevel();
            $sDKUtils.SDKUtils.reportModuleEnter("level_" + e);
        };
        t.prototype.modelReportExitLevel = function () {
            var e = this.getLevel();
            $sDKUtils.SDKUtils.reportModuleExit("level_" + e);
        };
        t.prototype.reportAction = function () {
            this.modelReportGameTimeAction();
            this.modelReportVideoAction();
            this.modelReportLevelFailAction();
            this.modelReportProp1Action();
            this.modelReportProp2Action();
            this.modelReportProp3Action();
        };
        t.prototype.modelReportGameTimeAction = function () {
            var e = this.getLevel();
            var t = 1;
            var n = $linkGameManager.default.Instance.GameTime;
            if (n <= 180) {
                t = 1;
            }
            if (n > 180 && n <= 300) {
                t = 2;
            }
            if (n > 300 && n <= 420) {
                t = 3;
            }
            if (n > 420 && n <= 540) {
                t = 4;
            }
            if (n > 540 && n <= 660) {
                t = 5;
            }
            if (n > 660 && n <= 780) {
                t = 6;
            }
            if (n > 780 && n <= 900) {
                t = 7;
            }
            if (n > 900) {
                t = 8;
            }
            $sDKUtils.SDKUtils.reportModuleAction("level_" + e, t);
        };
        t.prototype.modelReportVideoAction = function () {
            var e = this.getLevel();
            var t = 9;
            if (0 == this.gameReportVideoCount) {
                t = 9;
            }
            if (1 == this.gameReportVideoCount) {
                t = 10;
            }
            if (2 == this.gameReportVideoCount) {
                t = 11;
            }
            if (3 == this.gameReportVideoCount) {
                t = 12;
            }
            if (4 == this.gameReportVideoCount) {
                t = 13;
            }
            if (5 == this.gameReportVideoCount) {
                t = 14;
            }
            if (6 == this.gameReportVideoCount) {
                t = 15;
            }
            if (7 == this.gameReportVideoCount) {
                t = 16;
            }
            if (8 == this.gameReportVideoCount) {
                t = 17;
            }
            if (9 == this.gameReportVideoCount) {
                t = 18;
            }
            if (10 == this.gameReportVideoCount) {
                t = 19;
            }
            if (this.gameReportVideoCount > 10) {
                t = 20;
            }
            $sDKUtils.SDKUtils.reportModuleAction("level_" + e, t);
        };
        t.prototype.modelReportLevelFailAction = function () {
            var e = this.getLevel();
            var t = 21;
            if (0 == this.levelFailCount) {
                t = 21;
            }
            if (1 == this.levelFailCount) {
                t = 22;
            }
            if (2 == this.levelFailCount) {
                t = 23;
            }
            if (3 == this.levelFailCount) {
                t = 24;
            }
            if (4 == this.levelFailCount) {
                t = 25;
            }
            if (5 == this.levelFailCount) {
                t = 26;
            }
            if (this.levelFailCount > 5) {
                t = 27;
            }
            $sDKUtils.SDKUtils.reportModuleAction("level_" + e, t);
        };
        t.prototype.modelReportProp1Action = function () {
            var e = this.getLevel();
            var t = 35;
            if (0 == this.levelPropCountCahce[1]) {
                t = 35;
            }
            if (1 == this.levelPropCountCahce[1]) {
                t = 36;
            }
            if (2 == this.levelPropCountCahce[1]) {
                t = 37;
            }
            if (3 == this.levelPropCountCahce[1]) {
                t = 38;
            }
            if (4 == this.levelPropCountCahce[1]) {
                t = 39;
            }
            if (5 == this.levelPropCountCahce[1]) {
                t = 40;
            }
            if (this.levelPropCountCahce[1] > 5) {
                t = 41;
            }
            $sDKUtils.SDKUtils.reportModuleAction("level_" + e, t);
        };
        t.prototype.modelReportProp2Action = function () {
            var e = this.getLevel();
            var t = 28;
            if (0 == this.levelPropCountCahce[2]) {
                t = 28;
            }
            if (1 == this.levelPropCountCahce[2]) {
                t = 29;
            }
            if (2 == this.levelPropCountCahce[2]) {
                t = 30;
            }
            if (3 == this.levelPropCountCahce[2]) {
                t = 31;
            }
            if (4 == this.levelPropCountCahce[2]) {
                t = 32;
            }
            if (5 == this.levelPropCountCahce[2]) {
                t = 33;
            }
            if (this.levelPropCountCahce[2] > 5) {
                t = 34;
            }
            $sDKUtils.SDKUtils.reportModuleAction("level_" + e, t);
        };
        t.prototype.modelReportProp3Action = function () {
            var e = this.getLevel();
            var t = 42;
            if (0 == this.levelPropCountCahce[3]) {
                t = 42;
            }
            if (1 == this.levelPropCountCahce[3]) {
                t = 43;
            }
            if (2 == this.levelPropCountCahce[3]) {
                t = 44;
            }
            if (3 == this.levelPropCountCahce[3]) {
                t = 45;
            }
            if (4 == this.levelPropCountCahce[3]) {
                t = 46;
            }
            if (5 == this.levelPropCountCahce[3]) {
                t = 47;
            }
            if (this.levelPropCountCahce[3] > 5) {
                t = 48;
            }
            $sDKUtils.SDKUtils.reportModuleAction("level_" + e, t);
        };
        t.prototype.checkNewBestScore = function () {
            if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Endless) {
                this.endlessNewBestScore =
                    $linkGameManager.default.Instance.EndlessScore > $gameStorageManager.default.Instance.endlessScore;
                if (this.endlessNewBestScore) {
                    $gameStorageManager.default.Instance.endlessScore = $linkGameManager.default.Instance.EndlessScore;
                }
                $rankManager.RankManager.Instance.reportEndlessScore();
                if (this.endlessNewBestScore) {
                    $gameStorageManager.default.Instance.syncData(!0);
                }
            }
        };
        t.prototype.setSpirteSize = function (e, t) {
            if (e && e.isValid) {
                var n = t / (e.width > e.height ? e.width : e.height);
                e.scale = n;
            }
        };
        Object.defineProperty(t.prototype, "curChapter", {
            get: function () {
                return this._curChapter;
            },
            set: function (e) {
                this._curChapter = e;
            },
            enumerable: !1,
            configurable: !0
        });
        Object.defineProperty(t.prototype, "curLevel", {
            get: function () {
                return this._curLevel;
            },
            set: function (e) {
                this._curLevel = e;
            },
            enumerable: !1,
            configurable: !0
        });
        Object.defineProperty(t.prototype, "curSkinRewardId", {
            get: function () {
                return this._curSkinRewardId;
            },
            set: function (e) {
                this._curSkinRewardId = e;
            },
            enumerable: !1,
            configurable: !0
        });
        t._instance = null;
        return (e = __decorate([h], t));
    })());
exports.default = p;
