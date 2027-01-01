// design-taste 色彩引擎：sRGB ↔ OKLab/OKLCH + WCAG/APCA 双对比度 + 受约束品牌主题生成
// 纯函数，无依赖。由 builder.js 内嵌进产物。
// 出处：Björn Ottosson (2020) OKLab；WCAG 2.x；APCA (SAPC 0.0.98G-4g)

var __CE = (function () {
  var clamp = function (x, lo, hi) { return Math.min(hi, Math.max(lo, x)); };

  // ---------- hex ----------
  function parseHex(hex) {
    var m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex).trim());
    if (!m) { return null; }
    var h = m[1];
    if (h.length === 3) { h = h.replace(/./g, function (c) { return c + c; }); }
    return [0, 2, 4].map(function (i) { return parseInt(h.slice(i, i + 2), 16) / 255; });
  }
  function toHex(rgb) {
    return '#' + rgb.map(function (c) {
      return Math.round(clamp(c, 0, 1) * 255).toString(16).padStart(2, '0');
    }).join('');
  }

  // ---------- sRGB 传递函数 ----------
  var toLinear = function (c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  var fromLinear = function (c) { return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; };

  // ---------- OKLab ----------
  function rgbToOklab(rgb) {
    var R = toLinear(rgb[0]), G = toLinear(rgb[1]), B = toLinear(rgb[2]);
    var l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    var m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    var s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    return [
      0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    ];
  }
  function oklabToRgb(lab) {
    var L = lab[0], a = lab[1], b = lab[2];
    var l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
    var m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
    var s = Math.pow(L - 0.0894841775 * a - 1.2914855480 * b, 3);
    return [
      fromLinear(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
      fromLinear(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
      fromLinear(-0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
    ];
  }

  // ---------- OKLCH ----------
  function oklabToOklch(lab) {
    var C = Math.hypot(lab[1], lab[2]);
    var H = (Math.atan2(lab[2], lab[1]) * 180) / Math.PI;
    if (H < 0) { H += 360; }
    return { l: lab[0], c: C, h: C < 1e-4 ? 0 : H };
  }
  function oklchToOklab(o) {
    var r = (o.h * Math.PI) / 180;
    return [o.l, o.c * Math.cos(r), o.c * Math.sin(r)];
  }
  function hexToOklch(hex) {
    var p = parseHex(hex);
    return p ? oklabToOklch(rgbToOklab(p)) : null;
  }
  function inGamut(rgb, eps) {
    eps = eps || 1e-6;
    return rgb.every(function (c) { return c >= -eps && c <= 1 + eps; });
  }
  // 保明度与色相，二分降彩度直到进 sRGB（同 CSS Color 4思路）
  function oklchToHex(o) {
    var l = clamp(o.l, 0, 1), c = o.c, h = o.h;
    var rgb = oklabToRgb(oklchToOklab({ l: l, c: c, h: h }));
    if (!inGamut(rgb)) {
      var lo = 0, hi = c;
      while (hi - lo > 1e-5) {
        var mid = (lo + hi) / 2;
        if (inGamut(oklabToRgb(oklchToOklab({ l: l, c: mid, h: h })))) { lo = mid; } else { hi = mid; }
      }
      rgb = oklabToRgb(oklchToOklab({ l: l, c: lo, h: h }));
    }
    return toHex(rgb);
  }
  function maxChroma(l, h) {
    var lo = 0, hi = 0.5;
    while (hi - lo > 1e-5) {
      var mid = (lo + hi) / 2;
      if (inGamut(oklabToRgb(oklchToOklab({ l: l, c: mid, h: h })))) { lo = mid; } else { hi = mid; }
    }
    return lo;
  }

  // ---------- 对比度 ----------
  function luminance(hex) {
    var p = parseHex(hex);
    if (!p) { return 0; }
    var r = toLinear(p[0]), g = toLinear(p[1]), b = toLinear(p[2]);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function wcag(fg, bg) {
    var a = luminance(fg), b = luminance(bg);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }
  function apca(fg, bg) {
    function y(hex) {
      var p = parseHex(hex);
      if (!p) { return 0; }
      var lin = [toLinear(p[0]), toLinear(p[1]), toLinear(p[2])];
      var Y = 0.2126729 * lin[0] + 0.7151522 * lin[1] + 0.072175 * lin[2];
      if (Y < 0.022) { Y += Math.pow(0.022 - Y, 1.414); }
      return Y;
    }
    var Yt = y(fg), Yb = y(bg);
    if (Math.abs(Yb - Yt) < 0.0005) { return 0; }
    if (Yb > Yt) {
      var s = (Math.pow(Yb, 0.56) - Math.pow(Yt, 0.57)) * 1.14;
      return s < 0.1 ? 0 : (s - 0.027) * 100;
    }
    var s2 = (Math.pow(Yb, 0.65) - Math.pow(Yt, 0.62)) * 1.14;
    return s2 > -0.1 ? 0 : (s2 + 0.027) * 100;
  }
  function deltaE(a, b) {
    var A = rgbToOklab(parseHex(a)), B = rgbToOklab(parseHex(b));
    return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) * 100;
  }

  // ---------- 混色 ----------
  function mix(a, b, t) {
    var A = rgbToOklab(parseHex(a)), B = rgbToOklab(parseHex(b));
    return toHex(oklabToRgb([0, 1, 2].map(function (i) { return A[i] + (B[i] - A[i]) * t; })));
  }
  function rgbTriplet(hex) {
    return parseHex(hex).map(function (c) { return Math.round(c * 255); }).join(',');
  }

  // ---------- 角色下限 ----------
  var FLOORS = {
    textBody: { apca: 75, wcag: 7 },
    textSecondary: { apca: 60, wcag: 4.5 },
    textHelper: { apca: 60, wcag: 4.5 },
    accentInk: { apca: 60, wcag: 4.5 },
    onText: { apca: 45, wcag: 4.5 },
    accentDisplay: { apca: 45, wcag: 0 }
  };
  function passes(fg, bg, floor) {
    return Math.abs(apca(fg, bg)) >= floor.apca && wcag(fg, bg) >= floor.wcag;
  }
  function inkRole(ink, paper, t, floor) {
    for (var k = t; k <= 1.0001; k += 0.01) {
      var c = mix(paper, ink, Math.min(k, 1));
      if (!floor || passes(c, paper, floor)) { return { hex: c, ratio: +Math.min(k, 1).toFixed(2), adjusted: k > t + 1e-9 }; }
    }
    return { hex: ink, ratio: 1, adjusted: true };
  }
  function textSafeAccent(accent, paper, floor) {
    floor = floor || FLOORS.accentInk;
    if (passes(accent, paper, floor)) { return { hex: accent, adjusted: false }; }
    var o = hexToOklch(accent);
    var darkBg = hexToOklch(paper).l < 0.5;
    for (var step = 1; step <= 200; step++) {
      var L = darkBg ? o.l + step * 0.005 : o.l - step * 0.005;
      if (L <= 0 || L >= 1) { break; }
      var hex = oklchToHex({ l: L, c: o.c, h: o.h });
      if (passes(hex, paper, floor)) { return { hex: hex, adjusted: true }; }
    }
    return { hex: darkBg ? '#ffffff' : '#000000', adjusted: true };
  }
  function onColor(bg, candidates) {
    return candidates.reduce(function (best, c) {
      return Math.abs(apca(c, bg)) > Math.abs(apca(best, bg)) ? c : best;
    });
  }
  function onText(bg, preferred, candidates) {
    if (passes(preferred, bg, FLOORS.onText)) { return preferred; }
    for (var i = 0; i < candidates.length; i++) {
      if (passes(candidates[i], bg, FLOORS.onText)) { return candidates[i]; }
    }
    return candidates.reduce(function (best, c) { return wcag(c, bg) > wcag(best, bg) ? c : best; });
  }
  function harderBg(fg, bgs) {
    return bgs.reduce(function (a, b) {
      return Math.abs(apca(fg, b)) < Math.abs(apca(fg, a)) ? b : a;
    });
  }
  function accentDisplay(accent, accentInk, paper) {
    return passes(accent, paper, FLOORS.accentDisplay) ? accent : accentInk;
  }

  // ---------- 区间（从精调主题实测反推） ----------
  var MAGAZINE_BANDS = {
    paper: { l: [0.909, 0.963], c: [0.003, 0.036] },
    paper2: { l: [0.864, 0.929], c: [0.007, 0.039] },
    ink: { l: [0.145, 0.279], c: [0.002, 0.063] },
    muted: { l: [0.499, 0.527], c: [0.015, 0.044] },
    accent: { l: [0.400, 0.580], c: [0.040, 0.120] },
    accentSoft: { l: [0.792, 0.905], c: [0.018, 0.063] }
  };
  var SWISS_BANDS = { accent: { l: [0.35, 0.90], c: [0.15, 0.32] } };

  function place(slot, l, c, h, band, notes) {
    var L = clamp(l, band.l[0], band.l[1]);
    var C = Math.min(clamp(c, band.c[0], band.c[1]), maxChroma(L, h));
    if (Math.abs(L - l) > 0.02) { notes.push(slot + ' 明度 ' + Math.round(l * 1000) / 1000 + ' → ' + Math.round(L * 1000) / 1000); }
    if (Math.abs(C - c) > 0.01) { notes.push(slot + ' 彩度 ' + Math.round(c * 1000) / 1000 + ' → ' + Math.round(C * 1000) / 1000); }
    return oklchToHex({ l: L, c: C, h: h });
  }
  // 纸张是「有一点颜色的米白」：暖色系往 85° 拉，其余只留极低彩度
  function paperTone(b, neutral) {
    if (neutral) { return { h: 85, c: 0.007 }; }
    var warm = b.h >= 20 && b.h <= 115;
    return warm
      ? { h: 85 + (b.h - 85) * 0.3, c: clamp(b.c * 0.05, 0.006, 0.014) }
      : { h: b.h, c: clamp(b.c * 0.02, 0.003, 0.006) };
  }

  function deriveMagazine(t) {
    var roles = {
      textBody: inkRole(t.ink, t.paper, 0.82, FLOORS.textBody),
      textSecondary: inkRole(t.ink, t.paper, 0.72, FLOORS.textSecondary),
      textHelper: passes(t.muted, t.paper, FLOORS.textHelper)
        ? { hex: t.muted, adjusted: false }
        : inkRole(t.ink, t.paper, 0.55, FLOORS.textHelper),
      lineStrong: inkRole(t.ink, t.paper, 0.45),
      line: inkRole(t.ink, t.paper, 0.22),
      lineSubtle: inkRole(t.ink, t.paper, 0.12),
      accentInk: textSafeAccent(t.accent, harderBg(t.accent, [t.paper, t.paper2]))
    };
    return {
      vars: {
        '--paper': t.paper, '--paper-2': t.paper2, '--ink': t.ink, '--muted': t.muted,
        '--accent': t.accent, '--accent-soft': t.accentSoft,
        '--accent-on': onText(t.accent, '#ffffff', ['#ffffff', t.ink, t.paper]),
        '--accent-ink': roles.accentInk.hex,
        '--accent-display': accentDisplay(t.accent, roles.accentInk.hex, t.paper),
        '--accent-ink-inverse': textSafeAccent(t.accent, t.ink).hex,
        '--text-primary': t.ink,
        '--text-body': roles.textBody.hex,
        '--text-secondary': roles.textSecondary.hex,
        '--text-helper': roles.textHelper.hex,
        '--line-strong': roles.lineStrong.hex,
        '--line': roles.line.hex,
        '--line-subtle': roles.lineSubtle.hex,
        '--ink-rgb': rgbTriplet(t.ink), '--paper-rgb': rgbTriplet(t.paper), '--accent-rgb': rgbTriplet(t.accent),
        '--accent-on-rgb': rgbTriplet(onText(t.accent, '#ffffff', ['#ffffff', t.ink, t.paper])),
        '--accent-on-text': onText(t.accent, '#ffffff', ['#ffffff', t.ink, t.paper])
      },
      roles: roles
    };
  }

  var SWISS_NEUTRALS = { paper: '#fafaf8', ink: '#0a0a0a', grey1: '#f0f0ee', grey2: '#d4d4d2', grey3: '#737373', textSecondary: '#525252', textPlaceholder: '#a3a3a3', borderSubtle: '#e0e0e0' };

  function deriveSwiss(n, t) {
    var textBody = inkRole(n.ink, n.paper, 0.86, FLOORS.textBody);
    return {
      vars: {
        '--paper': n.paper, '--paper-2': n.grey1, '--ink': n.ink, '--muted': n.grey3,
        '--grey-1': n.grey1, '--grey-2': n.grey2, '--grey-3': n.grey3,
        '--accent': t.accent, '--accent-on': t.accentOn, '--accent-ink': t.accentInk,
        '--accent-bright': t.accentBright, '--accent-deep': t.accentDeep,
        '--accent-display': accentDisplay(t.accent, t.accentInk, n.paper),
        '--accent-ink-inverse': textSafeAccent(t.accentBright, n.ink).hex,
        '--accent-soft': mix(n.paper, t.accent, 0.14),
        '--text-primary': n.ink,
        '--text-body': textBody.hex,
        '--text-secondary': n.textSecondary,
        '--text-helper': n.grey3,
        '--text-placeholder': n.textPlaceholder,
        '--text-on-color': t.accentOn,
        '--line-strong': n.textPlaceholder,
        '--line': n.grey2,
        '--line-subtle': n.borderSubtle,
        '--ink-rgb': rgbTriplet(n.ink), '--paper-rgb': rgbTriplet(n.paper), '--accent-rgb': rgbTriplet(t.accent),
        '--accent-on-rgb': rgbTriplet(t.accentOn),
        '--accent-on-text': onText(t.accent, t.accentOn, [n.ink, '#ffffff'])
      },
      roles: { textBody: textBody }
    };
  }

  function auditTheme(vars) {
    var bg = vars['--paper'];
    var checks = [['--text-body', FLOORS.textBody], ['--text-secondary', FLOORS.textSecondary], ['--text-helper', FLOORS.textHelper], ['--accent-ink', FLOORS.accentInk]];
    var out = [];
    checks.forEach(function (pair) {
      var k = pair[0], floor = pair[1], fg = vars[k];
      if (!fg) { return; }
      var r = { token: k, fg: fg, bg: bg, wcag: +wcag(fg, bg).toFixed(2), apca: +apca(fg, bg).toFixed(1) };
      if (!passes(fg, bg, floor)) { r.floor = floor; out.push(r); }
    });
    var bg2 = vars['--paper-2'];
    if (bg2 && !passes(vars['--accent-ink'], bg2, FLOORS.accentInk)) {
      out.push({ token: '--accent-ink', fg: vars['--accent-ink'], bg: bg2, wcag: +wcag(vars['--accent-ink'], bg2).toFixed(2), apca: +apca(vars['--accent-ink'], bg2).toFixed(1), floor: FLOORS.accentInk });
    }
    var onT = vars['--accent-on-text'];
    if (onT && !passes(onT, vars['--accent'], FLOORS.onText)) {
      out.push({ token: '--accent-on-text', fg: onT, bg: vars['--accent'], apca: +apca(onT, vars['--accent']).toFixed(1), wcag: +wcag(onT, vars['--accent']).toFixed(2), note: '色块上只放大号粗体' });
    }
    var onLc = Math.abs(apca(vars['--accent-on'], vars['--accent']));
    if (onLc < 60) {
      out.push({ token: '--accent-on', fg: vars['--accent-on'], bg: vars['--accent'], apca: +onLc.toFixed(1), wcag: +wcag(vars['--accent-on'], vars['--accent']).toFixed(2), note: onLc >= 45 ? '只能用于大号粗体' : '不可用于文字' });
    }
    return out;
  }

  function finish(family, theme, derived, notes) {
    var problems = auditTheme(derived.vars);
    var hard = problems.filter(function (p) { return !p.note; });
    if (hard.length) {
      return { ok: false, family: family, reason: hard.map(function (p) { return p.token + ' 对比度不足（APCA ' + p.apca + '）'; }).join('；') };
    }
    return {
      ok: true, family: family,
      accent: theme.accent, paper: theme.paper, ink: theme.ink,
      vars: derived.vars, notes: notes,
      limits: problems.filter(function (p) { return p.note; }).map(function (p) { return p.token + '：' + p.note; })
    };
  }

  function magazineFromBrand(brandHex) {
    var b = hexToOklch(brandHex);
    if (!b) { return { ok: false, reason: '不是合法 hex：' + brandHex }; }
    var notes = [];
    var B = MAGAZINE_BANDS;
    var neutral = b.c < 0.02;
    var h = neutral ? 85 : b.h;
    var pt = paperTone(b, neutral);
    var ink = place('ink', 0.22, neutral ? 0.004 : clamp(b.c * 0.35, 0.01, 0.06), h, B.ink, []);
    if (neutral) { notes.push('品牌色接近中性灰，强调色改用墨色（同墨水经典）'); }
    var accent = neutral ? ink : place('accent', b.l, b.c, b.h, B.accent, notes);
    var t = {
      paper: place('paper', 0.95, pt.c, pt.h, B.paper, []),
      paper2: place('paper2', 0.91, pt.c + 0.006, pt.h, B.paper2, []),
      ink: ink,
      muted: place('muted', 0.51, neutral ? 0.015 : clamp(b.c * 0.3, 0.015, 0.044), h, B.muted, []),
      accent: accent
    };
    t.accentSoft = neutral
      ? place('accentSoft', 0.86, 0.018, pt.h, B.accentSoft, [])
      : place('accentSoft', 0.85, clamp(hexToOklch(accent).c * 0.35, 0.018, 0.063), b.h, B.accentSoft, []);
    return finish('magazine', t, deriveMagazine(t), notes);
  }

  function swissFromBrand(brandHex) {
    var b = hexToOklch(brandHex);
    if (!b) { return { ok: false, reason: '不是合法 hex：' + brandHex }; }
    if (b.c < 0.04) {
      return { ok: false, reason: '品牌色 ' + brandHex + ' 几乎没有彩度，瑞士风需要高饱和强调色。可改用杂志风，或从 logo 里另选一个颜色。' };
    }
    var notes = [];
    var n = SWISS_NEUTRALS;
    var accent = place('accent', b.l, b.c, b.h, SWISS_BANDS.accent, notes);
    var a = hexToOklch(accent);
    var accentBright = oklchToHex({ l: Math.min(a.l + 0.18, 0.92), c: a.c, h: a.h });
    var accentDeep = oklchToHex({ l: Math.max(a.l - 0.15, 0.20), c: a.c, h: a.h });
    var accentOn = onText(accent, '#ffffff', ['#ffffff', n.ink]);
    var accentInk = textSafeAccent(accent, n.grey1).hex;
    var t = { accent: accent, accentBright: accentBright, accentDeep: accentDeep, accentOn: accentOn, accentInk: accentInk };
    return finish('swiss', t, deriveSwiss(n, t), notes);
  }

  return {
    parseHex: parseHex, toHex: toHex,
    hexToOklch: hexToOklch, oklchToHex: oklchToHex, maxChroma: maxChroma,
    wcag: wcag, apca: apca, deltaE: deltaE, luminance: luminance,
    mix: mix, passes: passes, FLOORS: FLOORS,
    magazineFromBrand: magazineFromBrand, swissFromBrand: swissFromBrand, onText: onText,
    auditTheme: auditTheme,
    // 从已定稿的 seed 推导完整 token（给 get_theme 用）
    deriveMagazine: deriveMagazine,
    deriveSwiss: deriveSwiss,
    swissNeutrals: SWISS_NEUTRALS,
    // 从精简 seed 造出 deriveMagazine 需要的完整输入
    seedToMagazine: function (seed) {
      var paper = seed.paper, ink = seed.ink, accent = seed.accent;
      return {
        paper: paper,
        paper2: mix(paper, ink, 0.06),
        ink: ink,
        muted: mix(paper, ink, 0.55),
        accent: accent,
        accentSoft: mix(paper, accent, 0.16)
      };
    },
    seedToSwiss: function (seed) {
      var o = hexToOklch(seed.accent);
      return {
        accent: seed.accent,
        accentBright: oklchToHex({ l: Math.min(o.l + 0.18, 0.92), c: o.c, h: o.h }),
        accentDeep: oklchToHex({ l: Math.max(o.l - 0.15, 0.20), c: o.c, h: o.h }),
        accentOn: null,   // 由 deriveSwiss 的调用方补齐
        accentInk: null
      };
    },
    oklchStr: function (hex) {
      var o = hexToOklch(hex);
      return o ? 'oklch(' + (o.l * 100).toFixed(1) + '% ' + o.c.toFixed(4) + ' ' + o.h.toFixed(1) + ')' : null;
    }
  };
})();
