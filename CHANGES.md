#改动台账（CHANGES）

格式：改了什么 /为什么改 /怎么验 /坑在哪。只记已发生的事，不写计划。

---

## 2027-01-02 v7.0.2・残留旧描述清理（发布前最后一轮）

- **改了什么**：三处工具声明过时——`list_design_docs`「18 个来源分组」→ 19；`build_palette.mode` 删掉仍写「仅回显，不影响计算」的旧说明（v7.0.0 已真实现 dark）；`read_design_doc.skill` 示例补 dna/deai，标 19 组。
- **为什么改**：这三处会被市场审核和调用方看到，与实现和当前数据不符。
- **怎么验**：产物内 `18 个来源分组` / `仅回显` 出现次数 = 0；`audit_catalog` ok=true；`build_palette(dark)` 仍输出 `#0e0d0c` + `#ffffff`。

---

## 2027-01-02 v7.0.1・市场元数据整改（metadata-incomplete）

### 1) 简介重写：一句话讲用途，不再只堆来源

- **改了什么**：`meta.json` 的 `description.zh/en` 全重写——开头是一句用途「给 AI 用的设计审美规范库：写页面/配色/排版前先查规范、先出色板，不靠记忆编色值和版式。」，随后是 230 篇 / 19 来源 / 134 品牌 / 10 主题 / 169 模板 / 44 风格 + 主要入口 + 联网说明 + 限制。
- **为什么改**：市场审核打回原因码 `metadata-incomplete`——「简介只重复标题、第三方更新时缺少变更说明」。老简介是来源清单堆砌（taste-skill、impeccable、hallmark、…），未直接说明用途。
- **怎么验**：产物 METADATA 块含新描述；`候选资料的标题和正文片段` 在元数据头部命中。

### 2) 联网披露补全（真实行为，不是新功能）

- **改了什么**：三处（meta 描述、usage_advice、builder 代码注释）统一改成两段式披露——
  向量化请求发「查询文本 + embedding 模型名」；**重排序发「查询文本 + 候选资料的标题和正文片段（包内知识库，最多 24 条、每条约 320 字）」**；
  补齐「不创建凭据文件即关闭」与降级条件。README 网络请求节同步。
- **为什么改**：代码 `__rerank()` 本来就把 `d.title + __chText(...).slice(0,320)` 作为 `contexts` 发出去（`builder.js` 第 609-614 行），旧描述写「仅发查询文本」，与实现不符；审核意见也点名要求写清排序会发候选资料标题与正文片段。
- **怎么验**：产物头部/代码注释/README 三处均命中「候选资料的标题和正文片段」；`__rerank` 调用链未改，行为无变化（纯披露修正）。

### 3) 版本号

- `meta.json` 7.0.0 → 7.0.1；产物 METADATA 同步。
- 校验：`audit_catalog` ok=true、230 篇/19 来源/15 工具/2946 chunk、越界 0、悬空 0、零向量 87（CF 仍 429）。

---

## 2027-01-01 v7.0.0・Design DNA 逆向设计 + audit_catalog 守卫 + dark mode（全量升级）

### 1) 新增 dna 组（zanwei/design-dna，MIT，2396★）

- **改了什么**：新建 `src/dna/` 4 篇：`skill`（三阶段流程）、`schema`（三层 DNA JSON 全字段）、`generation`（token→CSS 映射 + 特效轻中重选型 + 降级策略）、`color-math`（sRGB→CIELAB/ΔE76/HSV，固化上游 color-math.mjs 文本）。包描述与 usage_advice 加路由；preflight/`recommend_for_task` 加「复刻/还原/风格迁移/参考图/截图/design dna/逆向」触发词；THEME_DOCS 加「复刻」主题组。
- **为什么改**：包内全是「给定规范 → 正向生成/审计」，缺「从参考反推规格」的逆向链路；视觉特效层（Canvas/WebGL/粒子/着色器分类）此前完全空缺。
- **怎么验**：`read_design_doc` 4 篇全读（7887/12377/8934/2775 字）；`preflight("照着这张截图复刻风格")` → `must_read=[dna/skill,dna/schema,dna/generation]`；`recommend_for_task("复刻参考图 design dna")` top3 全是 dna。
- **冲突裁决**（写入各篇头注与 NOTICE）：ΔE76 只用于还原度评分，配色收敛与对比度仍走 OKLCH + WCAG/APCA；本环境无 sharp 测色脚本，无法实测时标注 `estimated:true`，不得声称实测；上游示例图片与 npm 运行时不进包。

