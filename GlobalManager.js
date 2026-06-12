var a;
exports.SaveStoreType = void 0;
var r;
var s = cc._decorator;
var l = s.ccclass;
var c =
    (s.property,
    (function (e) {
        var t;

        function n() {
            return (null !== e && e.apply(this, arguments)) || this;
        }
        __extends(n, e);
        t = n;
        n.prototype.onLoad = function () {
            cc.game.addPersistRootNode(this.node);
            cc.game.on(cc.game.EVENT_HIDE, this.hideGame);
            cc.game.on(cc.game.EVENT_SHOW, this.showGame);
            var e = cc.director.getScene().getChildByName("Canvas");
            if (e) {
                this.node.setPosition(e.getPosition());
                this.node.width = e.width;
                this.node.height = e.height;
            }
        };
        n.prototype.start = function () {};
        n.prototype.update = function () {
            t.updateDestoryArr();
        };
        n.prototype.hideGame = function () {
            t.enterBackstage = !0;
        };
        n.prototype.showGame = function () {
            t.enterBackstage = !1;
        };
        n.addDestory = function (e) {
            this.destoryArr.push(e);
        };
        n.updateDestoryArr = function () {
            if (t.destoryArr.length > 0) {
                var e = t.destoryArr.splice(0, 1)[0];
                if (e && e.isValid) {
                    e.destroy();
                }
            }
        };
        n.enterBackstage = !1;
        n.destoryArr = [];
        return (t = __decorate([l], n));
    })(cc.Component));
exports.default = c;
(r = exports.SaveStoreType || (exports.SaveStoreType = {})).Await = "Await";
r.AtOnce = "AtOnce";
