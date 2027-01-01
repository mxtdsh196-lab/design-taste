# 来源与许可证

本包内嵌的设计规范来自以下上游项目。文本按各自许可证保留，只搬运知识层，不包含上游的运行时程序。

| 来源 | 地址 | 许可证 |
|---|---|---|
| taste-skill | https://github.com/Leonxlnx/taste-skill | MIT |
| impeccable | https://github.com/pbakaus/impeccable | Apache-2.0 |
| hallmark | https://github.com/Nutlope/hallmark | MIT |
| Material Design 3（Google 官方规范） | https://m3.material.io | CC BY 3.0 |
| material-3-skill | https://github.com/hamen/material-3-skill | 见上游 |
| web-interface-guidelines | https://github.com/vercel-labs/web-interface-guidelines | 见上游 |
| apple-design-skill | https://github.com/dickwu/apple-design-skill | 见上游 |
| ux-ui-agent-skills | https://github.com/plugin87/ux-ui-agent-skills | 见上游 |
| designer-skills | https://github.com/Owl-Listener/designer-skills | 见上游 |
| awesome-design-skills | https://github.com/bergside/awesome-design-skills | 见上游 |
| emilkowalski/skills | https://github.com/emilkowalski/skills | 见上游 |
| frontend-design-audit | https://github.com/mistyhx/frontend-design-audit | 见上游 |
| dsh-guizang-design | https://github.com/op7418/dsh-guizang-design | 见上游 |
| awesome-design-md（134 个品牌设计系统） | https://github.com/VoltAgent/awesome-design-md | 见上游 |
| motion-design-skill | https://github.com/LottieFiles/motion-design-skill | 见上游 |
| chris-skills（去 AI 味 UI 四步精修） | https://github.com/tinydesign-wq/chris-skills | MIT |
| anthropics/skills（frontend-design、canvas-design） | https://github.com/anthropics/skills | 见上游（仓库无顶层 LICENSE，使用条款以仓库说明为准） |
| design-dna（参考图 → DNA JSON → 复刻） | https://github.com/zanwei/design-dna | MIT |

## 数据与设计系统

- 10 套主题的语义 token 与 OKLCH 收敛算法移植自 dsh-guizang-design，按其上游许可证使用。
- 134 个品牌的设计系统数据整理自 awesome-design-md，每个品牌保留原始出处。
- 动效编排原则整理自 LottieFiles/motion-design-skill。
- 去 AI 味四步法（间距、图标图表、字体文案、视觉降噪）与 Claude 官方 frontend-design、canvas-design 文本整理进 deai 组。
  8px 栅格/20-24px 外边距仅适用于组件内部与移动端；网页大尺度版式与留白以 taste 2.6 的 layout-v4 为唯一判据，冲突裁决写在 src/taste/canon.md。
- Design DNA（dna 组）只吸收文本知识层（SKILL/schema/generation-guide/color-math）；上游 measure-colors.mjs/verify.mjs 依赖 Node+sharp，本环境不运行，无法实测时标注 estimated:true。
- PDF 排版模板来自 pdfdesign 项目，许可证见 `src/pdf/_pdfdesign/LICENSE`。
- pdf-luxe 模板来自上游项目，许可证见 `src/pdf/_pdfluxe/LICENSE`。

## 上游运行时不包含

以下上游运行时不随包分发，也无法在本环境运行：taste 的 Node+Chrome 脚本、impeccable 的 Rust 引擎、hallmark 的 slop-test、plugin87 的 gate runner。本包只实现文本规范查询与自研的色彩/品牌工具。

如需确认某个上游项目的准确许可证条款，请以地址中的原始仓库为准。
