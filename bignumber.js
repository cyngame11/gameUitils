(function (e) {
    var n;
    var a = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
    var o = Math.ceil;
    var i = Math.floor;
    var r = "[BigNumber Error] ";
    var s = r + "Number primitive has more than 15 significant digits: ";
    var l = 1e14;
    var c = 14;
    var u = 9007199254740991;
    var f = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11, 1e12, 1e13];
    var h = 1e7;

    function p(e) {
        var t = 0 | e;
        if (e > 0 || e === t) {
            return t;
        } else {
            return t - 1;
        }
    }

    function d(e) {
        var t;
        var n;
        var a = 1;
        var o = e.length;
        for (var i = e[0] + ""; a < o; ) {
            t = e[a++] + "";
            for (n = c - t.length; n--; t = "0" + t) {}
            i += t;
        }
        for (o = i.length; 48 === i.charCodeAt(--o); ) {}
        return i.slice(0, o + 1 || 1);
    }

    function g(e, t) {
        var n;
        var a;
        var o = e.c;
        var i = t.c;
        var r = e.s;
        var s = t.s;
        var l = e.e;
        var c = t.e;
        if (!r || !s) {
            return null;
        }
        n = o && !o[0];
        a = i && !i[0];
        if (n || a) {
            if (n) {
                if (a) {
                    return 0;
                } else {
                    return -s;
                }
            } else {
                return r;
            }
        }
        if (r != s) {
            return r;
        }
        n = r < 0;
        a = l == c;
        if (!o || !i) {
            if (a) {
                return 0;
            } else {
                if (!o ^ n) {
                    return 1;
                } else {
                    return -1;
                }
            }
        }
        if (!a) {
            if ((l > c) ^ n) {
                return 1;
            } else {
                return -1;
            }
        }
        if ((l = o.length) < (c = i.length)) {
            s = l;
        } else {
            s = c;
        }
        for (r = 0; r < s; r++) {
            if (o[r] != i[r]) {
                if ((o[r] > i[r]) ^ n) {
                    return 1;
                } else {
                    return -1;
                }
            }
        }
        if (l == c) {
            return 0;
        } else {
            if ((l > c) ^ n) {
                return 1;
            } else {
                return -1;
            }
        }
    }

    function y(e, t, n, a) {
        if (e < t || e > n || e !== i(e)) {
            throw Error(
                r +
                    (a || "Argument") +
                    ("number" == typeof e
                        ? e < t || e > n
                            ? " out of range: "
                            : " not an integer: "
                        : " not a primitive number: ") +
                    String(e)
            );
        }
    }

    function _(e) {
        var t = e.c.length - 1;
        return p(e.e / c) == t && e.c[t] % 2 != 0;
    }

    function v(e, t) {
        return (e.length > 1 ? e.charAt(0) + "." + e.slice(1) : e) + (t < 0 ? "e" : "e+") + t;
    }

    function m(e, t, n) {
        var a;
        var o;
        if (t < 0) {
            for (o = n + "."; ++t; o += n) {}
            e = o + e;
        } else if (++t > (a = e.length)) {
            o = n;
            for (t -= a; --t; o += n) {}
            e += o;
        } else {
            if (t < a) {
                e = e.slice(0, t) + "." + e.slice(t);
            }
        }
        return e;
    }
    (n = (function e(t) {
        var n;
        var b;
        var I;
        var C;
        var S;
        var k;
        var M;
        var P;
        var T;
        var w = (K.prototype = {
            constructor: K,
            toString: null,
            valueOf: null
        });
        var G = new K(1);
        var R = 20;
        var L = 4;
        var E = -7;
        var U = 21;
        var x = -1e7;
        var N = 1e7;
        var O = !1;
        var D = 1;
        var B = 0;
        var A = {
            prefix: "",
            groupSize: 3,
            secondaryGroupSize: 0,
            groupSeparator: ",",
            decimalSeparator: ".",
            fractionGroupSize: 0,
            fractionGroupSeparator: " ",
            suffix: ""
        };
        var j = "0123456789abcdefghijklmnopqrstuvwxyz";
        var F = !0;

        function K(e, t) {
            var n;
            var o;
            var r;
            var l;
            var f;
            var h;
            var p;
            var d;
            var g = this;
            if (!(g instanceof K)) {
                return new K(e, t);
            }
            if (null == t) {
                if (e && !0 === e._isBigNumber) {
                    g.s = e.s;
                    return void (!e.c || e.e > N
                        ? (g.c = g.e = null)
                        : e.e < x
                        ? (g.c = [(g.e = 0)])
                        : ((g.e = e.e), (g.c = e.c.slice())));
                }
                if ((h = "number" == typeof e) && 0 * e == 0) {
                    if (1 / e < 0) {
                        g.s = ((e = -e), -1);
                    } else {
                        g.s = 1;
                    }
                    if (e === ~~e) {
                        l = 0;
                        for (f = e; f >= 10; f /= 10, l++) {}
                        return void (l > N ? (g.c = g.e = null) : ((g.e = l), (g.c = [e])));
                    }
                    d = String(e);
                } else {
                    if (!a.test((d = String(e)))) {
                        return I(g, d, h);
                    }
                    if (45 == d.charCodeAt(0)) {
                        g.s = ((d = d.slice(1)), -1);
                    } else {
                        g.s = 1;
                    }
                }
                if ((l = d.indexOf(".")) > -1) {
                    d = d.replace(".", "");
                }
                if ((f = d.search(/e/i)) > 0) {
                    l < 0 && (l = f);
                    l += +d.slice(f + 1);
                    d = d.substring(0, f);
                } else {
                    if (l < 0) {
                        l = d.length;
                    }
                }
            } else {
                y(t, 2, j.length, "Base");
                if (10 == t && F) {
                    return z((g = new K(e)), R + g.e + 1, L);
                }
                d = String(e);
                if ((h = "number" == typeof e)) {
                    if (0 * e != 0) {
                        return I(g, d, h, t);
                    }
                    if (1 / e < 0) {
                        g.s = ((d = d.slice(1)), -1);
                    } else {
                        g.s = 1;
                    }
                    if (K.DEBUG && d.replace(/^0\.0*|\./, "").length > 15) {
                        throw Error(s + e);
                    }
                } else {
                    if (45 === d.charCodeAt(0)) {
                        g.s = ((d = d.slice(1)), -1);
                    } else {
                        g.s = 1;
                    }
                }
                n = j.slice(0, t);
                l = f = 0;
                for (p = d.length; f < p; f++) {
                    if (n.indexOf((o = d.charAt(f))) < 0) {
                        if ("." == o) {
                            if (f > l) {
                                l = p;
                                continue;
                            }
                        } else if (
                            !r &&
                            ((d == d.toUpperCase() && (d = d.toLowerCase())) ||
                                (d == d.toLowerCase() && (d = d.toUpperCase())))
                        ) {
                            r = !0;
                            f = -1;
                            l = 0;
                            continue;
                        }
                        return I(g, String(e), h, t);
                    }
                }
                h = !1;
                if ((l = (d = b(d, t, 10, g.s)).indexOf(".")) > -1) {
                    d = d.replace(".", "");
                } else {
                    l = d.length;
                }
            }
            for (f = 0; 48 === d.charCodeAt(f); f++) {}
            for (p = d.length; 48 === d.charCodeAt(--p); ) {}
            if ((d = d.slice(f, ++p))) {
                p -= f;
                if (h && K.DEBUG && p > 15 && (e > u || e !== i(e))) {
                    throw Error(s + g.s * e);
                }
                if ((l = l - f - 1) > N) {
                    g.c = g.e = null;
                } else if (l < x) {
                    g.c = [(g.e = 0)];
                } else {
                    g.e = l;
                    g.c = [];
                    f = (l + 1) % c;
                    if (l < 0) {
                        f += c;
                    }
                    if (f < p) {
                        if (f) {
                            g.c.push(+d.slice(0, f));
                        }
                        for (p -= c; f < p; ) {
                            g.c.push(+d.slice(f, (f += c)));
                        }
                        f = c - (d = d.slice(f)).length;
                    } else {
                        f -= p;
                    }
                    for (; f--; d += "0") {}
                    g.c.push(+d);
                }
            } else {
                g.c = [(g.e = 0)];
            }
        }

        function H(e, t, n, a) {
            var o;
            var i;
            var r;
            var s;
            var l;
            if (null == n) {
                n = L;
            } else {
                y(n, 0, 8);
            }
            if (!e.c) {
                return e.toString();
            }
            o = e.c[0];
            r = e.e;
            if (null == t) {
                l = d(e.c);
                if (1 == a || (2 == a && (r <= E || r >= U))) {
                    l = v(l, r);
                } else {
                    l = m(l, r, "0");
                }
            } else if (
                ((i = (e = z(new K(e), t, n)).e), (s = (l = d(e.c)).length), 1 == a || (2 == a && (t <= i || i <= E)))
            ) {
                for (; s < t; l += "0", s++) {}
                l = v(l, i);
            } else if (((t -= r), (l = m(l, i, "0")), i + 1 > s)) {
                if (--t > 0) {
                    for (l += "."; t--; l += "0") {}
                }
            } else if ((t += i - s) > 0) {
                for (i + 1 == s && (l += "."); t--; l += "0") {}
            }
            if (e.s < 0 && o) {
                return "-" + l;
            } else {
                return l;
            }
        }

        function V(e, t) {
            var n;
            var a = 1;
            for (var o = new K(e[0]); a < e.length; a++) {
                if (!(n = new K(e[a])).s) {
                    o = n;
                    break;
                }
                if (t.call(o, n)) {
                    o = n;
                }
            }
            return o;
        }

        function W(e, t, n) {
            var a = 1;
            for (var o = t.length; !t[--o]; t.pop()) {}
            for (o = t[0]; o >= 10; o /= 10, a++) {}
            if ((n = a + n * c - 1) > N) {
                e.c = e.e = null;
            } else {
                if (n < x) {
                    e.c = [(e.e = 0)];
                } else {
                    (e.e = n), (e.c = t);
                }
            }
            return e;
        }

        function z(e, t, n, a) {
            var r;
            var s;
            var u;
            var h;
            var p;
            var d;
            var g;
            var y = e.c;
            var _ = f;
            if (y) {
                e: {
                    r = 1;
                    for (h = y[0]; h >= 10; h /= 10, r++) {}
                    if ((s = t - r) < 0) {
                        s += c;
                        u = t;
                        g = ((p = y[(d = 0)]) / _[r - u - 1]) % 10 | 0;
                    } else if ((d = o((s + 1) / c)) >= y.length) {
                        if (!a) {
                            break e;
                        }
                        for (; y.length <= d; y.push(0)) {}
                        p = g = 0;
                        r = 1;
                        u = (s %= c) - c + 1;
                    } else {
                        p = h = y[d];
                        for (r = 1; h >= 10; h /= 10, r++) {}
                        if ((u = (s %= c) - c + r) < 0) {
                            g = 0;
                        } else {
                            g = (p / _[r - u - 1]) % 10 | 0;
                        }
                    }
                    a = a || t < 0 || null != y[d + 1] || (u < 0 ? p : p % _[r - u - 1]);
                    if (n < 4) {
                        a = (g || a) && (0 == n || n == (e.s < 0 ? 3 : 2));
                    } else {
                        a =
                            g > 5 ||
                            (5 == g &&
                                (4 == n ||
                                    a ||
                                    (6 == n && (s > 0 ? (u > 0 ? p / _[r - u] : 0) : y[d - 1]) % 10 & 1) ||
                                    n == (e.s < 0 ? 8 : 7)));
                    }
                    if (t < 1 || !y[0]) {
                        y.length = 0;
                        if (a) {
                            t -= e.e + 1;
                            y[0] = _[(c - (t % c)) % c];
                            e.e = -t || 0;
                        } else {
                            y[0] = e.e = 0;
                        }
                        return e;
                    }
                    if (0 == s) {
                        y.length = d;
                        h = 1;
                        d--;
                    } else {
                        y.length = d + 1;
                        h = _[c - s];
                        if (u > 0) {
                            y[d] = i((p / _[r - u]) % _[u]) * h;
                        } else {
                            y[d] = 0;
                        }
                    }
                    if (a) {
                        for (;;) {
                            if (0 == d) {
                                s = 1;
                                for (u = y[0]; u >= 10; u /= 10, s++) {}
                                u = y[0] += h;
                                for (h = 1; u >= 10; u /= 10, h++) {}
                                if (s != h) {
                                    e.e++;
                                    if (y[0] == l) {
                                        y[0] = 1;
                                    }
                                }
                                break;
                            }
                            y[d] += h;
                            if (y[d] != l) {
                                break;
                            }
                            y[d--] = 0;
                            h = 1;
                        }
                    }
                    for (s = y.length; 0 === y[--s]; y.pop()) {}
                }
                if (e.e > N) {
                    e.c = e.e = null;
                } else {
                    if (e.e < x) {
                        e.c = [(e.e = 0)];
                    }
                }
            }
            return e;
        }

        function Y(e) {
            var t;
            var n = e.e;
            if (null === n) {
                return e.toString();
            } else {
                return (t = d(e.c)), (t = n <= E || n >= U ? v(t, n) : m(t, n, "0")), e.s < 0 ? "-" + t : t;
            }
        }
        K.clone = e;
        K.ROUND_UP = 0;
        K.ROUND_DOWN = 1;
        K.ROUND_CEIL = 2;
        K.ROUND_FLOOR = 3;
        K.ROUND_HALF_UP = 4;
        K.ROUND_HALF_DOWN = 5;
        K.ROUND_HALF_EVEN = 6;
        K.ROUND_HALF_CEIL = 7;
        K.ROUND_HALF_FLOOR = 8;
        K.EUCLID = 9;
        K.config = K.set = function (e) {
            var t;
            var n;
            if (null != e) {
                if ("object" != typeof e) {
                    throw Error(r + "Object expected: " + e);
                }
                if (e.hasOwnProperty((t = "DECIMAL_PLACES"))) {
                    y((n = e[t]), 0, 1e9, t);
                    R = n;
                }
                if (e.hasOwnProperty((t = "ROUNDING_MODE"))) {
                    y((n = e[t]), 0, 8, t);
                    L = n;
                }
                if (e.hasOwnProperty((t = "EXPONENTIAL_AT"))) {
                    if ((n = e[t]) && n.pop) {
                        y(n[0], -1e9, 0, t), y(n[1], 0, 1e9, t), (E = n[0]), (U = n[1]);
                    } else {
                        y(n, -1e9, 1e9, t), (E = -(U = n < 0 ? -n : n));
                    }
                }
                if (e.hasOwnProperty((t = "RANGE"))) {
                    if ((n = e[t]) && n.pop) {
                        y(n[0], -1e9, -1, t);
                        y(n[1], 1, 1e9, t);
                        x = n[0];
                        N = n[1];
                    } else {
                        y(n, -1e9, 1e9, t);
                        if (!n) {
                            throw Error(r + t + " cannot be zero: " + n);
                        }
                        x = -(N = n < 0 ? -n : n);
                    }
                }
                if (e.hasOwnProperty((t = "CRYPTO"))) {
                    if ((n = e[t]) !== !!n) {
                        throw Error(r + t + " not true or false: " + n);
                    }
                    if (n) {
                        if (
                            "undefined" == typeof crypto ||
                            !crypto ||
                            (!crypto.getRandomValues && !crypto.randomBytes)
                        ) {
                            throw ((O = !n), Error(r + "crypto unavailable"));
                        }
                        O = n;
                    } else {
                        O = n;
                    }
                }
                if (e.hasOwnProperty((t = "MODULO_MODE"))) {
                    y((n = e[t]), 0, 9, t);
                    D = n;
                }
                if (e.hasOwnProperty((t = "POW_PRECISION"))) {
                    y((n = e[t]), 0, 1e9, t);
                    B = n;
                }
                if (e.hasOwnProperty((t = "FORMAT"))) {
                    if ("object" != typeof (n = e[t])) {
                        throw Error(r + t + " not an object: " + n);
                    }
                    A = n;
                }
                if (e.hasOwnProperty((t = "ALPHABET"))) {
                    if ("string" != typeof (n = e[t]) || /^.?$|[+\-.\s]|(.).*\1/.test(n)) {
                        throw Error(r + t + " invalid: " + n);
                    }
                    F = "0123456789" == n.slice(0, 10);
                    j = n;
                }
            }
            return {
                DECIMAL_PLACES: R,
                ROUNDING_MODE: L,
                EXPONENTIAL_AT: [E, U],
                RANGE: [x, N],
                CRYPTO: O,
                MODULO_MODE: D,
                POW_PRECISION: B,
                FORMAT: A,
                ALPHABET: j
            };
        };
        K.isBigNumber = function (e) {
            if (!e || !0 !== e._isBigNumber) {
                return !1;
            }
            if (!K.DEBUG) {
                return !0;
            }
            var t;
            var n;
            var a = e.c;
            var o = e.e;
            var s = e.s;
            e: if ("[object Array]" == {}.toString.call(a)) {
                if ((1 === s || -1 === s) && o >= -1e9 && o <= 1e9 && o === i(o)) {
                    if (0 === a[0]) {
                        if (0 === o && 1 === a.length) {
                            return !0;
                        }
                        break e;
                    }
                    if ((t = (o + 1) % c) < 1) {
                        t += c;
                    }
                    if (String(a[0]).length == t) {
                        for (t = 0; t < a.length; t++) {
                            if ((n = a[t]) < 0 || n >= l || n !== i(n)) {
                                break e;
                            }
                        }
                        if (0 !== n) {
                            return !0;
                        }
                    }
                }
            } else if (null === a && null === o && (null === s || 1 === s || -1 === s)) {
                return !0;
            }
            throw Error(r + "Invalid BigNumber: " + e);
        };
        K.maximum = K.max = function () {
            return V(arguments, w.lt);
        };
        K.minimum = K.min = function () {
            return V(arguments, w.gt);
        };
        K.random =
            ((C =
                (9007199254740992 * Math.random()) & 2097151
                    ? function () {
                          return i(9007199254740992 * Math.random());
                      }
                    : function () {
                          return 8388608 * ((1073741824 * Math.random()) | 0) + ((8388608 * Math.random()) | 0);
                      }),
            function (e) {
                var t;
                var n;
                var a;
                var s;
                var l;
                var u = 0;
                var h = [];
                var p = new K(G);
                if (null == e) {
                    e = R;
                } else {
                    y(e, 0, 1e9);
                }
                s = o(e / c);
                if (O) {
                    if (crypto.getRandomValues) {
                        for (t = crypto.getRandomValues(new Uint32Array((s *= 2))); u < s; ) {
                            if ((l = 131072 * t[u] + (t[u + 1] >>> 11)) >= 9e15) {
                                n = crypto.getRandomValues(new Uint32Array(2));
                                t[u] = n[0];
                                t[u + 1] = n[1];
                            } else {
                                h.push(l % 1e14);
                                u += 2;
                            }
                        }
                        u = s / 2;
                    } else {
                        if (!crypto.randomBytes) {
                            throw ((O = !1), Error(r + "crypto unavailable"));
                        }
                        for (t = crypto.randomBytes((s *= 7)); u < s; ) {
                            if (
                                (l =
                                    281474976710656 * (31 & t[u]) +
                                    1099511627776 * t[u + 1] +
                                    4294967296 * t[u + 2] +
                                    16777216 * t[u + 3] +
                                    (t[u + 4] << 16) +
                                    (t[u + 5] << 8) +
                                    t[u + 6]) >= 9e15
                            ) {
                                crypto.randomBytes(7).copy(t, u);
                            } else {
                                h.push(l % 1e14);
                                u += 7;
                            }
                        }
                        u = s / 7;
                    }
                }
                if (!O) {
                    for (; u < s; ) {
                        if ((l = C()) < 9e15) {
                            h[u++] = l % 1e14;
                        }
                    }
                }
                s = h[--u];
                e %= c;
                for (s && e && ((l = f[c - e]), (h[u] = i(s / l) * l)); 0 === h[u]; h.pop(), u--) {}
                if (u < 0) {
                    h = [(a = 0)];
                } else {
                    for (a = -1; 0 === h[0]; h.splice(0, 1), a -= c) {}
                    u = 1;
                    for (l = h[0]; l >= 10; l /= 10, u++) {}
                    if (u < c) {
                        a -= c - u;
                    }
                }
                p.e = a;
                p.c = h;
                return p;
            });
        K.sum = function () {
            var e = 1;
            var t = arguments;
            for (var n = new K(t[0]); e < t.length; ) {
                n = n.plus(t[e++]);
            }
            return n;
        };
        b = (function () {
            function e(e, t, n, a) {
                var o;
                var i;
                var r = [0];
                var s = 0;
                for (var l = e.length; s < l; ) {
                    for (i = r.length; i--; r[i] *= t) {}
                    r[0] += a.indexOf(e.charAt(s++));
                    for (o = 0; o < r.length; o++) {
                        if (r[o] > n - 1) {
                            if (null == r[o + 1]) {
                                r[o + 1] = 0;
                            }
                            r[o + 1] += (r[o] / n) | 0;
                            r[o] %= n;
                        }
                    }
                }
                return r.reverse();
            }
            return function (t, a, o, i, r) {
                var s;
                var l;
                var c;
                var u;
                var f;
                var h;
                var p;
                var g;
                var y = t.indexOf(".");
                var _ = R;
                var v = L;
                if (y >= 0) {
                    u = B;
                    B = 0;
                    t = t.replace(".", "");
                    h = (g = new K(a)).pow(t.length - y);
                    B = u;
                    g.c = e(m(d(h.c), h.e, "0"), 10, o, "0123456789");
                    g.e = g.c.length;
                }
                for (
                    c = u = (p = e(t, a, o, r ? ((s = j), "0123456789") : ((s = "0123456789"), j))).length;
                    0 == p[--u];
                    p.pop()
                ) {}
                if (!p[0]) {
                    return s.charAt(0);
                }
                if (y < 0) {
                    --c;
                } else {
                    h.c = p;
                    h.e = c;
                    h.s = i;
                    p = (h = n(h, g, _, v, o)).c;
                    f = h.r;
                    c = h.e;
                }
                y = p[(l = c + _ + 1)];
                u = o / 2;
                f = f || l < 0 || null != p[l + 1];
                if (v < 4) {
                    f = (null != y || f) && (0 == v || v == (h.s < 0 ? 3 : 2));
                } else {
                    f = y > u || (y == u && (4 == v || f || (6 == v && 1 & p[l - 1]) || v == (h.s < 0 ? 8 : 7)));
                }
                if (l < 1 || !p[0]) {
                    if (f) {
                        t = m(s.charAt(1), -_, s.charAt(0));
                    } else {
                        t = s.charAt(0);
                    }
                } else {
                    p.length = l;
                    if (f) {
                        for (--o; ++p[--l] > o; ) {
                            p[l] = 0;
                            l || (++c, (p = [1].concat(p)));
                        }
                    }
                    for (u = p.length; !p[--u]; ) {}
                    y = 0;
                    for (t = ""; y <= u; t += s.charAt(p[y++])) {}
                    t = m(t, c, s.charAt(0));
                }
                return t;
            };
        })();
        n = (function () {
            function e(e, t, n) {
                var a;
                var o;
                var i;
                var r;
                var s = 0;
                var l = e.length;
                var c = t % h;
                var u = (t / h) | 0;
                for (e = e.slice(); l--; ) {
                    s =
                        (((o = c * (i = e[l] % h) + ((a = u * i + (r = (e[l] / h) | 0) * c) % h) * h + s) / n) | 0) +
                        ((a / h) | 0) +
                        u * r;
                    e[l] = o % n;
                }
                if (s) {
                    e = [s].concat(e);
                }
                return e;
            }

            function t(e, t, n, a) {
                var o;
                var i;
                if (n != a) {
                    if (n > a) {
                        i = 1;
                    } else {
                        i = -1;
                    }
                } else {
                    for (o = i = 0; o < n; o++) {
                        if (e[o] != t[o]) {
                            if (e[o] > t[o]) {
                                i = 1;
                            } else {
                                i = -1;
                            }
                            break;
                        }
                    }
                }
                return i;
            }

            function n(e, t, n, a) {
                for (var o = 0; n--; ) {
                    e[n] -= o;
                    if (e[n] < t[n]) {
                        o = 1;
                    } else {
                        o = 0;
                    }
                    e[n] = o * a + e[n] - t[n];
                }
                for (; !e[0] && e.length > 1; e.splice(0, 1)) {}
            }
            return function (a, o, r, s, u) {
                var f;
                var h;
                var d;
                var g;
                var y;
                var _;
                var v;
                var m;
                var b;
                var I;
                var C;
                var S;
                var k;
                var M;
                var P;
                var T;
                var w;
                var G;
                if (a.s == o.s) {
                    G = 1;
                } else {
                    G = -1;
                }
                var R = a.c;
                var L = o.c;
                if (!(R && R[0] && L && L[0])) {
                    return new K(
                        a.s && o.s && (R ? !L || R[0] != L[0] : L) ? ((R && 0 == R[0]) || !L ? 0 * G : G / 0) : NaN
                    );
                }
                b = (m = new K(G)).c = [];
                G = r + (h = a.e - o.e) + 1;
                if (u) {
                    //
                } else {
                    u = l;
                    h = p(a.e / c) - p(o.e / c);
                    G = (G / c) | 0;
                }
                for (d = 0; L[d] == (R[d] || 0); d++) {}
                if (L[d] > (R[d] || 0)) {
                    h--;
                }
                if (G < 0) {
                    b.push(1);
                    g = !0;
                } else {
                    M = R.length;
                    T = L.length;
                    d = 0;
                    G += 2;
                    if ((y = i(u / (L[0] + 1))) > 1) {
                        L = e(L, y, u);
                        R = e(R, y, u);
                        T = L.length;
                        M = R.length;
                    }
                    k = T;
                    for (C = (I = R.slice(0, T)).length; C < T; I[C++] = 0) {}
                    w = L.slice();
                    w = [0].concat(w);
                    P = L[0];
                    if (L[1] >= u / 2) {
                        P++;
                    }
                    do {
                        y = 0;
                        if ((f = t(L, I, T, C)) < 0) {
                            S = I[0];
                            if (T != C) {
                                S = S * u + (I[1] || 0);
                            }
                            if ((y = i(S / P)) > 1) {
                                if (y >= u) {
                                    y = u - 1;
                                }
                                v = (_ = e(L, y, u)).length;
                                for (C = I.length; 1 == t(_, I, v, C); ) {
                                    y--;
                                    n(_, T < v ? w : L, v, u);
                                    v = _.length;
                                    f = 1;
                                }
                            } else {
                                0 == y && (f = y = 1);
                                v = (_ = L.slice()).length;
                            }
                            if (v < C) {
                                _ = [0].concat(_);
                            }
                            n(I, _, C, u);
                            C = I.length;
                            if (-1 == f) {
                                for (; t(L, I, T, C) < 1; ) {
                                    y++;
                                    n(I, T < C ? w : L, C, u);
                                    C = I.length;
                                }
                            }
                        } else {
                            if (0 === f) {
                                y++;
                                I = [0];
                            }
                        }
                        b[d++] = y;
                        if (I[0]) {
                            I[C++] = R[k] || 0;
                        } else {
                            I = [R[k]];
                            C = 1;
                        }
                    } while ((k++ < M || null != I[0]) && G--);
                    g = null != I[0];
                    if (b[0]) {
                        //
                    } else {
                        b.splice(0, 1);
                    }
                }
                if (u == l) {
                    d = 1;
                    for (G = b[0]; G >= 10; G /= 10, d++) {}
                    z(m, r + (m.e = d + h * c - 1) + 1, s, g);
                } else {
                    m.e = h;
                    m.r = +g;
                }
                return m;
            };
        })();
        S = /^(-?)0([xbo])(?=\w[\w.]*$)/i;
        k = /^([^.]+)\.$/;
        M = /^\.([^.]+)$/;
        P = /^-?(Infinity|NaN)$/;
        T = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
        I = function (e, t, n, a) {
            var o;
            var i;
            if (n) {
                i = t;
            } else {
                i = t.replace(T, "");
            }
            if (P.test(i)) {
                if (isNaN(i)) {
                    e.s = null;
                } else {
                    if (i < 0) {
                        e.s = -1;
                    } else {
                        e.s = 1;
                    }
                }
            } else {
                if (
                    !n &&
                    ((i = i.replace(S, function (e, t, n) {
                        if ("x" == (n = n.toLowerCase())) {
                            o = 16;
                        } else {
                            if ("b" == n) {
                                o = 2;
                            } else {
                                o = 8;
                            }
                        }
                        return a && a != o ? e : t;
                    })),
                    a && ((o = a), (i = i.replace(k, "$1").replace(M, "0.$1"))),
                    t != i)
                ) {
                    return new K(i, o);
                }
                if (K.DEBUG) {
                    throw Error(r + "Not a" + (a ? " base " + a : "") + " number: " + t);
                }
                e.s = null;
            }
            e.c = e.e = null;
        };
        w.absoluteValue = w.abs = function () {
            var e = new K(this);
            if (e.s < 0) {
                e.s = 1;
            }
            return e;
        };
        w.comparedTo = function (e, t) {
            return g(this, new K(e, t));
        };
        w.decimalPlaces = w.dp = function (e, t) {
            var n;
            var a;
            var o;
            var i = this;
            if (null != e) {
                y(e, 0, 1e9);
                if (null == t) {
                    t = L;
                } else {
                    y(t, 0, 8);
                }
                return z(new K(i), e + i.e + 1, t);
            }
            if (!(n = i.c)) {
                return null;
            }
            a = ((o = n.length - 1) - p(this.e / c)) * c;
            if ((o = n[o])) {
                for (; o % 10 == 0; o /= 10, a--) {}
            }
            if (a < 0) {
                a = 0;
            }
            return a;
        };
        w.dividedBy = w.div = function (e, t) {
            return n(this, new K(e, t), R, L);
        };
        w.dividedToIntegerBy = w.idiv = function (e, t) {
            return n(this, new K(e, t), 0, 1);
        };
        w.exponentiatedBy = w.pow = function (e, t) {
            var n;
            var a;
            var s;
            var l;
            var u;
            var f;
            var h;
            var p;
            var d = this;
            if ((e = new K(e)).c && !e.isInteger()) {
                throw Error(r + "Exponent not an integer: " + Y(e));
            }
            if (null != t) {
                t = new K(t);
            }
            u = e.e > 14;
            if (!d.c || !d.c[0] || (1 == d.c[0] && !d.e && 1 == d.c.length) || !e.c || !e.c[0]) {
                p = new K(Math.pow(+Y(d), u ? e.s * (2 - _(e)) : +Y(e)));
                return t ? p.mod(t) : p;
            }
            f = e.s < 0;
            if (t) {
                if (t.c ? !t.c[0] : !t.s) {
                    return new K(NaN);
                }
                if ((a = !f && d.isInteger() && t.isInteger())) {
                    d = d.mod(t);
                }
            } else {
                if (
                    e.e > 9 &&
                    (d.e > 0 ||
                        d.e < -1 ||
                        (0 == d.e ? d.c[0] > 1 || (u && d.c[1] >= 24e7) : d.c[0] < 8e13 || (u && d.c[0] <= 9999975e7)))
                ) {
                    if (d.s < 0 && _(e)) {
                        l = -0;
                    } else {
                        l = 0;
                    }
                    if (d.e > -1) {
                        l = 1 / l;
                    }
                    return new K(f ? 1 / l : l);
                }
                if (B) {
                    l = o(B / c + 2);
                }
            }
            if (u) {
                n = new K(0.5);
                f && (e.s = 1);
                h = _(e);
            } else {
                h = (s = Math.abs(+Y(e))) % 2;
            }
            for (p = new K(G); ; ) {
                if (h) {
                    if (!(p = p.times(d)).c) {
                        break;
                    }
                    if (l) {
                        if (p.c.length > l) {
                            p.c.length = l;
                        }
                    } else {
                        if (a) {
                            p = p.mod(t);
                        }
                    }
                }
                if (s) {
                    if (0 === (s = i(s / 2))) {
                        break;
                    }
                    h = s % 2;
                } else if ((z((e = e.times(n)), e.e + 1, 1), e.e > 14)) {
                    h = _(e);
                } else {
                    if (0 == (s = +Y(e))) {
                        break;
                    }
                    h = s % 2;
                }
                d = d.times(d);
                if (l) {
                    if (d.c && d.c.length > l) {
                        d.c.length = l;
                    }
                } else {
                    if (a) {
                        d = d.mod(t);
                    }
                }
            }
            if (a) {
                return p;
            } else {
                return f && (p = G.div(p)), t ? p.mod(t) : l ? z(p, B, L, void 0) : p;
            }
        };
        w.integerValue = function (e) {
            var t = new K(this);
            if (null == e) {
                e = L;
            } else {
                y(e, 0, 8);
            }
            return z(t, t.e + 1, e);
        };
        w.isEqualTo = w.eq = function (e, t) {
            return 0 === g(this, new K(e, t));
        };
        w.isFinite = function () {
            return !!this.c;
        };
        w.isGreaterThan = w.gt = function (e, t) {
            return g(this, new K(e, t)) > 0;
        };
        w.isGreaterThanOrEqualTo = w.gte = function (e, t) {
            return 1 === (t = g(this, new K(e, t))) || 0 === t;
        };
        w.isInteger = function () {
            return !!this.c && p(this.e / c) > this.c.length - 2;
        };
        w.isLessThan = w.lt = function (e, t) {
            return g(this, new K(e, t)) < 0;
        };
        w.isLessThanOrEqualTo = w.lte = function (e, t) {
            return -1 === (t = g(this, new K(e, t))) || 0 === t;
        };
        w.isNaN = function () {
            return !this.s;
        };
        w.isNegative = function () {
            return this.s < 0;
        };
        w.isPositive = function () {
            return this.s > 0;
        };
        w.isZero = function () {
            return !!this.c && 0 == this.c[0];
        };
        w.minus = function (e, t) {
            var n;
            var a;
            var o;
            var i;
            var r = this;
            var s = r.s;
            t = (e = new K(e, t)).s;
            if (!s || !t) {
                return new K(NaN);
            }
            if (s != t) {
                e.s = -t;
                return r.plus(e);
            }
            var u = r.e / c;
            var f = e.e / c;
            var h = r.c;
            var d = e.c;
            if (!u || !f) {
                if (!h || !d) {
                    if (h) {
                        return (e.s = -t), e;
                    } else {
                        return new K(d ? r : NaN);
                    }
                }
                if (!h[0] || !d[0]) {
                    if (d[0]) {
                        return (e.s = -t), e;
                    } else {
                        return new K(h[0] ? r : 3 == L ? -0 : 0);
                    }
                }
            }
            u = p(u);
            f = p(f);
            h = h.slice();
            if ((s = u - f)) {
                if ((i = s < 0)) {
                    s = -s;
                    o = h;
                } else {
                    f = u;
                    o = d;
                }
                o.reverse();
                for (t = s; t--; o.push(0)) {}
                o.reverse();
            } else {
                if ((i = (s = h.length) < (t = d.length))) {
                    a = s;
                } else {
                    a = t;
                }
                for (s = t = 0; t < a; t++) {
                    if (h[t] != d[t]) {
                        i = h[t] < d[t];
                        break;
                    }
                }
            }
            if (i) {
                o = h;
                h = d;
                d = o;
                e.s = -e.s;
            }
            if ((t = (a = d.length) - (n = h.length)) > 0) {
                for (; t--; h[n++] = 0) {}
            }
            for (t = l - 1; a > s; ) {
                if (h[--a] < d[a]) {
                    for (n = a; n && !h[--n]; h[n] = t) {}
                    --h[n];
                    h[a] += l;
                }
                h[a] -= d[a];
            }
            for (; 0 == h[0]; h.splice(0, 1), --f) {}
            if (h[0]) {
                return W(e, h, f);
            } else {
                return (e.s = 3 == L ? -1 : 1), (e.c = [(e.e = 0)]), e;
            }
        };
        w.modulo = w.mod = function (e, t) {
            var a;
            var o;
            var i = this;
            e = new K(e, t);
            return !i.c || !e.s || (e.c && !e.c[0])
                ? new K(NaN)
                : !e.c || (i.c && !i.c[0])
                ? new K(i)
                : (9 == D ? ((o = e.s), (e.s = 1), (a = n(i, e, 0, 3)), (e.s = o), (a.s *= o)) : (a = n(i, e, 0, D)),
                  (e = i.minus(a.times(e))).c[0] || 1 != D || (e.s = i.s),
                  e);
        };
        w.multipliedBy = w.times = function (e, t) {
            var n;
            var a;
            var o;
            var i;
            var r;
            var s;
            var u;
            var f;
            var d;
            var g;
            var y;
            var _;
            var v;
            var m;
            var b;
            var I = this;
            var C = I.c;
            var S = (e = new K(e, t)).c;
            if (!(C && S && C[0] && S[0])) {
                if (!I.s || !e.s || (C && !C[0] && !S) || (S && !S[0] && !C)) {
                    e.c = e.e = e.s = null;
                } else {
                    e.s *= I.s;
                    if (C && S) {
                        (e.c = [0]), (e.e = 0);
                    } else {
                        e.c = e.e = null;
                    }
                }
                return e;
            }
            a = p(I.e / c) + p(e.e / c);
            e.s *= I.s;
            if ((u = C.length) < (g = S.length)) {
                v = C;
                C = S;
                S = v;
                o = u;
                u = g;
                g = o;
            }
            o = u + g;
            for (v = []; o--; v.push(0)) {}
            m = l;
            b = h;
            for (o = g; --o >= 0; ) {
                n = 0;
                y = S[o] % b;
                _ = (S[o] / b) | 0;
                for (i = o + (r = u); i > o; ) {
                    n =
                        (((f = y * (f = C[--r] % b) + ((s = _ * f + (d = (C[r] / b) | 0) * y) % b) * b + v[i] + n) /
                            m) |
                            0) +
                        ((s / b) | 0) +
                        _ * d;
                    v[i--] = f % m;
                }
                v[i] = n;
            }
            if (n) {
                ++a;
            } else {
                v.splice(0, 1);
            }
            return W(e, v, a);
        };
        w.negated = function () {
            var e = new K(this);
            e.s = -e.s || null;
            return e;
        };
        w.plus = function (e, t) {
            var n;
            var a = this;
            var o = a.s;
            t = (e = new K(e, t)).s;
            if (!o || !t) {
                return new K(NaN);
            }
            if (o != t) {
                e.s = -t;
                return a.minus(e);
            }
            var i = a.e / c;
            var r = e.e / c;
            var s = a.c;
            var u = e.c;
            if (!i || !r) {
                if (!s || !u) {
                    return new K(o / 0);
                }
                if (!s[0] || !u[0]) {
                    if (u[0]) {
                        return e;
                    } else {
                        return new K(s[0] ? a : 0 * o);
                    }
                }
            }
            i = p(i);
            r = p(r);
            s = s.slice();
            if ((o = i - r)) {
                if (o > 0) {
                    r = i;
                    n = u;
                } else {
                    o = -o;
                    n = s;
                }
                for (n.reverse(); o--; n.push(0)) {}
                n.reverse();
            }
            if ((o = s.length) - (t = u.length) < 0) {
                n = u;
                u = s;
                s = n;
                t = o;
            }
            for (o = 0; t; ) {
                o = ((s[--t] = s[t] + u[t] + o) / l) | 0;
                if (l === s[t]) {
                    s[t] = 0;
                } else {
                    s[t] = s[t] % l;
                }
            }
            if (o) {
                s = [o].concat(s);
                ++r;
            }
            return W(e, s, r);
        };
        w.precision = w.sd = function (e, t) {
            var n;
            var a;
            var o;
            var i = this;
            if (null != e && e !== !!e) {
                y(e, 1, 1e9);
                if (null == t) {
                    t = L;
                } else {
                    y(t, 0, 8);
                }
                return z(new K(i), e, t);
            }
            if (!(n = i.c)) {
                return null;
            }
            a = (o = n.length - 1) * c + 1;
            if ((o = n[o])) {
                for (; o % 10 == 0; o /= 10, a--) {}
                for (o = n[0]; o >= 10; o /= 10, a++) {}
            }
            if (e && i.e + 1 > a) {
                a = i.e + 1;
            }
            return a;
        };
        w.shiftedBy = function (e) {
            y(e, -u, u);
            return this.times("1e" + e);
        };
        w.squareRoot = w.sqrt = function () {
            var e;
            var t;
            var a;
            var o;
            var i;
            var r = this;
            var s = r.c;
            var l = r.s;
            var c = r.e;
            var u = R + 4;
            var f = new K("0.5");
            if (1 !== l || !s || !s[0]) {
                return new K(!l || (l < 0 && (!s || s[0])) ? NaN : s ? r : 1 / 0);
            }
            if (0 == (l = Math.sqrt(+Y(r))) || l == 1 / 0) {
                ((t = d(s)).length + c) % 2 == 0 && (t += "0");
                l = Math.sqrt(+t);
                c = p((c + 1) / 2) - (c < 0 || c % 2);
                a = new K((t = l == 1 / 0 ? "5e" + c : (t = l.toExponential()).slice(0, t.indexOf("e") + 1) + c));
            } else {
                a = new K(l + "");
            }
            if (a.c[0]) {
                for ((l = (c = a.e) + u) < 3 && (l = 0); ; ) {
                    i = a;
                    a = f.times(i.plus(n(r, i, u, 1)));
                    if (d(i.c).slice(0, l) === (t = d(a.c)).slice(0, l)) {
                        if (a.e < c) {
                            --l;
                        }
                        if ("9999" != (t = t.slice(l - 3, l + 1)) && (o || "4999" != t)) {
                            if (+t && (+t.slice(1) || "5" != t.charAt(0))) {
                                //
                            } else {
                                z(a, a.e + R + 2, 1);
                                e = !a.times(a).eq(r);
                            }
                            break;
                        }
                        if (!o && (z(i, i.e + R + 2, 0), i.times(i).eq(r))) {
                            a = i;
                            break;
                        }
                        u += 4;
                        l += 4;
                        o = 1;
                    }
                }
            }
            return z(a, a.e + R + 1, L, e);
        };
        w.toExponential = function (e, t) {
            if (null != e) {
                y(e, 0, 1e9);
                e++;
            }
            return H(this, e, t, 1);
        };
        w.toFixed = function (e, t) {
            if (null != e) {
                y(e, 0, 1e9);
                e = e + this.e + 1;
            }
            return H(this, e, t);
        };
        w.toFormat = function (e, t, n) {
            var a;
            var o = this;
            if (null == n) {
                if (null != e && t && "object" == typeof t) {
                    n = t;
                    t = null;
                } else {
                    if (e && "object" == typeof e) {
                        (n = e), (e = t = null);
                    } else {
                        n = A;
                    }
                }
            } else if ("object" != typeof n) {
                throw Error(r + "Argument not an object: " + n);
            }
            a = o.toFixed(e, t);
            if (o.c) {
                var i;
                var s = a.split(".");
                var l = +n.groupSize;
                var c = +n.secondaryGroupSize;
                var u = n.groupSeparator || "";
                var f = s[0];
                var h = s[1];
                var p = o.s < 0;
                var d;
                if (p) {
                    d = f.slice(1);
                } else {
                    d = f;
                }
                var g = d.length;
                if (c) {
                    i = l;
                    l = c;
                    c = i;
                    g -= i;
                }
                if (l > 0 && g > 0) {
                    i = g % l || l;
                    for (f = d.substr(0, i); i < g; i += l) {
                        f += u + d.substr(i, l);
                    }
                    if (c > 0) {
                        f += u + d.slice(i);
                    }
                    if (p) {
                        f = "-" + f;
                    }
                }
                if (h) {
                    a =
                        f +
                        (n.decimalSeparator || "") +
                        ((c = +n.fractionGroupSize)
                            ? h.replace(new RegExp("\\d{" + c + "}\\B", "g"), "$&" + (n.fractionGroupSeparator || ""))
                            : h);
                } else {
                    a = f;
                }
            }
            return (n.prefix || "") + a + (n.suffix || "");
        };
        w.toFraction = function (e) {
            var t;
            var a;
            var o;
            var i;
            var s;
            var l;
            var u;
            var h;
            var p;
            var g;
            var y;
            var _;
            var v = this;
            var m = v.c;
            if (null != e && ((!(u = new K(e)).isInteger() && (u.c || 1 !== u.s)) || u.lt(G))) {
                throw Error(r + "Argument " + (u.isInteger() ? "out of range: " : "not an integer: ") + Y(u));
            }
            if (!m) {
                return new K(v);
            }
            t = new K(G);
            p = a = new K(G);
            o = h = new K(G);
            _ = d(m);
            s = t.e = _.length - v.e - 1;
            t.c[0] = f[(l = s % c) < 0 ? c + l : l];
            if (!e || u.comparedTo(t) > 0) {
                if (s > 0) {
                    e = t;
                } else {
                    e = p;
                }
            } else {
                e = u;
            }
            l = N;
            N = 1 / 0;
            u = new K(_);
            for (h.c[0] = 0; (g = n(u, t, 0, 1)), 1 != (i = a.plus(g.times(o))).comparedTo(e); ) {
                a = o;
                o = i;
                p = h.plus(g.times((i = p)));
                h = i;
                t = u.minus(g.times((i = t)));
                u = i;
            }
            i = n(e.minus(a), o, 0, 1);
            h = h.plus(i.times(p));
            a = a.plus(i.times(o));
            h.s = p.s = v.s;
            if (
                n(p, o, (s *= 2), L)
                    .minus(v)
                    .abs()
                    .comparedTo(n(h, a, s, L).minus(v).abs()) < 1
            ) {
                y = [p, o];
            } else {
                y = [h, a];
            }
            N = l;
            return y;
        };
        w.toNumber = function () {
            return +Y(this);
        };
        w.toPrecision = function (e, t) {
            if (null != e) {
                y(e, 1, 1e9);
            }
            return H(this, e, t, 2);
        };
        w.toString = function (e) {
            var t;
            var n = this;
            var a = n.s;
            var o = n.e;
            if (null === o) {
                if (a) {
                    (t = "Infinity"), a < 0 && (t = "-" + t);
                } else {
                    t = "NaN";
                }
            } else {
                if (null == e) {
                    if (o <= E || o >= U) {
                        t = v(d(n.c), o);
                    } else {
                        t = m(d(n.c), o, "0");
                    }
                } else {
                    if (10 === e && F) {
                        t = m(d((n = z(new K(n), R + o + 1, L)).c), n.e, "0");
                    } else {
                        y(e, 2, j.length, "Base"), (t = b(m(d(n.c), o, "0"), 10, e, a, !0));
                    }
                }
                a < 0 && n.c[0] && (t = "-" + t);
            }
            return t;
        };
        w.valueOf = w.toJSON = function () {
            return Y(this);
        };
        w._isBigNumber = !0;
        if (null != t) {
            K.set(t);
        }
        return K;
    })()).default = n.BigNumber = n;
    if ("function" == typeof define && define.amd) {
        define(function () {
            return n;
        });
    } else {
        if (void 0 !== module && module.exports) {
            module.exports = n;
        } else {
            e || (e = "undefined" != typeof self && self ? self : window), (e.BigNumber = n);
        }
    }
})(void 0);
