// 用色彩引擎的公开 API 生成 10 套主题的完整 token
const fs = require('fs');
const P = '/sdcard/Download/Operit/dev_package/design-taste';
eval(fs.readFileSync(P + '/src/js/color-engine.js', 'utf8'));

const SEEDS = [
  { id: 'ink-classic', name: '墨水经典', en: 'Ink Classic', family: 'magazine', paper: '#f1efea', ink: '#0a0a0b', accent: '#111111' },
  { id: 'indigo-porcelain', name: '靛蓝瓷', en: 'Indigo Porcelain', family: 'magazine', paper: '#f1f3f5', ink: '#0a1f3d', accent: '#315d93' },
  { id: 'forest-ink', name: '森林墨', en: 'Forest Ink', family: 'magazine', paper: '#f5f1e8', ink: '#1a2e1f', accent: '#2e6b4f' },
  { id: 'kraft-paper', name: '牛皮纸', en: 'Kraft Paper', family: 'magazine', paper: '#eedfc7', ink: '#2a1e13', accent: '#9b5a2e' },
  { id: 'dune', name: '沙丘', en: 'Dune', family: 'magazine', paper: '#f0e6d2', ink: '#1f1a14', accent: '#8f7650' },
  { id: 'midnight-ink', name: '午夜墨', en: 'Midnight Ink', family: 'magazine', paper: '#0e0d0c', ink: '#ece2cf', accent: '#d4a04a' },
  { id: 'ikb', name: '克莱因蓝', en: 'IKB', family: 'swiss', paper: '#fafaf8', ink: '#0a0a0a', accent: '#002FA7' },
  { id: 'lemon', name: '柠檬黄', en: 'Lemon', family: 'swiss', paper: '#fafaf8', ink: '#0a0a0a', accent: '#FFD500' },
  { id: 'lemon-green', name: '柠檬绿', en: 'Lemon Green', family: 'swiss', paper: '#fafaf8', ink: '#0a0a0a', accent: '#C5E803' },
  { id: 'safety-orange', name: '安全橙', en: 'Safety Orange', family: 'swiss', paper: '#fafaf8', ink: '#0a0a0a', accent: '#FF6B35' },
];

const F = __CE.FLOORS;
const N = __CE.swissNeutrals;

function textSafe(accent, bg, floor) {
  if (__CE.passes(accent, bg, floor)) return accent;
  const o = __CE.hexToOklch(accent);
  const dark = __CE.hexToOklch(bg).l < 0.5;
  for (let s = 1; s <= 200; s++) {
    const L = dark ? o.l + s * 0.005 : o.l - s * 0.005;
    if (L <= 0 || L >= 1) break;
    const hx = __CE.oklchToHex({ l: L, c: o.c, h: o.h });
    if (__CE.passes(hx, bg, floor)) return hx;
  }
  return dark ? '#ffffff' : '#000000';
}

function build(s) {
  let vars;
  if (s.family === 'magazine') {
    const t = __CE.seedToMagazine(s);
    vars = __CE.deriveMagazine(t).vars;
  } else {
    const t = __CE.seedToSwiss(s);
    // 补齐 deriveSwiss 需要的 accentOn / accentInk
    t.accentOn = Math.abs(__CE.apca('#ffffff', t.accent)) > Math.abs(__CE.apca(N.ink, t.accent)) ? '#ffffff' : N.ink;
    t.accentInk = textSafe(t.accent, N.grey1, F.accentInk);
    vars = __CE.deriveSwiss(N, t).vars;
  }
  // 体检：正文三级 + accent-ink 在 paper 上、accent-ink 在 paper-2 上
  const paper = vars['--paper'];
  const paper2 = vars['--paper-2'];
  const checks = [
    { role: '正文', token: '--text-body', floor: F.textBody },
    { role: '次要', token: '--text-secondary', floor: F.textSecondary },
    { role: '辅助', token: '--text-helper', floor: F.textHelper },
    { role: '强调小字', token: '--accent-ink', floor: F.accentInk }
  ].map(c => {
    const v = vars[c.token];
    return {
      role: c.role, token: c.token, hex: v,
      wcag: +__CE.wcag(v, paper).toFixed(2),
      apca: +__CE.apca(v, paper).toFixed(1),
      pass: __CE.passes(v, paper, c.floor)
    };
  });
  // accent当大字
  const dispLc = Math.abs(__CE.apca(vars['--accent'], paper));
  const displayOK = dispLc >= 45;
  return {
    id: s.id, name: s.name, en: s.en, family: s.family,
    scheme: s.id === 'midnight-ink' ? 'dark' : 'light',
    seed: { paper: s.paper, ink: s.ink, accent: s.accent },
    tokens: vars,
    checks: checks,
    accentDisplay: { hex: vars['--accent-display'], apca: +dispLc.toFixed(1), okAsLarge: displayOK },
    allPass: checks.every(c => c.pass)
  };
}

const out = SEEDS.map(build);

console.log('=== 10 套主题完整 token 生成 ===\n');
console.log('主题'.padEnd(12) + 'id'.padEnd(18) + '正文'.padStart(12) + '强调小字'.padStart(13) + '  大字');
console.log('-'.repeat(62));
let fail = 0;
for (const t of out) {
  const body = t.checks.find(c => c.role === '正文');
  const ai = t.checks.find(c => c.role === '强调小字');
  if (!t.allPass) fail++;
  console.log(
    t.name.padEnd(10) + t.id.padEnd(18) +
    (body.wcag + '/' + body.apca).padStart(12) +
    (ai.wcag + '/' + ai.apca).padStart(13) +
    '  ' + (t.accentDisplay.okAsLarge ? '✓' : '✗') +
    (t.allPass ? '' : '  ⚠有角色未过')
  );
}
console.log('\n全通过:', out.length - fail, '/', out.length);

const json = JSON.stringify(out, null, 0);
fs.writeFileSync(P + '/themes-full.json', json);
console.log('themes-full.json:', Buffer.byteLength(json), '字节');

// 和 gz 文档里的实测值对照
console.log('\n=== 与文档实测值对照（正文 WCAG/APCA）===');
const DOC = {
  'ink-classic': [12.3, 91], 'indigo-porcelain': [9.3, 87], 'forest-ink': [8.0, 83],
  'kraft-paper': [8.1, 77], 'dune': [9.2, 82], 'midnight-ink': [12.2, 76],
  'ikb': [14.7, 99], 'lemon': [14.7, 99], 'lemon-green': [14.7, 99], 'safety-orange': [14.7, 99]
};
for (const t of out) {
  const b = t.checks.find(c => c.role === '正文');
  const d = DOC[t.id];
  const dw = Math.abs(b.wcag - d[0]) < 0.15;
  const da = Math.abs(Math.abs(b.apca) - d[1]) < 2;
  console.log('  ' + t.id.padEnd(18) + '算得 ' + String(b.wcag).padStart(5) + '/' + String(b.apca).padStart(5) +
    '  文档 ' + String(d[0]).padStart(5) + '/' + String(d[1]).padStart(4) +
    '  ' + (dw && da ? '✓' : '⚠'));
}