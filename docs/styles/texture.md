---
title: "纹理"
category: styles
order: 5
source: "#docs/surface-texture"
---
# 纹理

点阵纹理由 CSS 渐变绘制，可以叠加在组件或面板表面，无需图片资源。默认点阵间距为 4px；重纹理会提高对比度，密度和颜色可通过令牌调整。

<!--mk-demo title="点阵叠加" badge="无素材" id="surface-texture-demo"-->
<!--mk-stage-->
<div class="mk-panel mk-texture">texture</div>
<div class="mk-panel mk-panel--dark mk-texture mk-texture--heavy">heavy</div>
<!--/mk-stage-->
```

<div class="mk-panel mk-texture">texture</div>
<div class="mk-panel mk-panel--dark mk-texture mk-texture--heavy">heavy</div>
```

## 纹理接口

<!--mk-table aria="纹理 · 纹理接口 属性表"-->
| 类名 / 变量 | 说明 |
| --- | --- |
| `mk-texture` / `mk-texture--heavy` | 4px 点阵纹理，可叠加于任意表面，不使用图片资源 |
| `--mk-tex-pixel` | 纹理渐变令牌，改变点阵密度只影响此变量 |
