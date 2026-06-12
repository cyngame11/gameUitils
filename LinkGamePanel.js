var a;
var $configManager = require("./ConfigManager");
var $gameDataManager = require("./GameDataManager");
var $gameStorageManager = require("./GameStorageManager");
var $linkGameManager = require("./LinkGameManager");
var $rankManager = require("./RankManager");
var $resourceManager = require("./ResourceManager");
var $soundManager = require("./SoundManager");
var $typeManager = require("./TypeManager");
var $gameConst = require("./GameConst");
var $sDKUtils = require("./SDKUtils");
var $tools = require("./Tools");
var $uIBase = require("./UIBase");
var $uIConfig = require("./UIConfig");
var $uIRoot = require("./UIRoot");
var C = cc._decorator;
var S = C.ccclass;
var k = C.property;
var M = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        t.link_cell = null;
        t.link = null;
        t.btn_tip = null;
        t.btn_hp = null;
        t.btn_refresh = null;
        t.btn_set = null;
        t.btn_step = null;
        t.btn_decs = null;
        t.game_group = null;
        t.num_group = null;
        t.HPs = null;
        t.bg = null;
        t.label_lv = null;
        t.label_rank = null;
        t.label_setp = null;
        t.difficulty_surge = null;
        t.ani_rank = null;
        t.Graphics = null;
        t.image_move = null;
        t.eff = null;
        t.eff2 = null;
        t.rank = 0;
        t.finger = null;
        t.hint_finger = null;
        return t;
    }
    __extends(t, e);
    t.prototype.onUILoad = function () {
        var e = this;
        this.loadScene();
        this.HPs.children.forEach(function (e) {
            e.active = !1;
        });
        if (cc.view.getVisibleSize().height > 1334) {
            var t = (cc.view.getVisibleSize().height - 1334) / 2;
            this.btn_hp.parent.y -= t;
            this.HPs.y += t;
            this.label_lv.node.parent.y += t;
            this.image_move.node.y += t;
            this.btn_set.y += t;
            this.label_setp.node.y += t;
            this.label_rank.node.parent.y += t;
            this.eff2.y += t;
            this.game_group.scale = 1.1;
            this.num_group.scale = 1.1;
            this.Graphics.node.scaleX = 0.9;
        }
        this.difficulty_surge.node.active = !1;
        $linkGameManager.default.Instance.game_ts = this;
        $linkGameManager.default.Instance.resetData();
        if (1 == $gameStorageManager.default.Instance.chapter && 1 == $gameStorageManager.default.Instance.level) {
            this.btn_tip.opacity = this.btn_step.opacity = this.btn_refresh.opacity = this.btn_hp.opacity = 0;
        }
        this.btnsAni();
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.None) {
            $linkGameManager.default.Instance.createValue();
        } else {
            $linkGameManager.default.Instance.createValuebyEndless();
            var n = $linkGameManager.STARTPOS.y - $linkGameManager.SPACING_Y / 2 + 4;
            for (var a = 0; a <= 18.75; a++) {
                var o = 40 * a - 375;
                this.Graphics.moveTo(o, n);
                this.Graphics.lineTo(o + 30, n);
                this.Graphics.stroke();
            }
            this.btn_set.x = -375;
            if ($configManager.default.Instance.isDaren) {
                $resourceManager.default.Instance.loadRes("toast/prefab/daren_tip", cc.Prefab, null).then(function (t) {
                    var n = cc.instantiate(t);
                    e.btn_set.parent.addChild(n);
                    n.getComponentInChildren(cc.RichText).string =
                        "<b><color=#ffffff>主界面进入</c><color=#00ff00>每日竞赛</color></b>";
                });
            }
        }
        this.setDisplayInfo();
        this.setPropCount();
        this.refreshTarget();
        this.fingerHide();
    };
    t.prototype.onUIEnable = function () {
        if ($linkGameManager.default.Instance.auto) {
            $linkGameManager.default.Instance.autoLinkGame();
        } else {
            this.btn_tip.on(cc.Node.EventType.TOUCH_END, this.click_tip, this);
            this.btn_hp.on(cc.Node.EventType.TOUCH_END, this.click_hp, this);
            this.btn_refresh.on(cc.Node.EventType.TOUCH_END, this.click_refresh, this);
            this.btn_step.on(cc.Node.EventType.TOUCH_END, this.click_step, this);
            this.btn_decs.on(cc.Node.EventType.TOUCH_END, this.click_decs, this);
        }
        this.btn_set.on(cc.Node.EventType.TOUCH_END, this.click_set, this);
        cc.systemEvent.on($typeManager.ReportEventType.refresh_hp, this.setDisplayInfo, this);
        cc.systemEvent.on($typeManager.ReportEventType.refresh_prop, this.setPropCount, this);
        cc.systemEvent.on($typeManager.ReportEventType.refresh_target, this.refreshTarget, this);
        cc.systemEvent.on($typeManager.ReportEventType.ani_video_btn, this.aniBtn, this);
    };
    t.prototype.onDestroy = function () {
        $linkGameManager.default.Instance.game_ts = null;
    };
    t.prototype.click_set = function () {
        $linkGameManager.default.Instance.setOperationTime();
        $uIRoot.default.Instance.openUI(
            $uIConfig.default.Instance.SettingPanel,
            $uIRoot.GameNode.UIController,
            null,
            "init"
        );
    };
    t.prototype.click_tip = function () {
        if ($linkGameManager.default.Instance.auto) {
            //
        } else {
            $linkGameManager.default.Instance.setOperationTime();
            if ($linkGameManager.default.Instance.GameState != $typeManager.GameState.Falling) {
                $linkGameManager.default.Instance.GameState == $typeManager.GameState.Gaming &&
                    ($linkGameManager.default.Instance.TipCard.length >= 2
                        ? $uIRoot.default.Instance.showToast("先消除高亮的砖块")
                        : $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_tip] > 0
                        ? ($linkGameManager.default.Instance.resetAtuoTips(),
                          $linkGameManager.default.Instance.removetip(),
                          this.setPropCount(),
                          $soundManager.default.Instance.PlaySound("link_tip"),
                          ($gameDataManager.default.Instance.levelPropCountCahce[1] += 1))
                        : $uIRoot.default.Instance.openUI(
                              $uIConfig.default.Instance.PropPanel,
                              $uIRoot.GameNode.UIController,
                              null,
                              "init",
                              1
                          ));
            } else {
                $uIRoot.default.Instance.showToast("砖块生成中，不能操作哦~");
            }
        }
    };
    t.prototype.click_refresh = function () {
        if ($linkGameManager.default.Instance.auto) {
            //
        } else {
            $linkGameManager.default.Instance.setOperationTime();
            if ($linkGameManager.default.Instance.GameState != $typeManager.GameState.Falling) {
                $linkGameManager.default.Instance.GameState == $typeManager.GameState.Gaming &&
                    ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_fresh] > 0
                        ? ($linkGameManager.default.Instance.resetAtuoTips(),
                          $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_fresh]--,
                          $linkGameManager.default.Instance.refreshCards(),
                          this.setPropCount(),
                          $soundManager.default.Instance.PlaySound("link_refresh"),
                          ($gameDataManager.default.Instance.levelPropCountCahce[2] += 1))
                        : $uIRoot.default.Instance.openUI(
                              $uIConfig.default.Instance.PropPanel,
                              $uIRoot.GameNode.UIController,
                              null,
                              "init",
                              2
                          ));
            } else {
                $uIRoot.default.Instance.showToast("砖块生成中，不能操作哦~");
            }
        }
    };
    t.prototype.click_step = function () {
        var e = this;
        if (!$linkGameManager.default.Instance.auto) {
            $linkGameManager.default.Instance.setOperationTime();
            if ($linkGameManager.default.Instance.GameState != $typeManager.GameState.Falling) {
                if ($linkGameManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
                    if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_step] > 0) {
                        $soundManager.default.Instance.PlaySound("link_step");
                        $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_step]--;
                        $linkGameManager.default.Instance.StepCount +=
                            $linkGameManager.default.Instance.endless_config.item_step_count;
                        this.setPropCount();
                        $gameDataManager.default.Instance.levelPropCountCahce[4] += 1;
                        var t = $tools.default.convertNodeSpaceAR(this.eff, this.btn_step);
                        this.eff.position = t;
                        this.eff.active = !0;
                        this.eff.getComponentsInChildren(cc.ParticleSystem).forEach(function (e) {
                            e.resetSystem();
                        });
                        cc.tween(this.eff)
                            .bezierTo(0.4, cc.v2(t.x, t.y), cc.Vec2.ZERO, this.label_setp.node.getPosition())
                            .call(function () {
                                e.eff.getComponentsInChildren(cc.ParticleSystem).forEach(function (e) {
                                    e.stopSystem();
                                });
                                e.eff.active = !1;
                                e.eff2.getComponentsInChildren(cc.ParticleSystem).forEach(function (e) {
                                    e.resetSystem();
                                });
                                $soundManager.default.Instance.PlaySound("setp_refresh");
                                e.setDisplayInfo();
                            })
                            .start();
                    } else {
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.EndlessStepPanel,
                            $uIRoot.GameNode.UIController
                        );
                    }
                }
            } else {
                $uIRoot.default.Instance.showToast("砖块生成中，不能操作哦~");
            }
        }
    };
    t.prototype.click_hp = function () {
        if (!$linkGameManager.default.Instance.auto) {
            $linkGameManager.default.Instance.setOperationTime();
            if ($linkGameManager.default.Instance.GameState != $typeManager.GameState.Falling) {
                if ($linkGameManager.default.Instance.GameState == $typeManager.GameState.Gaming) {
                    if ($gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_hp] > 0) {
                        var e = $linkGameManager.default.Instance.getConfByLV();
                        if ($linkGameManager.default.Instance.HP >= e.Hp_Max) {
                            return void $uIRoot.default.Instance.showToast("生命值已达上限");
                        }
                        $linkGameManager.default.Instance.HP +=
                            $linkGameManager.default.Instance.config.item_hpadd_count;
                        if ($linkGameManager.default.Instance.HP > e.Hp_Max) {
                            $linkGameManager.default.Instance.HP = e.Hp_Max;
                        }
                        $gameStorageManager.default.Instance.prop[$typeManager.GameProp.prop_hp]--;
                        this.setPropCount();
                        this.setDisplayInfo(!0);
                        $gameDataManager.default.Instance.levelPropCountCahce[3] += 1;
                    } else {
                        $uIRoot.default.Instance.openUI(
                            $uIConfig.default.Instance.PropPanel,
                            $uIRoot.GameNode.UIController,
                            null,
                            "init",
                            $typeManager.GameProp.prop_hp
                        );
                    }
                }
            } else {
                $uIRoot.default.Instance.showToast("砖块生成中，不能操作哦~");
            }
        }
    };
    t.prototype.click_decs = function () {
        $uIRoot.default.Instance.openUI($uIConfig.default.Instance.DescPanel, $uIRoot.GameNode.UIController);
    };
    t.prototype.refreshTarget = function () {
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Endless) {
            var e = [];
            for (var t in $rankManager.RankManager.Instance.endless_all_data)
                e = e.concat($rankManager.RankManager.Instance.endless_all_data[t]);
            if (0 == e.length) {
                var n = $linkGameManager.default.Instance.endless_config.goal_text_3.split("*");
                this.label_rank.string = "<b><color=#ffffff>" + n[0] + "<color=#FFE400>1</color>" + n[1] + "</c></b>";
                this.ani_rank.play();
                return void (this.rank = 1);
            }
            e.sort(function (e, t) {
                return e.rank - t.rank;
            });
            var a = e.slice(-1)[0];
            if ($linkGameManager.default.Instance.EndlessScore <= Number(a.score_str) && e.length >= 50) {
                n = $linkGameManager.default.Instance.endless_config.goal_text_1.split("*");
                this.label_rank.string =
                    "<b><color=#ffffff>" +
                    n[0] +
                    "<color=#FFE400>" +
                    (Number(a.score_str) - $linkGameManager.default.Instance.EndlessScore) +
                    "</color>" +
                    n[1] +
                    "</c></b>";
            } else {
                for (var o = e.length - 1; $linkGameManager.default.Instance.EndlessScore > Number(e[o].score_str); ) {
                    if (--o < 0) {
                        var i = $linkGameManager.default.Instance.endless_config.goal_text_3.split("*");
                        this.label_rank.string =
                            "<b><color=#ffffff>" + i[0] + "<color=#FFE400>1</color>" + i[1] + "</c></b>";
                        return void this.ani_rank.play();
                    }
                }
                if (o < 0) {
                    o = 0;
                }
                var r = e[o];
                n = $linkGameManager.default.Instance.endless_config.goal_text_2.split("*");
                this.label_rank.string =
                    "<b><color=#ffffff>" +
                    n[0] +
                    r.rank +
                    n[1] +
                    "<color=#FFE400>" +
                    (Number(r.score_str) - $linkGameManager.default.Instance.EndlessScore) +
                    "</color>" +
                    n[2] +
                    "</c></b>";
                if (this.rank != r.rank) {
                    this.ani_rank.play();
                    this.rank = r.rank;
                }
            }
        }
    };
    t.prototype.setDisplayInfo = function (e) {
        console.log("====>>> setDisplayInfo", e);
        var t = this;
        if (void 0 === e) {
            e = !1;
        }
        var n = $linkGameManager.default.Instance.getConfByLV();
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Endless) {
            this.label_lv.string = "分数" + $linkGameManager.default.Instance.EndlessScore;
            this.image_move.spriteFrame = null;
            this.label_setp.string =
                "<outline width=4 color=#000000><b><color=#ffffff>剩余<color=#FFE400>" +
                $linkGameManager.default.Instance.StepCount +
                "</color>步</outline></c></b>";
        } else {
            this.label_lv.string =
                "第" +
                $gameStorageManager.default.Instance.chapter +
                "阶-第" +
                $gameStorageManager.default.Instance.level +
                "关";
            if (n.Rule_Icon) {
                $resourceManager.default.Instance.loadRes(
                    "sprite/move_icon/" + n.Rule_Icon,
                    cc.SpriteFrame,
                    $gameConst.Bundles.linkgame
                ).then(function (e) {
                    if (e && t.image_move) {
                        t.image_move.spriteFrame = e;
                    }
                });
            } else {
                this.image_move.spriteFrame = null;
            }
            this.label_setp.node.parent.active = !1;
        }
        var a = 0;
        console.log("====>>> 准备设置血量");
        var o = function (t) {
            try {
                var n = i.HPs.children[t];
                var o = n.getComponent(cc.Animation);
                if (t < $linkGameManager.default.Instance.HP) {
                    console.log("====>>> 设置血量 1", t);
                    if (0 == n.active || (null != o.currentClip && "ani_hphit" == o.currentClip.name)) {
                        console.log("====>>> 设置血量 2_1");
                        n.active = !0;
                        n.scale = 0;
                        o.stop();
                        
                        o.setCurrentTime(0, "ani_hphit");
                        if (o) {
                            i.scheduleOnce(function () {
                                o.play("ani_tongyongtanchuang_1");
                                if (e) {
                                    $soundManager.default.Instance.PlaySound("link_hp");
                                }
                            }, 0.2 * a);
                            a++;
                        }
                    }
                } else {
                    if (n.active || (null != o.currentClip && "ani_tongyongtanchuang_1" == o.currentClip.name)) {
                        console.log("====>>> 设置血量 2_2");
                        o.stop();
                        n.scale = 1;
                        o.play("ani_hphit");
                        i.scheduleOnce(function () {
                            if (null != o.currentClip && "ani_hphit" == o.currentClip.name) {
                                n.active = !1;
                            }
                        }, 0.7);
                    }
                }
            } catch (error) {
                console.log("hp error", error);
            }
        };
        var i = this;
        for (var r = 0; r < this.HPs.children.length; r++) {
            o(r);
        }
    };
    t.prototype.setPropCount = function () {
        var e = this.btn_tip.getComponentInChildren(cc.Label);
        var t = this.btn_refresh.getComponentInChildren(cc.Label);
        var n = this.btn_hp.getComponentInChildren(cc.Label);
        var a = this.btn_step.getComponentInChildren(cc.Label);
        var o = $gameStorageManager.default.Instance.prop;
        if (o[1] > 0) {
            e.string = "" + o[1];
            e.node.parent.active = !0;
        } else {
            e.node.parent.active = !1;
        }
        if (o[2] > 0) {
            t.string = "" + o[2];
            t.node.parent.active = !0;
        } else {
            t.node.parent.active = !1;
        }
        if (o[3] > 0) {
            n.string = "" + o[3];
            n.node.parent.active = !0;
        } else {
            n.node.parent.active = !1;
        }
        if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Endless) {
            if (o[4] > 0) {
                (a.string = "" + o[4]), (a.node.parent.active = !0);
            } else {
                a.node.parent.active = !1;
            }
        } else {
            this.btn_step.active = !1;
        }
    };
    t.prototype.showDifficulty = function () {
        var e = this;
        this.difficulty_surge.node.active = !0;
        this.difficulty_surge.play();
        this.difficulty_surge.on(
            cc.Animation.EventType.FINISHED,
            function () {
                e.difficulty_surge.node.active = !1;
            },
            this
        );
        $soundManager.default.Instance.PlaySound("difficulty_tip");
        this.scheduleOnce(function () {
            $gameStorageManager.default.Instance.passLv();
            $gameDataManager.default.Instance.reportAction();
            $gameDataManager.default.Instance.modelReportExitLevel();
            $sDKUtils.SDKUtils.reportEndStage($gameDataManager.default.Instance.getLevel(), 1);
            $linkGameManager.default.Instance.nextGame();
            $gameStorageManager.default.Instance.syncData(!0);
        }, 2);
    };
    t.prototype.loadScene = function () {
        var e = this;
        var t = $gameStorageManager.default.Instance.sceneSkin;
        $resourceManager.default.Instance.loadRes(
            "sprite/sceneBg/scene_" + t,
            cc.SpriteFrame,
            $gameConst.Bundles.MainPack
        ).then(function (t) {
            if (t && e.bg) {
                e.bg.getComponent(cc.Sprite).spriteFrame = t;
            }
        });
    };
    t.prototype.aniBtn = function (e) {
        switch (e) {
            case 1:
                this.btn_tip.getComponentInChildren(cc.Animation).play();
                break;
            case 2:
                this.btn_refresh.getComponentInChildren(cc.Animation).play();
                break;
            case 3:
                this.btn_hp.getComponentInChildren(cc.Animation).play();
                break;
            case 4:
                this.btn_step.getComponentInChildren(cc.Animation).play();
        }
    };
    t.prototype.btnsAni = function () {
        if (
            $linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Endless ||
            1 != $gameStorageManager.default.Instance.chapter ||
            1 != $gameStorageManager.default.Instance.level
        ) {
            var e = {};
            e[0] = this.btn_step.getComponent(cc.Animation);
            e[1] = this.btn_refresh.getComponent(cc.Animation);
            e[2] = this.btn_tip.getComponent(cc.Animation);
            e[3] = this.btn_hp.getComponent(cc.Animation);
            var t;
            if ($linkGameManager.default.Instance.GameModel == $typeManager.GameModel.Endless) {
                t = 0;
            } else {
                t = 1;
            }
            var n = function (t) {
                e[t].setCurrentTime(0, "ani_btn_up");
                a.scheduleOnce(function () {
                    e[t].play();
                    e[t].node.opacity = 255;
                }, 0.1 * t);
            };
            var a = this;
            for (var o = t; o < 4; o++) {
                n(o);
            }
        }
    };
    t.prototype.guide = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e;
            var t;
            var n;
            var a;
            var o = this;
            return __generator(this, function (i) {
                switch (i.label) {
                    case 0:
                        if (
                            $gameStorageManager.default.Instance.guide == $typeManager.GameGuide.End ||
                            1 != $gameStorageManager.default.Instance.chapter ||
                            1 != $gameStorageManager.default.Instance.level
                        ) {
                            return [3, 3];
                        } else {
                            return (
                                this.click_decs(),
                                null != this.finger
                                    ? [3, 2]
                                    : [
                                          4,
                                          $resourceManager.default.Instance.loadRes(
                                              "prefab/finger",
                                              cc.Prefab,
                                              $gameConst.Bundles.linkgame
                                          ).then(function (e) {
                                              if (e) {
                                                  o.finger = cc.instantiate(e);
                                                  o.game_group.addChild(o.finger);
                                                  o.finger.zIndex = 20;
                                              }
                                          })
                                      ]
                            );
                        }
                    case 1:
                        i.sent();
                        i.label = 2;
                    case 2:
                        if (null != (e = $linkGameManager.default.Instance.findRemoveCell())) {
                            t = e[0];
                            n = e[1];
                            t.selectState(2);
                            n.selectState(2);
                            this.finger.position = n.node.position;
                            a = cc.Vec3.distance(t.node.position, n.node.position) / 200;
                            cc.tween(this.finger)
                                .repeatForever(
                                    cc
                                        .tween(this.finger)
                                        .to(
                                            a,
                                            {
                                                position: t.node.position
                                            },
                                            {
                                                easing: "cubicOut"
                                            }
                                        )
                                        .to(0.1, {
                                            opacity: 0
                                        })
                                        .delay(0.2)
                                        .set({
                                            position: n.node.position,
                                            opacity: 255
                                        })
                                        .start()
                                )
                                .start();
                            $linkGameManager.default.Instance.AtuoTipCard.push(t, n);
                        }
                        i.label = 3;
                    case 3:
                        return [2];
                }
            });
        });
    };
    t.prototype.finger_hint = function (e) {
        if (void 0 === e) {
            e = !1;
        }
        return __awaiter(this, void 0, void 0, function () {
            var t;
            return __generator(this, function () {
                if ($linkGameManager.default.Instance.GameState == $typeManager.GameState.End) {
                    //
                } else {
                    this.hint_finger.active = !0;
                    t = this.hint_finger.getComponentInChildren(cc.Label);
                    if (e) {
                        (t.string = "卡住了，试下刷新道具吧"),
                            (this.hint_finger.parent = this.btn_refresh),
                            (this.hint_finger.children[0].width = 330);
                    } else {
                        (t.string = "试试提示道具吧"),
                            (this.hint_finger.parent = this.btn_tip),
                            (this.hint_finger.children[0].width = 256);
                    }
                    this.hint_finger.position = cc.v3(0, 95);
                    if (null != this.hint_finger.getComponentInChildren(cc.Animation)) {
                        this.hint_finger.getComponentInChildren(cc.Animation).play();
                    }
                }
                return [2];
            });
        });
    };
    t.prototype.fingerHide = function () {
        if (this.hint_finger) {
            this.hint_finger.active = !1;
        }
    };
    __decorate([k(cc.Prefab)], t.prototype, "link_cell", void 0);
    __decorate([k(cc.Prefab)], t.prototype, "link", void 0);
    __decorate([k(cc.Node)], t.prototype, "btn_tip", void 0);
    __decorate([k(cc.Node)], t.prototype, "btn_hp", void 0);
    __decorate([k(cc.Node)], t.prototype, "btn_refresh", void 0);
    __decorate([k(cc.Node)], t.prototype, "btn_set", void 0);
    __decorate([k(cc.Node)], t.prototype, "btn_step", void 0);
    __decorate([k(cc.Node)], t.prototype, "btn_decs", void 0);
    __decorate([k(cc.Node)], t.prototype, "game_group", void 0);
    __decorate([k(cc.Node)], t.prototype, "num_group", void 0);
    __decorate([k(cc.Node)], t.prototype, "HPs", void 0);
    __decorate([k(cc.Node)], t.prototype, "bg", void 0);
    __decorate([k(cc.Label)], t.prototype, "label_lv", void 0);
    __decorate([k(cc.RichText)], t.prototype, "label_rank", void 0);
    __decorate([k(cc.RichText)], t.prototype, "label_setp", void 0);
    __decorate([k(cc.Animation)], t.prototype, "difficulty_surge", void 0);
    __decorate([k(cc.Animation)], t.prototype, "ani_rank", void 0);
    __decorate([k(cc.Graphics)], t.prototype, "Graphics", void 0);
    __decorate([k(cc.Sprite)], t.prototype, "image_move", void 0);
    __decorate([k(cc.Node)], t.prototype, "eff", void 0);
    __decorate([k(cc.Node)], t.prototype, "eff2", void 0);
    __decorate([k(cc.Node)], t.prototype, "hint_finger", void 0);
    return __decorate([S], t);
})($uIBase.default);
exports.default = M;
