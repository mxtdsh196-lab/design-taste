---
name: chiyao-print-layout
description: 把文件夹里的报销图片（账单截图、电子发票、订单截图等）等比缩放排版成 A4 打印版 Word 文档。当用户说「把报销图片做成 Word 打印」「报销单排版」「把这些图放到一个文档里打印报销」时使用。支持 jpg/jpeg/png，竖版截图一行 3 张、横版一行 2 张，自动分页，图片不超过 8.8cm 宽 / 11.8cm 高，保证打印清晰可读。
---

# 驰肴打印排版

把一个文件夹里的报销图片排版成可直接打印的 A4 Word 文档（.docx）。

## 使用流程

1. 确认图片所在文件夹（用户一般会直接给路径，如 `~/Desktop/报销`）。先用 `ls` 看一下里面有哪些图片，确认数量和格式（jpg/jpeg/png）。
2. 运行排版脚本（见下方），生成 `.docx` 到该文件夹内，文件名默认 `报销打印.docx`。
3. **必须验证**：解包 docx 检查图片数量和分页符位置（脚本已输出），并用 `qlmanage -t -s 1600 -o /tmp <docx>` 生成缩略图、用 ReadMediaFile 查看排版效果。注意 macOS 快速预览的缩略图不遵守分页符，分页是否正确以 document.xml 里的 `w:br w:type="page"` 位置为准。
4. 告诉用户输出路径和每页放了几张图。

## 排版规则（脚本已实现，一般不用改）

- A4 纸，四边距 1.5cm。
- 图片等比缩放，单张最大 8.8cm 宽 × 11.8cm 高。
- 按高度降序贪心装行，一行总宽不超 18cm——竖版手机截图自然一行 3 张，横版发票一行 2 张，高矮混排省纸。
- 页面高度预算 26.7cm，放不下就自动分页（硬分页符）。
- 行内图片居中对齐，行间不留多余间距。

## 运行脚本

脚本依赖 `python-docx` 和 `Pillow`。优先复用已有虚拟环境 `~/.venvs/docx-env`；不存在则创建：

```bash
python3 -m venv ~/.venvs/docx-env && ~/.venvs/docx-env/bin/pip install -q python-docx Pillow
```

运行（把 `<SKILL_DIR>` 换成当前 skill 所在目录，如 `~/.agents/skills/驰肴打印排版`）：

```bash
~/.venvs/docx-env/bin/python <SKILL_DIR>/scripts/images_to_docx.py \
  --dir ~/Desktop/报销 \
  --out ~/Desktop/报销/报销打印.docx
```

参数：
- `--dir`：图片文件夹（必填）
- `--out`：输出 docx 路径（默认 `<dir>/报销打印.docx`）

脚本会打印每张图的缩放尺寸、每页的行布局和分页符校验结果（最后一行 `verify: ... OK` 表示图片数和分页符数正确）。

## 注意

- 用户说「不用太小」时不要把 max 尺寸调小；如果某张图特别重要（如发票），可在脚本输出尺寸后单独确认它是否够大。
- 如果文件夹里有非图片文件（如已生成的 docx、pdf），脚本只处理 jpg/jpeg/png，不受影响。
- 排版顺序按图片高度降序自动装行（省纸优先）；如果用户指定了顺序（比如「发票放第一页」），直接在脚本基础上手动指定排列，别硬套自动排版。
