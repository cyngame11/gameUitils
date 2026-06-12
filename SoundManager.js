var $gameStorageManager = require("./GameStorageManager");
var $resourceManager = require("./ResourceManager");
var l = cc._decorator;
var c = l.ccclass;
var u =
    (l.property,
    (function () {
        var e;

        function t() {
            this._currentBGM = null;
            this._musicPool = {};
            this.audioclip_asserts = {};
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
        t.prototype.init = function () {
            cc.game.on(cc.game.EVENT_HIDE, this.pauseBGM);
            cc.game.on(cc.game.EVENT_SHOW, this.resumeBGM);
        };
        t.prototype.playBGM = function (e, t) {
            if (t) {
                if (this._currentBGM && this._currentBGM == t) {
                    //
                } else {
                    cc.audioEngine.stopMusic();
                    this._currentBGM = t;
                    cc.audioEngine.playMusic(t, !0);
                    cc.audioEngine.setMusicVolume($gameStorageManager.default.Instance.audio_volume);
                }
            }
        };
        t.prototype.changeBgmVolume = function () {
            if (this._currentBGM) {
                cc.audioEngine.setMusicVolume($gameStorageManager.default.Instance.audio_volume);
            }
        };
        t.prototype.loadAndPlayBGM = function (e, t) {
            var n = this;
            if ($gameStorageManager.default.Instance.audio) {
                $resourceManager.default.Instance.loadRes(e, cc.AudioClip, t).then(function (t) {
                    n.playBGM(e, t, !0);
                });
            }
        };
        t.prototype.resumeBGM = function () {
            cc.audioEngine.resumeMusic();
        };
        t.prototype.pauseBGM = function () {
            cc.audioEngine.pauseMusic();
        };
        t.prototype.stopBGM = function () {
            cc.audioEngine.stopMusic();
            this._currentBGM = null;
        };
        t.prototype.create_audio = function (e, t, n) {
            return __awaiter(this, void 0, void 0, function () {
                var a;
                var o;
                var s;
                return __generator(this, function (i) {
                    switch (i.label) {
                        case 0:
                            a = new cc.Node("sound");
                            o = a.addComponent(cc.AudioSource);
                            s = o;
                            return [4, this.LoadAudioClip("" + e, n)];
                        case 1:
                            s.clip = i.sent();
                            if (null == o.clip) {
                                //
                            } else {
                                o.volume = $gameStorageManager.default.Instance.audio_eff_volume;
                                o.play();
                                o.loop = t;
                                if (null == this._musicPool[e]) {
                                    this._musicPool[e] = [o];
                                } else {
                                    this._musicPool[e].push(o);
                                }
                            }
                            return [2];
                    }
                });
            });
        };
        t.prototype.PlaySound = function (e, t, n, a) {
            if (void 0 === t) {
                t = !1;
            }
            if (void 0 === n) {
                n = "audio";
            }
            if (void 0 === a) {
                a = !0;
            }
            if ($gameStorageManager.default.Instance.audioEff) {
                if (null == this._musicPool[e] || 0 == this._musicPool[e].length) {
                    this.create_audio(e, t, n);
                } else {
                    if (a) {
                        for (var o = 0; o < this._musicPool[e].length; o++) {
                            if (0 == this._musicPool[e][o].isPlaying) {
                                this._musicPool[e][o].volume = $gameStorageManager.default.Instance.audio_eff_volume;
                                this._musicPool[e][o].loop = t;
                                return void this._musicPool[e][o].play();
                            }
                        }
                    } else {
                        for (o = 0; o < this._musicPool[e].length; o++) {
                            if (this._musicPool[e][o]) {
                                this._musicPool[e][o].volume = $gameStorageManager.default.Instance.audio_eff_volume;
                                this._musicPool[e][o].loop = t;
                                this._musicPool[e][o].resume();
                                return void this._musicPool[e][o].play();
                            }
                        }
                    }
                    this.create_audio(e, t, n);
                }
            }
        };
        t.prototype.playmusic = function (e, t) {
            return __awaiter(this, void 0, void 0, function () {
                var n;
                var a;
                return __generator(this, function (o) {
                    switch (o.label) {
                        case 0:
                            if (null == this.bg_music) {
                                n = new cc.Node("sound");
                                this.bg_music = n.addComponent(cc.AudioSource);
                            }
                            a = this.bg_music;
                            return [4, this.LoadAudioClip("" + e, t)];
                        case 1:
                            a.clip = o.sent();
                            this.bg_music.volume = $gameStorageManager.default.Instance.audio_eff_volume;
                            this.bg_music.loop = !0;
                            this.bg_music.play();
                            return [2];
                    }
                });
            });
        };
        t.prototype.stopmusic = function () {
            if (null != this.bg_music) {
                this.bg_music.stop();
            }
        };
        t.prototype.stopSound = function (e) {
            if (this._musicPool[e]) {
                for (var t = 0; t < this._musicPool[e].length; t++) {
                    if (this._musicPool[e][t].isPlaying) {
                        this._musicPool[e][t].stop();
                    }
                }
            }
        };
        t.prototype.LoadAudioClip = function (e, t) {
            var n = this;
            return new Promise(function (a) {
                return __awaiter(n, void 0, void 0, function () {
                    var n = this;
                    return __generator(this, function () {
                        if (null == this.audioclip_asserts[e]) {
                            if (t) {
                                $resourceManager.default.Instance.loadRes("" + e, cc.AudioClip, t).then(function (t) {
                                    if (t) {
                                        n.audioclip_asserts[e] = t;
                                        a(t);
                                    } else {
                                        console.error("音频失败");
                                        a(null);
                                    }
                                });
                            } else {
                                cc.resources.load("audio/" + e, cc.AudioClip, function (t, o) {
                                    if (t) {
                                        console.error("音频失败", t);
                                        a(null);
                                    } else {
                                        n.audioclip_asserts[e] = o;
                                        a(o);
                                    }
                                });
                            }
                        } else {
                            a(this.audioclip_asserts[e]);
                        }
                        return [2];
                    });
                });
            });
        };
        t._instance = null;
        return (e = __decorate([c], t));
    })());
exports.default = u;
