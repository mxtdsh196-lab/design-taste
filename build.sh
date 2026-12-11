#!/bin/bash
# design-taste 一键构建：先刷新数据，再构建，最后语法校验
# 用法：bash build.sh
set -u
cd /sdcard/Download/Operit/dev_package/design-taste || exit 1

echo "=== 1/6 刷新 PDF 模板 JSON（从 CSV 转短键）==="
python3 - <<'PY'
import csv, json, os
SRC = '/sdcard/Download/Operit/dev_package/design-taste/src/pdf/_pdfdesign/data/pdf-design.csv'
OUT = '/sdcard/Download/Operit/dev_package/design-taste/pdftemplates.json'
rows = list(csv.DictReader(open(SRC, encoding='utf-8')))
KEY = [('no','No'),('n','Template Name'),('c','Category'),('k','Keywords'),
       ('L','Layout Spec'),('t','Typography'),('p','Color Palette'),
       ('b','Best For'),('r','ReportLab Notes')]
out = []
for r in rows:
    d = {}
    for sk, lk in KEY:
        v = (r.get(lk) or '').strip()
        if v: d[sk] = v
    out.append(d)
s = json.dumps(out, ensure_ascii=False, separators=(',',':')).replace('\u2028',' ').replace('\u2029',' ')
open(OUT,'w',encoding='utf-8').write(s)
print('  模板 %d 条，%d 字节' % (len(out), os.path.getsize(OUT)))
PY

echo "=== 2/6 生成 10 套主题的完整 token ==="
node tools_build_themes.js 2>&1 | tail -4

echo "=== 3/6 平铺 openwiki -> pdf-wiki-*.md ==="
node sync_pdfwiki.js

echo "=== 4/6 把 chunks.json 重新注入 builder（关键：漏了产物就用旧向量）==="
node reinject3.js 2>&1 | tail -6

echo "=== 5/6 构建产物（需沙盒，builder 含顶层 await）==="
echo "  在 Operit 里执行：operit_editor:debug_run_sandbox_script，source_path=$(pwd)/builder.js"
echo "  产物必须比 builder.js 新，否则没真正构建："

echo "=== 校验产物（必须 check 产物，不是 builder）==="
node --check design-taste.js && echo "  语法 OK"
node -e "
const s=require('fs').readFileSync('design-taste.js','utf8');
const m=s.match(/var __PDFTPL = (\[.*?\]);/);
console.log('  PDF 模板:', m ? JSON.parse(m[1]).length + ' 条' : '缺失');
const b=s.match(/var __BRANDS = (\[.*?\]);/);
console.log('  品牌库:', b ? JSON.parse(b[1]).length + ' 条' : '缺失');
const d=s.match(/var __DOCS = (\{.*?\});\nvar __IDS/s);
console.log('  文档总数:', d ? Object.keys(JSON.parse(d[1])).length + ' 篇' : '?');
const tools=['usage_advice','preflight','list_design_docs','recommend_for_task','read_design_doc','search_design_docs','search_pdf_templates','get_theme','generate_brand_theme','check_contrast','search_brands','build_palette','read_brand_design'];
const hit=tools.filter(t=>s.indexOf('exports.'+t+' = '+t+';')>=0);
console.log('  已导出工具:', hit.length, '/13', hit.length===13 ? '✓' : '✗ 缺: '+tools.filter(t=>hit.indexOf(t)<0).join(','));
console.log('  build_palette 函数体:', s.indexOf('function build_palette(params)')>=0 ? '✓' : '✗');
console.log('  build_palette 触发语:', s.indexOf('第一个调 build_palette')>=0 ? '✓' : '✗');
console.log('  preflight 配色首入口:', /tools: \[\"build_palette\"/.test(s) ? '✓' : '✗');
const th=s.match(/var __THEMES = (\[.*?\]);/);
console.log('  主题库:', th ? JSON.parse(th[1]).length + ' 套' : '缺失');
console.log('  过时说法残留:', (s.match(/未随包提供/g)||[]).length);
"
echo "  产物 / chunks 修改时间（产物必须比 chunks.json 新）："
ls -la --time-style=+%H:%M:%S design-taste.js chunks.json | sed 's/  */ /g' | cut -d' ' -f6,7
A=$(stat -c %Y design-taste.js 2>/dev/null || echo 0)
B=$(stat -c %Y chunks.json 2>/dev/null || echo 0)
if [ "$A" -ge "$B" ]; then echo "  ✓ 产物已包含最新 chunk"; else echo "  ✗ 产物比 chunks.json 旧，需要重新构建"; fi