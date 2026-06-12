var a;
var r = cc._decorator;
var s = r.ccclass;
var l =
    (r.property,
    (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            t.container = null;
            t.willClose = !1;
            t.canReuse = !1;
            return t;
        }
        __extends(t, e);
        Object.defineProperty(t.prototype, "WillClose", {
            get: function () {
                return this.willClose;
            },
            set: function (e) {
                this.willClose = e;
            },
            enumerable: !1,
            configurable: !0
        });
        Object.defineProperty(t.prototype, "CanReuse", {
            get: function () {
                return this.canReuse;
            },
            set: function (e) {
                this.canReuse = e;
            },
            enumerable: !1,
            configurable: !0
        });
        t.prototype.onLoad = function () {
            this.onUILoad();
        };
        t.prototype.onEnable = function () {
            this.onUIEnable();
        };
        t.prototype.onDisable = function () {
            this.onUIDisable();
            this.unscheduleAllCallbacks();
        };
        t.prototype.start = function () {
            this.onUIStart();
        };
        t.prototype.onDestroy = function () {
            this.onUIDestroy();
        };
        t.prototype.update = function (e) {
            this.onUpdate(e);
        };
        t.prototype.onUILoad = function () {};
        t.prototype.onUIEnable = function () {};
        t.prototype.onUIDisable = function () {};
        t.prototype.onUIStart = function () {};
        t.prototype.onUIDestroy = function () {};
        t.prototype.onUpdate = function () {};
        t.prototype.init = function () {
            var e = [];
            for (var t = 0; t < arguments.length; t++) {
                e[t] = arguments[t];
            }
        };
        t.prototype.openPanelAnim = function (e) {
            var t = this.node.getChildByName("Containter");
            if (t && t.getComponent(cc.Animation)) {
                t.getComponent(cc.Animation).play("ani_tongyongtanchuang_1");
                this.scheduleOnce(function () {
                    if (e) {
                        e();
                    }
                }, 0.4);
            } else {
                if (e) {
                    e();
                }
            }
        };
        t.prototype.closePanelAnim = function (e) {
            var t = this.node.getChildByName("Containter");
            if (t && t.getComponent(cc.Animation)) {
                t.getComponent(cc.Animation).play("ani_tongyongtanchuang_2");
                this.scheduleOnce(function () {
                    if (e) {
                        e();
                    }
                }, 0.4);
            } else {
                if (e) {
                    e();
                }
            }
        };
        return __decorate([s], t);
    })(cc.Component));
exports.default = l;
