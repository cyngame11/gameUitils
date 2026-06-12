var a;
var $monitorManager = require("./MonitorManager");
var $resourceManager = require("./ResourceManager");
var $skinManager = require("./SkinManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var $skinSceneItem = require("./SkinSceneItem");
var $skinZuanItem = require("./SkinZuanItem");
var v = cc._decorator;
var m = v.ccclass;
var b = v.property;
var I = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnClose = null;
        t.btnScene = null;
        t.btnZuan = null;
        t.select = null;
        t.sceneScv = null;
        t.sceneContent = null;
        t.sceneItem = null;
        t.zuanScv = null;
        t.zuanContent = null;
        t.zuanItem = null;
        t._skinType = 0;
        t.loadZuanIconList = [];
        t._loadIndex = 0;
        t._loadDTime = 0;
        t._sceneInit = !1;
        t._zuanInit = !1;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {};
    t.prototype.onUIEnable = function () {
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnCloseEvent, this);
        this.btnScene.on(cc.Node.EventType.TOUCH_END, this.btnEventScene, this);
        this.btnZuan.on(cc.Node.EventType.TOUCH_END, this.btnEventZuan, this);
    };
    t.prototype.onUIDisable = function () {
        this.btnClose.off(cc.Node.EventType.TOUCH_END, this.btnCloseEvent, this);
        this.btnScene.off(cc.Node.EventType.TOUCH_END, this.btnEventScene, this);
        this.btnZuan.off(cc.Node.EventType.TOUCH_END, this.btnEventZuan, this);
    };
    t.prototype.onUIStart = function () {
        this.sceneItem.active = !1;
        this.zuanItem.active = !1;
        this.btnEventZuan();

        console.log("sns====================SKINSTOREPAGEAD");

        if (typeof SdkTool !== 'undefined' && SdkTool && SdkTool.showKSAdPool) {
            try {
                // 调用接口并传入参数
                SdkTool.showKSAdPool("SKINSTOREPAGEAD",(res)=>{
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
    t.prototype.onUpdate = function (e) {
        this._loadDTime += e;
        if (this.loadZuanIconList[this._loadIndex] && this._loadDTime >= 0.007) {
            this.loadIcon(
                this.loadZuanIconList[this._loadIndex].chapter,
                this.loadZuanIconList[this._loadIndex].id,
                this.loadZuanIconList[this._loadIndex].sprite
            );
            this._loadIndex++;
            this._loadDTime = 0;
        }
        if (this._loadDTime > 1) {
            this._loadDTime = 0;
        }
    };
    t.prototype.loadIcon = function (e, t, n) {
        return __awaiter(this, void 0, void 0, function () {
            var a = this;
            return __generator(this, function () {
                $resourceManager.default.Instance.loadRes(
                    "sprite/cards/tile_" + e + "_" + t,
                    cc.SpriteFrame,
                    $gameConst.Bundles.linkgame
                ).then(function (e) {
                    if (e && a.node && a.node.isValid) {
                        n.spriteFrame = e;
                    }
                });
                return [2];
            });
        });
    };
    t.prototype.btnCloseEvent = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.SkinPanel);
                return [2];
            });
        });
    };
    t.prototype.btnEventScene = function () {
        if (1 != this._skinType) {
            this._skinType = 1;
            this.select.setParent(this.btnScene);
            this.select.setPosition(0, 0);
            this.select.setSiblingIndex(0);
            this.showSkin();
        }
    };
    t.prototype.btnEventZuan = function () {
        if (2 != this._skinType) {
            this._skinType = 2;
            this.select.setParent(this.btnZuan);
            this.select.setPosition(0, 0);
            this.select.setSiblingIndex(0);
            this.showSkin();
            this.scheduleOnce(function () {
                $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.CheckSceneSkinCur);
            });
        }
    };
    t.prototype.showSkin = function () {
        this.sceneScv.active = 1 == this._skinType;
        this.zuanScv.active = 2 == this._skinType;
        if (1 == this._skinType) {
            this.initSceneSkin();
        }
        if (2 == this._skinType) {
            this.initZuanSkin();
        }
    };
    t.prototype.initSceneSkin = function () {
        if (!this._sceneInit) {
            this._sceneInit = !0;
            var e = $skinManager.default.Instance.skinIdArr;
            $sDKUtils.SDKUtils.log("idarr:", e);
            for (var t = 0; t < e.length; t++) {
                var n = cc.instantiate(this.sceneItem);
                n.active = !0;
                n.setParent(this.sceneContent);
                n.getComponent($skinSceneItem.default).init(e[t]);
            }
        }
    };
    t.prototype.initZuanSkin = function () {
        if (!this._zuanInit) {
            this._zuanInit = !0;
            var e = $skinManager.default.Instance.skinIdArr;
            for (var t = 0; t < e.length; t++) {
                var n = cc.instantiate(this.zuanItem);
                n.active = !0;
                n.setParent(this.zuanContent);
                n.getComponent($skinZuanItem.default).init(e[t]);
            }
        }
    };
    __decorate([b(cc.Node)], t.prototype, "btnClose", void 0);
    __decorate([b(cc.Node)], t.prototype, "btnScene", void 0);
    __decorate([b(cc.Node)], t.prototype, "btnZuan", void 0);
    __decorate([b(cc.Node)], t.prototype, "select", void 0);
    __decorate([b(cc.Node)], t.prototype, "sceneScv", void 0);
    __decorate([b(cc.Node)], t.prototype, "sceneContent", void 0);
    __decorate([b(cc.Node)], t.prototype, "sceneItem", void 0);
    __decorate([b(cc.Node)], t.prototype, "zuanScv", void 0);
    __decorate([b(cc.Node)], t.prototype, "zuanContent", void 0);
    __decorate([b(cc.Node)], t.prototype, "zuanItem", void 0);
    return __decorate([m], t);
})($uIBase.default);
exports.default = I;
