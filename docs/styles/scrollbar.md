---
title: "滚动条"
category: styles
order: 7
source: "#docs/scrollbar"
---
# 滚动条

滚动条替换浏览器默认外观。页面级滚动条由脚本绘制的 `mk-scrollbar` 轨道与滑块接管，根元素原生滚动条隐藏，宽度固定 16px；内部滚动容器沿用 12px 的 CSS 滚动条。滑块为方块，顶部与左侧受光、底部与右侧背光，悬停提亮，拖动时切换为主色。轨道以 2px 内阴影压出凹槽，与输入框、槽位的凹陷描边同源。滑块可拖动，轨道空白处点击可直接定位；窄屏隐藏页面级轨道，保留触摸滚动。

<!--mk-demo title="内部滚动容器" badge="CSS 绘制"-->
<!--mk-stage column-->
<div class="mk-panel mk-panel--sunken mk-scroll-box">
  <p>内部滚动容器使用 12px 轨道，页面级滚动条由脚本绘制的 16px 固定轨道接管。滑块为方块，顶部与左侧为高光描边，底部与右侧为暗部描边。</p>
  <p>轨道使用表面色并以 2px 内阴影压出凹槽，与输入框、槽位的凹陷描边保持同一套规则。</p>
  <p>悬停时滑块提升一个灰阶，拖动时切换为主色，并同步切换边框色，保证按下状态可辨识。</p>
  <p>滚动条两端的箭头按钮被移除，轨道长度即为可滚动区间，避免出现无效的可点击区域。</p>
  <p>滚动容器需要同时声明 overflow 与高度上限，滚动条才会出现；仅横向滚动的代码块使用 12px 轨道以节省横向空间。</p>
  <p>样式随主题变量切换，浅色主题下轨道为暖灰，深色主题下轨道为深灰。</p>
  <p>如需在自定义容器内启用同一套样式，为该容器声明 overflow 即可，无需额外类名。</p>
</div>
<!--/mk-stage-->
```

<div class="mk-panel mk-panel--sunken mk-scroll-box">
  <p>内部滚动容器使用 12px 轨道，页面级滚动条由脚本绘制的 16px 固定轨道接管。滑块为方块，顶部与左侧为高光描边，底部与右侧为暗部描边。</p>
  <p>轨道使用表面色并以 2px 内阴影压出凹槽，与输入框、槽位的凹陷描边保持同一套规则。</p>
  <p>悬停时滑块提升一个灰阶，拖动时切换为主色，并同步切换边框色，保证按下状态可辨识。</p>
  <p>滚动条两端的箭头按钮被移除，轨道长度即为可滚动区间，避免出现无效的可点击区域。</p>
  <p>滚动容器需要同时声明 overflow 与高度上限，滚动条才会出现；仅横向滚动的代码块使用 12px 轨道以节省横向空间。</p>
  <p>样式随主题变量切换，浅色主题下轨道为暖灰，深色主题下轨道为深灰。</p>
  <p>如需在自定义容器内启用同一套样式，为该容器声明 overflow 即可，无需额外类名。</p>
</div>
```

## 横向滚动容器

横向滚动容器与纵向共用同一套轨道与滑块：内容保持单行，容器只出现底部轨道，轨道厚度仍为 12px。

<!--mk-demo title="横向滚动容器" badge="CSS 绘制"-->
<!--mk-stage column-->
<div class="mk-panel mk-panel--sunken mk-scroll-box mk-scroll-box--x">
  <span class="mk-chip">页面轨道</span>
  <span class="mk-chip">内部容器</span>
  <span class="mk-chip">12px 轨道</span>
  <span class="mk-chip">方块滑块</span>
  <span class="mk-chip">四边描边</span>
  <span class="mk-chip">悬停提亮</span>
  <span class="mk-chip">拖动主色</span>
  <span class="mk-chip">端部箭头</span>
  <span class="mk-chip">代码块</span>
  <span class="mk-chip">主题变量</span>
  <span class="mk-chip">触摸滚动</span>
  <span class="mk-chip">内阴影凹槽</span>
  <span class="mk-chip">自定义容器</span>
  <span class="mk-chip">窄屏隐藏</span>
  <span class="mk-chip">滑块包边</span>
  <span class="mk-chip">轨道表面</span>
  <span class="mk-chip">端块归零</span>
  <span class="mk-chip">双色退化</span>
  <span class="mk-chip">深浅主题</span>
  <span class="mk-chip">触摸保留</span>
</div>
<!--/mk-stage-->
```

<div class="mk-panel mk-panel--sunken mk-scroll-box mk-scroll-box--x">
  <span class="mk-chip">页面轨道</span>
  <span class="mk-chip">内部容器</span>
  <span class="mk-chip">12px 轨道</span>
  <span class="mk-chip">方块滑块</span>
  <span class="mk-chip">四边描边</span>
  <span class="mk-chip">悬停提亮</span>
  <span class="mk-chip">拖动主色</span>
  <span class="mk-chip">端部箭头</span>
  <span class="mk-chip">代码块</span>
  <span class="mk-chip">主题变量</span>
  <span class="mk-chip">触摸滚动</span>
  <span class="mk-chip">内阴影凹槽</span>
  <span class="mk-chip">自定义容器</span>
  <span class="mk-chip">窄屏隐藏</span>
  <span class="mk-chip">滑块包边</span>
  <span class="mk-chip">轨道表面</span>
  <span class="mk-chip">端块归零</span>
  <span class="mk-chip">双色退化</span>
  <span class="mk-chip">深浅主题</span>
  <span class="mk-chip">触摸保留</span>
</div>
```

## 滚动条接口

<!--mk-table aria="滚动条 · 滚动条接口 属性表"-->
| 名称 | 说明 |
| --- | --- |
| `--mk-scroll-size` | 内部滚动容器与代码块的轨道厚度，默认 12px |
| `mk-scrollbar` | 页面级固定轨道，宽度 16px，脚本创建并跟随页面滚动 |
| `mk-scrollbar__thumb` | 页面级滑块，支持拖动与轨道点击定位 |
| `mk-scroll-locked` | 浮层锁定页面滚动时隐藏页面级轨道 |
| `::-webkit-scrollbar` | 内部滚动容器的轨道尺寸入口，宽高均取轨道厚度 |
| `::-webkit-scrollbar-track` | 轨道表面色，叠加 2px 内阴影形成凹槽 |
| `::-webkit-scrollbar-thumb` | 滑块方块，四边浮雕描边，默认取第三阶灰 |
| `::-webkit-scrollbar-thumb:hover` / `:active` | 悬停提升灰阶，拖动切换为主色 |
| `::-webkit-scrollbar-button` | 隐藏两端箭头，宽度与高度归零 |
| `scrollbar-width` / `scrollbar-color` | Firefox 退化方案，双色滚动条，不渲染浮雕 |
| `mk-scroll-box` | 220px 高度上限的滚动示例容器 |
| `mk-scroll-box--x` | 横向滚动示例容器，内容保持单行，只显示底部轨道 |
