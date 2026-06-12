var a;
var $gameStorageManager = require("./GameStorageManager");
var $inviteGiftManager = require("./InviteGiftManager");
var $redDotManager = require("./RedDotManager");
var $skinManager = require("./SkinManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $tools = require("./Tools");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var y = cc._decorator;
var _ = y.ccclass;
var v = y.property;
var m = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.label_time = null;
        t.label_pro = null;
        t.btn_close = null;
        t.btn_refrech = null;
        t.btn_reward = null;
        t.btn_invite = null;
        t.countLabel = null;
        t.bar = null;
        t.invite_count = 0;
        t.max_count = 0;
        t._rewardCount = 0;
        t.last_time = 0;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        this.label_time.string = "";
        if (null != localStorage.getItem("refresh_time") && "" != localStorage.getItem("refresh_time")) {
            var e = JSON.parse(localStorage.getItem("refresh_time"));
            if (null == e || "" == e) {
                this.last_time = new Date().getTime() - 3e4;
            } else {
                this.last_time = e;
            }
        } else {
            this.last_time = new Date().getTime() - 3e4;
        }
        this.initConf($gameStorageManager.default.Instance.InviteCount);
        this.timer();
        this.schedule(this.timer, 1);
    };
    t.prototype.onUIEnable = function () {
        this.btn_close.on(cc.Node.EventType.TOUCH_END, this.click_close, this);
        this.btn_refrech.on(cc.Node.EventType.TOUCH_END, this.click_refresh, this);
        this.btn_invite.on(cc.Node.EventType.TOUCH_END, this.click_invite, this);
        this.btn_reward.on(cc.Node.EventType.TOUCH_END, this.click_reward, this);
    };
    t.prototype.click_close = function () {
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.InviteGiftPanel);
    };
    t.prototype.click_refresh = function () {
        var e = this;
        if (Math.floor((new Date().getTime() - this.last_time) / 1e3) <= 30) {
            //
        } else {
            $sDKUtils.SDKUtils.getInviteRecords(function (t) {
                var n;
                e.initConf(t.items.length);
                $gameStorageManager.default.Instance.InviteCount = t.items.length;
                n = new Date().getTime();
                localStorage.setItem("refresh_time", JSON.stringify(n));
                e.last_time = n;
                e.timer();
                e.schedule(e.timer, 1);
            });
        }
    };
    t.prototype.click_invite = function () {
        $sDKUtils.SDKUtils.showShareMenu($gameConst.ShareLoc.ugc_invite, null, null);
    };
    t.prototype.timer = function () {
        var e = Math.floor((new Date().getTime() - this.last_time) / 1e3);
        if (e > 30) {
            this.label_time.string = "";
            this.unschedule(this.timer);
            $tools.default.setGray(this.btn_refrech, !1, !0);
        } else {
            $tools.default.setGray(this.btn_refrech, !0, !0);
            this.label_time.string = "00:" + (30 - e).toString().padStart(2, "0");
        }
    };
    t.prototype.initConf = function (e) {
        this.invite_count = e;
        for (var t = 0; t < $inviteGiftManager.default.Instance.InviteConf.length; t++) {
            var n = $inviteGiftManager.default.Instance.InviteConf[t];
            if (null == $gameStorageManager.default.Instance.InviteReward[n.Key]) {
                $gameStorageManager.default.Instance.InviteReward[n.Key] = !1;
            }
            if (this.invite_count - n.Count < 0 || 0 == $gameStorageManager.default.Instance.InviteReward[n.Key]) {
                this.max_count = n.Count;
                this._rewardCount = n.Reward_Count;
                break;
            }
            if (t == $inviteGiftManager.default.Instance.InviteConf.length - 1) {
                this.max_count = n.Count;
                this._rewardCount = n.Reward_Count;
                if ($uIRoot.default.Instance.getInstance($uIConfig.default.Instance.MenuPanel.object)) {
                    $uIRoot.default.Instance.getInstance($uIConfig.default.Instance.MenuPanel.object).btnInvite.active =
                        !1;
                }
                return void this.click_close();
            }
        }
        if (this.invite_count >= this.max_count) {
            this.btn_reward.active = !0;
            this.btn_invite.active = !1;
        } else {
            this.btn_reward.active = !1;
            this.btn_invite.active = !0;
        }
        var a = this.invite_count / this.max_count;
        this.bar.width = (a > 1 ? 1 : a) * (this.bar.parent.width - 8);
        this.label_pro.string = e + "/" + this.max_count;
        this.countLabel.string = "随机道具x" + this._rewardCount;
    };
    t.prototype.click_reward = function () {
        for (var e in $gameStorageManager.default.Instance.InviteReward)
            if (0 == $gameStorageManager.default.Instance.InviteReward[e]) {
                $gameStorageManager.default.Instance.InviteReward[e] = !0;
                break;
            }
        $redDotManager.default.Instance.getInviteRedDot();
        var t = $skinManager.default.Instance.getRandSkinRewardData(this._rewardCount);
        $skinManager.default.Instance.addSkinRewards(t);
        $uIRoot.default.Instance.openUI(
            $uIConfig.default.Instance.RewardPanel,
            $gameConst.Panels.UIController,
            null,
            "init",
            t
        );
        this.initConf($gameStorageManager.default.Instance.InviteCount);
        $gameStorageManager.default.Instance.syncData(!0);
    };
    __decorate([v(cc.Label)], t.prototype, "label_time", void 0);
    __decorate([v(cc.Label)], t.prototype, "label_pro", void 0);
    __decorate([v(cc.Node)], t.prototype, "btn_close", void 0);
    __decorate([v(cc.Node)], t.prototype, "btn_refrech", void 0);
    __decorate([v(cc.Node)], t.prototype, "btn_reward", void 0);
    __decorate([v(cc.Node)], t.prototype, "btn_invite", void 0);
    __decorate([v(cc.Label)], t.prototype, "countLabel", void 0);
    __decorate([v(cc.Node)], t.prototype, "bar", void 0);
    return __decorate([_], t);
})($uIBase.default);
exports.default = m;
