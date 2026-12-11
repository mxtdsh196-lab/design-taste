// design-taste 品牌与配色工具：依赖 __CE（色彩引擎）与 __BRANDS（134 品牌数据）
// 由 builder.js 整体内嵌进产物

// ---------- 品牌检索 ----------
function __brandTokens(b) {
  var c = b.colors || {};
  return Object.keys(c).map(function (k) { return k + ':' + c[k]; }).join(' ');
}

function search_brands(params) {
  params = params || {};
  var q = String(params.query || '').trim();
  var limit = parseInt(params.limit, 10);
  if (!limit || limit < 1) { limit = 8; }
  if (limit > 30) { limit = 30; }
  if (!q) { return { success: false, error: 'query 不能为空' }; }
  var terms = q.toLowerCase().split(/\s+/).filter(function (x) { return x.length > 0; });
  var scored = [];
  for (var i = 0; i < __BRANDS.length; i++) {
    var b = __BRANDS[i];
    var hay = (b.id + ' ' + b.name + ' ' + b.desc + ' ' + (b.zh || '') + ' ' + __brandTokens(b)).toLowerCase();
    var score = 0, hit = 0;
    for (var j = 0; j < terms.length; j++) {
      var t = terms[j];
      var cnt = hay.split(t).length - 1;
      if (cnt > 0) { hit += 1; score += cnt; }
      if (b.id.toLowerCase() === t) { score += 60; }
      if (b.id.toLowerCase().indexOf(t) >= 0) { score += 20; }
      if (String(b.desc).toLowerCase().indexOf(t) >= 0) { score += 8; }
    }
    if (score > 0) { scored.push({ i: i, s: score, h: hit }); }
  }
  scored.sort(function (a, b) { if (b.h !== a.h) { return b.h - a.h; } return b.s - a.s; });
  var out = [];
  for (var k = 0; k < scored.length && out.length < limit; k++) {
    var br = __BRANDS[scored[k].i];
    out.push({
      brand: br.id,
      name: br.name,
      zh: br.zh || '',
      about: String(br.desc || '').slice(0, 260),
      key_colors: {
        primary: br.colors.primary || br.colors.accent || br.colors.brand || '',
        canvas: br.colors.canvas || br.colors.background || br.colors.surface || '',
        ink: br.colors.ink || br.colors['text-primary'] || ''
      },
      sections: Object.keys(br.sections || {})
    });
  }
  if (!out.length) {
    return {
      success: true, query: q, total_brands: __BRANDS.length, count: 0, results: [],
      hint: '没命中。按领域试：开发者工具 / AI 模型 / 金融支付 / 企业 B2B / 设计工具 / 消费品牌 / 汽车工业 / 媒体内容。或直接传品牌名：vercel、stripe、linear.app、apple、notion、figma、spotify。',
      domains: ['开发者工具极简 深色', 'AI 人工智能 模型', '企业 B2B 金融 支付 银行', '设计创意 工具 协作', '消费 生活 品牌 电商', '汽车 工业 硬件', '媒体 内容 出版']
    };
  }
  return {
    success: true, query: q, total_brands: __BRANDS.length, count: out.length,
    results: out,
    tip: '用 read_brand_design(brand) 取概览+全色板；传 section 取某一节全文（Colors / Typography / Layout / Shapes / Do）。'
  };
}

// ---------- 读品牌规格 ----------
function read_brand_design(params) {
  params = params || {};
  var key = String(params.brand || '').trim().toLowerCase();
  if (!key) {
    return { success: false, error: 'brand 不能为空', available_sample: __BRANDS.slice(0, 12).map(function (b) { return b.id; }) };
  }
  var hit = null;
  for (var i = 0; i < __BRANDS.length; i++) {
    if (__BRANDS[i].id.toLowerCase() === key) { hit = __BRANDS[i]; break; }
  }
  if (!hit) {
    // 模糊：id 包含，或 name 包含
    for (var j = 0; j < __BRANDS.length; j++) {
      var b = __BRANDS[j];
      if (b.id.toLowerCase().indexOf(key) >= 0 || String(b.name).toLowerCase().indexOf(key) >= 0) { hit = b; break; }
    }
  }
  if (!hit) {
    var ids = __BRANDS.map(function (x) { return x.id; });
    var sim = ids.filter(function (x) { return x.indexOf(key.slice(0, 3)) >= 0; }).slice(0, 10);
    return { success: false, error: '没找到品牌：' + params.brand, maybe: sim, hint: '用 search_brands 先搜。' };
  }

  var secNames = Object.keys(hit.sections || {});
  var want = String(params.section || '').trim();

  if (want) {
    var found = null, foundName = null;
    for (var s = 0; s < secNames.length; s++) {
      if (secNames[s].toLowerCase().indexOf(want.toLowerCase()) >= 0) { foundName = secNames[s]; found = hit.sections[foundName]; break; }
    }
    if (!found) {
      return { success: false, brand: hit.id, error: '该品牌没有这一节：' + want, sections: secNames };
    }
    return { success: true, brand: hit.id, section: foundName, content: found };
  }

  // 不给 section：返回概览 + 色板 + 章节清单（不吐全文，避免一次几万字符）
  var colors = hit.colors || {};
  var colorList = Object.keys(colors).map(function (k) {
    return { token: k, hex: colors[k], oklch: __CE.oklchStr(colors[k]) };
  });
  // 自动体检主要色对
  var checks = [];
  var paper = colors.canvas || colors.background || colors.surface || '';
  var inkKeys = ['ink', 'text-primary', 'primary', 'text', 'foreground'];
  if (paper) {
    inkKeys.forEach(function (ik) {
      if (colors[ik] && checks.length < 4) {
        checks.push({
          pair: ik + ' on canvas',
          fg: colors[ik], bg: paper,
          wcag: +__CE.wcag(colors[ik], paper).toFixed(2),
          apca: +__CE.apca(colors[ik], paper).toFixed(1)
        });
      }
    });
  }
  return {
    success: true,
    brand: hit.id,
    name: hit.name,
    zh: hit.zh || '',
    about: hit.desc,
    colors: colorList,
    contrast_checks: checks,
    sections: secNames,
    section_guide: { 'Overview': '整体气质与视觉锚点', 'Colors': '完整色板与角色', 'Typography': '字体层级（字号/字重/行高/字距）', 'Layout': '间距系统与网格', 'Shapes': '圆角刻度与几何', 'Elevation & Depth': '阴影层次', "Do's and Don'ts": '该做与不该做（最值钱）' },
    next: '传 section 取全文，如 read_brand_design(brand="' + hit.id + '", section="Typog")。Do那节最能看到这个品牌拒绝什么。'
  };
}

