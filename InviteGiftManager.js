var $gameConst = require("./GameConst");
var $resourceManager = require("./ResourceManager");
var l = cc._decorator;
var c = l.ccclass;
var u =
    (l.property,
    (function () {
        var e;

        function t() {
            this._init = !1;
            this.invite_config = [];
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
        Object.defineProperty(t.prototype, "InviteConf", {
            get: function () {
                return this.invite_config;
            },
            enumerable: !1,
            configurable: !0
        });
        t.prototype.initConfig = function () {
            return __awaiter(this, void 0, void 0, function () {
                var e = this;
                return __generator(this, function () {
                    if (this._init) {
                        return [2];
                    } else {
                        return (
                            (this._init = !0),
                            console.log("初始化配置"),
                            [
                                2,
                                new Promise(function (t) {
                                    return __awaiter(e, void 0, void 0, function () {
                                        var e = this;
                                        return __generator(this, function () {
                                            $resourceManager.default.Instance.loadRes(
                                                "config/invite_config",
                                                cc.JsonAsset,
                                                $gameConst.Bundles.GameConfig
                                            ).then(function (n) {
                                                var a = n.json;
                                                for (var o = 0; o < a.reward.length; o++) {
                                                    var i = a.reward[o];
                                                    e.invite_config.push(i);
                                                }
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
        t._instance = null;
        return (e = __decorate([c], t));
    })());
exports.default = u;
