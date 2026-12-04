---
title: "Card 卡片"
category: components
order: 20
source: "#docs/surface-card"
---
# Card 卡片

卡片用于组织相互独立的内容块，可包含图片或图标、分类标签、标题、正文和页脚。具体展示哪些内容由页面按需决定。

## 使用方法

引入 `mkui.css` 后，为容器添加 `mk-card` 类，再按需放入图片或图标、分类标签、标题、正文和页脚。

<!--mk-demo title="基础卡片" id="card-usage"-->
<!--mk-stage boxed-->
<div class="mk-card">
  <p class="mk-card__title">组件目录</p>
  <p class="mk-card__text">按类别查看组件用法和接口说明。</p>
</div>
<!--/mk-stage-->
```
<div class="mk-card">
  <p class="mk-card__title">Card</p>
  <p class="mk-card__text">卡片用于承载并列陈列的内容。</p>
</div>
```

## 示例

### 横向变体

添加 `mk-card--row` 可以让卡片横向排列，并将图片或图标区域放在左侧，适合并排展示内容。

<!--mk-demo title="行内陈列" id="card-row"-->
<!--mk-stage boxed-->
<div class="mk-card mk-card--row">
  <div class="mk-card__media mk-card__media--grey" aria-hidden="true"></div>
  <div class="mk-card__body">
    <h3 class="mk-card__title">下载资源</h3>
    <p class="mk-card__text">样式表、脚本与字体文件。</p>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-card mk-card--row">
  <div class="mk-card__media mk-card__media--grey">…</div>
  <div class="mk-card__body">…</div>
</div>
```

### 可点击

为整张卡片叠加 `mk-card--clickable`，只追加交互反馈动画：悬停时描边转品牌绿，按下时表面内凹，键盘焦点显示双线焦点环，不接管 click 事件。动作入口由 `<a href>`、`<button>` 或调用方脚本提供。

<!--mk-demo title="悬停、按压与焦点" id="card-clickable"-->
<!--mk-stage boxed-->
<a class="mk-card mk-card--clickable" href="#docs/surface-card">
  <p class="mk-card__title">组件目录</p>
  <p class="mk-card__text">按功能类别浏览组件及其示例。</p>
</a>
<!--/mk-stage-->
```
<a class="mk-card mk-card--clickable" href="#docs/surface-card">…</a>
```

### 禁用

在卡片上写入 `aria-disabled="true"` 只切换外观：描边、文字与媒体区一并降级，光标显示为不可用，悬停与按压不再产生反馈，不拦截事件。禁用时应移除 `href`，或由调用方在入口处跳过动作。

<!--mk-demo title="不可激活" id="card-disabled"-->
<!--mk-stage boxed-->
<a class="mk-card mk-card--clickable" role="link" tabindex="0" aria-disabled="true">
  <p class="mk-card__title">暂不可用</p>
  <p class="mk-card__text">此卡片仅用于展示禁用状态。</p>
</a>
<!--/mk-stage-->
```
<a class="mk-card mk-card--clickable" role="link" tabindex="0" aria-disabled="true">…</a>
```

### 链接

把 `<div>` 换成 `<a>` 并添加 `href`，可以使整张卡片变为链接，此时还可以使用这些和链接相关的属性：`download`、`target`、`rel`。

<!--mk-demo title="锚点跳转" id="card-link"-->
<!--mk-stage boxed-->
<a class="mk-card" href="#docs/surface-card">
  <p class="mk-card__title">卡片文档</p>
  <p class="mk-card__text">卡片结构与类名约定。</p>
</a>
<!--/mk-stage-->
```
<a class="mk-card" href="#docs/surface-card">…</a>
```

## API

### 属性

<!--mk-table aria="Card 卡片 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-card` | 元素类 | — | 纵向卡片容器，凸起表面与 2px 外框 |
| `mk-card--row` | 布局修饰类 | — | 横向排列，媒体区位于左侧 |
| `mk-card--clickable` | 交互修饰类 | — | 只追加指针、悬停描边、按压内凹与焦点环等交互样式，不监听事件 |
| `aria-disabled` | `true` | — | 禁用外观，取消悬停与按压反馈，不拦截事件 |
| `mk-card__media--green` / `--grey` | 媒体修饰类 | `--grey` | 媒体区底色，使用纯色与浮雕承担视觉重量 |
| `href` / `target` / `rel` / `download` | 链接属性 | — | 以 `<a>` 渲染时整张卡片可点击 |

### 子元素

<!--mk-table aria="Card 卡片 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| `mk-card__media` | 卡片顶部的媒体区，可用图标或纯色块 |
| `mk-card__head` | 顶部信息行，放置状态或操作 |
| `mk-card__body` | 横向布局的主体包裹，内部放标题与正文 |
| `mk-card__eyebrow` | 标题上方的分类标记 |
| `mk-card__title` | 卡片标题 |
| `mk-card__text` | 卡片正文 |
| `mk-card__foot` | 底部的页脚槽位，贴底对齐 |
