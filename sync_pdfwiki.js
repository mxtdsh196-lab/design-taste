// 从 _pdfdesign/openwiki/ 重新平铺生成 src/pdf/pdf-wiki-*.md，保证单一真源
// 用法：node sync_pdfwiki.js
const fs = require('fs');
const path = require('path');

const ROOT = '/sdcard/Download/Operit/dev_package/design-taste';
const SRC = path.join(ROOT, 'src/pdf/_pdfdesign/openwiki');
const DST = path.join(ROOT, 'src/pdf');

// 映射：子目录 -> 平铺名前缀；文件名 -> 平的 docId
const MAP = [
  ['catalog', 'catalog'],
  ['search', 'search'],
  ['workflow', 'workflow'],
];

let written = 0, same = 0;
const made = [];

for (const [dir, prefix] of MAP) {
  const d = path.join(SRC, dir);
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) {
    if (!/\.md$/i.test(f)) continue;
    const base = f.replace(/\.md$/i, '');
    const srcPath = path.join(d, f);
    const outName = 'pdf-wiki-' + prefix + '-' + base + '.md';
    const outPath = path.join(DST, outName);
    const body = fs.readFileSync(srcPath, 'utf8');
    const old = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : null;
    if (old === body) { same++; made.push(outName + ' (未变)'); continue; }
    fs.writeFileSync(outPath, body, 'utf8');
    written++; made.push(outName + ' (已写)');
  }
}

console.log('平铺结果:');
made.sort().forEach(x => console.log('  ' + x));
console.log('写入:', written, '未变:', same);
console.log('提示：源在 src/pdf/_pdfdesign/openwiki/，不要再手改 src/pdf/pdf-wiki-*.md');