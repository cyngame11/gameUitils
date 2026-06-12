var $tools = require("./Tools");
var $linkGameManager = require("./LinkGameManager");
var $typeManager = require("./TypeManager");
var s = cc._decorator.ccclass;
var l = (function () {
    var e;

    function t() {
        this.DoubleCount = 0;
        this.Start_LinkNums = [];
        this.LinkNums = [];
        this.movestate = null;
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
    t.prototype.checkPointStraight = function (e, t) {
        var n = [];
        if (e.x == t.x) {
            var a;
            if (e.y > t.y) {
                a = e;
            } else {
                a = t;
            }
            var o;
            if (e.y < t.y) {
                o = e;
            } else {
                o = t;
            }
            var i = a.y - 1;
            var r = !1;
            if (i == o.y) {
                return {
                    result: !0,
                    path: n
                };
            }
            for (; i >= 0 && i != o.y; ) {
                if (null != (l = this.LinkNums[i][e.x]) && 0 != l) {
                    r = !0;
                    break;
                }
                n.push({
                    x: e.x,
                    y: i
                });
                i--;
            }
            if (0 == r) {
                return {
                    result: !0,
                    path: n
                };
            }
            n = [];
        } else if (e.y == t.y) {
            if (e.x > t.x) {
                a = e;
            } else {
                a = t;
            }
            if (e.x < t.x) {
                o = e;
            } else {
                o = t;
            }
            var s = a.x - 1;
            r = !1;
            if (s == o.x) {
                return {
                    result: !0,
                    path: n
                };
            }
            for (; s >= 0 && s != o.x; ) {
                var l;
                if (null != (l = this.LinkNums[e.y][s]) && 0 != l) {
                    r = !0;
                    break;
                }
                n.push({
                    x: s,
                    y: e.y
                });
                s--;
            }
            if (0 == r) {
                return {
                    result: !0,
                    path: n
                };
            }
            n = [];
        }
        return {
            result: !1,
            path: n
        };
    };
    t.prototype.checkOneInflexionPoint = function (e, t) {
        if (e.x == t.x || e.y == t.y) {
            return {
                result: !1,
                path: []
            };
        }
        var n = {
            x: e.x,
            y: t.y
        };
        var a = {
            x: t.x,
            y: e.y
        };
        var o = this.LinkNums[n.y][n.x];
        var i = this.LinkNums[a.y][a.x];
        var r = [];
        if (null == o || 0 == o) {
            var s = this.checkPointStraight(e, n);
            var l = this.checkPointStraight(n, t);
            if (s.result && l.result) {
                return {
                    result: !0,
                    path: (r = r.concat(s.path, [n], l.path))
                };
            }
            r = [];
        }
        if (null == i || 0 == i) {
            s = this.checkPointStraight(e, a);
            l = this.checkPointStraight(a, t);
            if (s.result && l.result) {
                return {
                    result: !0,
                    path: (r = r.concat(s.path, [a], l.path))
                };
            }
            r = [];
        }
        return {
            result: !1,
            path: r
        };
    };
    t.prototype.checkTwoInflexionPoint = function (e, t) {
        var n = [];
        for (
            var a = e.x + 1;
            a < this.LinkNums[0].length && (null == this.LinkNums[e.y][a] || 0 == this.LinkNums[e.y][a]);

        ) {
            n.push({
                x: a,
                y: e.y
            });
            if (
                (i = this.checkOneInflexionPoint(
                    {
                        x: a,
                        y: e.y
                    },
                    t
                )).result
            ) {
                return {
                    result: !0,
                    path: (n = n.concat(i.path))
                };
            }
            a++;
        }
        n = [];
        for (a = e.x - 1; a >= 0 && (null == this.LinkNums[e.y][a] || 0 == this.LinkNums[e.y][a]); ) {
            n.push({
                x: a,
                y: e.y
            });
            if (
                (i = this.checkOneInflexionPoint(
                    {
                        x: a,
                        y: e.y
                    },
                    t
                )).result
            ) {
                return {
                    result: !0,
                    path: (n = n.concat(i.path))
                };
            }
            a--;
        }
        n = [];
        for (
            var o = e.y + 1;
            o < this.LinkNums.length && (null == this.LinkNums[o][e.x] || 0 == this.LinkNums[o][e.x]);

        ) {
            n.push({
                x: e.x,
                y: o
            });
            if (
                (i = this.checkOneInflexionPoint(
                    {
                        x: e.x,
                        y: o
                    },
                    t
                )).result
            ) {
                return {
                    result: !0,
                    path: (n = n.concat(i.path))
                };
            }
            o++;
        }
        n = [];
        for (o = e.y - 1; o >= 0 && (null == this.LinkNums[o][e.x] || 0 == this.LinkNums[o][e.x]); ) {
            var i;
            n.push({
                x: e.x,
                y: o
            });
            if (
                (i = this.checkOneInflexionPoint(
                    {
                        x: e.x,
                        y: o
                    },
                    t
                )).result
            ) {
                return {
                    result: !0,
                    path: (n = n.concat(i.path))
                };
            }
            o--;
        }
        return {
            result: !1,
            path: n
        };
    };
    t.prototype.checkRemove = function (e, t) {
        var n = this.checkPointStraight(e, t);
        return (
            !!n.result ||
            !!(n = this.checkOneInflexionPoint(e, t)).result ||
            !!(n = this.checkTwoInflexionPoint(e, t)).result
        );
    };
    t.prototype.leftRigth = function () {
        if (this.movestate == $typeManager.MoveDir.left || this.movestate == $typeManager.MoveDir.right) {
            for (var e = 1; e < this.LinkNums.length - 1; e++) {
                var t = [];
                var n = [];
                for (var a = 1; a < this.LinkNums[e].length - 1; a++) {
                    var o = this.LinkNums[e][a];
                    if (null != o) {
                        t.push(o);
                    } else {
                        n.push(null);
                    }
                }
                this.LinkNums[e] = [];
                if (this.movestate == $typeManager.MoveDir.left) {
                    this.LinkNums[e] = this.LinkNums[e].concat(null, t, n, null);
                } else {
                    this.LinkNums[e] = this.LinkNums[e].concat(null, n, t, null);
                }
            }
        }
    };
    t.prototype.upDown = function () {
        for (var e = 1; e < this.LinkNums[0].length - 1; e++) {
            var t = [];
            for (var n = 1; n < this.LinkNums.length - 1; n++) {
                var a = this.LinkNums[n][e];
                if (null != a) {
                    t.push(a);
                }
            }
            if (this.movestate == $typeManager.MoveDir.up) {
                for (n = 1; n < this.LinkNums.length - 1; n++) {
                    var o = t.shift();
                    this.LinkNums[n][e] = o || null;
                }
            } else {
                for (n = this.LinkNums.length - 2; n > 0; n--) {
                    o = t.pop();
                    this.LinkNums[n][e] = o || null;
                }
            }
        }
    };
    t.prototype.checkMove = function (e, t) {
        var n;
        var a;
        var s;
        var l;
        var c = $linkGameManager.default.Instance.getConfByLV();
        var u = c.Brick_Move[1][1];
        if (u > 4) {
            if (null == this.movestate) {
                if (6 == u) {
                    this.movestate = $typeManager.MoveDir.down;
                } else {
                    if (9 == u) {
                        this.movestate = $tools.default.RandomInt(0, 4);
                    } else {
                        this.movestate = $typeManager.MoveDir.left;
                    }
                }
            }
            switch (this.movestate) {
                case $typeManager.MoveDir.left:
                case $typeManager.MoveDir.right:
                    this.leftRigth();
                    break;
                case $typeManager.MoveDir.down:
                case $typeManager.MoveDir.up:
                    this.upDown();
            }
            switch (u) {
                case 5:
                    if (this.movestate == $typeManager.MoveDir.left) {
                        this.movestate = $typeManager.MoveDir.right;
                    } else {
                        this.movestate = $typeManager.MoveDir.left;
                    }
                    break;
                case 6:
                    if (this.movestate == $typeManager.MoveDir.down) {
                        this.movestate = $typeManager.MoveDir.up;
                    } else {
                        this.movestate = $typeManager.MoveDir.down;
                    }
                    break;
                case 7:
                    if (this.movestate == $typeManager.MoveDir.left) {
                        this.movestate = $typeManager.MoveDir.up;
                    } else {
                        if (this.movestate == $typeManager.MoveDir.up) {
                            this.movestate = $typeManager.MoveDir.right;
                        } else {
                            if (this.movestate == $typeManager.MoveDir.right) {
                                this.movestate = $typeManager.MoveDir.down;
                            } else {
                                this.movestate == $typeManager.MoveDir.down &&
                                    (this.movestate = $typeManager.MoveDir.left);
                            }
                        }
                    }
                    break;
                case 8:
                    if (this.movestate == $typeManager.MoveDir.left) {
                        this.movestate = $typeManager.MoveDir.down;
                    } else {
                        if (this.movestate == $typeManager.MoveDir.down) {
                            this.movestate = $typeManager.MoveDir.right;
                        } else {
                            if (this.movestate == $typeManager.MoveDir.right) {
                                this.movestate = $typeManager.MoveDir.up;
                            } else {
                                this.movestate == $typeManager.MoveDir.up &&
                                    (this.movestate = $typeManager.MoveDir.left);
                            }
                        }
                    }
                    break;
                case 9:
                    this.movestate = $tools.default.RandomInt(0, 4);
            }
        } else {
            for (var f = 0; f < this.LinkNums.length; f++) {
                for (var h = 0; h < this.LinkNums[f].length; h++) {
                    if (null != this.LinkNums[f][h] && (f == e.y || f == t.y || h == e.x || h == t.x)) {
                        switch (c.Brick_Move[f][h]) {
                            case 1:
                                for (
                                    var p = 0, d = h - 1;
                                    d > 0 && c.Brick_Move[f][h] == c.Brick_Move[f][d] && null == this.LinkNums[f][d];

                                ) {
                                    p++;
                                    d--;
                                }
                                for (var g = 0; g < p; g++) {
                                    n = [this.LinkNums[f][h - g - 1], this.LinkNums[f][h - g]];
                                    this.LinkNums[f][h - g] = n[0];
                                    this.LinkNums[f][h - g - 1] = n[1];
                                }
                                break;
                            case 2:
                                p = 0;
                                for (
                                    var y = f - 1;
                                    y > 0 && null == this.LinkNums[y][h] && c.Brick_Move[f][h] == c.Brick_Move[y][h];

                                ) {
                                    p++;
                                    y--;
                                }
                                for (g = 0; g < p; g++) {
                                    var _ = f - g;
                                    var v = f - g - 1;
                                    a = [this.LinkNums[v][h], this.LinkNums[_][h]];
                                    this.LinkNums[_][h] = a[0];
                                    this.LinkNums[v][h] = a[1];
                                }
                        }
                    }
                }
            }
            for (f = this.LinkNums.length - 1; f >= 0; f--) {
                for (h = this.LinkNums[f].length - 1; h >= 0; h--) {
                    if (null != this.LinkNums[f][h] && (f == e.y || f == t.y || h == e.x || h == t.x)) {
                        switch (c.Brick_Move[f][h]) {
                            case 3:
                                for (
                                    p = 0, d = h + 1;
                                    d < this.LinkNums[f].length - 1 &&
                                    c.Brick_Move[f][h] == c.Brick_Move[f][d] &&
                                    null == this.LinkNums[f][d];

                                ) {
                                    p++;
                                    d++;
                                }
                                for (g = 0; g < p; g++) {
                                    s = [this.LinkNums[f][h + g + 1], this.LinkNums[f][h + g]];
                                    this.LinkNums[f][h + g] = s[0];
                                    this.LinkNums[f][h + g + 1] = s[1];
                                }
                                break;
                            case 4:
                                for (
                                    p = 0, y = f + 1;
                                    y < this.LinkNums.length - 1 &&
                                    null == this.LinkNums[y][h] &&
                                    c.Brick_Move[f][h] == c.Brick_Move[y][h];

                                ) {
                                    p++;
                                    y++;
                                }
                                for (g = 0; g < p; g++) {
                                    _ = f + g;
                                    v = f + g + 1;
                                    l = [this.LinkNums[v][h], this.LinkNums[_][h]];
                                    this.LinkNums[_][h] = l[0];
                                    this.LinkNums[v][h] = l[1];
                                }
                        }
                    }
                }
            }
        }
    };
    t.prototype.removeCheck = function (e) {
        var t = $linkGameManager.default.Instance.getConfByLV();
        var n = t.Brick_Layout.length;
        var a = t.Brick_Layout[0].length;
        for (var o = 0; o < n; o++) {
            for (var r = 0; r < a; r++) {
                null == this.LinkNums[o] && ((this.LinkNums[o] = []), (this.Start_LinkNums[o] = []));
                if (0 != o && o != n - 1 && 0 != r && r != a - 1) {
                    if (1 == t.Brick_Layout[o][r]) {
                        var s = e.shift();
                        this.LinkNums[o][r] = s;
                        this.Start_LinkNums[o][r] = s;
                    } else {
                        this.LinkNums[o][r] = null;
                        this.Start_LinkNums[o][r] = null;
                    }
                } else {
                    this.LinkNums[o][r] = null;
                    this.Start_LinkNums[o][r] = null;
                }
            }
        }
        for (
            this.DoubleCount = $linkGameManager.default.Instance.DoubleCount;
            this.DoubleCount > 0 && 0 != this.atuoRemove();

        ) {}
        if (this.DoubleCount <= 0) {
            return {
                result: !0,
                Start_LinkNums: this.Start_LinkNums
            };
        } else {
            return {
                result: !1,
                Start_LinkNums: this.Start_LinkNums
            };
        }
    };
    t.prototype.atuoRemove = function () {
        for (var e = 0; e < this.LinkNums.length; e++) {
            for (var t = 0; t < this.LinkNums[e].length; t++) {
                var n = this.LinkNums[e][t];
                if (null != n) {
                    for (var a = 0; a < this.LinkNums.length; a++) {
                        for (var o = 0; o < this.LinkNums[a].length; o++) {
                            var i = this.LinkNums[a][o];
                            if (
                                null != i &&
                                (t != o || e != a) &&
                                n == i &&
                                this.checkRemove(
                                    {
                                        x: t,
                                        y: e
                                    },
                                    {
                                        x: o,
                                        y: a
                                    }
                                )
                            ) {
                                this.LinkNums[e][t] = null;
                                this.LinkNums[a][o] = null;
                                this.DoubleCount--;
                                this.checkMove(
                                    {
                                        x: t,
                                        y: e
                                    },
                                    {
                                        x: o,
                                        y: a
                                    }
                                );
                                return !0;
                            }
                        }
                    }
                }
            }
        }
        return !1;
    };
    t._instance = null;
    return (e = __decorate([s], t));
})();
exports.default = l;
