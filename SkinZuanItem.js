var a;
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $monitorManager = require("./MonitorManager");
var $resourceManager = require("./ResourceManager");
var $skinManager = require("./SkinManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var v = cc._decorator;
var m = v.ccclass;
var b = v.property;
var I = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.nameBg = null;
        t.nameLabel = null;
        t.finish = null;
        t.lock = null;
        t.proLabel = null;
        t.btnSelect = null;
        t.gou = null;
        t.content = null;
        t.item = null;
        t._id = -1;
        t._unlock = !1;
        return t;
    }
    __extends(t, e);
    t.prototype.onEnable = function () {
        this.btnSelect.on(cc.Node.EventType.TOUCH_END, this.btnEventSelect, this);
        $monitorManager.MonitorManager.Instance.addEventListener(
            $monitorManager.MonitorType.CheckSceneSkinCur,
            this.checkCur,
            this
        );
        $monitorManager.MonitorManager.Instance.addEventListener(
            $monitorManager.MonitorType.RefreshCurSelect,
            this.refreshCurSelect,
            this
        );
    };
    t.prototype.onDisable = function () {
        this.btnSelect.off(cc.Node.EventType.TOUCH_END, this.btnEventSelect, this);
        $monitorManager.MonitorManager.Instance.removeEventListener(
            $monitorManager.MonitorType.CheckSceneSkinCur,
            this.checkCur,
            this
        );
        $monitorManager.MonitorManager.Instance.removeEventListener(
            $monitorManager.MonitorType.RefreshCurSelect,
            this.refreshCurSelect,
            this
        );
    };
    t.prototype.start = function () {
        this.item.active = !1;
    };
    t.prototype.init = function (e) {
        this._id = e;
        var t = $skinManager.default.Instance.getSkinCnfByKey(e);
        this.nameLabel.string = "" + t.Name;
        var n = $skinManager.default.Instance.getSkinDataById(e);
        this._unlock = n.Unlock;
        this.lock.active = !n.Unlock;
        this.finish.active = this._unlock;
        this.proLabel.string = "(" + n.SkinId.length + "/" + $gameDataManager.default.Instance.skinTypeCount + ")";
        this.checkCur();
        for (var a = 1; a < $gameDataManager.default.Instance.skinTypeCount + 1; a++) {
            var o = cc.instantiate(this.item);
            o.setParent(this.content);
            o.name = "" + a;
            var i = {
                chapter: this._id,
                id: a,
                sprite: o.getComponentInChildren(cc.Sprite)
            };
            $uIRoot.default.Instance.getInstance($uIConfig.default.Instance.SkinPanel.object).loadZuanIconList.push(i);
        }
        this.refreshCurSelect();
    };
    t.prototype.loadIcon = function (e, t) {
        return __awaiter(this, void 0, void 0, function () {
            var n = this;
            return __generator(this, function () {
                $resourceManager.default.Instance.loadRes(
                    "sprite/cards/tile_" + this._id + "_" + e,
                    cc.SpriteFrame,
                    $gameConst.Bundles.linkgame
                ).then(function (e) {
                    if (e && n.node && n.node.isValid) {
                        t.spriteFrame = e;
                    }
                });
                return [2];
            });
        });
    };
    t.prototype.checkCur = function () {
        var e = this;
        if (-1 != this._id) {
            if ($gameStorageManager.default.Instance.sceneSkin == this._id) {
                $resourceManager.default.Instance.loadRes(
                    "sprite/skin/title_red",
                    cc.SpriteFrame,
                    $gameConst.Bundles.MainPack
                ).then(function (t) {
                    if (t && e.node && e.node.isValid) {
                        e.nameBg.getComponent(cc.Sprite).spriteFrame = t;
                    }
                });
            } else {
                $resourceManager.default.Instance.loadRes(
                    "sprite/skin/title_black",
                    cc.SpriteFrame,
                    $gameConst.Bundles.MainPack
                ).then(function (t) {
                    if (t && e.node && e.node.isValid) {
                        e.nameBg.getComponent(cc.Sprite).spriteFrame = t;
                    }
                });
            }
        }
    };
    t.prototype.refreshCurSelect = function () {
        this.gou.active = this._id == $gameStorageManager.default.Instance.curCollectSkin;
        var e = $skinManager.default.Instance.getSkinDataById(this._id);
        this.content.children.forEach(function (t) {
            var n = Number(t.name);
            if (-1 == e.SkinId.indexOf(n)) {
                t.children[0].opacity = 60;
            } else {
                t.children[0].opacity = 255;
            }
        });
    };
    t.prototype.btnEventSelect = function () {
        if ($gameStorageManager.default.Instance.curCollectSkin != this._id) {
            $soundManager.default.Instance.PlaySound($typeManager.SoundKey.btn_click, !1, $gameConst.Bundles.Audio);
            $gameStorageManager.default.Instance.curCollectSkin = this._id;
            $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.RefreshCurSelect);
            $gameStorageManager.default.Instance.syncData();
        }
    };
    __decorate([b(cc.Node)], t.prototype, "nameBg", void 0);
    __decorate([b(cc.Label)], t.prototype, "nameLabel", void 0);
    __decorate([b(cc.Node)], t.prototype, "finish", void 0);
    __decorate([b(cc.Node)], t.prototype, "lock", void 0);
    __decorate([b(cc.Label)], t.prototype, "proLabel", void 0);
    __decorate([b(cc.Node)], t.prototype, "btnSelect", void 0);
    __decorate([b(cc.Node)], t.prototype, "gou", void 0);
    __decorate([b(cc.Node)], t.prototype, "content", void 0);
    __decorate([b(cc.Node)], t.prototype, "item", void 0);
    return __decorate([m], t);
})(cc.Component);
exports.default = I;
