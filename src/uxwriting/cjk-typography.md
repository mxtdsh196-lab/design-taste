---
name: cjk-typography
description: "中文网页/文档排版的可执行规则 14 条，每条带 W3C clreq 或实测依据：字号行高、行长 36em、两端对齐、避头尾、标点挤压、中西文间距、着重号代替伪斜体、字体栈顺序、标题字重下限。以及中文永不使用斜体、不用首字下沉这类硬禁令。排版中文内容必读。"
tags: [typography, cjk, chinese, web, layout, clreq]
---

# 中文排版 14 条可执行规则

每一条都能直接写进 CSS 或渲染器。依据一栏是 W3C《中文排版需求》(clreq)、《中文文案排版指北》和实测；标「设计决定」的是取舍，不是规范原话。

| # | 规则 | 取值 | 依据 |
|---|---|---|---|
| T1 | 文档语言 | `<html lang="zh">`；所有中文规则挂在 `:lang(zh)` 下 | clreq 依赖语言标记做排版；纯英文文档不受影响 |
| T2 | 正文字号 | **17px**（`1.0625rem`） | 设计决定：15.2px 对汉字偏小 |
| T3 | 正文行高 | 杂志风 **1.85**，瑞士风 **1.8** | 中文行距 1.5–2 倍；1.2 过密 |
| T4 | 行长 | `max-width: 36em` ≈ **每行 36 个汉字** | 拉丁文 50–75 字符、WCAG 1.4.8 ≤80；1 汉字≈2 拉丁字符，换算取中值偏短 |
| T5 | 对齐 | 正文 `text-align: justify; text-justify: inter-character`；列表项、含链接/代码的段落、来源节一律 `start` | clreq §6.2 正文原则上两端对齐 |
| T6 | 分段 | **不首行缩进**，段间距 1em | clreq：段首不缩进、以段间空白分段可接受 |
| T7 | 字距 | 中文正文与标题 `letter-spacing: 0` | 汉字是等宽方块，额外字距破坏密排；标题负字距会导致笔画粘连 |
| T8 | 避头尾 | `line-break: strict` | clreq §6.1.1 行首行尾禁则 |
| T9 | 标点挤压 | `text-spacing-trim: normal`（Chrome 123+，需字体带 `chws`/`halt`）；`hanging-punctuation: allow-end`（仅 Safari） | clreq 标点宽度调整 |
| T10 | 中西文间距 | 汉字与拉丁字母/数字间插 `<span class="hf-sp"> </span>`；`%` 后加、`%`/`°` 前不加 | clreq §6.3.3（≤1/4em，行首行尾不加） |
| T11 | 长串断行 | `overflow-wrap: break-word` | 长 URL 不撑破版心 |
| T12 | 强调 | 中文 `*强调*` **不用伪斜体**，改着重号 `text-emphasis: filled dot`，横排置字下（`under right`） | clreq §5.3.1 |
| T13 | 字体栈 | 西文在前、中文在后 | 让英文与数字用西文字形 |
| T14 | 标题字重 | 中文标题**至少 300**；标题行高 1.4（h2/h3），hero 1.3 | 设计决定：苹方/思源细体 200 在 1x 屏发虚 |

## 字体栈怎么写

```css
/* 无衬线 */
font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI',
             'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei',
             'Noto Sans SC', 'Source Han Sans SC', sans-serif;

/* 衬线 */
font-family: 'Source Serif 4', 'Noto Serif SC', 'Source Han Serif SC',
             'Source Han Serif CN', 'Songti SC', 'STSong', Georgia, serif;

/* 等宽（元信息、标签、编号、caption） */
font-family: 'IBM Plex Mono', 'JetBrains Mono', ui-monospace, monospace;
```

**顺序不能颠倒**：西文字体放前面，英文和数字才用上西文字形；中文回退到 PingFang / 思源。

## 中西文间距怎么做

三种情况，别搞混：

| 情况 | 做法 |
|---|---|
| 中文 + 英文/数字 | 留 1/4em 空隙。作者没打空格时由渲染器插 `<span>` |
| 数字 + 单位 | 加空格：`10 GB`、`256 px` |
| 度数 / 百分比 | **不加**：`90%`、`20°` |
| 全角标点与其他字符之间 | **不加** |

支持 `text-autospace` 的浏览器（Firefox 145+ / Safari 27+）应该隐藏手动插的 span，改用原生间距，避免双重间距。Chrome 不支持，仍需渲染器插。

**只处理文本节点**，跳过 `code/pre/kbd/script/style/svg/textarea` 和所有属性。

## 硬禁令

### 中文永不使用斜体

浏览器对中文只有**伪斜体**（把字强行倾斜），不是真正的斜体字形，非常丑。

- 副题、图注、引用、章节号 → 一律**正体**
- 斜体只留给拉丁文（`lang="en"` 的 `em`/`i`）
- 中文强调 → 着重号（T12），不是斜体

### 不用首字下沉（drop cap）

方块字没有大小写和字母形体差异，单个汉字放大下沉显得突兀，还会打乱首行对齐和避头尾。

### 不在中文标题上做负字距

`letter-spacing: -0.02em` 在拉丁文里能让标题更紧凑，在中文里会让笔画粘连。

## 写作侧规则（作者遵守，渲染器不改写）

- 用全角中文标点，不重复标点（`！！`、`？？`）
- 数字用半角
- 数字与单位之间留空格（`10 GB`），度数与百分比不留（`90%`、`20°`）
- 全角标点与其他字符之间不加空格
- 专有名词保持官方大小写（GitHub、iPhone）

## 常见错误速查

| 现象 | 原因 | 修法 |
|---|---|---|
| 中文标题发虚、笔画断开 | 字重 200 + 小字号 | 字重提到 300+ |
| 一行字太多，读着累 | 没有 `max-width`，撑满 1440px | `max-width: 36em` |
| 中英文挤在一起 | 没做 T10 | 插 1/4em 或开 `text-autospace` |
| 标点跑到行首 | 没设 `line-break: strict` | 加 T8 |
| 中文斜体像歪掉 | 伪斜体 | 改着重号或正体 |
| 段落之间糊成一片 | 首行缩进 + 无段距 | 去缩进，段距 1em |
| 行高 1.2 密不透风 | 套了拉丁文默认 | 提到 1.75–1.95 |

## 相关

- 配色：`styles/guizang-tokens`
- 品牌字体参考：`styles/brand-systems` 里每个品牌的 Typography 节
- 文案语气：`uxwriting/skill`、`uxwriting/banned-patterns`