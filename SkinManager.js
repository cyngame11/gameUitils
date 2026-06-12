var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $resourceManager = require("./ResourceManager");
var f = cc._decorator;
var h = f.ccclass;
var p =
    (f.property,
    (function () {
        var e;

        function t() {
            this._skin_conf = null;
            this.skinIdArr = [];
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
        t.prototype.getSkinCnfByKey = function (e) {
            return this._skin_conf[e];
        };
        t.prototype.initConfig = function () {
            return __awaiter(this, void 0, void 0, function () {
                var e = this;
                return __generator(this, function () {
                    if (this._skin_conf) {
                        return [2];
                    } else {
                        return (
                            (this._skin_conf = {}),
                            console.log("初始化配置"),
                            [
                                2,
                                new Promise(function (t) {
                                    return __awaiter(e, void 0, void 0, function () {
                                        var e = this;
                                        return __generator(this, function () {
                                            $resourceManager.default.Instance.loadRes(
                                                "config/skin_config",
                                                cc.JsonAsset,
                                                $gameConst.Bundles.GameConfig
                                            ).then(function (n) {
                                                var a = n.json;
                                                for (var o = 0; o < a.skin.length; o++) {
                                                    var i = a.skin[o];
                                                    e._skin_conf[i.Key] = i;
                                                    e.skinIdArr.push(i.Key);
                                                }
                                                $sDKUtils.SDKUtils.log("skin_config:", a);
                                                t();
                                            });
                                            return [2];
                                        });
                                    });
                                })
                            ]
                        );
                    }
                });
            });
        };
        t.prototype.init = function () {
            this.skinIdArr.forEach(function (e) {
                if ($gameStorageManager.default.Instance.skinData[e]) {
                    //
                } else {
                    $gameStorageManager.default.Instance.skinData[e] = {
                        Key: e,
                        Unlock: !1,
                        SkinId: []
                    };
                }
            });
            if (!$gameStorageManager.default.Instance.skinData[1].Unlock) {
                $gameStorageManager.default.Instance.skinData[1] = {
                    Key: 1,
                    Unlock: !0,
                    SkinId: []
                };
                for (var e = 1; e < $gameDataManager.default.Instance.skinTypeCount + 1; e++) {
                    $gameStorageManager.default.Instance.skinData[1].SkinId.push(e);
                }
            }
        };
        t.prototype.checkCurRandSkin = function () {
            for (var e = 0; e < this.skinIdArr.length; e++) {
                var t = this.skinIdArr[e];
                if (!$gameStorageManager.default.Instance.skinData[t].Unlock) {
                    $gameStorageManager.default.Instance.curCollectSkin = t;
                    break;
                }
            }
        };
        t.prototype.getSkinDataById = function (e) {
            if ($gameStorageManager.default.Instance.skinData[e]) {
                //
            } else {
                $gameStorageManager.default.Instance.skinData[e] = {
                    Key: e,
                    Unlock: !1,
                    SkinId: []
                };
            }
            return $gameStorageManager.default.Instance.skinData[e];
        };
        t.prototype.addSkinId = function (e) {
            var t = $gameStorageManager.default.Instance.curCollectSkin;
            if ($gameStorageManager.default.Instance.skinData[t]) {
                //
            } else {
                $gameStorageManager.default.Instance.skinData[t] = {
                    Key: t,
                    Unlock: !1,
                    SkinId: []
                };
            }
            $sDKUtils.SDKUtils.log("获得皮肤碎片:", t, "_", e);
            if (-1 == $gameStorageManager.default.Instance.skinData[t].SkinId.indexOf(e)) {
                $gameStorageManager.default.Instance.skinData[t].SkinId.push(e);
            }
            if (!$gameStorageManager.default.Instance.skinData[t].Unlock) {
                var n = !0;
                for (var a = 1; a < $gameDataManager.default.Instance.skinTypeCount + 1; a++) {
                    if (-1 == $gameStorageManager.default.Instance.skinData[t].SkinId.indexOf(a)) {
                        n = !1;
                        break;
                    }
                }
                if (n) {
                    $gameStorageManager.default.Instance.skinData[t].Unlock = !0;
                    this.checkCurRandSkin();
                }
            }
            $gameStorageManager.default.Instance.syncData(!0);
        };
        t.prototype.getRandSkinRewardData = function (e) {
            var t = [];
            var n = {};
            for (var a = 0; a < e; a++) {
                var o = $sDKUtils.SDKUtils.getRandomInt(1, 4);
                if (n[o]) {
                    //
                } else {
                    n[o] = 0;
                }
                n[o] += 1;
            }
            for (a = 1; a < 4; a++) {
                if (n[a]) {
                    t.push({
                        id: a,
                        count: n[a]
                    });
                }
            }
            return t;
        };
        t.prototype.addSkinRewards = function (e) {
            e.forEach(function (e) {
                var t = e.id;
                if (!$gameStorageManager.default.Instance.prop[t] || $gameStorageManager.default.Instance.prop[t] < 0) {
                    $gameStorageManager.default.Instance.prop[t] = 0;
                }
                $gameStorageManager.default.Instance.prop[t] += e.count;
            });
            $gameStorageManager.default.Instance.syncData(!0);
        };
        t._instance = null;
        return (e = __decorate([h], t));
    })());
exports.default = p;