### 2) 新增第 15 个工具 `audit_catalog`（只读自检守卫）

- **改了什么**：builder 生成 `audit_catalog()`：核对 chunk count/悬空/越界、零向量数量、15 工具导出、19 分组统计，返回 findings（error/warn）。
- **为什么改**：此前每次升级都靠手工扫 9MB 单行产物抓索引问题（35→46→本次又抓到 8 处），没有守卫就会重复踩。
- **怎么验**：首跑即抓到真问题（见坑在哪），修复后 `ok=true`、dangling=0、oor=0；`__NEXT` 给 audit_catalog 挂了 next_action（失败时引导修复）。

### 3) `build_palette(mode="dark")` 真实现

- **改了什么**：mode=dark 且 seed 是浅色底时，套用午夜墨深色 token，保留品牌强调色，按深色底重算 `--accent-on/--accent-ink/--accent-display/--accent-soft`（全部过 `__CE.FLOORS.accentInk` 门槛），返回 `dark_note` 说明。
- **怎么验**：`build_palette(seed="#5375be",mode="dark").palette.surface.bg` = `#0e0d0c`（旧版回显 `#edeef0`）；深色 seed（midnight-ink）原样直用。

### 4) 构建链与数据清理

- **改了什么**：builder 移除 `vectors.json` 死读取；NOTICE 常量补 3 个新来源（与 NOTICE.md 对齐）；`reinject3.js` 支持 `DT_HOME` 环境变量（proot repo 与沙盒双跑）；`run_builder.mjs` 适配层支持 read/write 路径重映射；README 187→230/17→19/13→15 全量纠正；dev_package 补 LICENSE。
- **怎么验**：产物 `vectors.json` 引用 0；README 计数 230/15/19 全命中；repo 与 dev_package 七个关键文件 sha 一致。

### 5) 坑在哪（本轮实测抓到并修掉）

- **chunk 切割两处偏移 bug**：①Python `len()` 按 Unicode 码点、JS `content.length` 按 UTF-16 码元，emoji/箭头导致 o/l 漂移（首测 8 处越界全来自这里）→ 重切脚本改用 Node；②按「行长+1」累加把每行幻影换行计入，块尾虚增 1 字符 → 改用行真实起始偏移，切完校验 `maxEnd == fileLen`（10 个文件全对齐）。零向量段（46 deai + 6 dna）已按新逻辑重切，count 2905 → 2946。
- **适配层变量遮蔽**：`async write(p)` 里 `let path = p` 覆盖了模块级 `path` 导入，`path.dirname` 报错 → 改名 `p2`。
- **build 产物落错目录**：适配层只重映射了 read 没重映射 write，产物写进 dev_package 而 repo 里还是旧文件 → write 也加重映射，第一次验证 `audit_catalog is not a function` 就是踩了它（验证跑到旧产物上）。
- **零向量现况**：87 个（46 deai + 6 dna 重切后 41，以及 de-ai-ui 修复带来的增量），cos=0 不影响 BM25/read；CF 日额度仍 429，恢复后跑 `/tmp/fill_deai_vectors.mjs` 补真向量。

---

## 2027-01-01 v6.4.2・第三方代码审查报告修复（6 项）

### 1) P0 APCA 未做 sRGB 分段线性化

- **改了什么**：`src/js/color-engine.js` 的 `apca()` 复用同文件已有的 `toLinear()`，删掉 `Math.pow(p[i], 2.4)` 的第二份实现。
- **为什么改**：标准 APCA 0.98G 的 Y 必须先做 sRGB 分段线性化；旧实现普遍高估 2~4 Lc，临界区会翻转判定。
- **怎么验**：`#6e6e6e/#fff` 由误判合格 75.21 → 正确不合格 71.80（FLOORS.textBody.apca=75）；`#767676/#fff` 68.25、`#333333/#fff` 94.96 与标准一致。
- **坑在哪**：同文件已有 `toLinear` 却另起一套 pow，典型的两份真源分歧。

