---
title: "Chip 标签"
category: components
order: 24
source: "#docs/chip"
---
# Chip 标签

标签表示一个可交互的小对象：筛选条件、已选条目或输入后的分词结果。可选中与可删除是两种行为，分别用 `aria-pressed` 与删除按钮表达；只显示状态时用 Badge。

## 使用方法

引入 `mkui.css` 和 `mkui.js`，为行内元素添加 `mk-chip` 类；需要点击关闭时，在标签内放置带 `data-mk-dismiss` 的按钮。

<!--mk-demo title="Chip" id="chip-usage"-->
<!--mk-stage-->
<span class="mk-chip">Chip</span>
<!--/mk-stage-->
```
<span class="mk-chip">Chip</span>
```

## 示例

### 可选中

添加 `mk-chip--active` 类可以使标签处于选中状态，选中态使用主色底与白色文字。

<!--mk-demo title="常规标签与当前选中项" id="chip-active"-->
<!--mk-stage-->
<div class="mk-row mk-gap-2 mk-wrap">
  <span class="mk-chip">全部</span>
  <span class="mk-chip mk-chip--active">已选</span>
  <span class="mk-chip">待办</span>
</div>
<!--/mk-stage-->
```
<span class="mk-chip">全部</span>
<span class="mk-chip mk-chip--active">已选</span>
```

### 图标

在标签内放置 `mk-ico` 元素，可以在标签左侧添加图标。

<!--mk-demo title="Icon" id="chip-icon"-->
<!--mk-stage-->
<div class="mk-row mk-gap-2 mk-wrap">
  <span class="mk-chip"><span class="mk-ico mk-ico--star" aria-hidden="true"></span>收藏</span>
  <span class="mk-chip"><span class="mk-ico mk-ico--search" aria-hidden="true"></span>搜索</span>
</div>
<!--/mk-stage-->
```
<span class="mk-chip">
  <span class="mk-ico mk-ico--star" aria-hidden="true"></span>收藏
</span>
```

### 链接

把 `<span>` 换成 `<a>` 并添加 `href`，可以使标签变为链接，此时还可以使用这些和链接相关的属性：`download`、`target`、`rel`。

<!--mk-demo title="Link" id="chip-link"-->
<!--mk-stage-->
<a class="mk-chip" href="#docs/chip">站内链接</a>
<a class="mk-chip" href="#docs/chip" target="_blank" rel="noopener">新窗口打开</a>
<!--/mk-stage-->
```
<a class="mk-chip" href="#docs/chip">站内链接</a>
```

### 可删除

在标签右侧放置一个带 `data-mk-dismiss` 的关闭按钮后，标签会显示删除入口。点击该按钮会先添加 `is-closing` 类，再移除标签。

<!--mk-demo title="尾部关闭按钮" id="chip-deletable"-->
<!--mk-stage-->
<div class="mk-row mk-gap-2 mk-wrap">
  <span class="mk-chip">文档<button type="button" class="mk-chip__close" data-mk-dismiss aria-label="关闭"><span class="mk-ico mk-ico--close" aria-hidden="true"></span></button></span>
  <span class="mk-chip">脚本<button type="button" class="mk-chip__close" data-mk-dismiss aria-label="关闭"><span class="mk-ico mk-ico--close" aria-hidden="true"></span></button></span>
</div>
<!--/mk-stage-->
```
<span class="mk-chip">待办
  <button class="mk-chip__close" data-mk-dismiss aria-label="关闭">…</button>
</span>
```

## API

### 属性

<!--mk-table aria="Chip 标签 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-chip` | 元素类 | — | 筛选标签容器 |
| `mk-chip--active` | 状态修饰类 | — | 主色底与白色文字的当前项 |
| `is-closing` | 状态类 | — | 关闭动画期间的过渡状态 |
| `data-mk-dismiss` | 声明式属性 | — | 关闭按钮挂载后，点击先加 `is-closing` 再移除标签 |
| `href` / `target` / `rel` / `download` | 链接属性 | — | 以 `<a>` 渲染时标签复用同一套表面与状态 |

### 事件

<!--mk-table aria="Chip 标签 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| `mk:dismiss` | 标签进入关闭动画时触发，detail 为 `{ element }`，即被关闭的目标元素；180ms 后移除节点 |

### 子元素

<!--mk-table aria="Chip 标签 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| 默认 | 标签标题文本 |
| `mk-ico` | 标签左侧的图标 |
| `mk-chip__close` | 标签右侧的关闭占位按钮，内部放置关闭图标 |
