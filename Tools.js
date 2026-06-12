var o = cc._decorator;
var i = o.ccclass;
var r =
    (o.property,
    (function () {
        function e() {}
        e.convertNodeSpaceAR = function (e, t) {
            return e.parent.convertToNodeSpaceAR(t.parent.convertToWorldSpaceAR(t.position));
        };
        e.postopos = function () {};
        e.caculAngle = function (e, t) {
            var n = t.x - e.x;
            var a = t.y - e.y;
            return (-cc.v2(n, a).signAngle(cc.v2(1, 0)) / Math.PI) * 180;
        };
        e.Distance = function (e, t) {
            return Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
        };
        e.getStrForNum = function (e, t) {
            if (void 0 === t) {
                t = 5;
            }
            if (!e || 0 == e.length || !t) {
                return "";
            }
            var n = "";
            for (var a = 0; a < t; a++) {
                if (e[a]) {
                    n += e[a];
                }
            }
            return n;
        };
        e.getCirclePoints = function (e, t, n, a) {
            if (void 0 === a) {
                a = 60;
            }
            var o = [];
            var i = (Math.PI / 180) * Math.round(360 / n);
            for (var r = 0; r < n; r++) {
                var s = t.x + e * Math.sin(i * r);
                var l = t.y + e * Math.cos(i * r);
                o.unshift(cc.v3(s + (Math.random() * a - a / 2), l + (Math.random() * a - a / 2), 0));
            }
            return o;
        };
        e.RandomInt = function (e, t) {
            var n = t - e;
            return Math.floor(Math.random() * n + e);
        };
        e.setGray = function (e, t, n) {
            var a = this;
            if (void 0 === t) {
                t = !0;
            }
            if (void 0 === n) {
                n = !0;
            }
            var o = e;
            var i;
            if (t) {
                i = cc.Material.BUILTIN_NAME.GRAY_SPRITE;
            } else {
                i = cc.Material.BUILTIN_NAME.SPRITE;
            }
            var r = cc.Material.getBuiltinMaterial(i + "");
            if (e instanceof cc.Node) {
                (o = e.getComponent(cc.Sprite)) && o.setMaterial(0, r);
                (o = e.getComponent(cc.Label)) && o.setMaterial(0, r);
                n &&
                    e.children.forEach(function (e) {
                        a.setGray(e, t, n);
                    }, this);
            } else {
                o.setMaterial(0, r);
            }
        };
        e.DecimalsIntegerPercent = function (e, t) {
            if (e >= 1) {
                return 100 * e + "%";
            }
            if (0 == e) {
                return "0%";
            }
            var n = e.toString();
            n = n.padEnd(4, "0");
            if (t) {
                n = n.slice(0, 4 + t);
            }
            var a = n.indexOf(".");
            var o = n.length - a - 1;
            var i = n.split(".");
            i[1] = i[1].padEnd(o, "0");
            var r = Number(i[1]);
            if (null != n[a + 2 + 1]) {
                var s = a + 2 + 1;
                r /= Math.pow(10, n.length - s);
            }
            return r + "%";
        };
        e.getBoundingBoxToWorldWithoutChild = function (e) {
            var t = e.getBoundingBox();
            var n = new cc.Mat4();
            e.parent.getWorldMatrix(n);
            var a = new cc.Rect();
            t.transformMat4(a, n);
            return a;
        };
        e.remainingTime = function () {
            var e = new Date();
            var t = new Date(e);
            t.setHours(23, 59, 59, 999);
            var n = t.getTime() - e.getTime();
            var a = Math.floor(n / 36e5);
            var o = Math.floor((n % 36e5) / 6e4);
            var i = Math.floor((n % 6e4) / 1e3);
            return (
                a.toString().padStart(2, "0") +
                ":" +
                o.toString().padStart(2, "0") +
                ":" +
                i.toString().padStart(2, "0")
            );
        };
        e.timeToString = function (e) {
            Math.floor(e / 3600);
            var t = Math.floor((e % 3600) / 60);
            var n = Math.floor(e % 60);
            return t.toString().padStart(2, "0") + ":" + n.toString().padStart(2, "0");
        };
        e.sortArr = function (e, t) {
            var n = e.length;
            if (n <= 1) {
                return e;
            }
            for (var a = 0; a < n - 1; a++) {
                for (var o = a + 1; o < n; o++) {
                    if (t) {
                        if (e[a] > e[o]) {
                            var i = e[a];
                            e[a] = e[o];
                            e[o] = i;
                        }
                    } else if (e[a] < e[o]) {
                        var r = e[a];
                        e[a] = e[o];
                        e[o] = r;
                    }
                }
            }
            return e;
        };
        e.reflect = function (e, t) {
            var n = new cc.Vec2();
            cc.Vec2.multiplyScalar(n, t, 2);
            cc.Vec2.multiplyScalar(n, n, cc.Vec2.dot(e, t));
            cc.Vec2.subtract(n, e, n);
            return n;
        };
        e.angleToVector = function (e) {
            var t = cc.misc.degreesToRadians(e);
            return cc.v2(Math.cos(t), Math.sin(t));
        };
        e.vectorToAngle = function (e) {
            var t = Math.atan2(e.y, e.x) * (180 / Math.PI);
            if (t < 0) {
                t += 360;
            }
            return t;
        };
        e.findIntersectionStraight = function (e, t, n, a) {
            var o = e.x;
            var i = e.y;
            var r = t.x;
            var s = t.y;
            var l = n.x;
            var c = n.y;
            var u = a.x;
            var f = a.y;
            var h = s - i;
            var p = o - r;
            var d = h * o + p * i;
            var g = f - c;
            var y = l - u;
            var _ = g * l + y * c;
            var v = h * y - g * p;
            if (0 === v) {
                return null;
            }
            var m = r - o;
            var b = s - i;
            var I = u - l;
            var C = f - c;
            var S = m * C - b * I;
            if (0 === S) {
                return null;
            }
            var k = ((l - o) * C - (c - i) * I) / S;
            var M = ((l - o) * b - (c - i) * m) / S;
            if (!(k >= 0 && k <= 1 && M >= 0 && M <= 1)) {
                return null;
            }
            var P = (y * d - p * _) / v;
            var T = (h * _ - g * d) / v;
            return cc.v2(P, T);
        };
        e.shuffleArray = function (e) {
            var t;
            for (var n = e.length - 1; n > 0; n--) {
                var a = Math.floor(Math.random() * (n + 1));
                t = [e[a], e[n]];
                e[n] = t[0];
                e[a] = t[1];
            }
            return e;
        };
        return __decorate([i], e);
    })());
exports.default = r;
