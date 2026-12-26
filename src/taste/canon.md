# Taste 统一判据（canon）

本包内嵌的 taste 文档全部来自 **Taste Skill 2.6.0**（github.com/Leonxlnx/taste-skill，MIT），是本包网页审美与反 AI 味的**唯一判据**。

## 唯一真源

- 旧版 tasteskill v2（研究 114 个站点）的文档和数值**已作废**，不再进包。
- 2.6 基于 247 个精选站点研究，与旧版存在硬冲突。若你在别处看到旧版数字，以本目录为准：

| 项目 | 旧版（作废） | 2.6（唯一有效） |
|---|---|---|
| 页面结构 | 16–32px 紧贴边缘，别用固定容器 | 1440 下 `.wrap` 1280 @ x80，12 列 24px gutter；144/112/88 分段留白 |
| 同底色内容间距 | 120–220px | 288px（桌面，绝不压缩） |
| 细线 | 1px 细线 banned | 细线为常规结构，仅 `hairline-heavy` 才警告 |
| 页眉标签 | eyebrow banned | 允许，按 `layout-v4.md` / `type-elements.md` 的尺度 |
| 判据来源 | 静态 lint | 1440/390 浏览器实测（`gate.md`） |

## 两层规则：能落地的 vs 需要运行时的

上游 2.6 的完整流程依赖 Node 脚本（`style.mjs`、`deal.mjs`、`layout-check.js`、`gate.mjs`、`look.mjs`）和无头 Chrome。**本包只搬运文本知识层，不附带、也不能运行这些脚本。** 因此读文档时按下面两层执行，不要假装跑过浏览器检查：

**A 层 · 文本规则，可直接照做**（绝大多数设计决策）

- 艺术方向与开篇：`system.md`、`story.md`、`scene.md`、`scenes.md`、`grounds.md`、`picture-idea.md`
- 版式与节奏：`layout-v4.md`（第一段与分区留白、12 列网格、hero 规则）、`layouts.md`（页面整体序列与宽度变化）、`sections.md`、`sections-library.md`（分区配方，含 1440/390 尺寸）、`compose.md`、`cards.md`、`type-elements.md`、`icons.md`、`diagrams.md`
- 文案：`writing.md`（三秒读完、平实语言、禁编造）、`copy.md`、`copy-voice.md`、`copy-moves.md`、`copy-registers.md`、`copy-tells.md`
- 图像与效果：`photos.md`、`imagery`（见 `picture-idea.md` / `photos.md`）、`backgrounds.md`、`effects-usage.md`、`effects-creative.md`、`effects-objects.md`、`drawing.md`、`craft.md`、`mockups.md`
- 动效与交互：`motion.md`、`interactions.md`、`moments.md`、`expressive.md`、`animation-performance`（见 `perf.md`）
- 工程与无障碍：`perf.md`（性能预算）、`frameworks.md`、`gate.md` 中「judged everywhere」的 broken / overflow / contrast / tap-size / focus / reduced-motion 条款

**B 层 · 脚本判据，只能当检查清单读，不能声称已通过**

- `gate.md` 中的 `gate.mjs` 检查、`hero-match`、`hero-letter`、`book-match`、`signature-notes`、`.taste-skill/gate.json` 等，都需要真实浏览器和上游 kit。
- `kit.md`、`library.md`、`tools.md`、`architecture.md`、`three.md`、`studio.md`、`effects-objects.md` 中引用 `assets/`、`scripts/` 与 `plan.json` 的部分，仅作设计思路参考。
- 人工审查时可把 `gate.md` 的 FAIL 条目当清单逐条对照代码，但结论必须写明「人工静态核对」，不能写成「gate 通过」。

## 与包内其他体系的关系

- 与本包 `impeccable`、`hallmark`、`taste` 的 audit 类文档在**反 AI 味、可访问性、对比度**上基本一致；若数值冲突，网页视觉尺度以本目录（taste 2.6）为准，WCAG 对比度以 `check_contrast` 实测为准。
- 对比度不要凭文档里的示例色猜，调 `build_palette` / `generate_brand_theme` 生成并经 `check_contrast` 实测。
- 中文排版以 `uxwriting/cjk-typography` 为准（clreq 依据），不套用本目录的英文排印数值。
