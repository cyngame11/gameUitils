var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $configManager = require("./ConfigManager");
var l = (function () {
    function e() {
        this.remoteUrl = $configManager.default.Instance.ResourceUrl + "/game-static/g121/";
        this._urlStr = "res/wx1001/remote/";
        this._resCache = {};
        this._maxRetryCount = 3;
        this._bundleCache = {};
        this._firstLoadBundleFinish = 0;
        this._firstLoadBundleFinishMax = 0;
        this._bundleLoadingPromise = {};
        this._resLoadingPromise = {};
    }
    Object.defineProperty(e, "Instance", {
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
    Object.defineProperty(e.prototype, "BundleCache", {
        get: function () {
            return this._bundleCache;
        },
        set: function (e) {
            this._bundleCache = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "FirstLoadBundleFinish", {
        get: function () {
            return this._firstLoadBundleFinish;
        },
        set: function (e) {
            this._firstLoadBundleFinish = e;
        },
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperty(e.prototype, "FirstLoadBundleFinishMax", {
        get: function () {
            return this._firstLoadBundleFinishMax;
        },
        set: function (e) {
            this._firstLoadBundleFinishMax = e;
        },
        enumerable: !1,
        configurable: !0
    });
    e.prototype.initLoadAllBundle = function (t) {
        return __awaiter(this, void 0, void 0, function () {
            var n;
            var a;
            var r;
            var s;
            var l = this;
            return __generator(this, function (o) {
                switch (o.label) {
                    case 0:
                        console.log("开始加载bundle");
                        n = [$gameConst.Bundles.MainPack, $gameConst.Bundles.linkgame];
                        e.Instance.FirstLoadBundleFinishMax = n.length;
                        a = [];
                        n.forEach(function (n) {
                            a.push(
                                l.doLoadBundle(n, function () {
                                    e.Instance.FirstLoadBundleFinish++;
                                    if (t) {
                                        t();
                                    }
                                })
                            );
                        });
                        r = new Date().getTime() / 1e3;
                        return a.length > 0 ? [4, Promise.all(a)] : [3, 2];
                    case 1:
                        o.sent();
                        o.label = 2;
                    case 2:
                        s = new Date().getTime() / 1e3;
                        console.log("[时间] 加载必要bundle花费时间:", s - r);
                        [].forEach(function (e) {
                            l.doLoadBundle(e);
                        });
                        return [2];
                }
            });
        });
    };
    e.prototype.loadOtherBundle = function () {
        return __awaiter(this, void 0, void 0, function () {
            var t;
            return __generator(this, function () {
                t = [];
                [].forEach(function (n) {
                    t.push(e.Instance.doLoadBundle(n));
                });
                if (t.length > 0) {
                    Promise.all(t);
                }
                return [2];
            });
        });
    };
    e.prototype.doLoadBundle = function (e, t, n) {
        var a = this;
        var o = "" + e;
        if (this._bundleLoadingPromise[o]) {
            return this._bundleLoadingPromise[o];
        }
        var i = function (o) {
            if (void 0 === o) {
                o = 0;
            }
            return new Promise(function (r, s) {
                if (a._bundleCache[e]) {
                    r(a._bundleCache[e]);
                } else {
                    var l = e;
                    cc.assetManager.loadBundle(l, function (l, c) {
                        if (l) {
                            if (o < a._maxRetryCount) {
                                console.log(
                                    "加载bundle失败，正在重试（剩余次数：" + (a._maxRetryCount - o - 1) + "）",
                                    e,
                                    "  err:",
                                    l
                                ),
                                    setTimeout(function () {
                                        i(o + 1)
                                            .then(r)
                                            .catch(s);
                                    }, 10);
                            } else {
                                console.log("加载bundle失败，已达到最大重试次数", e, " retryCount:", o, "  err:", l),
                                    n && n(),
                                    s(l);
                            }
                        } else {
                            a._bundleCache[e] = c;
                            console.log("加载bundle成功", e);
                            t && t();
                            r(c);
                        }
                    });
                }
            });
        };
        var r = i()
            .then(function (e) {
                a._bundleLoadingPromise[o] = null;
                return e;
            })
            .catch(function (e) {
                throw ((a._bundleLoadingPromise[o] = null), e);
            });
        this._bundleLoadingPromise[o] = r;
        return r;
    };
    e.prototype.getBundle = function (e) {
        if (this._bundleCache[e]) {
            return this._bundleCache[e];
        }
        var t = cc.assetManager.getBundle(e);
        this._bundleCache[e] = t;
        return t;
    };
    e.prototype.loadRes = function (t, n, i) {
        var r = this;
        var s = i + "_" + t;
        if (this._resLoadingPromise[s]) {
            return this._resLoadingPromise[s];
        }
        var l = function (c) {
            if (void 0 === c) {
                c = 0;
            }
            return new Promise(function (u, f) {
                return __awaiter(r, void 0, void 0, function () {
                    var a;
                    var r = this;
                    return __generator(this, function (o) {
                        switch (o.label) {
                            case 0:
                                if (this._resCache[s]) {
                                    return u(this._resCache[s]), [3, 4];
                                } else {
                                    return [3, 1];
                                }
                            case 1:
                                console.log("加载资源" + t);
                                a = null;
                                return null == i || "" == i
                                    ? [3, 3]
                                    : ((a = this.getBundle(i)), !i || a ? [3, 3] : [4, this.doLoadBundle(i)]);
                            case 2:
                                o.sent();
                                a = this.getBundle(i);
                                o.label = 3;
                            case 3:
                                if (i && !a) {
                                    setTimeout(function () {
                                        e.Instance._resLoadingPromise[s] = null;
                                    }, 0);
                                    u(null);
                                    return [2];
                                }
                                if (a) {
                                    a.load(t, n, function (a, o) {
                                        setTimeout(function () {
                                            e.Instance._resLoadingPromise[s] = null;
                                        }, 0);
                                        if (a) {
                                            if (c < r._maxRetryCount) {
                                                console.log(
                                                    "加载资源失败，正在重试（剩余次数：" +
                                                        (r._maxRetryCount - c - 1) +
                                                        "）",
                                                    t,
                                                    "  err:",
                                                    a
                                                ),
                                                    setTimeout(function () {
                                                        l(c + 1)
                                                            .then(u)
                                                            .catch(f);
                                                    }, 10);
                                            } else {
                                                console.error(
                                                    "加载资源失败，已达到最大重试次数",
                                                    t,
                                                    " retryCount:",
                                                    c,
                                                    "  err:",
                                                    a
                                                ),
                                                    u(null);
                                            }
                                        } else {
                                            if (o) {
                                                (r._resCache[s] = o), u(o);
                                            } else {
                                                console.error("can't load " + t + " " + n), u(null);
                                            }
                                        }
                                    });
                                } else {
                                    cc.resources.load(t, n, function (a, o) {
                                        setTimeout(function () {
                                            e.Instance._resLoadingPromise[s] = null;
                                        }, 0);
                                        if (a) {
                                            if (c < r._maxRetryCount) {
                                                console.log(
                                                    "加载资源失败，正在重试（剩余次数：" +
                                                        (r._maxRetryCount - c - 1) +
                                                        "）",
                                                    t,
                                                    "  err:",
                                                    a
                                                ),
                                                    setTimeout(function () {
                                                        l(c + 1)
                                                            .then(u)
                                                            .catch(f);
                                                    }, 10);
                                            } else {
                                                console.log(
                                                    "加载资源失败，已达到最大重试次数",
                                                    t,
                                                    " retryCount:",
                                                    c,
                                                    "  err:",
                                                    a
                                                ),
                                                    u(null);
                                            }
                                        } else {
                                            if (o) {
                                                (r._resCache[s] = o), u(o);
                                            } else {
                                                console.error("can't load " + t + " " + n), u(null);
                                            }
                                        }
                                    });
                                }
                                o.label = 4;
                            case 4:
                                return [2];
                        }
                    });
                });
            });
        };
        var c = l()
            .then(function (e) {
                r._bundleLoadingPromise[s] = null;
                return e;
            })
            .catch(function (e) {
                throw ((r._bundleLoadingPromise[s] = null), e);
            });
        this._resLoadingPromise[s] = c;
        return c;
    };
    e.prototype.loadRemote = function (t) {
        var n = this;
        var a = "" + t;
        if (this._resLoadingPromise[t]) {
            return this._resLoadingPromise[t];
        }
        if (this._resCache[a]) {
            return new Promise(function (e) {
                e(n._resCache[a]);
            });
        }
        var o = new Promise(function (o) {
            cc.assetManager.loadRemote(t, function (i, s) {
                setTimeout(function () {
                    e.Instance._resLoadingPromise[a] = null;
                }, 0);
                if (i) {
                    $sDKUtils.SDKUtils.log(i.message);
                    o(null);
                } else {
                    if (s) {
                        (n._resCache[t] = s), o(s);
                    } else {
                        o(null);
                    }
                }
            });
        });
        this._resLoadingPromise[a] = o;
        return o;
    };
    e.prototype.setHeadCrossDomain = function (e, t) {
        var n = e;
        if (n && 0 != n.length) {
            var a = new Image();
            a.crossOrigin = "anonymous";
            a.onload = function () {
                var e = new cc.Texture2D();
                e.initWithElement(a);
                var n = new cc.SpriteFrame();
                n.setTexture(e);
                if (t) {
                    t.spriteFrame = n;
                }
            };
            a.onerror = function (e) {
                cc.error("Failed to load image: " + e);
            };
            a.src = n;
        }
    };
    e.prototype.preloadRes = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            return __generator(this, function (t) {
                switch (t.label) {
                    case 0:
                        $sDKUtils.SDKUtils.log("进入游戏前,加载资源");
                        return (e = []).length > 0 ? [4, Promise.all(e)] : [3, 2];
                    case 1:
                        t.sent();
                        t.label = 2;
                    case 2:
                        return [2];
                }
            });
        });
    };
    e.prototype.preloadRes_Gaming = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function () {
                $sDKUtils.SDKUtils.log("进入游戏，加载资源");
                return [2];
            });
        });
    };
    e._instance = null;
    return e;
})();
exports.default = l;
