---
title: "工具类"
category: styles
order: 4
source: "#docs/utility"
---
# 工具类

工具类用于调整分隔线、间距、对齐方式、弹性布局、显示状态和表面纹理。它们不会改变组件本身的结构，适合在现有组件上微调页面布局。

<!--mk-demo title="分隔与展示字"-->
<!--mk-stage column-->
<div class="mk-panel mk-panel--flat">
  <p class="mk-display mk-mt-0">Aa</p>
  <div class="mk-divider"></div>
  <p class="mk-text-sm mk-mt-2">展示字号层级用于数字与短标题，正文保持标准字重。</p>
  <div class="mk-divider mk-divider--strong"></div>
  <hr class="mk-hr">
  <hr class="mk-hr mk-hr--dashed">
  <div class="mk-row mk-gap-2">
    <span>横向分组一</span>
    <hr class="mk-hr mk-hr--vertical">
    <span>横向分组二</span>
  </div>
</div>
<!--/mk-stage-->
```

<div class="mk-panel mk-panel--flat">
  <p class="mk-display mk-mt-0">Aa</p>
  <div class="mk-divider"></div>
  <p class="mk-text-sm mk-mt-2">展示字号层级用于数字与短标题，正文保持标准字重。</p>
  <div class="mk-divider mk-divider--strong"></div>
  <hr class="mk-hr">
</div>
```

<!--mk-demo title="间距与对齐"-->
<!--mk-stage column-->
<div class="mk-panel mk-panel--sunken mk-mb-4 mk-mt-2">
  <p class="mk-mt-0">顶边距归零，用于紧贴容器内壁的首行。</p>
  <p class="mk-text-center mk-mt-5">居中文本与 32px 上边距。</p>
  <p class="mk-mt-6">48px 上边距，用于区块之间的硬分隔。</p>
</div>
<!--/mk-stage-->
```

<div class="mk-panel mk-panel--sunken mk-mb-4 mk-mt-2">
  <p class="mk-mt-0">顶边距归零，用于紧贴容器内壁的首行。</p>
  <p class="mk-text-center mk-mt-5">居中文本与 32px 上边距。</p>
  <p class="mk-mt-6">48px 上边距，用于区块之间的硬分隔。</p>
</div>
```

<!--mk-demo title="弹性分配与纹理"-->
<!--mk-stage-->
<div class="mk-panel mk-panel--sunken mk-flex-1 mk-texture">flex-1</div>
<div class="mk-panel mk-panel--sunken mk-flex-1 mk-texture mk-texture--heavy">heavy</div>
<!--/mk-stage-->
<!--mk-stage column-->
<p class="mk-text-sm"><span class="mk-sr-only">仅供屏幕阅读器读取的状态说明</span>视觉上隐藏，但保留在无障碍树中的文本由 mk-sr-only 承载。</p>
<!--/mk-stage-->
```

<div class="mk-panel mk-panel--sunken mk-flex-1 mk-texture">flex-1</div>
<div class="mk-panel mk-panel--sunken mk-flex-1 mk-texture mk-texture--heavy">heavy</div>

<p class="mk-text-sm"><span class="mk-sr-only">仅供屏幕阅读器读取的状态说明</span>视觉上隐藏，但保留在无障碍树中的文本由 mk-sr-only 承载。</p>
```

<!--mk-demo title="按键与色块"-->
<!--mk-stage column-->
<p class="mk-text-sm">按 <kbd class="mk-kbd">E</kbd> 打开目录，按 <kbd class="mk-kbd">Shift</kbd> 批量移动条目。</p>
<div class="mk-hud">
  <span class="mk-swatch"><span class="mk-swatch__dot mk-swatch--green"></span>主色</span>
  <span class="mk-swatch"><span class="mk-swatch__dot mk-swatch--grey"></span>中性</span>
  <span class="mk-swatch"><span class="mk-swatch__dot mk-swatch--gold"></span>金色</span>
  <span class="mk-swatch"><span class="mk-swatch__dot mk-swatch--red"></span>危险</span>
  <span class="mk-swatch"><span class="mk-swatch__dot mk-swatch--blue"></span>蓝色</span>
</div>
<!--/mk-stage-->

## 工具类接口

<!--mk-table aria="工具类 · 工具类接口 属性表"-->
| 类名 | 说明 |
| --- | --- |
| `mk-mt-0\|2\|5\|6` / `mk-mb-4` | 外边距工具，取值对应 0 / 8 / 32 / 48 / 24px |
| `mk-text-center` / `mk-text-sm` / `mk-text-xs` | 文本对齐与字号微调 |
| `mk-flex-1` | 在弹性行内均分剩余空间 |
| `mk-row--between\|--end` | 弹性行两端对齐或右对齐 |
| `mk-sr-only` | 视觉隐藏，保留读屏可访问性 |
| `mk-divider` / `mk-divider--strong` / `mk-divider--vertical` | 2px 分隔线、4px 强分隔线与纵向分隔线 |
| `mk-hr` / `--dashed` / `--vertical` | 原生 hr 的像素化替代，支持虚线与纵向变体 |
| `mk-kbd` | 键盘按键样式，方块加顶部亮线，等宽小字 |
| `mk-swatch` + `__dot` / `--green\|--grey\|--gold\|--red\|--blue` | 色块标记，用于色板与状态点 |
| `mk-display` | 展示字号层级，用于数字与短标题 |
| `mk-texture` / `mk-texture--heavy` | 4px 点阵纹理叠加层，由渐变生成，不使用图片 |
