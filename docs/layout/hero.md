---
title: "Hero 主视觉"
category: layout
order: 5
source: "#docs/shell-hero"
---
# Hero 主视觉

Hero 是页面顶部的介绍区，通常包含标题、简介和操作按钮，也可以在右侧放置摘要卡。它用于说明页面或产品的主要内容，并引导用户进入下一步；导航和表单应由相应组件负责。

## 使用方法

为容器添加 `mk-hero`，内容放入 `mk-hero__inner` 与 `mk-hero__copy`；宽屏分栏追加 `mk-hero--split`。

<!--mk-demo title="分栏主视觉" id="hero"-->
<!--mk-stage column-->
<div class="mk-hero mk-hero--split">
        <div class="mk-hero__inner">
          <div class="mk-hero__copy">
            <p class="mk-eyebrow">零依赖像素组件库</p>
            <h3 class="mk-hero__title">以硬边与等距网格构建一致界面</h3>
            <p class="mk-hero__text">组件外观由 CSS 实现，交互由原生 JavaScript 提供，无需额外的 UI 框架或构建步骤，可用于演示页、控制台和静态站点。</p>
            <div class="mk-hero__actions">
              <a class="mk-btn mk-btn--primary" href="#docs/quickstart">快速开始</a>
              <a class="mk-btn mk-btn--secondary" href="#docs/button">组件清单</a>
            </div>
          </div>
          <aside class="mk-hero__aside" aria-label="接入摘要示例">
            <div class="mk-hero__card">
              <div class="mk-hero__card-head">
                <span>接入摘要</span>
                <span class="mk-badge">2 个文件</span>
              </div>
              <pre class="mk-code" data-lang="html">&lt;link rel="stylesheet" href="mkui.css"&gt;
&lt;script src="mkui.js" defer&gt;&lt;/script&gt;</pre>
            </div>
          </aside>
        </div>
      </div>
<!--/mk-stage-->
```
<div class="mk-hero mk-hero--split">
  <div class="mk-hero__inner">
    <div class="mk-hero__copy">
      <h3 class="mk-hero__title">标题</h3>
      <p class="mk-hero__text">说明</p>
      <div class="mk-hero__actions">…按钮…</div>
    </div>
  </div>
</div>
```

## API

<!--mk-table aria="SiteShell 站点外壳 · Hero 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-hero` | 元素类 | — | 主视觉容器 |
| `mk-hero--split` | 变体 | — | 宽屏左右并排文案与侧栏摘要，窄屏堆叠 |

<!--mk-table aria="SiteShell 站点外壳 · Hero 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-hero__inner` / `__copy` / `__aside` | 结构 | 内容内边距容器、文案组与侧栏摘要位 |
| `mk-hero__title` / `__text` / `__actions` | 文案组内 | 标题、说明与操作按钮组 |
| `mk-hero__card` / `__card-head` | 侧栏内 | 摘要卡片与其头部行 |
