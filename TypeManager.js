var a;
exports.GameGuide =
    exports.MoveDir =
    exports.ReportEventType =
    exports.GameProp =
    exports.GameItemId =
    exports.SoundKey =
    exports.TouchType =
    exports.GameState =
    exports.GameModel =
        void 0;
(a = exports.GameModel || (exports.GameModel = {}))[(a.None = 0)] = "None";
a[(a.Endless = 1)] = "Endless";
a[(a.Mine = 2)] = "Mine";
a[(a.King = 3)] = "King";
a[(a.Tetris = 4)] = "Tetris";
a[(a.Limit = 5)] = "Limit";
(function (e) {
    e[(e.None = 0)] = "None";
    e[(e.Gaming = 1)] = "Gaming";
    e[(e.Pause = 2)] = "Pause";
    e[(e.Destroy = 3)] = "Destroy";
    e[(e.Aniing = 4)] = "Aniing";
    e[(e.End = 5)] = "End";
    e[(e.Falling = 6)] = "Falling";
    e[(e.Refresh = 7)] = "Refresh";
    e[(e.Booming = 8)] = "Booming";
})(exports.GameState || (exports.GameState = {}));
(function (e) {
    e.TOUCH_START = "touchstart";
    e.TOUCH_MOVE = "touchmove";
    e.TOUCH_END = "touchend";
    e.TOUCH_CANCEL = "touchcancel";
})(exports.TouchType || (exports.TouchType = {}));
(function (e) {
    e.btn_click = "click_btn";
    e.bgm = "bgm";
    e.bgm_level = "bgm_level";
    e.bgm_king = "bgm_king";
})(exports.SoundKey || (exports.SoundKey = {}));
(function (e) {
    e[(e.Gold = 1)] = "Gold";
    e[(e.Diamond = 2)] = "Diamond";
    e[(e.Power = 3)] = "Power";
})(exports.GameItemId || (exports.GameItemId = {}));
(function (e) {
    e[(e.prop_tip = 1)] = "prop_tip";
    e[(e.prop_fresh = 2)] = "prop_fresh";
    e[(e.prop_hp = 3)] = "prop_hp";
    e[(e.prop_step = 4)] = "prop_step";
    e[(e.prop_boom = 5)] = "prop_boom";
})(exports.GameProp || (exports.GameProp = {}));
(function (e) {
    e.refresh_gold = "refresh_gold";
    e.refresh_hp = "refresh_hp";
    e.refresh_prop = "refresh_prop";
    e.refresh_target = "refresh_target";
    e.ani_video_btn = "ani_video_btn";
    e.cell_on = "cell_on";
    e.cell_off = "cell_off";
})(exports.ReportEventType || (exports.ReportEventType = {}));
(function (e) {
    e[(e.up = 0)] = "up";
    e[(e.down = 1)] = "down";
    e[(e.left = 2)] = "left";
    e[(e.right = 3)] = "right";
})(exports.MoveDir || (exports.MoveDir = {}));
(function (e) {
    e[(e.Step1 = 0)] = "Step1";
    e[(e.End = 1)] = "End";
})(exports.GameGuide || (exports.GameGuide = {}));