### 2) P0 `__wrap` 把 async 工具同步化

- **改了什么**：`builder.js` 的 `__wrap()` 增加 `r && typeof r.then === "function"` 分支，异步返回 `r.then(attach)`。
- **为什么改**：`recommend_for_task` 是 async 函数，旧 `__wrap` 在 Promise 上读 `r.recommendations` 恒为 undefined，`next_action` 永远丢失，而它是 usage_advice 推荐的第一步。
- **怎么验**：`recommend_for_task({scene:"web",task:"配色"}).then(r=>r.next_action)` 现在返回 `{tool:"read_design_doc",params:{id:"styles/guizang-tokens"}}`；其余 5 个同步工具保持原行为。

### 3) P1 硬编码死 ID（4 个）

- **改了什么**：`taste/colour`→`styles/guizang-tokens`、`taste/type`→`taste/type-elements`、`taste/layout`→`taste/layout-v4`、`taste/tells`→`taste/copy-tells`；同步 `THEME_DOCS`、`RULES`、`usage_advice` 与 `meta.json`。
- **为什么改**：这些 ID 在 `__DOCS` 中不存在，主题加权与 preflight 推荐项静默丢失。
- **怎么验**：产物里 4 个死 ID 全清零（正则扫全部短行）；`preflight({task:"这个页面太丑了"}).must_read` 由 1 项变 2 项（含 `taste/copy-tells`）。

### 4) P1 移除死代码 `__VEC` / `__VEC_B64` / `__vecBuf` / `__cosAt`

