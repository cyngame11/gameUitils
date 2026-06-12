var $gameConst = require("./GameConst");
var i = cc._decorator;
var r = i.ccclass;
var s =
    (i.property,
    (function () {
        var e;

        function t() {
            this.SharePanel = {
                bundle: $gameConst.Bundles.tt,
                prefabUrl: "prefab/SharePanel",
                object: "SharePanelCtr",
                pool: ""
            };
            this.DouYinSidebarPanel = {
                bundle: $gameConst.Bundles.tt,
                prefabUrl: "prefab/DouYinSidebarPanel",
                object: "DouYinSidebarPanel",
                pool: ""
            };
            this.FeedBackPanel = {
                bundle: $gameConst.Bundles.tt,
                prefabUrl: "prefab/FeedBackPanel",
                object: "FeedBackPanel",
                pool: ""
            };
            this.SettingPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/SettingPanel",
                object: "SettingPanelCtr",
                pool: ""
            };
            this.ExchangePanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/ExchangePanel",
                object: "ExchangePanel",
                pool: ""
            };
            this.DevelopPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/DevelopPanel",
                object: "DevelopPanel",
                pool: ""
            };
            this.MenuPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/MenuPanel",
                object: "MenuPanel",
                pool: ""
            };
            this.ResultPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/ResultPanel",
                object: "ResultPanel",
                pool: ""
            };
            this.PausePanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/PausePanel",
                object: "PausePanel",
                pool: ""
            };
            this.LinkGamePanel = {
                bundle: $gameConst.Bundles.linkgame,
                prefabUrl: "prefab/LinkGamePanel",
                object: "LinkGamePanel",
                pool: ""
            };
            this.RankPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/RankPanel",
                object: "RankPanel",
                pool: ""
            };
            this.SkinPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/SkinPanel",
                object: "SkinPanel",
                pool: ""
            };
            this.RevivePanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/RevivePanel",
                object: "RevivePanel",
                pool: ""
            };
            this.SuccPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/SuccPanel",
                object: "SuccPanel",
                pool: ""
            };
            this.FailPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/FailPanel",
                object: "FailPanel",
                pool: ""
            };
            this.PropPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/PropPanel",
                object: "PropPanel",
                pool: ""
            };
            this.RewardPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/RewardPanel",
                object: "RewardPanel",
                pool: ""
            };
            this.InviteGiftPanel = {
                bundle: $gameConst.Bundles.tt,
                prefabUrl: "prefab/InviteGiftPanel",
                object: "InviteGiftPanel",
                pool: ""
            };
            this.SkinUnlockSuccPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/SkinUnlockSuccPanel",
                object: "SkinUnlockSuccPanel",
                pool: ""
            };
            this.EndlessPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/EndlessPanel",
                object: "EndlessPanel",
                pool: ""
            };
            this.EndlessStepPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/EndlessStepPanel",
                object: "EndlessStepPanel",
                pool: ""
            };
            this.EndlessSuccPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/EndlessSuccPanel",
                object: "EndlessSuccPanel",
                pool: ""
            };
            this.EndlessFailPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/EndlessFailPanel",
                object: "EndlessFailPanel",
                pool: ""
            };
            this.EndlessDescPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/EndlessDescPanel",
                object: "EndlessDescPanel",
                pool: ""
            };
            this.DescPanel = {
                bundle: $gameConst.Bundles.linkgame,
                prefabUrl: "prefab/DescPanel",
                object: "DescPanel",
                pool: ""
            };
            this.GameListPanel = {
                bundle: $gameConst.Bundles.MainPack,
                prefabUrl: "prefab/GameListPanel",
                object: "GameListPanel",
                pool: ""
            };
            this.MineSweeperPanel = {
                bundle: $gameConst.Bundles.mineSweeper,
                prefabUrl: "prefab/MineSweeperPanel",
                object: "MineSweeperPanel",
                pool: ""
            };
            this.TetrisPanel = {
                bundle: $gameConst.Bundles.tetris,
                prefabUrl: "prefab/TetrisPanel",
                object: "TetrisPanel",
                pool: ""
            };
            this.KingPanel = {
                bundle: $gameConst.Bundles.kinggame,
                prefabUrl: "prefab/KingPanel",
                object: "KingPanel",
                pool: ""
            };
            this.LimitPanel = {
                bundle: $gameConst.Bundles.limit,
                prefabUrl: "prefab/LimitPanel",
                object: "LimitPanel",
                pool: ""
            };
            this.LimitDescPanel = {
                bundle: $gameConst.Bundles.limit,
                prefabUrl: "prefab/LimitDescPanel",
                object: "LimitDescPanel",
                pool: ""
            };
            this.LimitGamePanel = {
                bundle: $gameConst.Bundles.limit,
                prefabUrl: "prefab/LimitGamePanel",
                object: "LimitGamePanel",
                pool: ""
            };
            this.SomeAssPath = {};
            this.PropName = {
                1: "提示道具",
                2: "刷新道具",
                3: "生命道具",
                4: "步数道具",
                5: "炸弹道具"
            };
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
        t._instance = null;
        return (e = __decorate([r], t));
    })());
exports.default = s;
