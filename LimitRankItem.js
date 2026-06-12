var a;
var $resourceManager = require("./ResourceManager");
var $gameConst = require("./GameConst");
var $tools = require("./Tools");
var f = cc._decorator;
var h = f.ccclass;
var p = f.property;
var d = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.bg = null;
        t.rank_bg = null;
        t.avater_img = null;
        t.label_score = null;
        t.label_name = null;
        t.label_ranking = null;
        return t;
    }
    __extends(t, e);
    t.prototype.init = function (e) {
        return __awaiter(this, void 0, void 0, function () {
            var t;
            var n;
            var a = this;
            return __generator(this, function (o) {
                switch (o.label) {
                    case 0:
                        if (!e) {
                            return [3, 6];
                        }
                        switch (
                            ((this.node.active = !0),
                            e.rank > 3 && (this.label_ranking.string = "" + e.rank),
                            e.user && e.user.nickname
                                ? e.rank <= 3
                                    ? (this.label_name.string = "" + $tools.default.getStrForNum(e.user.nickname, 6))
                                    : (this.label_name.string = "" + $tools.default.getStrForNum(e.user.nickname, 20))
                                : e.user && e.user.hashed_uid && (this.label_name.string = "" + e.user.hashed_uid),
                            (this.label_score.string = "第" + e.score_str + "关"),
                            e.user && e.user.avatar_url
                                ? $resourceManager.default.Instance.setHeadCrossDomain(
                                      e.user.avatar_url,
                                      this.avater_img
                                  )
                                : $resourceManager.default.Instance.loadRes(
                                      "sprite/rank/default_head",
                                      cc.SpriteFrame,
                                      $gameConst.Bundles.MainPack
                                  ).then(function (e) {
                                      if (e && a.avater_img && a.avater_img.node.isValid) {
                                          a.avater_img.spriteFrame = e;
                                      }
                                  }),
                            e.rank)
                        ) {
                            case 1:
                            case 2:
                            case 3:
                                return [3, 1];
                        }
                        return [3, 4];
                    case 1:
                        this.label_ranking.node.active = !1;
                        t = this.bg;
                        return [
                            4,
                            $resourceManager.default.Instance.loadRes(
                                "sprite/endless/item_bg_" + e.rank,
                                cc.SpriteFrame,
                                $gameConst.Bundles.MainPack
                            )
                        ];
                    case 2:
                        t.spriteFrame = o.sent();
                        n = this.rank_bg;
                        return [
                            4,
                            $resourceManager.default.Instance.loadRes(
                                "sprite/rank/Ranking_" + e.rank,
                                cc.SpriteFrame,
                                $gameConst.Bundles.MainPack
                            )
                        ];
                    case 3:
                        n.spriteFrame = o.sent();
                        return [3, 5];
                    case 4:
                        return [3, 5];
                    case 5:
                        return [3, 7];
                    case 6:
                        this.node.active = !1;
                        o.label = 7;
                    case 7:
                        return [2];
                }
            });
        });
    };
    __decorate([p(cc.Sprite)], t.prototype, "bg", void 0);
    __decorate([p(cc.Sprite)], t.prototype, "rank_bg", void 0);
    __decorate([p(cc.Sprite)], t.prototype, "avater_img", void 0);
    __decorate([p(cc.Label)], t.prototype, "label_score", void 0);
    __decorate([p(cc.Label)], t.prototype, "label_name", void 0);
    __decorate([p(cc.Label)], t.prototype, "label_ranking", void 0);
    return __decorate([h], t);
})(cc.Component);
exports.default = d;
