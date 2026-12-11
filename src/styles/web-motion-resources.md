---
name: web-motion-resources
description: "网页动效与组件资源的选型矩阵：React Bits（221个动画组件）、Aceternity UI（118组件/184区块）、Anime.js（10类动效原语）、Uiverse（7,484个纯 CSS 元素）、motionsites.ai 与 showreel.design（落地页参考）。每个来源给：能拿到什么、什么时候该用它、替代方案是什么。"
tags: [motion, components, library, resources, react, css, animation]
---

# 网页动效与组件资源选型

六个来源，各有明确适用场景。**不要拿组件库当设计系统用**——它们给你代码，不给判断。

## 一句话选型

| 需求 | 用哪个 | 为什么 |
|---|---|---|
| 要一个炫的背景/光标/文字动效 | **React Bits** | 221 个动画组件，自带参数面板可调 |
| 要落地页的区块（hero/pricing/bento） | **Aceternity UI** | 184+ 区块，按页型组织，shadcn CLI 直装 |
| 要精确控制时间轴/错位/路径/SVG | **Anime.js** | 引擎级能力：timeline、stagger、morph、draw |
| 要纯 CSS 的按钮/加载/卡片/表单 | **Uiverse** | 7,484 个 MIT 元素，复制即用，无依赖 |
| 要看真实落地页长什么样 | **motionsites.ai** | 按行业分的成品落地页参考 |
| 要整页视觉方向灵感 | **showreel.design** | 案例集，偏作品展示 |

## React Bits

**规模**：221 个免费组件（Pro 再加 255）+ 400 页区块 + 300 应用 UI 区块 + 18 个 Next.js 模板。

**五类**：Text Animations / Animations / Components / Micro / Backgrounds。

**技术栈**：每个组件四风味——JS+CSS、TS+CSS、JS+Tailwind、TS+Tailwind。

**安装**：`npx shadcn@latest add @react-bits/Aurora-TS-TW`，源码直接拷进项目，**不是运行时依赖**。

**典型组件**：Dot Field、Line Waves、Blob Cursor、Soft Aurora、Magnet Lines、Antigravity、Ballpit、Pixel Trail、Magic Rings、Radar、Shape Grid、Ribbons、Grainient、Orbit Images、Metallic Paint、Aurora、Splash Cursor、Beams、Micro Slats。

**什么时候用**：需要一个「有记忆点」的视觉装置——首屏背景、光标特效、文字入场。

**什么时候别用**：核心业务界面。这些是装饰层，堆在表单和表格上只会干扰。

**许可**：MIT + Commons Clause——可以用在任何产品（含商业项目），但不能转售组件本身。

## Aceternity UI

**规模**：118+ 免费组件、184+ 区块、17 个模板、5 个完整落地页、19 个微交互。

**技术栈**：React + Tailwind + Motion（原 Framer Motion）。

**组织方式**（这是它比 React Bits 强的地方——按页面结构组织）：
- Hero Sections 28+ / Feature Sections 24+ / Bento Grids 7+
- Backgrounds 11+ / Shaders 4+ / Logo Clouds 7+
- Interactions 19 个（Direction Aware Selection、Pixel Prompt Button、Image Particles、Compare Slider、Gooey Waitlist、Speed Counter）

**典型组件**：3D Card Effect、Apple Cards Carousel、Background Beams、3D Marquee、Wobble Card、Hero Highlight。

**什么时候用**：搭落地页的整段结构。它不是给你「一个组件」，是给你「一段页面」。

**注意**：模板和部分区块要 All-Access（$169 一次性）或单独买 $79。免费的是组件与部分区块。

## Anime.js

**规模**：49.42 KB 的模块化引擎，按需 import。

**十类原语**（这是别的库给不了的精度）：

| 能力 | API | 用在哪 |
|---|---|---|
|时间轴编排 | `createTimeline()` | 多段动画精确同步 |
| 错位 | `stagger(50, {grid:[13,13], from:'center'})` | 网格/列表波浪 |
| 滚动观察 | `onScroll({sync:true})` | 视差、滚动驱动 |
| 自动布局 | `createLayout('.cards')` | CSS display/grid/flex 变化的平滑过渡 |
| 文字拆分 | `splitText()`、`scrambleText()` | 逐字入场、乱码解码效果 |
| 形状变形 | `morphTo('.path-b')` | SVG 图标过渡 |
| 线条绘制 | `createDrawable()` | SVG 描边动画 |
| 运动路径 | `createMotionPath()` | 沿路径运动 |
| 响应式 | `createScope({mediaQueries})` | 按断点切动画参数 |
| Three.js | `animejs/adapters/three` | 3D 对象/材质/实例化网格 |

**什么时候用**：需要手写动效且要求精确控制。做 SVG 动画、时间轴同步、文字效果时几乎无可替代。

**什么时候别用**：只是要个淡入。CSS transition 足够。

## Uiverse

**规模**：7,484 个社区元素，全部 MIT，免费商用。

**七类**：Loading UI（旋转/加载/进度）、Button Effects（悬停/渐变/发光/3D）、Card Components（头像/商品/玻璃/面板）、Modern Styles（玻璃拟态/新拟态/渐变/深色/复古/霓虹）、Forms & Inputs、Tooltips & Patterns。

**输出格式**：HTML/CSS、Tailwind、React、Figma 四种。

**什么时候用**：要一个现成的按钮悬停、加载动画、开关、卡片。零依赖，复制粘贴就完事。

**什么时候别用**：需要整体风格统一时。这是「零件市场」，零件之间不保证风格协调——风格一致性得靠你自己的设计系统。

## motionsites.ai / showreel.design

**定位**：成品落地页参考与案例集。

- motionsites.ai：按行业分（房产、餐饮、作品集、3D、商店时尚、汽车工业、SaaS、金融加密、机构创意、AI 产品、健康、旅游），有 Hero 与 Section 分类，每日更新。
- showreel.design：作品展示型案例集。

**什么时候用**：开工前找视觉方向，看同行怎么处理首屏、怎么排区块。

**注意**：这两个是**参考站，不是代码源**。看结构、看节奏、看信息层级，别指望直接拿代码。

## 组合策略

### 搭一个落地页
1. 先定调性 → `styles/brand-systems` 挑一个品牌参考，`styles/guizang-tokens` 定 token
2. 区块结构 → Aceternity 的 Hero/Feature/Bento 当骨架
3. 装饰层 → React Bits 挑 1 个背景 + 1 个文字效果，别多
4. 细节零件 → Uiverse 的按钮/加载态
5. 动效参数 → `emil/motion-principles` 的时长与缓动表
6. 需要精确编排 → Anime.js 写 timeline

### 只有一个组件的活
Uiverse（纯 CSS）→ React Bits（要 JS 效果）→ Aceternity（要整段）。

### 别做的事

- **不要同时用三个库的动效**——缓动曲线和时长会互相打架
- **不要在首屏堆两个以上背景动画**——性能崩，视觉糊
- **不要把组件库的默认色当设计系统**——他们用的是自己的调色板，你要换成自己的 token
- **不要为了用而用**——先问「这个动效解决什么问题」，答不上来就别加

## 相关

- 动效参数：`emil/motion-principles`
- 性能：`emil/animation-performance`
- 配色 token：`styles/guizang-tokens`
- 品牌参考：`styles/brand-systems`