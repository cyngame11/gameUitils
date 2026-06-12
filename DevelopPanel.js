var a;
var $developMananger = require("./DevelopMananger");
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $kingManager = require("./KingManager");
var $limitManager = require("./LimitManager");
var $linkGameManager = require("./LinkGameManager");
var $mineManager = require("./MineManager");
var $monitorManager = require("./MonitorManager");
var $skinManager = require("./SkinManager");
var $tetrisManager = require("./TetrisManager");
var $typeManager = require("./TypeManager");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var m = cc._decorator;
var b = m.ccclass;
var I = m.property;
var C = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.btnClose = null;
        t.btnClean = null;
        t.btnCleanLocal = null;
        t.chapter = null;
        t.level = null;
        t.btn_sure = null;
        t.ID = null;
        t.btn_ID_sure = null;
        t.skin = null;
        t.btn_skin_sure = null;
        t.btnSkin = null;
        t.btn_auto = null;
        t.btn_num = null;
        t.btn_next = null;
        t.btn_last = null;
        t.levelLabel = null;
        t.mine = null;
        t.btn_mine_sure = null;
        t.king = null;
        t.btn_king_sure = null;
        t.limit = null;
        t.btn_limit_sure = null;
        t.start_lv = 0;
        t.start_chapter = 0;
        return t;
    }
    __extends(t, e);
    t.prototype.onLoad = function () {
        this.setBtnAuto();
        this.setNumIndex();
        this.lvLabel();
        this.start_lv = $gameStorageManager.default.Instance.level;
        this.start_chapter = $gameStorageManager.default.Instance.chapter;
    };
    t.prototype.onEnable = function () {
        this.btnClose.on(cc.Node.EventType.TOUCH_END, this.btnEvenClose, this);
        this.btnClean.on(cc.Node.EventType.TOUCH_END, this.btnEvenClean, this);
        this.btnCleanLocal.on(cc.Node.EventType.TOUCH_END, this.btnEvenCleanLocal, this);
        this.btn_sure.on(cc.Node.EventType.TOUCH_END, this.btnEventChapterSure, this);
        this.btn_ID_sure.on(cc.Node.EventType.TOUCH_END, this.btnEventIDSure, this);
        this.btn_skin_sure.on(cc.Node.EventType.TOUCH_END, this.btnEventSkinSure, this);
        this.btnSkin.on(cc.Node.EventType.TOUCH_END, this.btnEventSkin, this);
        this.btn_auto.on(cc.Node.EventType.TOUCH_END, this.btnEventAuto, this);
        this.btn_next.on(cc.Node.EventType.TOUCH_END, this.btnEventNext, this);
        this.btn_last.on(cc.Node.EventType.TOUCH_END, this.btnEventLast, this);
        this.btn_mine_sure.on(cc.Node.EventType.TOUCH_END, this.btnEventMineSure, this);
        this.btn_king_sure.on(cc.Node.EventType.TOUCH_END, this.btnEventKingSure, this);
        this.btn_limit_sure.on(cc.Node.EventType.TOUCH_END, this.btnEventLimitSure, this);
        this.btn_num.on(cc.Node.EventType.TOUCH_END, this.btnEventNum, this);
    };
    t.prototype.onDisable = function () {
        this.btnClose.off(cc.Node.EventType.TOUCH_END, this.btnEvenClose, this);
        this.btnClean.off(cc.Node.EventType.TOUCH_END, this.btnEvenClean, this);
        this.btnCleanLocal.off(cc.Node.EventType.TOUCH_END, this.btnEvenCleanLocal, this);
        this.btn_sure.off(cc.Node.EventType.TOUCH_END, this.btnEventChapterSure, this);
        this.btn_ID_sure.off(cc.Node.EventType.TOUCH_END, this.btnEventIDSure, this);
        this.btn_skin_sure.off(cc.Node.EventType.TOUCH_END, this.btnEventSkinSure, this);
        this.btnSkin.off(cc.Node.EventType.TOUCH_END, this.btnEventSkin, this);
        this.btn_auto.off(cc.Node.EventType.TOUCH_END, this.btnEventAuto, this);
        this.btn_next.off(cc.Node.EventType.TOUCH_END, this.btnEventNext, this);
        this.btn_last.off(cc.Node.EventType.TOUCH_END, this.btnEventLast, this);
        this.btn_mine_sure.off(cc.Node.EventType.TOUCH_END, this.btnEventMineSure, this);
        this.btn_king_sure.off(cc.Node.EventType.TOUCH_END, this.btnEventKingSure, this);
        this.btn_limit_sure.off(cc.Node.EventType.TOUCH_END, this.btnEventLimitSure, this);
    };
    t.prototype.start = function () {
        this.setBtnSkin();
    };
    t.prototype.btnEvenClose = function () {
        $uIRoot.default.Instance.closeUI($uIConfig.default.Instance.DevelopPanel);
        if (
            null == $linkGameManager.default.Instance.game_ts ||
            $linkGameManager.default.Instance.GameModel != $typeManager.GameModel.None ||
            (this.start_lv == $gameStorageManager.default.Instance.level &&
                this.start_chapter == $gameStorageManager.default.Instance.chapter)
        ) {
            //
        } else {
            $linkGameManager.default.Instance.nextGame();
        }
        if ($linkGameManager.default.Instance.auto) {
            switch ($linkGameManager.default.Instance.GameModel) {
                case $typeManager.GameModel.Endless:
                case $typeManager.GameModel.None:
                    $linkGameManager.default.Instance.autoLinkGame();
                    break;
                case $typeManager.GameModel.Mine:
                    $mineManager.default.Instance.autoLinkGame();
                    break;
                case $typeManager.GameModel.King:
                    $kingManager.default.Instance.autoLinkGame();
                    break;
                case $typeManager.GameModel.Limit:
                    $limitManager.default.Instance.autoLinkGame();
            }
            cc.systemEvent.emit($typeManager.ReportEventType.cell_off);
        } else {
            cc.systemEvent.emit($typeManager.ReportEventType.cell_on);
        }
        switch ($linkGameManager.default.Instance.GameModel) {
            case $typeManager.GameModel.Endless:
            case $typeManager.GameModel.None:
                $linkGameManager.default.Instance.setNumIndex();
                break;
            case $typeManager.GameModel.Mine:
                $mineManager.default.Instance.setNumIndex();
                break;
            case $typeManager.GameModel.Tetris:
                $tetrisManager.default.Instance.setNumIndex();
                break;
            case $typeManager.GameModel.King:
                $kingManager.default.Instance.setNumIndex();
                break;
            case $typeManager.GameModel.Limit:
                $limitManager.default.Instance.setNumIndex();
        }
    };
    t.prototype.btnEvenClean = function () {
        $gameStorageManager.default.Instance.syncNullData();
    };
    t.prototype.btnEvenCleanLocal = function () {
        $gameStorageManager.default.Instance.syncNullDataLocal();
    };
    t.prototype.btnEventChapterSure = function () {
        var e = this.chapter.string;
        if ("" != e) {
            var t = Number(e);
            if (null == t || Number.isNaN(t)) {
                this.chapter.string = "";
            } else if ((($gameStorageManager.default.Instance.chapter = t), "" != (e = this.level.string))) {
                var n = Number(e);
                if (null == n || Number.isNaN(n)) {
                    this.level.string = "";
                } else {
                    $gameStorageManager.default.Instance.level = n;
                    $uIRoot.default.Instance.showToast("更改成功");
                    this.lvLabel();
                }
            }
        }
    };
    t.prototype.btnEventIDSure = function () {
        var e = this.ID.string;
        if ("" != e) {
            var t = Number(e);
            if (null == t || Number.isNaN(t)) {
                this.ID.string = "";
            } else {
                var n = $linkGameManager.default.Instance.config.floor_divide;
                if (t % n == 0) {
                    $gameStorageManager.default.Instance.level = n;
                } else {
                    $gameStorageManager.default.Instance.level = t % n;
                }
                var a = Math.ceil(t / n);
                $gameStorageManager.default.Instance.chapter = a;
                $uIRoot.default.Instance.showToast("更改成功");
                this.lvLabel();
            }
        }
    };
    t.prototype.btnEventSkinSure = function () {
        var e = this.skin.string;
        if ("" != e) {
            var t = Number(e);
            if (null == t || Number.isNaN(t)) {
                this.skin.string = "";
            } else if (-1 != $skinManager.default.Instance.skinIdArr.indexOf(t)) {
                if ($gameStorageManager.default.Instance.skinData[t]) {
                    //
                } else {
                    $gameStorageManager.default.Instance.skinData[t] = {
                        Key: t,
                        Unlock: !0,
                        SkinId: []
                    };
                }
                $gameStorageManager.default.Instance.skinData[t].Unlock = !0;
                for (var n = 1; n < $gameDataManager.default.Instance.skinTypeCount + 1; n++) {
                    $gameStorageManager.default.Instance.skinData[t].SkinId.push(n);
                }
                $gameStorageManager.default.Instance.tipSkinUnlckCache[t] = !0;
                $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.CheckSceneSkinCur);
                $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.UpdateSceneBg);
                $gameStorageManager.default.Instance.syncData();
                $uIRoot.default.Instance.showToast("解锁成功");
            } else {
                $uIRoot.default.Instance.showToast("主题不存在");
            }
        }
    };
    t.prototype.btnEventSkin = function () {
        $developMananger.default.Instance.randNoHaveSkin = !$developMananger.default.Instance.randNoHaveSkin;
        this.setBtnSkin();
    };
    t.prototype.setBtnSkin = function () {
        if ($developMananger.default.Instance.randNoHaveSkin) {
            this.btnSkin.getChildByName("Background").getComponentInChildren(cc.Label).string = "随机未获得皮肤：开";
        } else {
            this.btnSkin.getChildByName("Background").getComponentInChildren(cc.Label).string = "随机未获得皮肤：关";
        }
    };
    t.prototype.btnEventAuto = function () {
        $linkGameManager.default.Instance.auto = !$linkGameManager.default.Instance.auto;
        this.setBtnAuto();
    };
    t.prototype.setBtnAuto = function () {
        if ($linkGameManager.default.Instance.auto) {
            this.btn_auto.getComponentInChildren(cc.Label).string = "自动：开";
        } else {
            this.btn_auto.getComponentInChildren(cc.Label).string = "自动：关";
        }
    };
    t.prototype.btnEventNum = function () {
        $linkGameManager.default.Instance.identify = !$linkGameManager.default.Instance.identify;
        this.setNumIndex();
    };
    t.prototype.setNumIndex = function () {
        if ($linkGameManager.default.Instance.identify) {
            this.btn_num.getComponentInChildren(cc.Label).string = "数字下标：开";
        } else {
            this.btn_num.getComponentInChildren(cc.Label).string = "数字下标：关";
        }
    };
    t.prototype.btnEventLast = function () {
        $gameStorageManager.default.Instance.level--;
        if ($gameStorageManager.default.Instance.level < 1) {
            $gameStorageManager.default.Instance.level = $linkGameManager.default.Instance.config.floor_divide;
            if ($gameStorageManager.default.Instance.chapter > 1) {
                $gameStorageManager.default.Instance.chapter--;
            }
        }
        this.lvLabel();
    };
    t.prototype.btnEventNext = function () {
        $gameStorageManager.default.Instance.level++;
        if ($gameStorageManager.default.Instance.level > $linkGameManager.default.Instance.config.floor_divide) {
            $gameStorageManager.default.Instance.level = 1;
            $gameStorageManager.default.Instance.chapter++;
        }
        this.lvLabel();
    };
    t.prototype.lvLabel = function () {
        this.levelLabel.string =
            "当前进度:第" +
            $gameStorageManager.default.Instance.chapter +
            "阶-第" +
            $gameStorageManager.default.Instance.level +
            "关";
        $monitorManager.MonitorManager.Instance.dispatchEvent($monitorManager.MonitorType.UpdateChapterLevel);
    };
    t.prototype.btnEventMineSure = function () {
        var e = this.mine.string;
        if ("" != e) {
            var t = Number(e);
            if (null == t || Number.isNaN(t)) {
                this.mine.string = "";
            } else {
                if (t > 0) {
                    ($gameStorageManager.default.Instance.mineLevel = t),
                        $uIRoot.default.Instance.showToast("更改成功");
                } else {
                    (this.mine.string = ""), $uIRoot.default.Instance.showToast("ID错误");
                }
            }
        }
    };
    t.prototype.btnEventKingSure = function () {
        var e = this.king.string;
        if ("" != e) {
            var t = Number(e);
            if (null == t || Number.isNaN(t)) {
                this.king.string = "";
            } else {
                if (t > 0) {
                    ($gameStorageManager.default.Instance.kingLevel = t),
                        $uIRoot.default.Instance.showToast("更改成功");
                } else {
                    (this.king.string = ""), $uIRoot.default.Instance.showToast("ID错误");
                }
            }
        }
    };
    t.prototype.btnEventLimitSure = function () {
        var e = this.limit.string;
        if ("" != e) {
            var t = Number(e);
            if (null == t || Number.isNaN(t)) {
                this.limit.string = "";
            } else {
                if (t > 0) {
                    ($gameStorageManager.default.Instance.limitLevel = t),
                        $uIRoot.default.Instance.showToast("更改成功");
                } else {
                    (this.limit.string = ""), $uIRoot.default.Instance.showToast("ID错误");
                }
            }
        }
    };
    __decorate([I(cc.Node)], t.prototype, "btnClose", void 0);
    __decorate([I(cc.Node)], t.prototype, "btnClean", void 0);
    __decorate([I(cc.Node)], t.prototype, "btnCleanLocal", void 0);
    __decorate([I(cc.EditBox)], t.prototype, "chapter", void 0);
    __decorate([I(cc.EditBox)], t.prototype, "level", void 0);
    __decorate([I(cc.Node)], t.prototype, "btn_sure", void 0);
    __decorate([I(cc.EditBox)], t.prototype, "ID", void 0);
    __decorate([I(cc.Node)], t.prototype, "btn_ID_sure", void 0);
    __decorate([I(cc.EditBox)], t.prototype, "skin", void 0);
    __decorate([I(cc.Node)], t.prototype, "btn_skin_sure", void 0);
    __decorate([I(cc.Node)], t.prototype, "btnSkin", void 0);
    __decorate([I(cc.Node)], t.prototype, "btn_auto", void 0);
    __decorate([I(cc.Node)], t.prototype, "btn_num", void 0);
    __decorate([I(cc.Node)], t.prototype, "btn_next", void 0);
    __decorate([I(cc.Node)], t.prototype, "btn_last", void 0);
    __decorate([I(cc.Label)], t.prototype, "levelLabel", void 0);
    __decorate([I(cc.EditBox)], t.prototype, "mine", void 0);
    __decorate([I(cc.Node)], t.prototype, "btn_mine_sure", void 0);
    __decorate([I(cc.EditBox)], t.prototype, "king", void 0);
    __decorate([I(cc.Node)], t.prototype, "btn_king_sure", void 0);
    __decorate([I(cc.EditBox)], t.prototype, "limit", void 0);
    __decorate([I(cc.Node)], t.prototype, "btn_limit_sure", void 0);
    return __decorate([b], t);
})(cc.Component);
exports.default = C;
