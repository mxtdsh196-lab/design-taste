//离线生成 chunk级向量 -> chunks.json
//策略：按 markdown heading切 section；单个 section超1500字符再均分；chunk只存 (docId, offset, length, sectionTitle)，正文从 __DOCS按偏移取
const F = Tools.Files;
const B = '/sdcard/Download/Operit/dev_package/design-taste';

const URL = 'http://127.0.0.1:7871/client/v4/accounts/' + ACCT + '/ai/v1/embeddings';
const __SEC = JSON.parse((await Tools.Files.read('/sdcard/Download/Operit/secrets/design-taste.json')).content);
const ACCT = __SEC.accountId;
const KEY = __SEC.apiToken;
const URL = (__SEC.proxyBase || 'http://127.0.0.1:7871') + '/client/v4/accounts/' + ACCT + '/ai/v1/embeddings';
const H = { 'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json' };

const DIRS = ['taste', 'impeccable', 'hallmark', 'md3', 'md3audit', 'webguidelines', 'applehig', 'gate', 'designops', 'styles', 'emil', 'pdf', 'uxwriting', 'email', 'slides', 'intent', '_ref'];
const MAXLEN =1500;

const chunks = [];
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
 const txt = String(r.content);
 const docId = d + '/' + n.slice(0, -3);

 //1.按 heading收集 section边界
 const heads = [];
 const lines = txt.split(String.fromCharCode(10));
 let pos =0;
 for (const ln of lines) {
 if (ln.indexOf('## ') ===0 || ln.indexOf('### ') ===0) {
 let t = ln.replace(/^#+ /, '').trim();
 if (t.length >60) { t = t.slice(0,60); }
 heads.push({ pos: pos, title: t });
 }
 pos += ln.length +1;
 }

 //2.构造 section区间
 const secs = [];
 if (!heads.length) {
 secs.push({ o:0, e: txt.length, title: '' });
 } else {
 if (heads[0].pos >0) { secs.push({ o:0, e: heads[0].pos, title: '' }); }
 for (let i =0; i < heads.length; i++) {
 secs.push({ o: heads[i].pos, e: (i +1 < heads.length ? heads[i +1].pos : txt.length), title: heads[i].title });
 }
 }

 //3.超长 section均分（按行累加，尽量不切在字中间）
 for (const s of secs) {
 const body = txt.slice(s.o, s.e);
 if (body.trim().length <40) { continue; }
 let segStart = s.o;
 let acc =0;
 const bodyLines = body.split(String.fromCharCode(10));
 for (let li =0; li < bodyLines.length; li++) {
 const seg = bodyLines[li].length + (li +1 < bodyLines.length ?1 :0);
 if (acc + seg > MAXLEN && acc >0) {
 //收口
 const cho = { d: docId, o: segStart, l: (s.o + acc) - segStart, s: s.title };
 if (cho.l >40) { chunks.push(cho); texts.push(txt.slice(cho.o, cho.o + cho.l)); }
 segStart = s.o + acc;
 acc =0;
 }
 acc += seg;
 }
 if (acc >0) {
 const cho = { d: docId, o: segStart, l: (s.o + acc) - segStart, s: s.title };
 if (cho.l >40) { chunks.push(cho); texts.push(txt.slice(cho.o, cho.o + cho.l)); }
 }
 }
 }
}

async function embedBatch(arr) {
 for (let tryN =1; tryN <=4; tryN++) {
 try {
 const r = await Tools.Net.http({ url: URL, method: 'POST', headers: H, body: JSON.stringify({ model: '@cf/baai/bge-m3', input: arr }) });
 const j = JSON.parse(r.content);
 if (j.data && j.data.length === arr.length) {
 const o = [];
 for (const it of j.data) { o.push(it.embedding); }
 return o;
 }
 } catch (e) {}
 }
 return null;
}

const vecs = [];
const failed = [];
for (let i =0; i < texts.length; i +=25) {
 const part = texts.slice(i, i +25);
 const got = await embedBatch(part);
 if (got) { for (const v of got) { vecs.push(v); } }
 else { for (let k =0; k < part.length; k++) { failed.push(chunks[i + k].d + '@' + chunks[i + k].o); } }
}

if (failed.length) { return { ok: false, stage: 'embed', chunks: chunks.length, failedCount: failed.length, failedSample: failed.slice(0,10) }; }

const dim = vecs[0].length;
let maxAbs =0;
for (const v of vecs) { for (const x of v) { if (Math.abs(x) > maxAbs) { maxAbs = Math.abs(x); } } }
const scale = (maxAbs >0 ? (127 / maxAbs) :1);

const bytes = [];
for (const v of vecs) {
 for (let d2 =0; d2 < dim; d2++) {
 let q = Math.round(v[d2] * scale);
 if (q >127) { q =127; }
 if (q < -128) { q = -128; }
 bytes.push(q <0 ? (q +256) : q);
 }
}

const B64C = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
let b64 = '';
for (let i =0; i < bytes.length; i +=3) {
 const a = bytes[i];
 const b2 = (i +1 < bytes.length) ? bytes[i +1] :0;
 const c = (i +2 < bytes.length) ? bytes[i +2] :0;
 b64 += B64C[a >>2];
 b64 += B64C[((a &3) <<4) | (b2 >>4)];
 b64 += (i +1 < bytes.length) ? B64C[((b2 &15) <<2) | (c >>6)] : '=';
 b64 += (i +2 < bytes.length) ? B64C[c &63] : '=';
}

const payload = { model: '@cf/baai/bge-m3', dim: dim, scale: scale, count: chunks.length, chunks: chunks, b64: b64 };
const w = await F.write(B + '/chunks.json', JSON.stringify(payload));

return {
 ok: true,
 count: chunks.length,
 dim: dim,
 scale: Math.round(scale *1000) /1000,
 int8Bytes: bytes.length,
 b64chars: b64.length,
 metaBytes: JSON.stringify(chunks).length,
 writeOk: !!(w && (w.success || w.data))
};