var a;
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $monitorManager = require("./MonitorManager");
var $resourceManager = require("./ResourceManager");
var $skinManager = require("./SkinManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var d = cc._decorator;
var g = d.ccclass;
var y = d.property;
var _ = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.nameBg = null;
        t.nameLabel = null;
        t.sprite = null;
        t.lock = null;
        t.proLabel = null;
        t._curUse = null;
        t._gou = null;
        t._id = -1;
        t._unlock = !1;
        return t;
    }
    __extends(t, e);
    t.prototype.onEnable = function () {
        this.node.on(cc.Node.EventType.TOUCH_END, this.btnEventClick, this);
        $monitorManager.MonitorManager.Instance.addEventListener(
            $monitorManager.MonitorType.CheckSceneSkinCur,
            this.checkCur,
            this
        );
    };
    t.prototype.onDisable = function () {
        this.node.off(cc.Node.EventType.TOUCH_END, this.btnEventClick, this);
        $monitorManager.MonitorManager.Instance.removeEventListener(
            $monitorManager.MonitorType.CheckSceneSkinCur,
            this.checkCur,
            this
        );
    };
    t.prototype.start = function () {};
    t.prototype.init = function (e) {
        var t = this;
        this._id = e;
        if (this._curUse) {
            //
        } else {
            this._curUse = this.node.getChildByName("Current");
        }
        if (this._gou) {
            //
        } else {
            this._gou = this._curUse.getChildByName("Yuan").getChildByName("Gou");
        }
        var n = $skinManager.default.Instance.getSkinCnfByKey(e);
        this.nameLabel.string = "" + n.Name;
        var a = $skinManager.default.Instance.getSkinDataById(e);
        this._unlock = a.Unlock;
        this.lock.active = !a.Unlock;
        this.proLabel.string = "(" + a.SkinId.length + "/" + $gameDataManager.default.Instance.skinTypeCount + ")";
        this._curUse.active = this._unlock;
        this.checkCur();
        $resourceManager.default.Instance.loadRes(
            "sprite/skin/skin_" + e,
            cc.SpriteFrame,
            $gameConst.Bundles.MainPack
        ).then(function (e) {
            if (e && t.node && t.node.isValid) {
                t.sprite.spriteFrame = e;
            }
        });
    };
    t.prototype.checkCur = function () {
        var e = this;
        this._gou.active = $gameStorageManager.default.Instance.sceneSkin == this._id;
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
    };
    t.prototype.btnEventClick = function () {
        if (this._unlock && $gameStorageManager.default.Instance.sceneSkin != this._id) {
            $soundManager.default.Instance.PlaySound($typeManager.SoundKey.btn_click, !1, $gameConst.Bundles.Audio);
            $gameStorageManager.default.Instance.sceneSkin = this._id;
            $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.CheckSceneSkinCur);
            $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.UpdateSceneBg);
            $gameStorageManager.default.Instance.syncData();
        }
    };
    __decorate([y(cc.Node)], t.prototype, "nameBg", void 0);
    __decorate([y(cc.Label)], t.prototype, "nameLabel", void 0);
    __decorate([y(cc.Sprite)], t.prototype, "sprite", void 0);
    __decorate([y(cc.Node)], t.prototype, "lock", void 0);
    __decorate([y(cc.Label)], t.prototype, "proLabel", void 0);
    return __decorate([g], t);
})(cc.Component);
exports.default = _;
