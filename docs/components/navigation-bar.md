---
title: "NavigationBar 底部导航栏"
category: components
order: 45
source: "#docs/navigation-bar"
---
# NavigationBar 底部导航栏

NavigationBar 用于在页面底部展示 3–5 个一级页面入口。各项等宽排列，图标在上、文字在下；当前页面使用 `aria-current="page"` 标记。它负责页面导航，底部操作按钮则使用 BottomAppBar。窄屏只显示图标时可添加 `mk-navbar--compact`。

## 使用方法

为容器添加 `mk-navbar`，条目使用 `mk-navbar__item` 与 `mk-navbar__label`，当前项标记 `aria-current="page"`。

<!--mk-demo title="四项与当前项" id="navigation-bar-demo"-->
<!--mk-stage column-->
<nav class="mk-navbar" aria-label="底部导航示例">
  <a class="mk-navbar__item" href="#docs/navigation-bar" aria-current="page">
    <span class="mk-ico mk-ico--home" aria-hidden="true"></span>
    <span class="mk-navbar__label">首页</span>
  </a>
  <a class="mk-navbar__item" href="#docs/navigation-bar">
    <span class="mk-ico mk-ico--search" aria-hidden="true"></span>
    <span class="mk-navbar__label">检索</span>
  </a>
  <a class="mk-navbar__item" href="#docs/navigation-bar">
    <span class="mk-ico mk-ico--star" aria-hidden="true"></span>
    <span class="mk-navbar__label">收藏</span>
  </a>
  <a class="mk-navbar__item" href="#docs/navigation-bar">
    <span class="mk-ico mk-ico--gear" aria-hidden="true"></span>
    <span class="mk-navbar__label">设置</span>
  </a>
</nav>
<!--/mk-stage-->
```
<nav class="mk-navbar" aria-label="主导航">
  <a class="mk-navbar__item" href="/" aria-current="page">
    <span class="mk-ico mk-ico--home" aria-hidden="true"></span>
    <span class="mk-navbar__label">首页</span>
  </a>
</nav>
```

## API

<!--mk-table aria="NavigationBar 底部导航栏 · NavigationBar 接口 属性表"-->
| 类名 / 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-navbar` | 元素类 | — | 底部导航容器，56px 高度、上边框 2px |
| `mk-navbar--dark` | 变体 | — | 深色表面，文字与图标转为浅色 |
| `mk-navbar--compact` | 变体 | — | 仅图标模式，条目内边距收窄 |
| `mk-navbar__item` | 子元素 | — | 等宽条目，图标在上文字在下 |
| `aria-current="page"` | ARIA 属性 | — | 当前项：顶部 4px 主色条与文字加重 |
