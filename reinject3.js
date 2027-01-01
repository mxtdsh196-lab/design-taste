// 重注入 chunk 数据，同时保证 __b64ToUtf8 定义不被吃掉
const fs = require('fs');
const B = process.env.DT_HOME || '/sdcard/Download/Operit/dev_package/design-taste';
const P = B + '/builder.js';
const CH = JSON.parse(fs.readFileSync(B + '/chunks.json', 'utf8'));

console.log('chunks.json: count=' + CH.count);

const L = fs.readFileSync(P, 'utf8').split('\n');

// 备份一份 __b64ToUtf8 函数块（如果 builder 里还有）
let fnBlock = null;
let fsx = -1, fex = -1;
for (let i =0; i < L.length; i++) {
 if (L[i].indexOf('function __b64ToUtf8(b64) {') >=0) { fsx = i; }
 if (fsx >=0 && i > fsx && L[i].indexOf('[0x80, 0x800') >=0) { fex = i -1; break; }
}
// 用更稳的方式：从 function 行开始，数到 return 结束后的 "}"
if (fsx >=0) {
 for (let i = fsx; i < L.length; i++) {
 if (L[i].indexOf('return s;') >=0) {
 // 找到下一个单独的 }
 for (let k = i; k < i +5; k++) {
 if (L[k].indexOf('\'}\'') >=0 || L[k].indexOf('"}";') >=0) { fex = k; break; }
 }
 break;
 }
 }
}
if (fsx >=0 && fex >= fsx) { fnBlock = L.slice(fsx, fex +1); console.log('__b64ToUtf8 块: ' + (fsx +1) + '~' + (fex +1) + ' 共 ' + fnBlock.length + ' 行'); }
else { console.log('builder 里没有现成的 __b64ToUtf8，稍后从备份取'); }

// 定位数据块
let a = -1, b = -1;
for (let i =0; i < L.length; i++) {
 if (a <0 && L[i].indexOf('var __CH_M_PARTS = [') >=0) {
  a = i;
  // 把前面累积的标记注释一起纳入替换区间，否则每跑一次就多一行
  while (a > 0 && L[a - 1].trim() === '// chunk-meta-and-vectors') { a--; }
}
 if (a >=0 && L[i].indexOf('var __CH_B64 = __CH_B_PARTS.join') >=0) { b = i; break; }
}
if (a <0 || b <0) { throw new Error('数据块未找到 a=' + a + ' b=' + b); }
console.log('旧数据块: ' + (a +1) + '~' + (b +1));

const metaB64 = Buffer.from(JSON.stringify({ dim: CH.dim, scale: CH.scale, count: CH.count, chunks: CH.chunks }), 'utf8').toString('base64');
const vecB64 = CH.b64;
const PART = 90000;
function cut(s) { const o = []; for (let i =0; i < s.length; i += PART) { o.push(s.slice(i, i + PART)); } o.push(''); return o; }
function pushLine(code) { return '  L.push(' + JSON.stringify(code) + ');'; }

const block = [];
block.push('  // chunk-meta-and-vectors');
block.push(pushLine('var __CH_M_PARTS = ['));
for (const p of cut(metaB64)) { block.push(pushLine('  ' + JSON.stringify(p) + ',')); }
block.push(pushLine('];'));
block.push(pushLine('var __CH = JSON.parse(__b64ToUtf8(__CH_M_PARTS.join("")));'));
block.push(pushLine('var __CH_B_PARTS = ['));
for (const p of cut(vecB64)) { block.push(pushLine('  ' + JSON.stringify(p) + ',')); }
block.push(pushLine('];'));
block.push(pushLine('var __CH_B64 = __CH_B_PARTS.join("");'));

// 若函数块恰好落在替换区间内，先把它摘出来重插
if (fnBlock && fsx > a && fex < b) {
 console.log('注意：函数块在替换区间内，将一并重插');
 block.unshift(...fnBlock, '  // (__b64ToUtf8 已随数据块重插)');
}

L.splice(a, b - a +1, ...block);
const out = L.join('\n');
const prev = fs.readFileSync(P, 'utf8');
if (prev === out) {
  console.log();
  console.log('内容无变化，未写回（保持 builder mtime 不变）');
} else {
  fs.writeFileSync(P, out);
  console.log();
  console.log('已写回 builder.js');
}
const s = out;
console.log();
console.log('=== 校验 ===');
console.log('__CH_M_PARTS 定义: ' + ((s.match(/var __CH_M_PARTS = \[/g) || []).length));
console.log('__CH_B_PARTS 定义: ' + ((s.match(/var __CH_B_PARTS = \[/g) || []).length));
console.log('function __b64ToUtf8: ' + ((s.match(/function __b64ToUtf8/g) || []).length));
console.log('行数: ' + s.split('\n').length);