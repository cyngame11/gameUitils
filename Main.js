var a;
var $configManager = require("./ConfigManager");
var $gameDataManager = require("./GameDataManager");
var $gameManager = require("./GameManager");
var $gameStorageManager = require("./GameStorageManager");
var $monitorManager = require("./MonitorManager");
var $rankManager = require("./RankManager");
var $resourceManager = require("./ResourceManager");
var $skinManager = require("./SkinManager");
var $soundManager = require("./SoundManager");
var $timeManager = require("./TimeManager");
var $unitManager = require("./UnitManager");
var $versionInfoController = require("./VersionInfoController");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var C = cc._decorator;
var S = C.ccclass;
var k = C.property;

const __PACK_CFG__ = /*__PACK_CFG__*/ {
  "appVersion": "1",
  "appVersionID": "14143",
  "gameVersion": "1",
  "appName": "迷你方块农场",
  "cpID": "9830",
  "channel": "HUAWEI",
  "companyCode": "oqyy",
  "companyName": "北京拓界智联科技有限责任公司",
  "servicePhone": "4006008066",
  "ruanZhuCompany": "北京璀璨互联科技有限公司",
  "ruanZhuCode": "2023SR0287466",
  "shiLingAge": "8",
  "guide":0,//新手
  "shiLingContent": "1）本游戏是一款模拟经营游戏，适用于年满8周岁及以上的用户，建议未成年人在家长监护下使用游戏产品。\n2）游戏剧情简单，没有基于真实历史和现实事件的改编内容。游戏玩法基于跑酷游戏，鼓励玩家提升和挑战自我。游戏中没有基于文字和语音的陌生人社交系统。\n3）本游戏中有用户实名认证系统，认证为未成年人的用户将接受以下管理：\n游戏中部分玩法和道具需要付费。未满 8 周岁的用户不能付费；8 周岁以上未满 16 周岁的未成年人用户，单次充值金额不得超过 50 元人民币，每月充值金额累计不得超过 200 元人民币；16 周岁以上的未成年人用户，单次充值金额不得超过 100 元人民币，每月充值金额累计不得超过 400 元人民币。\n未成年人用户每日 22 点到次日 8 点不得使用，法定节假日每天不得使用超过 3 小时，其他时间每天不得使用超过 1.5 小时。\n4）本游戏以休闲益智游戏为主题，有助于玩家培养玩家的操作能力、应变能力，提高玩家的自信心",
  "defaultID": "",
  "isFreeAd": false,
  "isPackageA":true,
  "replaceSDKJS": {
        "appID": "wx504c5a960295d59e",
  }
};

