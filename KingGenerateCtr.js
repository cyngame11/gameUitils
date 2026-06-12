var a;
var $kingManager = require("./KingManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var $kingItem = require("./KingItem");
var d = cc._decorator;
var g = d.ccclass;
var y = d.property;
var _ = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.item = null;
        t.itemContent = null;
        t.moveNode1 = null;
        t.moveBorder1Col = null;
        t.dingzi = null;
        t.roleSkl = null;
        t.moveBorder2Col = null;
        t.scoreLabel = null;
        t._moveNodeWd = -1;
        t._mvoeCol1X = 0;
        t._roleX = 0;
        t._mvoeCol2X = 0;
        t._dieX = -240;
        t._start = !1;
        t._itemGenerateNumMax = 50;
        t._moveSpeed = 3;
        t._desCount = 0;
        t._desMax = 50;
        t._audioTime = 0;
        return t;
    }
    __extends(t, e);
    t.prototype.onLoad = function () {
        cc.director.getPhysicsManager().enabled = !0;
    };
    t.prototype.onEnable = function () {};
    t.prototype.onDisable = function () {
        this.unscheduleAllCallbacks();
    };
    t.prototype.start = function () {
        this.item.active = !1;
    };
    t.prototype.init = function () {
        var e = this;
        var t = $kingManager.default.Instance.getLevelCnfByKey();
        if (t) {
            this._itemGenerateNumMax = t.Rock_Create;
            this._desMax = t.Rock_Destory;
        }
        this.reset();
        this.roleSkl.setAnimation(0, "idle", !0);
        this.updateScore();
        var n = 0;
        this.schedule(
            function () {
                e.generateItem(n);
                n++;
            },
            0.02,
            this._itemGenerateNumMax,
            0
        );
    };
    t.prototype.reset = function () {
        this.unscheduleAllCallbacks();
        if (-1 == this._moveNodeWd) {
            this._moveNodeWd = this.moveNode1.width;
            this._mvoeCol1X = this.moveBorder1Col.getPosition().x;
            this._roleX = this.roleSkl.node.getPosition().x;
            this._mvoeCol2X = this.moveBorder2Col.getPosition().x;
            var e = $kingManager.default.Instance.getLevelCnfByKey();
            if (e) {
                var t = this._roleX - this._dieX;
                this._moveSpeed = t / e.Time;
            }
        }
        this._start = !1;
        this._desCount = 0;
        this.moveNode1.width = this._moveNodeWd;
        this.moveBorder1Col.x = this._mvoeCol1X;
        this.roleSkl.node.x = this._roleX;
        this.moveBorder2Col.x = this._mvoeCol2X;
        this.itemContent.destroyAllChildren();
    };
    t.prototype.stop = function () {
        this._start = !1;
    };
    t.prototype.generateItem = function (e) {
        var t = cc.instantiate(this.item);
        t.setParent(this.itemContent);
        t.setPosition(-240, 590);
        t.scale = 0;
        t.active = !0;
        t.getComponent($kingItem.default).init(e, this);
        if (e == this._itemGenerateNumMax) {
            this._start = !0;
            this.roleSkl.setAnimation(0, "move", !0);
        }
        var n = $sDKUtils.SDKUtils.getLoacalTime();
        if (n - this._audioTime > 0.1) {
            $soundManager.default.Instance.PlaySound("king_stone", !1, $gameConst.Bundles.Audio);
            this._audioTime = n;
        }
    };
    t.prototype.update = function (e) {
        if (this._start) {
            var t = e * this._moveSpeed;
            this.moveNode1.width += t;
            this.moveBorder1Col.x = this.moveNode1.x + this.moveNode1.width - 50;
            this.roleSkl.node.x -= t;
            this.moveBorder2Col.x -= t;
            if (this.roleSkl.node.x <= this._dieX) {
                this._start = !1;
                this.roleSkl.setAnimation(0, "dead", !1);
                $soundManager.default.Instance.PlaySound("king_die", !1, $gameConst.Bundles.Audio);
                $kingManager.default.Instance.GameState = $typeManager.GameState.End;
                $uIRoot.default.Instance.openUI($uIConfig.default.Instance.FailPanel, $uIRoot.GameNode.UIController);
            }
        }
    };
    t.prototype.addDes = function () {
        this._desCount++;
        this.updateScore();
        if (this._desCount >= this._desMax) {
            this._start = !1;
            $kingManager.default.Instance.GameState = $typeManager.GameState.End;
            $uIRoot.default.Instance.openUI($uIConfig.default.Instance.SuccPanel, $uIRoot.GameNode.UIController);
            this.stop();
        }
    };
    t.prototype.updateScore = function () {
        this.scoreLabel.string = "消除" + this._desMax + "块石头：" + this._desCount + "/" + this._desMax;
    };
    __decorate([y(cc.Node)], t.prototype, "item", void 0);
    __decorate([y(cc.Node)], t.prototype, "itemContent", void 0);
    __decorate([y(cc.Node)], t.prototype, "moveNode1", void 0);
    __decorate([y(cc.Node)], t.prototype, "moveBorder1Col", void 0);
    __decorate([y(cc.Node)], t.prototype, "dingzi", void 0);
    __decorate([y(sp.Skeleton)], t.prototype, "roleSkl", void 0);
    __decorate([y(cc.Node)], t.prototype, "moveBorder2Col", void 0);
    __decorate([y(cc.Label)], t.prototype, "scoreLabel", void 0);
    return __decorate([g], t);
})(cc.Component);
exports.default = _;
