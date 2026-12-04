---
title: "SiteShell 页面框架"
category: components
order: 62
source: "#docs/shell"
---
# SiteShell 页面框架

SiteShell 用于组合顶栏、公告条、首屏介绍区、行动引导区、页脚和页内目录，形成完整的页面框架。它本身提供页面栅格和布局约束；各部分的具体类名、变体和接口请查看对应组件章节。本页主要说明这些部分如何组合。

## 组成部分

| 部件 | 组件页 | 出现位置 | 承担什么 |
| --- | --- | --- | --- |
| 顶部应用栏 | [TopAppBar](#docs/shell-appbar) | 页面顶部 | 品牌、主导航、主题与主操作 |
| 公告条 | [Banner](#docs/shell-banner) | 顶栏下方 | 站点级通知与维护提示 |
| 首屏介绍区 | [Hero](#docs/shell-hero) | 首屏 | 介绍页面内容并提供主要入口 |
| 行动引导区 | [CTA](#docs/shell-cta) | 正文末端 | 引导用户完成一个主要操作 |
| 页脚 | [Footer](#docs/shell-footer) | 页面底部 | 版权、分组链接与许可说明 |
| 页内目录 | [TOC](#docs/shell-toc) | 正文右侧 | 章节导航与当前位置提示 |

## 推荐结构

1. 将顶栏放在 `body` 的直接子级，使用粘性定位；内容区顶部预留 `--mk-header-h` 对应的空间，避免内容被顶栏遮挡。
2. 公告条通常紧跟顶栏，用于展示一条站点级消息；页面内的即时反馈使用 Achieve 或 Notify。
3. 首屏放置 Hero，后续内容按章节划分为 `mk-section`，并为每节设置 `h2` 标题。
4. 正文结束后可以放置 CTA 行动引导区。页面应突出一个主要行动，避免多个按钮争夺注意力。
5. 页面最后放置页脚，可按顶栏导航的类别整理相关链接。
6. 长页面可以在正文右侧放置页内目录。将目录放在 `main` 后的 `aside` 中，并为布局容器添加 `mk-shell--rail`；窄屏下目录会自动收起。

## 使用方法

按照上面的结构在 `body` 中组合各个部分，并使用 `mk-container` 控制内容宽度。文档页面可以添加 `mk-shell--docs`，将正文与页内目录分栏；如需把目录固定在右侧，再添加 `mk-shell--rail`。下面的示例展示了这些区域的组合方式，调整演示区宽度即可查看窄屏下的排列变化。

<!--mk-demo title="完整页面骨架" badge="组合示例" id="shell-skeleton"-->
<!--mk-stage column frame-->
<header class="mk-appbar mk-appbar--static">
  <div class="mk-appbar__inner">
    <a class="mk-appbar__brand" href="#docs/shell">
      <span class="mk-appbar__mark mk-appbar__mark--icon" aria-hidden="true"><img src="images/logo-mark.svg" alt="" width="36" height="36" draggable="false"></span>
      <span>MkuaiUI</span>
    </a>
    <nav class="mk-appbar__nav" aria-label="示例导航">
      <ul class="mk-nav">
        <li><a href="#docs/shell" aria-current="page">概览</a></li>
        <li><a href="#docs/button">组件</a></li>
      </ul>
    </nav>
    <div class="mk-appbar__end">
      <a class="mk-btn mk-btn--primary mk-btn--sm" href="#docs/quickstart">开始使用</a>
    </div>
  </div>
</header>
<div class="mk-banner">
  <span>版本 {{version}} 已发布</span>
  <a class="mk-btn mk-btn--secondary mk-btn--sm" href="#docs/shell">查看变更</a>
</div>
<div class="mk-hero" id="shell-demo-hero">
  <div class="mk-hero__inner">
    <div class="mk-hero__copy">
      <p class="mk-eyebrow">首屏</p>
      <h3 class="mk-hero__title">页面首屏介绍区</h3>
      <p class="mk-hero__text">简要介绍产品或页面内容，并提供下一步入口。</p>
      <div class="mk-hero__actions">
        <a class="mk-btn mk-btn--primary mk-btn--sm" href="#docs/quickstart">快速开始</a>
      </div>
    </div>
  </div>
</div>
<div class="mk-shell mk-shell--docs mk-shell--rail">
  <main class="mk-shell__main">
    <section class="mk-section" id="shell-demo-body">
      <p class="mk-eyebrow">章节</p>
      <h2 class="mk-h2">正文标题</h2>
      <p class="mk-lead">用一段文字说明本节的主题。</p>
    </section>
    <div class="mk-cta">
      <div>
        <h3 class="mk-cta__title">下一步</h3>
        <p class="mk-cta__text">提供一个明确的下一步入口。</p>
      </div>
      <div class="mk-cta__actions">
        <a class="mk-btn mk-btn--secondary" href="#docs/quickstart">阅读快速接入</a>
      </div>
    </div>
  </main>
  <aside class="mk-shell__aside">
    <nav class="mk-toc" aria-label="页内目录">
      <p class="mk-toc__title">本页</p>
      <a href="#shell-demo-hero" class="is-active">首屏</a>
      <a href="#shell-demo-body">正文</a>
    </nav>
  </aside>
</div>
<footer class="mk-site-footer">
  <div class="mk-site-footer__inner">
    <div class="mk-site-footer__brand">
      <span>MkuaiUI</span>
      <span class="mk-hint">版本 {{version}}</span>
    </div>
    <div>
      <h3>文档</h3>
      <ul>
        <li><a href="#docs/quickstart">快速接入</a></li>
        <li><a href="#docs/button">按钮</a></li>
      </ul>
    </div>
  </div>
</footer>
<!--/mk-stage-->
```
<header class="mk-appbar mk-appbar--static">…</header>
<div class="mk-banner">…</div>
<div class="mk-hero">
  <div class="mk-hero__inner">…</div>
</div>
<div class="mk-shell mk-shell--docs mk-shell--rail">
  <main class="mk-shell__main">…</main>
  <aside class="mk-shell__aside">…</aside>
</div>
<footer class="mk-site-footer">…</footer>
```

演示区域中的顶栏使用 `mk-appbar--static`，避免在演示容器内固定；实际页面可使用默认的粘性定位。目录条目链接到示例中的内容区，点击后会滚动到对应位置。页内锚点格式为 `#docs/<页面>/<元素 id>`，文档站会自动补全链接前缀。示例省略了各部件的具体内容，完整用法见对应组件章节。

## API

<!--mk-table aria="SiteShell 站点外壳 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-shell` | 元素类 | — | 内容与侧栏的两列栅格容器 |
| `mk-shell--docs` | 变体 | — | 主栏加页内目录，目录宽屏固定 |
| `mk-shell__main` | 子元素 | — | 主栏，承载章节内容 |
| `mk-shell__aside` | 子元素 | — | 侧栏，放置页内目录或辅助信息 |
| `--mk-header-h` | 自定义属性 | 72px | 顶栏高度，决定内容区与侧栏的顶部偏移 |
