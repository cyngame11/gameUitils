var a;
var r = cc._decorator;
var s = r.ccclass;
var l =
    (r.property,
    (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            t._clickCount = 0;
            return t;
        }
        __extends(t, e);
        t.prototype.onLoad = function () {
            this.node.on(cc.Node.EventType.TOUCH_START, this.onMouseDown, this);
            this.node._touchListener.setSwallowTouches(!1);
        };
        t.prototype.start = function () {};
        t.prototype.onMouseDown = function () {};
        return __decorate([s], t);
    })(cc.Component));
exports.default = l;
