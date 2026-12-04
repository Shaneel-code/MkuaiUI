---
title: "NavigationRail 侧边导航轨"
category: components
order: 47
source: "#docs/navigation-rail"
---
# NavigationRail 侧边导航轨

NavigationRail 是桌面端的窄型侧边导航栏，宽度为 80px，默认显示图标；添加 `mk-rail--label` 后，文字也会始终显示。它适合放置常用的一级页面入口；需要分组和多级链接时，请使用 NavigationDrawer。

## 使用方法

为容器添加 `mk-rail`，条目使用 `mk-rail__item`；需要常显文字时追加 `mk-rail--label`，当前项标记 `aria-current="page"`。

<!--mk-demo title="轨道与当前项" badge="--label" id="navigation-rail-demo"-->
<!--mk-stage-->
<nav class="mk-rail mk-rail--label" aria-label="侧边导航轨示例">
  <a class="mk-rail__item" href="#docs/navigation-rail" aria-current="page">
    <span class="mk-ico mk-ico--home" aria-hidden="true"></span>
    <span class="mk-rail__label">首页</span>
  </a>
  <a class="mk-rail__item" href="#docs/navigation-rail">
    <span class="mk-ico mk-ico--play" aria-hidden="true"></span>
    <span class="mk-rail__label">文档</span>
  </a>
  <a class="mk-rail__item" href="#docs/navigation-rail">
    <span class="mk-ico mk-ico--star" aria-hidden="true"></span>
    <span class="mk-rail__label">组件</span>
  </a>
  <a class="mk-rail__item" href="#docs/navigation-rail">
    <span class="mk-ico mk-ico--gear" aria-hidden="true"></span>
    <span class="mk-rail__label">设置</span>
  </a>
</nav>
<!--/mk-stage-->
```
<nav class="mk-rail mk-rail--label" aria-label="主导航">
  <a class="mk-rail__item" href="/" aria-current="page">
    <span class="mk-ico mk-ico--home" aria-hidden="true"></span>
    <span class="mk-rail__label">首页</span>
  </a>
</nav>
```

## API

<!--mk-table aria="NavigationRail 侧边导航轨 · NavigationRail 接口 属性表"-->
| 类名 / 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-rail` | 元素类 | — | 侧边导航轨容器，80px 宽、纵向排列、右侧 2px 边框 |
| `mk-rail--label` | 变体 | — | 常显文字；缺省时文字随悬停与选中出现 |
| `mk-rail--sticky` | 变体 | — | 粘附视口上缘，滚动时保持可见 |
| `mk-rail--dark` | 变体 | — | 深色表面，文字与图标转为浅色 |
| `mk-rail__item` | 子元素 | — | 轨道条目，图标在上文字在下 |
| `aria-current="page"` | ARIA 属性 | — | 当前项：左侧 4px 主色条与内凹表面 |