var M = (function (e) {
  function t() {
    var t = (null !== e && e.apply(this, arguments)) || this;
    t.proMask1 = null;
    t._uidLabel = null;
    t._versionLabel = null;
    t._loginLoad = !1;
    t._recordTie = 0;
    return t;
  }
  __extends(t, e);
  t.prototype.onLoad = function () {
    console.log("Main onLoad isQuickGame");
    $sDKUtils.SDKUtils.keepShowScerrn();
    cc.macro.ENABLE_MULTI_TOUCH = !1;
    $gameManager.default.Instance.init();
    cc.director.getPhysicsManager().enabled = !0;
    this._recordTie = new Date().getTime()  / 1e3;
    var e = this.node.getChildByName("UI");
    if (e) {
      this._uidLabel = e
        .getChildByName("VersionInfo")
        .getChildByName("UIDLabel")
        .getComponent(cc.Label);
      this._versionLabel = e
        .getChildByName("VersionInfo")
        .getChildByName("VersionLabel")
        .getComponent(cc.Label);
    }
    this.snsSdkInit();
  };

  t.prototype.start = function () {};

  t.prototype.snsSdkInit = function () {
    let callback = () => {
      var e = this;
      if ($gameConst.NoNetWork) {
        $gameStorageManager.default.Instance.initData(null);
        this.scheduleOnce(function () {
          e._loginSuccess();
          e._stayTimeForNewPlayer();
        }, 1);
        this.toLoadBundle();
      } else {
        $sDKUtils.SDKUtils.recordTimeCostStart("load_sdk");
        this.toLoadBundle();
        this._initSDK().then(function () {
          $sDKUtils.SDKUtils.recordTimeCostEnd("load_sdk");
        });
      }
      this.proMask1.width = 0;
    };
    
    let isQuickGame = true;
    if (!__PACK_CFG__.isPackageA) {
        console.log("SDK 初始化=======");
        if (typeof ADConfig !== 'undefined' && ADConfig && ADConfig.setDefaultID) {
           ADConfig.setDefaultID(__PACK_CFG__.defaultID);
        }
        SdkTool.init({
            "appVersion": __PACK_CFG__.appVersion,
            "appVersionID": __PACK_CFG__.appVersionID,
            "gameVersion": __PACK_CFG__.gameVersion,
            "appName": __PACK_CFG__.appName,
            "cpID": __PACK_CFG__.cpID,
            "channel":__PACK_CFG__.channel,
            "guide":__PACK_CFG__.guide,
            "companyCode": __PACK_CFG__.companyCode,
            "companyName": __PACK_CFG__.companyName,
            "servicePhone": __PACK_CFG__.servicePhone,
            "ruanZhuCompany": __PACK_CFG__.ruanZhuCompany,
            "ruanZhuCode": __PACK_CFG__.ruanZhuCode,
            "shiLingAge": __PACK_CFG__.shiLingAge,
            "shiLingContent": __PACK_CFG__.shiLingContent,
            "extra":__PACK_CFG__.replaceSDKJS
        },
        "vertical",
        () => {
          SdkTool.showStartGamePage(() => {
                callback();
                console.log("快游戏环境，直接进入游戏========================");
            });
        }
      );
    } else {
      callback();
      console.log("非快游戏环境，直接进入游戏=========================");
    }
  };


  t.prototype.update = function (e) {
    if (null != this.proMask1) {
      this.proMask1.width += 1300 * e;
      if (this.proMask1.width >= 686) {
        this.proMask1.width = 0;
      }
    }
  };
  t.prototype.toLoadBundle = function () {
    var e = this;
    $sDKUtils.SDKUtils.recordTimeCostStart("load_res");
    $resourceManager.default.Instance.initLoadAllBundle(function () {
      e.loadScene();
    });
  };
  t.prototype._initSDK = function () {
    return __awaiter(this, void 0, void 0, function () {
      var e = this;
      return __generator(this, function (t) {
        switch (t.label) {
          case 0:
            console.log("sdk  init");
            return [4, $configManager.default.Instance.loadversion()];
          case 1:
            t.sent();
            LWGSDK.recordLoadingTimeStart();
            LWGSDK.addUserInfoButton(!1);
            LWGSDK.init({
              chn: $configManager.default.Instance.Chn,
              version: $configManager.default.Instance.version,
              debug: !1,
              host: $configManager.default.Instance.Host,
              debugHost: $configManager.default.Instance.DebugHost,
              resourceHost: $configManager.default.Instance.ResourceUrl,
              onShowPage: function (e) {
                console.log("触发邀请点入回调", e);
              },
              onAuthorizeInfo: function (e) {
                console.log("授权获取信息===================", e);
                if (e.userinfo_status) {
                  LWGSDK.getWxUserInfo({
                    success: function (e) {
                      $configManager.default.Instance.nick_name = e.nickName;
                      $configManager.default.Instance.avatar_url = e.avatarUrl;
                      $sDKUtils.SDKUtils.log("获取授权用户信息：", e);
                      $monitorManager.MonitorManager.Instance.dispatchEvent(
                        $monitorManager.MonitorType.UpdateUserInfo
                      );
                    },
                    fail: function (e) {
                      console.log("获取授权用户信息异常：", e);
                    },
                  });
                } else {
                  $configManager.default.Instance.nick_name = e.nickName;
                  $configManager.default.Instance.avatar_url = e.avatarUrl;
                  $monitorManager.MonitorManager.Instance.dispatchEvent(
                    $monitorManager.MonitorType.UpdateUserInfo
                  );
                  console.log("触发授权成功回调2");
                }
              },
              onLoadProgress: function () {},
              success: function (t) {
                return __awaiter(e, void 0, void 0, function () {
                  return __generator(this, function (e) {
                    switch (e.label) {
                      case 0:
                        if (
                          t.userConf.labels &&
                          -1 !== t.userConf.labels.indexOf("KOL")
                        ) {
                          $configManager.default.Instance.isDaren = !0;
                        }
                        $sDKUtils.SDKUtils.reportUserGuide(
                          $gameConst.UserGuide.guide_01
                        );
                        $configManager.default.Instance.ServerInit(
                          t.userConf.conf
                        );
                        $versionInfoController.default.uid =
                          t.userConf.hashed_uid || "?";
                        this.setUidLabel();
                        this.setVersionLabel();
                        $gameStorageManager.default.Instance.initData(t);
                        return [
                          4,
                          $configManager.default.Instance.initConfig(),
                        ];
                      case 1:
                        e.sent();
                        $sDKUtils.SDKUtils.reportUserGuide(
                          $gameConst.UserGuide.guide_02
                        );
                        LWGSDK.recordTimeCostStart("load_sence");
                        this._stayTimeForNewPlayer();
                        this._loginSuccess();
                        console.log(
                          "report_err:",
                          $configManager.default.Instance.Report_Err
                        );
                        return [2];
                    }
                  });
                });
              },
              fail: function (t) {
                return __awaiter(e, void 0, void 0, function () {
                  return __generator(this, function () {
                    console.log("初始化失败回调", t);
                    this._initSDK();
                    return [2];
                  });
                });
              },
              isShowRealNameVerify: !1,
            });
            return [2];
        }
      });
    });
  };
  t.prototype._loginSuccess = function () {
    return __awaiter(this, void 0, void 0, function () {
      var e = this;
      return __generator(this, function (t) {
        switch (t.label) {
          case 0:
            return [4, $sDKUtils.SDKUtils.getServeTime()];
          case 1:
            t.sent();
            return [
              4,
              new Promise(function (t) {
                return __awaiter(e, void 0, void 0, function () {
                  return __generator(this, function (e) {
                    switch (e.label) {
                      case 0:
                        if ($gameConst.NoNetWork) {
                          return [
                            4,
                            $configManager.default.Instance.initConfig(),
                          ];
                        } else {
                          return [3, 2];
                        }
                      case 1:
                        e.sent();
                        e.label = 2;
                      case 2:
                        if ($gameConst.NoNetWork) {
                          $configManager.default.Instance.isDaren = !0;
                        }
                        $unitManager.default.Instance.init();
                        $soundManager.default.Instance.init();
                        $gameDataManager.default.Instance.init();
                        $skinManager.default.Instance.init();
                        $rankManager.RankManager.Instance.init();
                        $timeManager.default.Instance.init();
                        this._loginLoad = !0;
                        $gameStorageManager.default.Instance.CanSave = !0;
                        t();
                        return [2];
                    }
                  });
                });
              }),
            ];
          case 2:
            t.sent();
            this.loadScene();
            return [2];
        }
      });
    });
  };
  t.prototype.loadScene = function () {
    return __awaiter(this, void 0, void 0, function () {
      var e;
      return __generator(this, function (t) {
        switch (t.label) {
          case 0:
            if (
              this._loginLoad &&
              $resourceManager.default.Instance.FirstLoadBundleFinish >=
                $resourceManager.default.Instance.FirstLoadBundleFinishMax
            ) {
              return (
                console.log("切换场景"),
                (e = new Date().getTime() / 1e3),
                console.log("[时间]在加载页花费时间:", e - this._recordTie),
                $sDKUtils.SDKUtils.recordTimeCostEnd("load_res"),
                console.log("==================切换场景"),
                [4, $resourceManager.default.Instance.preloadRes()]
              );
            } else {
              return [3, 2];
            }
          case 1:
            t.sent();
            $sDKUtils.SDKUtils.reportLoadingTimeEnd();
            cc.director.loadScene("game");
            t.label = 2;
          case 2:
            return [2];
        }
      });
    });
  };
  
  t.prototype.setVersionLabel = function () {
    if (
      null != this._versionLabel &&
      null != $configManager.default.Instance.version
    ) {
      this._versionLabel.string = "V" + $configManager.default.Instance.version;
    }
  };
  t.prototype.setUidLabel = function () {
    if (null != this._uidLabel && null != $versionInfoController.default.uid) {
      this._uidLabel.string = "" + $versionInfoController.default.uid;
    }
  };
  t.prototype._stayTimeForNewPlayer = function () {
    var e;
    var t = 0;
    var n = {
      5: $gameConst.UserGuide.LFGuideStay_5,
      10: $gameConst.UserGuide.LFGuideStay_10,
      15: $gameConst.UserGuide.LFGuideStay_15,
      20: $gameConst.UserGuide.LFGuideStay_20,
      40: $gameConst.UserGuide.LFGuideStay_40,
      60: $gameConst.UserGuide.LFGuideStay_60,
      120: $gameConst.UserGuide.LFGuideStay_120,
      180: $gameConst.UserGuide.LFGuideStay_180,
      300: $gameConst.UserGuide.LFGuideStay_300,
      600: $gameConst.UserGuide.LFGuideStay_600,
    };
    e = window.setInterval(function () {
      if (n[++t]) {
        $sDKUtils.SDKUtils.reportUserGuide(n[t]);
      }
      if (t > 600) {
        window.clearInterval(e);
      }
    }, 1e3);
  };
  __decorate([k(cc.Node)], t.prototype, "proMask1", void 0);
  return __decorate([S], t);
})(cc.Component);
exports.default = M;
