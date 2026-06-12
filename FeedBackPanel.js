var a;
exports.feedbackType = void 0;
var r;
var s;
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var f = cc._decorator;
var h = f.ccclass;
var p = f.property;
(s = r = exports.feedbackType || (exports.feedbackType = {})).cheat = "cheat";
s.lost_files = "lost_files";
s.bug = "bug";
s.ad = "ad";
var d = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btn_add = null;
        t.btn_push = null;
        t.selects = [];
        t.editbox = null;
        t.btn_close = null;
        t.feedback = r.cheat;
        t.filePaths = null;
        t.desc = "";
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        this.btn_add.on(cc.Node.EventType.TOUCH_END, this.click_add, this);
        this.btn_push.on(cc.Node.EventType.TOUCH_END, this.click_push, this);
        this.btn_close.on(cc.Node.EventType.TOUCH_END, this.click_close, this);
        for (var e = 0; e < this.selects.length; e++) {
            this.selects[e].on(cc.Node.EventType.TOUCH_END, this.click_select.bind(this, e), this);
        }
        this.click_select(0);
    };
    t.prototype.click_select = function (e) {
        switch (e) {
            case 0:
                this.feedback = r.cheat;
                break;
            case 1:
                this.feedback = r.lost_files;
                break;
            case 2:
                this.feedback = r.bug;
                break;
            case 3:
                this.feedback = r.ad;
        }
        for (var t = 0; t < this.selects.length; t++) {
            this.selects[t].getChildByName("check").active = t == e;
        }
    };
    t.prototype.click_add = function () {
        var e = this;
        LWGSDK.chooseImage({
            count: 1,
            success: function (t) {
                console.log("上传成功", t);
                e.filePaths = t.tempFilePaths;
                var n = t.tempFiles[0].path;
                cc.loader.load(
                    {
                        url: n
                    },
                    function (t, n) {
                        if (t) {
                            console.log(t);
                        }
                        e.btn_add.getComponent(cc.Sprite).spriteFrame = new cc.SpriteFrame(n);
                    }
                );
                e.btn_add.off(cc.Node.EventType.TOUCH_END, e.click_add, e);
            },
            fail: function () {}
        });
    };
    t.prototype.click_push = function () {
        var e = this;
        if ("" != this.desc) {
            console.log("参数", this.feedback, this.desc, this.filePaths);
            LWGSDK.feedback({
                type: this.feedback,
                detail: this.desc,
                filePath: this.filePaths,
                success: function () {
                    console.log("上报成功");
                    $uIRoot.default.Instance.showToast("提交成功");
                    e.click_close();
                },
                fail: function (e) {
                    console.log("上报失败", e);
                    $uIRoot.default.Instance.showToast("提交失败");
                }
            });
        } else {
            $uIRoot.default.Instance.showToast("请输入内容");
        }
    };
    t.prototype.textChanged = function () {
        this.desc = this.editbox.textLabel.string;
        console.log(this.desc);
    };
    t.prototype.click_close = function () {
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.FeedBackPanel);
    };
    __decorate([p(cc.Node)], t.prototype, "btn_add", void 0);
    __decorate([p(cc.Node)], t.prototype, "btn_push", void 0);
    __decorate([p(cc.Node)], t.prototype, "selects", void 0);
    __decorate([p(cc.EditBox)], t.prototype, "editbox", void 0);
    __decorate([p(cc.Node)], t.prototype, "btn_close", void 0);
    return __decorate([h], t);
})($uIBase.default);
exports.default = d;
