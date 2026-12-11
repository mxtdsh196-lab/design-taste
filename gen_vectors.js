//离线生成159篇文档向量 -> vectors.json（int8量化 + base64）
const F = Tools.Files;
const B = '/sdcard/Download/Operit/dev_package/design-taste';

const URL = 'http://127.0.0.1:7871/client/v4/accounts/' + ACCT + '/ai/v1/embeddings';
const __SEC = JSON.parse((await Tools.Files.read('/sdcard/Download/Operit/secrets/design-taste.json')).content);
const ACCT = __SEC.accountId;
const KEY = __SEC.apiToken;
const URL = (__SEC.proxyBase || 'http://127.0.0.1:7871') + '/client/v4/accounts/' + ACCT + '/ai/v1/embeddings';
const H = { 'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json' };

const DIRS = ['taste', 'impeccable', 'hallmark', 'md3', 'md3audit', 'webguidelines', 'applehig', 'gate', 'designops', 'styles', 'emil', 'pdf', 'uxwriting', 'email', 'slides', 'intent', '_ref'];

const ids = [];
const texts = [];
for (const d of DIRS) {
 let names = [];
 try {
 const lr = await F.list(B + '/src/' + d);
 for (const it of (lr.entries || [])) {
 if (it.name.toLowerCase().slice(-3) === '.md') { names.push(it.name); }
 }
 } catch (e) {}
 names.sort();
 for (const n of names) {
 const r = await F.read(B + '/src/' + d + '/' + n);
 const docKey = n.slice(0, -3);
 ids.push(d + '/' + docKey);
 //取前1800字符：覆盖 title/mission/核心条款，避免长文档语义被尾部稀释
 texts.push(String(r.content).slice(0,1800));
 }
}

async function embedBatch(arr) {
 for (let tryN =1; tryN <=3; tryN++) {
 try {
 const r = await Tools.Net.http({
 url: URL, method: 'POST', headers: H,
 body: JSON.stringify({ model: '@cf/baai/bge-m3', input: arr })
 });
 const j = JSON.parse(r.content);
 if (j.data && j.data.length === arr.length) {
 const out = [];
 for (const it of j.data) { out.push(it.embedding); }
 return out;
 }
 } catch (e) {}
 }
 return null;
}

const vecs = [];
const failed = [];
for (let i =0; i < texts.length; i +=25) {
 const chunk = texts.slice(i, i +25);
 const got = await embedBatch(chunk);
 if (got) {
 for (const v of got) { vecs.push(v); }
 } else {
 for (let k =0; k < chunk.length; k++) { failed.push(ids[i + k]); }
 }
}

if (failed.length) {
 return { ok: false, stage: 'embed', failed: failed };
}

// int8量化：v *127取整，存入 Int8语义的字节数组
const dim = vecs[0].length;
let maxAbs =0;
for (const v of vecs) { for (const x of v) { if (Math.abs(x) > maxAbs) { maxAbs = Math.abs(x); } } }
const scale = (maxAbs >0 ? (127 / maxAbs) :1);

const bytes = [];
for (const v of vecs) {
 for (let d =0; d < dim; d++) {
 let q = Math.round(v[d] * scale);
 if (q >127) { q =127; }
 if (q < -128) { q = -128; }
 bytes.push(q <0 ? (q +256) : q);
 }
}

// base64（无依赖实现）
const B64C = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
let b64 = '';
for (let i =0; i < bytes.length; i +=3) {
 const a = bytes[i];
 const b = (i +1 < bytes.length) ? bytes[i +1] :0;
 const c = (i +2 < bytes.length) ? bytes[i +2] :0;
 b64 += B64C[a >>2];
 b64 += B64C[((a &3) <<4) | (b >>4)];
 b64 += (i +1 < bytes.length) ? B64C[((b &15) <<2) | (c >>6)] : '=';
 b64 += (i +2 < bytes.length) ? B64C[c &63] : '=';
}

const payload = {
 model: '@cf/baai/bge-m3',
 dim: dim,
 scale: scale,
 count: vecs.length,
 ids: ids,
 b64: b64
};
const w = await F.write(B + '/vectors.json', JSON.stringify(payload));

return {
 ok: true,
 count: vecs.length,
 dim: dim,
 scale: Math.round(scale *1000) /1000,
 bytes: bytes.length,
 b64chars: b64.length,
 writeOk: !!(w && (w.success || w.data)),
 failed: failed
};
