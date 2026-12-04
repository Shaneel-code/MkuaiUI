---
title: "TopAppBar 顶部应用栏"
category: layout
order: 2
source: "#docs/shell-appbar"
---
# TopAppBar 顶部应用栏

TopAppBar 固定在页面顶部，通常将品牌或返回入口放在左侧、主导航放在中间、主题切换和主要操作放在右侧。内容区需要预留 `--mk-header-h` 对应的顶部空间；窄屏下主导航会收起。完整页面结构见 SiteShell。

## 使用方法

为容器添加 `mk-appbar`，内容放入 `mk-appbar__inner`；需要嵌入文档流时追加 `mk-appbar--static`。

<!--mk-demo title="静态变体" badge="sticky" id="appbar"-->
<!--mk-stage column-->
<header class="mk-appbar mk-appbar--static">
  <div class="mk-appbar__inner">
    <a class="mk-appbar__brand" href="#docs/shell">
      <span class="mk-appbar__mark mk-appbar__mark--icon" aria-hidden="true"><img src="images/logo-mark.svg" alt="" width="36" height="36" draggable="false"></span>
      <span>MkuaiUI</span>
    </a>
    <nav class="mk-appbar__nav" aria-label="示例导航">
      <ul class="mk-nav">
        <li><a href="#docs/shell" aria-current="page">概览</a></li>
        <li><a href="#docs/shell">组件</a></li>
        <li><a href="#docs/shell">文档</a></li>
      </ul>
    </nav>
    <div class="mk-appbar__end">
      <button class="mk-btn mk-btn--ghost mk-btn--sm" type="button" data-mk-theme-toggle aria-pressed="false">切换主题</button>
      <a class="mk-btn mk-btn--primary mk-btn--sm" href="#docs/shell">开始使用</a>
    </div>
  </div>
</header>
<header class="mk-appbar mk-appbar--static mk-appbar--light">
  <div class="mk-appbar__inner">
    <a class="mk-appbar__brand" href="#docs/shell">
      <span class="mk-appbar__mark mk-appbar__mark--icon" aria-hidden="true"><img src="images/logo-mark.svg" alt="" width="36" height="36" draggable="false"></span>
      <span>MkuaiUI</span>
    </a>
    <div class="mk-appbar__end">
      <a class="mk-btn mk-btn--secondary mk-btn--sm" href="#docs/shell">浅色顶栏</a>
    </div>
  </div>
</header>
<!--/mk-stage-->
```
<header class="mk-appbar mk-appbar--static">
  <div class="mk-appbar__inner">
    <a class="mk-appbar__brand" href="#">MkuaiUI</a>
    <nav class="mk-appbar__nav"><ul class="mk-nav">…</ul></nav>
    <div class="mk-appbar__end">…</div>
  </div>
</header>
```

## API

<!--mk-table aria="SiteShell 站点外壳 · TopAppBar 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-appbar` | 元素类 | — | 粘性顶栏，随页面滚动固定于顶部 |
| `mk-appbar--static` | 变体 | — | 静态定位，仅用于文档演示 |
| `mk-appbar--light` | 变体 | — | 浅色表面 |
| `--mk-header-h` | 自定义属性 | 72px | 顶栏高度，决定内容区与侧边栏的顶部偏移 |

<!--mk-table aria="SiteShell 站点外壳 · TopAppBar 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-appbar__inner` | 结构包裹 | 内边距与横向排列容器 |
| `mk-appbar__brand` / `__mark` | 左侧槽位 | 品牌链接与方块标记 |
| `mk-appbar__nav` / `__menu` | 中间槽位 | 主导航与窄屏菜单按钮位 |
| `mk-appbar__end` | 右侧槽位 | 主题切换与行动按钮位 |
