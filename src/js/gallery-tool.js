// design-taste 效果展示：把 __THEMES（10 套主题）和 __BRANDS（134 品牌色板）
// 现场渲染成一张可打开的 HTML 样张。数据已经在包里，这里只加几 KB 代码，不额外带页面。

function __galEsc(s) {
  return String(s === null || s === undefined ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 把一套主题的 token 渲染成一张界面样张（真的用 token，不是色块堆）
function __galThemeSample(t) {
  var k = t.tokens || {};
  var serif = t.family === 'magazine'
    ? '"Songti SC","Noto Serif CJK SC",Georgia,serif'
    : '"Helvetica Neue",Arial,"PingFang SC",sans-serif';
  var g = function (n) { return k[n] || '#000'; };
  return '<div class="sample" style="--paper:' + g('--paper') + ';--paper2:' + g('--paper-2')
    + ';--ink:' + g('--ink') + ';--muted:' + g('--muted') + ';--accent:' + g('--accent')
    + ';--accon:' + g('--accent-on') + ';--accink:' + g('--accent-ink')
    + ';--tpri:' + g('--text-primary') + ';--tbody:' + g('--text-body')
    + ';--tsec:' + g('--text-secondary') + ';--thelper:' + g('--text-helper')
    + ';--line:' + g('--line') + ';--lsub:' + g('--line-subtle') + ';--font:' + serif + '">'
    + '<div class="s-bar"><span class="s-logo">BRAND</span><span class="s-nav">产品 · 文档 · 价格</span>'
    + '<span class="s-cta">开始</span></div>'
    + '<div class="s-body"><div class="s-eyebrow">章节标签</div>'
    + '<h3 class="s-h1">让标题承担决定</h3>'
    + '<p class="s-lead">正文用 --text-body，长阅读的主要承载层，对比度必须过 WCAG 4.5。</p>'
    + '<p class="s-helper">辅助说明走 --text-helper，门槛低一档。</p>'
    + '<div class="s-row"><span class="s-btn">主要动作</span><span class="s-btn2">次要</span></div>'
    + '<div class="s-card"><div class="s-card-t">卡片标题</div>'
    + '<div class="s-card-d">卡片正文。背景 --paper-2，边框 --line-subtle。</div></div>'
    + '<div class="s-hr"></div><div class="s-ink">强调小字用 --accent-ink</div>'
    + '</div></div>';
}

function __galThemeCard(t) {
  var tok = t.tokens || {};
  var swKeys = ['--paper', '--paper-2', '--accent', '--accent-soft', '--ink',
    '--text-body', '--text-secondary', '--text-helper',
    '--line-strong', '--line', '--line-subtle'];
  var sw = '';
  for (var i = 0; i < swKeys.length; i++) {
    if (tok[swKeys[i]]) {
      sw += '<span class="sw" style="background:' + tok[swKeys[i]] + '" title="'
        + __galEsc(swKeys[i]) + ' ' + __galEsc(tok[swKeys[i]]) + '"></span>';
    }
  }
  var checks = '';
  var cs = t.checks || [];
  for (var j = 0; j < cs.length; j++) {
    var c = cs[j];
    checks += '<div class="chk"><span class="chk-r">' + __galEsc(c.role) + '</span>'
      + '<span class="chk-h">' + __galEsc(c.hex) + '</span>'
      + '<span class="chk-v ' + (c.pass ? 'ok' : 'bad') + '">WCAG ' + c.wcag
      + ' · APCA ' + c.apca + '</span></div>';
  }
  var ok = !!t.allPass;
  return '<article class="tcard" data-family="' + __galEsc(t.family) + '" data-scheme="'
    + __galEsc(t.scheme) + '">'
    + '<div class="thead"><div><div class="tname">' + __galEsc(t.name)
    + ' <span class="ten">' + __galEsc(t.en) + '</span></div>'
    + '<div class="tmeta">' + __galEsc(t.family) + ' · ' + __galEsc(t.scheme)
    + ' · <code>' + __galEsc(t.id) + '</code></div></div>'
    + '<span class="badge ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '全部达标' : '有角色未过') + '</span></div>'
    + __galThemeSample(t)
    + '<div class="swbar">' + sw + '</div>'
    + '<div class="checks">' + checks + '</div></article>';
}

var __GAL_HEX = /^#[0-9a-fA-F]{6}$/;

// 品牌色板：colors 字段为空时，从 Colors 章节正文里抽 hex
function __galBrandSwatches(b) {
  var c = b.colors || {};
  var order = ['primary', 'accent', 'brand', 'secondary', 'canvas', 'surface', 'ink'];
  var seen = {}, out = [];
  var push = function (hex, label) {
    hex = String(hex || '').toLowerCase();
    if (!__GAL_HEX.test(hex) || seen[hex]) { return; }
    seen[hex] = 1;
    out.push('<span class="bsw" style="background:' + hex + '" title="' + __galEsc(label) + ' ' + hex + '"></span>');
  };
  var i, key;
  for (i = 0; i < order.length; i++) {
    key = order[i];
    if (c[key]) { push(c[key], key); }
  }
  for (key in c) {
    if (Object.prototype.hasOwnProperty.call(c, key)) { push(c[key], key); }
  }
  if (!out.length) {
    // 13 个品牌 colors 为空，正文在另一套章节名里（"2. Color Palette & Roles"）
    var secs = b.sections || {};
    var txt = '';
    for (key in secs) {
      if (Object.prototype.hasOwnProperty.call(secs, key) && key.toLowerCase().indexOf('color') >= 0) {
        txt += (secs[key] || '');
      }
    }
    var m = txt.match(/#[0-9a-fA-F]{6}\b/g) || [];
    for (i = 0; i < m.length && out.length < 6; i++) { push(m[i], 'Colors 章节'); }
  }
  return out.slice(0, 6).join('');
}

function __galBrandCard(b) {
  var tags = String(b.zh || '').split(/\s+/).slice(0, 5);
  var tagHtml = '';
  for (var i = 0; i < tags.length; i++) {
    if (tags[i]) { tagHtml += '<span class="btag">' + __galEsc(tags[i]) + '</span>'; }
  }
  return '<article class="bcard" data-tags="' + __galEsc(b.zh || '') + '" data-name="' + __galEsc(b.id) + '">'
    + '<div class="bswbar">' + __galBrandSwatches(b) + '</div>'
    + '<div class="bname">' + __galEsc(b.id) + '</div>'
    + '<div class="btags">' + tagHtml + '</div></article>';
}

async function render_gallery(params) {
  params = params || {};
  var outPath = String(params.path || '').trim();
  if (!outPath) {
    outPath = '/sdcard/Download/Operit/design-taste-gallery.html';
  }
  var themes = (typeof __THEMES !== 'undefined' && __THEMES) ? __THEMES : [];
  var brands = (typeof __BRANDS !== 'undefined' && __BRANDS) ? __BRANDS : [];
  if (!themes.length && !brands.length) {
    return { success: false, error: '包内没有主题或品牌数据' };
  }

  var themeHtml = '';
  var okCount = 0;
  for (var i = 0; i < themes.length; i++) {
    if (themes[i].allPass) { okCount++; }
    themeHtml += __galThemeCard(themes[i]);
  }
  var brandHtml = '';
  for (var j = 0; j < brands.length; j++) { brandHtml += __galBrandCard(brands[j]); }

  var css = ''
    + 'body{margin:0;font:15px/1.6 -apple-system,"PingFang SC","Helvetica Neue",Arial,sans-serif;background:#f7f6f3;color:#111}'
    + '.wrap{max-width:1180px;margin:0 auto;padding:28px 20px 70px}'
    + 'h1{font-size:26px;margin:0 0 6px;letter-spacing:-.01em}'
    + 'header p{margin:0;color:#555}'
    + '.stats{display:flex;gap:24px;flex-wrap:wrap;margin:18px 0 6px}'
    + '.stat b{display:block;font-size:22px;font-variant-numeric:tabular-nums}'
    + '.stat span{font-size:12px;color:#555}'
    + 'h2{font-size:19px;margin:42px 0 4px;padding-top:16px;border-top:1px solid #ddd}'
    + '.sub{color:#555;font-size:13px;margin:0 0 16px}'
    + '.filters{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 18px}'
    + '.filters button{border:1px solid #ddd;background:#fff;color:#111;padding:5px 13px;border-radius:99px;font:inherit;font-size:13px;cursor:pointer}'
    + '.filters button.on{background:#111;color:#fff;border-color:#111}'
    + '#q{border:1px solid #ddd;background:#fff;padding:7px 13px;border-radius:99px;font:inherit;font-size:13px;width:220px}'
    + '.tgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:18px}'
    + '.tcard{background:#fff;border:1px solid #ddd;border-radius:12px;padding:14px}'
    + '.thead{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:10px}'
    + '.tname{font-weight:700;font-size:16px}'
    + '.ten{font-weight:400;color:#555;font-size:12px}'
    + '.tmeta{font-size:11px;color:#555;margin-top:2px}'
    + '.tmeta code{font-size:11px;background:#f1f0ed;padding:1px 5px;border-radius:4px}'
    + '.badge{font-size:11px;padding:2px 8px;border-radius:99px;white-space:nowrap}'
    + '.badge.ok{background:#e6f4ea;color:#0a7d3c}.badge.bad{background:#fce8e6;color:#b3261e}'
    + '.sample{background:var(--paper);color:var(--tbody);border-radius:8px;overflow:hidden;font-family:var(--font);border:1px solid var(--lsub)}'
    + '.s-bar{display:flex;align-items:center;gap:12px;padding:9px 13px;border-bottom:1px solid var(--lsub)}'
    + '.s-logo{font-weight:700;font-size:11px;letter-spacing:.06em;color:var(--ink)}'
    + '.s-nav{font-size:10px;color:var(--tsec);flex:1}'
    + '.s-cta{font-size:10px;background:var(--accent);color:var(--accon);padding:3px 9px;border-radius:99px}'
    + '.s-body{padding:14px 13px 16px}'
    + '.s-eyebrow{font-size:9px;letter-spacing:.1em;color:var(--accink);text-transform:uppercase;margin-bottom:5px}'
    + '.s-h1{margin:0 0 7px;font-size:19px;line-height:1.25;color:var(--tpri);font-weight:700}'
    + '.s-lead{margin:0 0 5px;font-size:11.5px;line-height:1.65;color:var(--tbody)}'
    + '.s-helper{margin:0 0 11px;font-size:10px;color:var(--thelper)}'
    + '.s-row{display:flex;gap:7px;margin-bottom:11px}'
    + '.s-btn{font-size:10.5px;background:var(--accent);color:var(--accon);padding:5px 12px;border-radius:6px;font-weight:600}'
    + '.s-btn2{font-size:10.5px;border:1px solid var(--line);color:var(--tsec);padding:5px 12px;border-radius:6px}'
    + '.s-card{background:var(--paper2);border:1px solid var(--lsub);border-radius:6px;padding:9px 11px;margin-bottom:10px}'
    + '.s-card-t{font-size:10.5px;font-weight:700;color:var(--tpri);margin-bottom:2px}'
    + '.s-card-d{font-size:10px;color:var(--tsec)}'
    + '.s-hr{height:1px;background:var(--lsub);margin:9px 0}'
    + '.s-ink{font-size:10px;color:var(--accink);font-weight:600}'
    + '.swbar{display:flex;height:16px;border-radius:4px;overflow:hidden;margin:11px 0 9px}'
    + '.sw{flex:1}'
    + '.checks{font-size:11px;display:grid;gap:3px}'
    + '.chk{display:flex;gap:6px;align-items:baseline}'
    + '.chk-r{width:52px;color:#555;flex:none}'
    + '.chk-h{font-family:ui-monospace,Menlo,monospace;font-size:10.5px;width:62px;flex:none}'
    + '.chk-v{font-variant-numeric:tabular-nums}'
    + '.chk-v.ok{color:#0a7d3c}.chk-v.bad{color:#b3261e}'
    + '.bgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:10px}'
    + '.bcard{background:#fff;border:1px solid #ddd;border-radius:9px;padding:10px}'
    + '.bswbar{display:flex;height:30px;border-radius:5px;overflow:hidden;margin-bottom:8px}'
    + '.bsw{flex:1}'
    + '.bname{font-weight:600;font-size:13px;text-transform:capitalize}'
    + '.btags{display:flex;gap:4px;flex-wrap:wrap;margin-top:5px}'
    + '.btag{font-size:10px;color:#555;background:#f1f0ed;padding:1px 6px;border-radius:99px}'
    + '.hide{display:none!important}'
    + 'footer{margin-top:52px;padding-top:16px;border-top:1px solid #ddd;color:#555;font-size:12px}';

  var js = ''
    + 'var tb=document.querySelectorAll("#tf button");'
    + 'for(var i=0;i<tb.length;i++){(function(b){b.addEventListener("click",function(){'
    + 'for(var k=0;k<tb.length;k++){tb[k].classList.remove("on");}b.classList.add("on");'
    + 'var f=b.getAttribute("data-f");var cards=document.querySelectorAll(".tcard");'
    + 'for(var j=0;j<cards.length;j++){var c=cards[j];'
    + 'var ok=f==="all"||c.getAttribute("data-family")===f||c.getAttribute("data-scheme")===f;'
    + 'if(ok){c.classList.remove("hide");}else{c.classList.add("hide");}}'
    + '});})(tb[i]);}'
    + 'var q=document.getElementById("q");'
    + 'q.addEventListener("input",function(){var v=q.value.trim().toLowerCase();'
    + 'var cards=document.querySelectorAll(".bcard");'
    + 'for(var j=0;j<cards.length;j++){var c=cards[j];'
    + 'var hay=(c.getAttribute("data-name")+" "+c.getAttribute("data-tags")).toLowerCase();'
    + 'if(v&&hay.indexOf(v)<0){c.classList.add("hide");}else{c.classList.remove("hide");}}});';

  var html = '<!doctype html>\n<html lang="zh-CN">\n<head>\n<meta charset="utf-8">\n'
    + '<meta name="viewport" content="width=device-width,initial-scale=1">\n'
    + '<title>design-taste · 主题与品牌色板</title>\n<style>' + css + '</style>\n</head>\n<body>\n'
    + '<div class="wrap">\n<header><h1>design-taste · 主题与品牌色板</h1>\n'
    + '<p>把包里的 token 真的渲染出来，而不是只看数字。每套主题下面是一张用该主题色板搭的界面样张。</p>\n'
    + '<div class="stats"><div class="stat"><b>' + themes.length + '</b><span>套主题</span></div>'
    + '<div class="stat"><b>' + okCount + '/' + themes.length + '</b><span>全部角色达标</span></div>'
    + '<div class="stat"><b>' + brands.length + '</b><span>个品牌</span></div></div></header>\n'
    + '<h2>主题</h2>\n<p class="sub">样张里每个颜色都来自该主题的 token：背景 paper、正文 text-body、主色 accent、按钮文字 accent-on、线条 line。</p>\n'
    + '<div class="filters" id="tf"><button data-f="all" class="on">全部</button>'
    + '<button data-f="magazine">杂志风 magazine</button><button data-f="swiss">瑞士风 swiss</button>'
    + '<button data-f="light">浅色</button><button data-f="dark">深色</button></div>\n'
    + '<div class="tgrid">' + themeHtml + '</div>\n'
    + '<h2>品牌设计系统</h2>\n<p class="sub">来自真实品牌站点的取色。点搜索框可按品牌名或标签筛。</p>\n'
    + '<div class="filters"><input id="q" placeholder="搜品牌名 / 标签，如 stripe、深色、金融"></div>\n'
    + '<div class="bgrid">' + brandHtml + '</div>\n'
    + '<footer>design-taste · 色板来自包内 themes-full.json 与 brands.json · '
    + '主题由 OKLCH 收敛 + WCAG/APCA 双卡算出，品牌色板取自 awesome-design-md。</footer>\n'
    + '</div>\n<script>' + js + '</script>\n</body>\n</html>\n';

  var w = await Tools.Files.write(outPath, html);
  return {
    success: true,
    path: outPath,
    bytes: html.length,
    themes: themes.length,
    themes_all_pass: okCount,
    brands: brands.length,
    tip: '打开方式（二选一，都已实测）：1) operit_editor 执行 browser_navigate({url:"file://<返回的path>"}) 在 Operit 内置浏览器里看；2) 用户自己在浏览器里开这个文件。不要用 open_file——它会把 .html 交给系统安装器。'
  };
}
