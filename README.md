# design-taste
给 AI 用的设计审美规范包：226 篇规范、134 个品牌设计系统、10 套主题，写配色前先调 build_palette 出成品色板。

这是一个 Operit 沙盒包，把设计规范和品牌数据做成 AI 可调用的工具。AI 不需要靠记忆写色值和版式，配色、对比度、品牌规格、字体排版都有对应的生成器或查询接口。包内只搬运上游 skill 的文本知识层，上游运行时（taste 的 Chrome 脚本、impeccable 的 Rust 引擎、hallmark 的 slop-test）不包含也无法在本环境运行。

## 功能

- 226 篇设计规范，按 scene（native/web/pdf/email/slides/any）和 role（design/audit）分类，覆盖 Material Design 3、Apple HIG、Taste Skill 2.6、impeccable、hallmark、Claude 官方 design skills、chris-skills 等 18 个来源。taste 2.6 是网页视觉唯一判据，详见 `src/taste/canon.md`。
- `build_palette` 配色生成器：给一个种子色或一句描述，一次返回整套已校验色板、WCAG/APCA 实测值、可粘贴的 CSS 和 Tailwind 色表。
- `get_theme` 取 10 套精调主题的完整 token 与对比度；`generate_brand_theme` 用 OKLCH 把品牌色收敛成可落地的主题。
- `render_gallery` 现场生成效果样张 HTML：把 10 套主题渲染成真实界面样张、134 个品牌色板，数据从包内读取，不联网也不增加包体。
- `check_contrast` 同时给 WCAG 比值和 APCA Lc，并按正文、次要、辅助等角色分别判定。
- 134 个真实品牌的设计系统，`search_brands` 检索、`read_brand_design` 取色板、字体、布局与 Do/Don't。
- 169 条 PDF/印刷模板，`search_pdf_templates` 直接给版式、字体、配色与复现说明。
- `preflight` 把用户原话映射成该读的文档和该调的工具，减少 AI 猜流程。
- 语义检索走本地代理取 embedding，代理不可用时自动降级成关键词检索。

## 安装

在 Operit 里导入 `design-taste.js`，或把该文件放到外部包目录：

```
/sdcard/Android/data/com.ai.assistance.operit/files/packages/design-taste.js
```

导入后用 `use_package("design-taste")` 激活。包默认不启用，需要在包管理里打开开关。

## 使用

写配色前先出成品，不要凭印象编十六进制：

```
build_palette(mood="SaaS 后台 专业")
build_palette(seed="#4D6BFE")
```

其它常用入口：

```
preflight(task="这个页面太丑了")
get_theme()
get_theme(theme="ink-classic")
search_brands(query="开发者工具 极简")
read_brand_design(brand="vercel")
search_pdf_templates(query="annual report", category="Report")
```

语义检索需要本机代理 `127.0.0.1:7871` 提供 embedding；没有代理时结果不带 cos 分，但查询仍可用。

## 从源码构建

源码在 `src/`，构建脚本是 `build.sh`。生成向量和 chunk 的脚本会读取本机凭据文件 `/sdcard/Download/Operit/secrets/design-taste.json`，凭据不含在仓库内。

```
bash build.sh
```

脚本刷新数据、生成主题、平铺文档、注入 chunk，最后在 Operit 里用 `debug_run_sandbox_script` 执行 `builder.js` 生成产物，并对产物做语法与内容校验。`meta.json` 是工具声明的单一真源，产物头部 13 个工具的描述由它生成。

## 目录结构

```
src/                 226 篇上游规范与数据
src/js/              色彩引擎、品牌工具实现源
build.sh             构建入口
builder.js           构建源：读 src 生成单文件产物
meta.json            METADATA 单一真源
design-taste.js      产物：可直接安装
data 部分            brands/themes/chunks/vectors/pdftemplates 等生成数据
```

## 查看效果

仓库根目录的 `themes-preview.png` 是 10 套主题的真实界面样张总览（含实测对比度），可以直接打开查看。

在 Operit 里调用 `render_gallery()` 会现场生成 HTML 样张到 `/sdcard/Download/Operit/design-taste-gallery.html`，然后用 `operit_editor` 执行 `browser_navigate` 打开 `file://<该路径>` 即可在内置浏览器查看，支持按杂志风/瑞士风/明暗筛选和品牌搜索。不要用 `extended_file_tools:open_file` 打开 .html，它会把文件交给系统安装器。

## 网络请求

本包默认完全离线。不创建凭据文件时，13个工具全部在本地工作，不发起任何网络请求。

仅 recommend_for_task和 search_design_docs的语义排序会使用可选的本机代理：

-目标地址 http://127.0.0.1:7871（回环地址），可被凭据文件里的 proxyBase覆盖。
-发送内容只有用户输入的查询文本和 embedding模型名，不发送文件、聊天记录、设备信息或其他本地数据。
-凭据从 /sdcard/Download/Operit/secrets/design-taste.json读取，不内嵌在包里，也不随包分发。
-凭据文件不存在、连接失败、超时或返回非200时，自动降级为本地关键词（BM25）检索，功能不中断。
-不创建该凭据文件，即等同于完全关闭网络请求。

## 注意事项

- 本仓库只提供文本知识层和工具实现，不提供上游运行时。
- `build_palette` 是生成器，写任何界面配色前先调它，拿到成品再改。
- 品牌色不要直接铺进页面，先用 `generate_brand_theme` 收敛。
- 重新构建后要检查产物本身，而不是只检查 `builder.js` 的语法。
- 部分文档来自不同上游项目，见下方致谢。

## 致谢

本包整理了多个开源设计项目的文本规范：taste-skill、impeccable、hallmark、Material Design 3、emilkowalski/skills、awesome-design-skills 等构成的规范库，主题算法来自 dsh-guizang-design，134 个品牌数据来自 awesome-design-md，动效原则来自 LottieFiles/motion-design-skill。完整来源清单和许可证见 NOTICE.md。

## License

本包代码按 MIT 使用。内嵌的上游文档各自保留原许可证，来源与许可证见 NOTICE.md。
