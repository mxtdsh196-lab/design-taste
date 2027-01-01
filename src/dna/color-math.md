# Design DNA 色彩数学：sRGB → CIELAB、ΔE76、HSV

> **来源与边界**：本文整理自 zanwei/design-dna（MIT，https://github.com/zanwei/design-dna ，上游最后提交 2026-08-28 `593e39bc9e36`）。只吸收文本知识层；上游 `scripts/measure-colors.mjs` / `verify.mjs` 依赖 Node + sharp，本环境不运行，**不要声称已跑过实测**。
> **与包内判据的关系**：本体系的 CIELAB ΔE76 只用于「参考 vs 成品」的还原度评分；包内主题收敛与对比度判定一律用 OKLab/OKLCH + WCAG/APCA（`build_palette` / `check_contrast`），两套公式不可互相替代。无法实测时输出必须标注 `estimated: true`，不得声称「实测」。冲突裁决见 `taste/canon`。

## 用途边界

- **只用于还原度评分**：把参考图测色结果与成品截图测色结果逐色对比，输出 ΔE76 与 coverage drift。
- 上游 `verify.mjs` 的 PASS 阈值：**mean ΔE ≤ 5，max ΔE ≤ 20，coverage drift ≤ 0.35**；任一超标即 FAIL，修色后重测，不要让用户肉眼判断保真度。
- 包内主题收敛与对比度判定走 OKLab/OKLCH + WCAG/APCA（`styles/guizang-tokens`、`check_contrast`），与本篇互不替代。

## sRGB → CIELAB（上游 color-math.mjs 原文，MIT）

```js
// Shared color math for the measurement scripts.

export function srgbToLab([r, g, b]) {
  const f = (v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const [R, G, B] = [f(r), f(g), f(b)];
  let x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  let y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  let z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const t = (v) => (v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116);
  [x, y, z] = [t(x), t(y), t(z)];
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

export function deltaE(a, b) {
  const [L1, A1, B1] = srgbToLab(a);
  const [L2, A2, B2] = srgbToLab(b);
  return Math.hypot(L1 - L2, A1 - A2, B1 - B2);
}

export function hex([r, g, b]) {
  return (
    "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")
  );
}

export function parseHex(s) {
  return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
}

// Hue (degrees), HSV saturation, and HSL lightness. HSV saturation is used for
// accent detection because HSL saturation blows up for near-white colors.
export function hsv([r, g, b]) {
  (r /= 255), (g /= 255), (b /= 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const d = max - min;
  const s = max === 0 ? 0 : d / max;
  const l = (max + min) / 2;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = 60 * (((g - b) / d) % 6);
    else if (max === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
  }
  return [(h + 360) % 360, s, l];
}
```

## 要点

- `srgbToLab` 先做 sRGB 分段线性化（≤0.04045 除以 12.92，否则 ((c+0.055)/1.055)^2.4），再经 XYZ 白点归一（D65：0.95047 / 1.08883）进 Lab。
- `deltaE` 是 CIE76 欧氏距离；对近中性色的均匀性不如 ΔE2000，但作为阈值化 PASS/FAIL 足够且确定。
- accent 检测用 **HSV 饱和度**而不是 HSL：近白色在 HSL 下饱和度爆炸，会把浅米白误判成高饱和。
- `measure-colors.mjs` 的流程：k-means（默认 k=8，`--k` 可覆盖）→ ΔE≤2.5 合并近似簇 → 按 coverage 与语义分配 background/text/accent 角色；coverage 是 0..1 小数。
- 本包不内嵌 sharp 运行时；需要真实测色时用上游脚本（Node ≥18.17 + sharp），或明确标注 `estimated: true`。
