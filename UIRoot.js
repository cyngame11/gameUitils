var a;
exports.GameNode = void 0;
var l;
var c;
var $gamePool = require("./GamePool");
var $resourceManager = require("./ResourceManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $tools = require("./Tools");
var $toastController = require("./ToastController");
var y = cc._decorator;
var _ = y.ccclass;
var v =
    (y.property,
    (function (e) {
        var t;

        function n() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            t._currSceneName = "";
            t._uiList = new Map();
            t._uiLoadingPromise = {};
            t.instanceCache = new Map();
            return t;
        }
        __extends(n, e);
        t = n;
        Object.defineProperty(n, "Instance", {
            get: function () {
                return t._instance;
            },
            enumerable: !1,
            configurable: !0
        });
        n.prototype.onLoad = function () {
            cc.game.addPersistRootNode(this.node);
            if (t._instance) {
                //
            } else {
                t._instance = this;
            }
            var e = cc.director.getScene().getChildByName("Canvas");
            if (e) {
                this.node.setPosition(e.getPosition());
                this.node.width = e.width;
                this.node.height = e.height;
            }
        };
        n.prototype.start = function () {
            this.checkScene();
        };
        n.prototype.update = function () {};
        n.prototype.checkScene = function () {
            var e = cc.director.getScene().name;
            if (this._currSceneName !== e) {
                this._currSceneName = e;
            }
        };
        n.prototype.openUI = function (e, t, n, a) {
            if (void 0 === n) {
                n = null;
            }
            var o = [];
            for (var i = 4; i < arguments.length; i++) {
                o[i - 4] = arguments[i];
            }
            return __awaiter(this, void 0, Promise, function () {
                var i;
                var c;
                var h = this;
                return __generator(this, function () {
                    i = e.bundle + "_" + e.prefabUrl;
                    $sDKUtils.SDKUtils.log("打开弹窗:", i);
                    return this._uiLoadingPromise[i]
                        ? [2, this._uiLoadingPromise[i]]
                        : ((c = new Promise(function (c) {
                              return __awaiter(h, void 0, void 0, function () {
                                  var r;
                                  var h;
                                  var d;
                                  var g;
                                  var y;
                                  var _;
                                  return __generator(this, function (s) {
                                      switch (s.label) {
                                          case 0:
                                              r = this.getSceneName();
                                              if (null != (h = this._uiList.get(i)) && 0 == h.isValid) {
                                                  h = null;
                                              }
                                              return h
                                                  ? [3, 2]
                                                  : (this._uiList.set(i, null),
                                                    e.pool &&
                                                        "" !== e.pool &&
                                                        (h = $gamePool.default.Instance.getPools(e.pool)),
                                                    h
                                                        ? [3, 2]
                                                        : [
                                                              4,
                                                              $resourceManager.default.Instance.loadRes(
                                                                  e.prefabUrl,
                                                                  cc.Prefab,
                                                                  e.bundle
                                                              )
                                                          ]);
                                          case 1:
                                              d = s.sent();
                                              g = this.getSceneName();
                                              if (r !== g) {
                                                  console.warn("key:", i, " 弹窗加载过程中,切换了场景...");
                                                  this.cleanUILoadingPromise(i);
                                                  c(null);
                                                  return [2];
                                              }
                                              if (!d) {
                                                  console.warn("key:", i, " 加载资源出错...");
                                                  this.cleanUILoadingPromise(i);
                                                  c(null);
                                                  return [2];
                                              }
                                              $sDKUtils.SDKUtils.log("openUI==>loadRes  key:", i);
                                              h = cc.instantiate(d);
                                              s.label = 2;
                                          case 2:
                                              y = null;
                                              if ((y = "string" == typeof t ? this.getParentNode(t) : t)) {
                                                  //
                                              } else {
                                                  console.warn("parent 节点丢失");
                                                  y = this.getParentNode(l.UIController);
                                              }
                                              h.setParent(y);
                                              this._uiList.set(i, h);
                                              if (n) {
                                                  n();
                                              }
                                              return e.object && "" !== e.object
                                                  ? ((_ = h.getComponent("" + e.object)),
                                                    this.addInstance("" + e.object, _),
                                                    _ && null != a && "" !== a && _["" + a]
                                                        ? [4, _["" + a].apply(_, o)]
                                                        : [3, 4])
                                                  : [3, 4];
                                          case 3:
                                              s.sent();
                                              s.label = 4;
                                          case 4:
                                              $sDKUtils.SDKUtils.log("弹窗:", i, " 打开成功");
                                              this.cleanUILoadingPromise(i);
                                              c(h);
                                              return [2];
                                      }
                                  });
                              });
                          })),
                          (this._uiLoadingPromise[i] = c),
                          [2, c]);
                });
            });
        };
        n.prototype.cleanUILoadingPromise = function (e) {
            var t = this;
            setTimeout(function () {
                t._uiLoadingPromise[e] = null;
            }, 0);
        };
        n.prototype.closeUI = function (e, t, n) {
            if (void 0 === t) {
                t = !0;
            }
            return __awaiter(this, void 0, void 0, function () {
                var a;
                var o;
                return __generator(this, function () {
                    a = e.bundle + "_" + e.prefabUrl;
                    $sDKUtils.SDKUtils.log("关闭弹窗 key:", a);
                    if ((o = this._uiList.get(a))) {
                        this._uiList.set(a, null);
                        if (o.isValid) {
                            if (e.pool && "" != e.pool && !t) {
                                $gamePool.default.Instance.putPools(e.pool, o);
                            } else {
                                o.removeFromParent(), o.destroy();
                            }
                        }
                    }
                    if (e.object && "" !== e.object) {
                        this.removeInstance("" + e.object);
                    }
                    if (n) {
                        n();
                    }
                    return [2];
                });
            });
        };
        n.prototype.showToast = function (e, n, a) {
            if (void 0 === n) {
                n = !1;
            }
            if (void 0 === a) {
                a = 2e3;
            }
            return __awaiter(this, void 0, void 0, function () {
                var n;
                var o;
                return __generator(this, function () {
                    if (null == e || "" == e) {
                        //
                    } else {
                        n = function (n) {
                            var o = t.Instance.getCanvas();
                            n.setParent(t.Instance.getParentNode(l.Tips));
                            n.getComponent($toastController.default).reuse();
                            n.getComponent($toastController.default).showToast(e, a / 1500);
                            var i = o.getChildByName("Main Camera");
                            if (i) {
                                var r = $tools.default.convertNodeSpaceAR(n, i);
                                n.x = r.x;
                            }
                        };
                        if (null == (o = $gamePool.default.Instance.getPools($gameConst.Pools.Toast))) {
                            $resourceManager.default.Instance.loadRes("toast/prefab/Toast", cc.Prefab, null).then(
                                function (e) {
                                    var t = cc.instantiate(e);
                                    n(t);
                                }
                            );
                        } else {
                            n(o);
                        }
                    }
                    return [2];
                });
            });
        };
        n.prototype.getParentNode = function (e) {
            var t = cc.director.getScene();
            if (!t) {
                return this.node;
            }
            var n = t.getChildByName("Canvas");
            if (n) {
                return (
                    (e &&
                        "" != e &&
                        (e == l.GamePanel
                            ? n.getChildByName($gameConst.Panels.GameController).getChildByName(e)
                            : n.getChildByName(e))) ||
                    n
                );
            } else {
                return this.node;
            }
        };
        n.prototype.getSceneName = function () {
            return cc.director.getScene().name;
        };
        n.prototype.getCanvas = function () {
            return cc.director.getScene().getChildByName("Canvas");
        };
        n.prototype.getInstance = function (e) {
            var t = null;
            if (
                this.instanceCache.has(e) &&
                null != this.instanceCache.get(e) &&
                null != this.instanceCache.get(e).node &&
                this.instanceCache.get(e).node.isValid
            ) {
                t = this.instanceCache.get(e);
            }
            return t;
        };
        n.prototype.addInstance = function (e, t) {
            $sDKUtils.SDKUtils.log("register instance:", e);
            this.instanceCache.set(e, t);
        };
        n.prototype.removeInstance = function (e) {
            if (this.instanceCache.has(e)) {
                this.instanceCache.set(e, null);
            }
        };
        n._instance = null;
        return (t = __decorate([_], n));
    })(cc.Component));
exports.default = v;
(c = l = exports.GameNode || (exports.GameNode = {})).GameController = "GameController";
c.UIController = "UIController";
c.Layar = "Layar";
c.Tips = "Tips";
c.GamePanel = "GamePanel";