- **改了什么**：从 builder 删除整段离线文档向量加载与 cosine 函数（零调用），不再注入 `vectors.json`。
- **为什么改**：`__VEC.ids` 220 个与 `__DOCS` 226 个分歧 20 个（7 悬空 pdf/pdf-wiki-* + 13 缺失 deai/* 与新 pdf/*），而实际检索走 `__CH.chunks`（0 悬空）。留着就是第二份已分歧真源，还占约 300KB。
- **怎么验**：产物 `__VEC` / `__vecBuf` 出现次数 0；产物 9,390,530 → 9,084,464 B（-306KB）；检索链路实测正常。
- **坑在哪**：报告中「5 个 chunk 越界、7 篇 chars 不符」经独立实测均为 0，不成立，未作无谓修改。

### 5) P2 `build_palette.mode` 与防御性修补

- **改了什么**：`meta.json` 的 `mode` 参数说明标注「当前仅回显，不影响计算；深色请传深色 seed 或 mood」；`__QCACHE` 加 256 条 FIFO 上限；`gallery-tool.js` 的色板 title 属性补 `__galEsc`。
- **怎么验**：`render_gallery` 实测 10 套主题 / 134 品牌 / 138,234 B；产物内 `__QCACHE_ORDER.length >= 256` 与 `__galEsc(swKeys` 均命中。

---

## 2027-01-01 v6.4.1・来源数据修正与生效副本统一

### 1) 来源数/工具数等元数据纠正

- **改了什么**：`meta.json` 里 `list_design_docs` 描述「17 个来源分组」→「18 个来源分组」、包描述「13个工具全部本地可用」→「14个工具全部本地可用」，包描述来源清单补上「去 AI 味（chris-skills 与 Claude 官方 design skills）」；`README.md` 致谢补 tinydesign-wq/chris-skills（MIT）与 anthropics/skills；`NOTICE.md` 来源表新增 chris-skills、anthropics/skills 两行与 deai 组的冲突裁决说明。
- **为什么改**：v6.4.0 加入 deai 组后实际是 226 篇 / 18 个来源 / 14 个工具，但 meta 与文档仍写 17 个来源与 13 个工具，数据来源清单也没列两个新上游。
- **怎么验**：产物 `__DOCS` 统计 skills = 18（taste 43 / deai 6 / impeccable 26 / hallmark 13 / md3 1 / webguidelines 3 / pdf 13 / uxwriting 3 / email 1 / slides 3 / md3audit 1 / applehig 22 / gate 7 / designops 3 / styles 47 / emil 20 / _ref 13 / intent 1）。

### 2) 市场发布报「所选 GitHub Release 资产与本地插件文件不一致」的根因

- **根因**：`ExtensionStore` 的加载作用域顺序是 `[space, device]`，同一 id 先命中的生效。`space/packages/design-taste.js` 仍是 6.3.0（sha `73b779f3…`），`device/packages/design-taste.js` 是 6.4.0 但没有 space/device 的 record（未注册）→ 发布页 `getPublishablePackageSources` 走 `findPackageFile` → 读 space 的 record → 指向 6.3.0 文件。与 v6.4.0 Release 资产（sha `2322b03e…`）的 sha 不等，校验抛错。
- **怎么验**：`list_design_docs` 运行实例返回 220 篇（6.3.0 的数），包描述里「17 个来源」也是 6.3.0 的文案，证实生效的是 6.3.0。
- **修法**：把 6.4.1 的产物写入 `space/packages/design-taste.js`，与 Release 资产字节完全一致。
- **Release**：v6.4.1（`505978110`，asset `980985459`，9,390,530 B，sha256 `1f454d3aa893143a3b03144b01c514e1b493416df8174221c16b3a6396126e41`），下载回 `cmp` 一致；dev_package / space / device 三处副本全部与该 sha 相同。

### 3) 46 个 deai chunk 真向量补建（待额度恢复）

- **现状**：`chunks.json` 2905 块，前 2859 条为真向量，末尾 46 条 `deai/*` 为零向量（cos=0，BM25 与 read_design_doc 正常，语义排序排最后）。
- **已修**：`/tmp/gen_chunks_node.mjs` 里 `src/craft` 的 docId 前缀由 `craft/*` 改为 `deai/*`（上次 46 条越界根因）；另写 `/tmp/fill_deai_vectors.mjs` 只补末尾 46 条，复用已有 dim=1024 与 scale=412.523…，避免重复消耗前 2859 条额度。46 条文本切片已干跑校验（74–1475 字，0 异常）。
- **阻塞**：CF 账号 `c5cfc3e6…` 每日 10,000 neurons 免费额度已耗尽（HTTP 429 / code 4006），直连与 7871 代理同样 429；另两个历史 token 均 401。额度恢复后直接跑 `/tmp/fill_deai_vectors.mjs`，再 `reinject3.js` + `/tmp/run_builder.mjs`，重建 Release 与生效副本。
- **坑在哪**：`/sdcard/Android/data/app.operit/` 在 proot 里 `Permission denied`，不能从那里找 external files；而 `getExternalFilesDir` 不是 Android 侧那个路径。实际路径是 identity 下的 `extensions/{space,device}/packages/`。

---

## 2026-12-31 v6.4.0・吸收 Claude design 与 chris-skills（按实际使用场景分类）

### 1) 新增 deai 自组（6 篇）

- **改了什么**：新建 `src/craft/`，内嵌 6 篇：`de-ai-ui`（chris-skills 去 AI 味四步精修）+ 3 篇细则（design-tokens、icons-and-charts、copy-purification）+ `claude-frontend-design`（Claude 官方）+ `canvas-design`（Claude 官方）。skill 名用 `deai` 避开已有 `taste/craft` 与 `impeccable/craft` 重名。
- **为什么改**：包内已有“诊断为什么丑”的文档（impeccable/cheap-signals、hallmark/anti-patterns）但缺“按步骤修”的执行流程。chris-skills 补上四步法（统一间距→视觉降噪→图标图表→文案字体），且与包内体系大多一致（去 Emoji、去套话、单主色≤5%、去荧光渐变）。
- **冲突裁决**（写在 `taste/canon.md` 与各篇首注）：chris 的 **8px 栅格 / 外边距 20–24px** 仅适用于组件内部与移动端；网页大尺度版式仍以 `taste/layout-v4` 为准（1440 下 1280@x80、144/112/88 分段留白、同底色 288px）。`canvas-design` 只用于海报/静态视觉，不得用于网页或界面。没有吸收的：brand-guidelines（Anthropic 自家品牌色，通用性低）、discernment-nudge（与设计无关）、web-artifacts-builder（依赖 init-artifact.sh 脚本链，本环境跑不了）、theme-factory（与包内 10 套网页主题场景不重叠）。
- **怎么验**：226 篇文档、2905 chunk、越界 0；`read_design_doc(deai/de-ai-ui)` 5138 字、`deai/claude-frontend-design` 9722 字、`taste/canon` 含量「冲突裁决」段；`recommend_for_task(task="去 AI 味 页面看着廉价")` 前5命中 4 篇 deai；`search_design_docs("去 AI 味")` 命中 3 篇。
- **坑在哪**：
  - skill 名不能用 `craft`（已占用），改 `deai`。
  - 向量生成遇 **Cloudflare 每日额度用完**（code 4006，10000 neurons/day），无法生成新 chunk 向量。改用零向量补齐 46 条 chunk（cos=0 不影响 BM25 与 read_design_doc，语义排序里排最后）。**额度恢复后应重跑 gen_chunks 补齐真向量**。
  - chunk 的 docId 前缀必须用 skill 名（`deai/`）而非目录名（`craft/`），否则 46 条 chunk 越界。

---

## 2026-12-26 v6.3.0・Taste 2.6 全量切换（去冲突）

### 1) 旧 v2 作废，换成 2.6 单一真源

- **改了什么**：删掉旧 tasteskill v2 的 10 篇，全量换成上游 2.6.0 的 42 篇 references + `writing.md`，并新增统一判据 `src/taste/canon.md`；MANIFEST 显式列出 43 篇，重算 chunks.json（2859 块，taste 438 块）与 vectors.json（220 篇）。
- **为什么改**：v2 与 2.6 是同一体系的两个互斥判据（页边距 16–32px vs 144px、容器无固定 vs 1280@x80、细线 banned vs 常规结构、eyebrow banned vs 允许、静态 lint vs 浏览器 gate），两份并进包会让 AI 拿到相反数字。按单一真源原则全量切换，不混装。
- **怎么验**：产物 9,271,905 B（+0.94MB）；`node --check` 通过；220 篇文档、2859 chunk、chunk 越界 0；`read_design_doc(taste/canon)` 实测可读；`taste/copy` 18,939B、`taste/motion` 36,581B 确认为 2.6 新内容；`recommend_for_task` 语义排序正常；`render_gallery` 回归正常。
- **坑在哪**：重写 `gen_chunks_node.mjs` 时漏了 `pdf/pdf-wiki-*` → `pdf/*` 映射，第一次验证抓到 35 块越界，补上后归零。

### 2) canon.md 的两层规则

- A 层（文本规则，可直接照做）与 B 层（依赖上游 `gate.mjs`/`style.mjs`/无头 Chrome，只能当人工核对清单，不得声称已通过）分开标注；旧版作废数值列对照表；中文排版仍以 `uxwriting/cjk-typography` 为准，对比度以 `check_contrast` 实测为准。

---

## 2026-12-26 v6.2.0・效果可视化

### 1) 新增 render_gallery（运行时生成，不随包分发页面）

- **改了什么**：新增 `src/js/gallery-tool.js`（14KB），builder 内嵌并导出；meta.json 增加第 14 个工具声明与 usage_advice 入口。用包内已有的 `__THEMES` 与 `__BRANDS` 现场渲染 HTML：10 套主题各生成一张真实界面样张（背景/卡片/三级文字/主色/按钮/线条全用 token，附 WCAG+APCA 实测）+ 134 个品牌色板；支持按杂志风/瑞士风/明暗筛选和品牌搜索。
- **为什么改**：包里所有价值都在色板与数字里，用户看不见。原来只能读 `get_theme` 的 hex 列表，无法直观比较。要求不随包分发页面、体积不能明显增加。
- **怎么验**：产物 8,235,526 B，只比 v6.1.1 的 8,219,722 B 多约 15.8KB；`node --check` 通过；实测调用返回 138,234 B HTML，10 张主题卡、134 张品牌卡、0 个空色条、51 处 WCAG 数值；`browser_snapshot` 在内置浏览器读到筛选按钮与搜索框。
- **坑在哪**：`extended_file_tools:open_file` 打开 .html 会被交给系统安装器，不是浏览器；改用 `browser_navigate` 打开 `file://<path>` 已在内置浏览器实测通过。browser_navigate 是 headless 渲染，用户看不到，所以另生成独立 `themes-preview.png`（PIL，1200×1920，277KB）放在仓库根目录，可直接看图。

### 2) 构建不再依赖沙盒

- **改了什么**：用 node 模拟 `Tools.Files.read/write` 与 `Tools.Net.http` 的适配层执行 builder。
- **为什么改**：本轮 `debug_run_sandbox_script` 不在可用工具集中，导致 builder 无法执行。
- **怎么验**：适配层运行 builder 返回 `built:187 missing:[] write_success:true`，产物语法与工具实测均通过。

### 3) 上游复查

- taste-skill 已从 v2 升到 2.6.0（references 从 10 篇/141KB 扩到 42 篇/756KB，但主技能改为依赖 Node 脚本 `style.mjs`/`look.mjs`，本环境跑不了，只吸收文本知识层）；emilkowalski/skills 新增 `ui-research`、`fix-layout-shift`；awesome-design-md 的 DESIGN.md 仍为 134 个（已全部吸收）。本轮未把这些增量并入产物，留待后续按文本层筛选吸收。

---

##2026-12-13 v6.1.0・v6.1.1

###1) build_palette的 accent-on选色错误

- **改了什么**：`src/js/color-engine.js`四处从 `onColor`换为 `onText`（APCA+WCAG双门槛，纯白优先）：
 - `--accent-on`、`--accent-on-rgb`、`--accent-on-text`
 - swiss风格 `accentOn`
- **为什么改**：`onColor`只按 APCA绝对值择优，候选里又没有纯白。实测 `build_palette(seed="#5375be")`给出 `on_accent=#edeef0`，WCAG仅 **3.89**（正文需4.5），却仍返回 `success:true`且无任何提示。AI照抄会产出不合规按钮。
- **怎么验**：同一 seed重跑，`on_accent`变 `#ffffff`，WCAG **4.51**达标；回归 mood靛蓝瓷6.06、深色 seed `#1a1a1a`17.39。
- **坑在哪**：APCA漂亮 ≠ WCAG达标，两个门槛必须同时过；`paper`这类浅灰的 APCA会高于纯白，只看 APCA必踩。

###2) build_palette增加不达标告警

- **改了什么**：`builder.js`的 build_palette新增 `_rules`门槛表与 `warnings`输出；任一项不达标时逐项列出实际值/门槛，并置 `out.usable=false`；`out.next`改为分支文案。
- **为什么改**：工具自己算出不达标却静默返回 success，是把风险推给使用者。
- **怎么验**：`#ffff00`（收敛为 `#7f8015`，白3.89/黑3.88均不达标）、`#00ff00`、`#ffe500`、`#00ffff`四个极端 seed都触发 `usable:false`；正常 seed无警告。
- **坑在哪**：`out.usable=false`必须写在 `var out={...}` **之后**，否则 `TypeError: Cannot set properties of undefined`。第一次就踩了。

###3)35个语义分块指向旧 ID

- **改了什么**：`chunks.json`里35块（7个 ID）由 `pdf/pdf-wiki-X`映射为 `pdf/X`。
- **为什么改**：文档重命名时遗留，`__chText()`遇到这些 ID返回空串，7篇 PDF参考文档的语义召回失效。
- **怎么验**：对产物 `__DOCS`做差集，越界块从 **35 →0**，总块数仍2563。
- **坑在哪**：只改 `chunks.json`不跑 `reinject3.js`，产物会用旧向量；改完必须重注入再重建。

###4)版本号与发布

- `meta.json`版本6.0.1 →6.1.0。
- Release `v6.1.0`（id `480042021`，asset `872790281`，8,207,854 B，sha256 `ecd81b9fcee5499c…`），下载回与本地 `cmp`+sha256一致。

---

##2026-12-12 v6.0.1・市场审核打回修复

###1)补全网络请求披露

- **改了什么**：三处写入「可选本机代理」说明：`meta.json`顶层描述、`usage_advice`提示、`builder.js`里 `__CRED_PATH`前的代码注释。内容含：目标 `127.0.0.1:7871`（回环）、仅发查询文本与 embedding模型名、凭据读取路径、降级条件（缺失/失败/超时/非200 → BM25）、关闭方式（不建凭据文件）。
- **为什么改**：市场审核要求说明代理的可选性、发送内容与降级条件。
- **怎么验**：产物里三处均命中；`node --check`通过；安装后包描述可见该段。
- **坑在哪**：描述文本有空格，替换锚点必须精确匹配；heredoc里的缩进会被 shell吃掉，改用索引取行或 `chr(32)*n`拼空格。

###2) README增加「网络请求」章节

-仓库与 dev_package两份同步，标题用 `chr(32)`拼 `## `，否则空格被吞。

---

##2026-12-11构建链固化 +开源

###1) builder.js丢失三样定义，导致无法独立重建

- **改了什么**：
1.补回 `async function main() {`头（原来缺失，主逻辑末尾的 `}`提前闭合沙盒包装函数）。
2.补回 `const AUTO_DIRS = [...]`（styles/applehig/intent/_ref四组，含 titles/auditDocs/scene/role）。
3.新建 `meta.json`作为 METADATA单一真源，main内读取；补齐 `__descZh/__descEn/__statCount/__STAT_SNAP`。
- **为什么改**：改前 builder引用了5个从未定义的符号，沙盒报 `expecting catch or finally`与 `AUTO_DIRS is not defined`。产物头部13个工具声明一直靠临时脚本事后补，重建必丢。
- **怎么验**：沙盒 `debug_run_sandbox_script`跑 builder，返回 `built:187 missing:[]`，scenes/roles与旧产物一致；产物 `node --check`干净，13工具全导出。
- **坑在哪**：
 -直接 `node --check builder.js`会误报顶层 await；要包成 `(async()=>{…})()`再查，或直接沙盒实跑。
 - `AUTO_DIRS`决定187 vs约145篇，删掉会静默少42篇文档。
 - `L.push('…')`字符串里的反斜杠转义要在**产物**层验证。`out.css`的 `\n`与 `brand="#hex"`都因此坏过。

###2) build_palette实现重复

- builder里有两份相同实现，删掉一份，只留1处定义 +1处 exports。

###3)配色工具前置到首入口

- ADVICE、`__nextStep`配色分支、preflight的配色/刺眼两条规则，都把 `build_palette`放到首位；preflight关键词补「配个色/调个色/选色/色板」等口语词。
- **为什么改**：历史统计459条写设计色的消息里只有1.3%调过配色工具。检查器太被动，需要生成器前置。
- **怎么验**：`preflight("帮我配个色")`返回 `must_call`首位 `build_palette`；`preflight("这个页面太丑了")`仍路由到 `impeccable/cheap-signals`（未回归）。

###4)开源

-仓库 `https://github.com/mxtdsh196-lab/design-taste`（public），232文件 /37386行。
- README按 `AI-Notes/README写法.md`：短描述69字符、与 repo description逐字一致；无 `###`、无功能表格、无更新日志、无“为什么做”。
- `NOTICE.md`列15个上游来源与许可证；`LICENSE`用 MIT并注明上游文档保留各自许可证。
- Release：v6.0.0（`478493079`）、v6.0.1（`479365184`）、v6.1.0（`480042021`）。

---

##已知遗留（未修）

|级别 |问题 |影响 |
|---|---|---|
| P2 |10处 references悬空（hallmark主技能9处、gate/frontend-design-audit1处） |无法查证对应章节 |
| P2 | `src/`有205个 md，产物只认187（其余18个是 `src/pdf/_pdfdesign`与 `_pdfluxe`的上游附属文件） | intentional，但 `read_design_doc`读不到 |
| P2 |对外文案称「57道 slop闸门」，文档内文编号到58（含38a） |功能无影响 |
| P2 |包体内无独立 NOTICE文件，只有 builder的 NOTICE常量 |许可证声明对外不可见 |
| P3 | `secrets/design-taste.json`内 token曾明文出现两次 |应视为已泄露，建议轮换 |
| P3 |包体8.2MB，ai_pdf仅2.7MB |市场审核反复报「发行内容为空」，体积是唯一实质差异 |

##体积构成（如需压缩）

|部分 |大小 |说明 |
|---|---|---|
| `__CH_B`向量 base64 |3.33 MB | float32 → int8可降到约0.85 MB |
| `__DOCS`文档正文 |1.90 MB |必需 |
| `__BRANDS`品牌数据 |1.87 MB |必需 |
| `__CH_M` chunk元数据 |0.23 MB | |
| `__PDFTPL` |0.15 MB | |