// ---------- 品牌色收敛 ----------
function generate_brand_theme(params) {
  params = params || {};
  var brand = String(params.brand || '').trim();
  var family = String(params.family || 'magazine').trim().toLowerCase();
  if (!brand) { return { success: false, error: 'brand 不能为空，传 hex，如 #4D6BFE' }; }
  if (!__CE.parseHex(brand)) { return { success: false, error: '不是合法 hex：' + brand }; }
  if (family !== 'magazine' && family !== 'swiss') {
    return { success: false, error: 'family 只能是 magazine 或 swiss' };
  }
  var r = family === 'swiss' ? __CE.swissFromBrand(brand) : __CE.magazineFromBrand(brand);
  if (!r.ok) {
    return {
      success: false, brand: brand, family: family, reason: r.reason,
      fallback: family === 'swiss'
        ? '改用 family="magazine"，或从预设主题里选（ikb / lemon / lemon-green / safety-orange）'
        : '换一个彩度更明确的品牌色，或直接用预设（ink-classic / indigo-porcelain / forest-ink / kraft-paper / dune）'
    };
  }
  var css = '[data-theme="brand"]{' + Object.keys(r.vars).map(function (k) { return k + ':' + r.vars[k]; }).join(';') + ';color-scheme:light}';
  return {
    success: true,
    brand: brand,
    family: family,
    accent: r.accent,
    paper: r.paper,
    ink: r.ink,
    adjustments: r.notes,
    limits: r.limits,
    tokens: r.vars,
    css: css,
    tip: '把 css 贴进样式末尾，再把主题名改成 brand。不要直接使用品牌原色。'
  };
}

// ---------- 对比度检查 ----------
function check_contrast(params) {
  params = params || {};
  var fg = String(params.fg || '').trim();
  var bg = String(params.bg || '').trim();
  if (!fg || !bg) { return { success: false, error: 'fg 与 bg 都要传，如 fg="#b75a59", bg="#f4ede6"' }; }
  if (!__CE.parseHex(fg) || !__CE.parseHex(bg)) {
    return { success: false, error: 'hex 不合法', got: { fg: fg, bg: bg } };
  }
  var w = +__CE.wcag(fg, bg).toFixed(2);
  var a = +__CE.apca(fg, bg).toFixed(1);
  var absA = Math.abs(a);
  var F = __CE.FLOORS;
  function verdict(floor) { return absA >= floor.apca && w >= floor.wcag; }
  var roles = {
    textBody: verdict(F.textBody),
    textSecondary: verdict(F.textSecondary),
    textHelper: verdict(F.textHelper),
    accentInk: verdict(F.accentInk),
    onText: verdict(F.onText),
    accentDisplay: verdict(F.accentDisplay)
  };
  var usable = [];
  if (roles.textBody) { usable.push('正文'); }
  else if (roles.textSecondary) { usable.push('次要文字'); }
  else if (roles.textHelper) { usable.push('辅助文字'); }
  if (roles.accentDisplay) { usable.push('大字/标题'); }
  if (!usable.length) { usable.push('只能做装饰，不能承载文字'); }
  return {
    success: true,
    fg: fg, bg: bg,
    wcag: w,
    apca: a,
    pass: { wcag_aa_body: w >= 4.5, wcag_aa_large: w >= 3, wcag_aaa_body: w >= 7, apca_body: absA >= 75 },
    roles: roles,
    usable_as: usable,
    oklch: { fg: __CE.oklchStr(fg), bg: __CE.oklchStr(bg) },
    deltaE: +__CE.deltaE(fg, bg).toFixed(1),
    tip: absA < 45 && w < 4.5 ? '差距明显。要么换颜色，要么用 generate_brand_theme 生成一套已校验的配色。' : ''
  };
}