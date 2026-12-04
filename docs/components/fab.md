---
title: "Fab 浮动按钮"
category: components
order: 33
source: "#docs/runtime"
---
# Fab 浮动按钮

浮动按钮固定在视口的一角，用于突出页面上最常用的操作，例如回到顶部或新建内容。默认位于右下角，也可以通过修饰类改为静态定位。

## Fab 浮动按钮

浮动按钮用于突出最重要的操作，固定于视口右下角，56px 方形表面，内部放置单个图标。

## 使用方法

引入 `mkui.css`，为按钮添加 `mk-fab` 类，内联一个 `mk-ico` 并补 `aria-label`；`mk-fab` 默认固定定位在右下角。

<!--mk-demo title="Fab" id="fab-usage"-->
<!--mk-stage-->
<button class="mk-fab mk-fab--static" type="button" aria-label="新建">
  <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
</button>
<!--/mk-stage-->
```
<button class="mk-fab" type="button" aria-label="新建">
  <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
</button>
```

## 示例

### 图标

浮动按钮的内容是单个图标，使用 `mk-ico--<name>` 指定图标名。

<!--mk-demo title="图标" id="fab-icon"-->
<!--mk-stage-->
<button class="mk-fab mk-fab--static" type="button" aria-label="编辑">
  <span class="mk-ico mk-ico--pencil" aria-hidden="true"></span>
</button>
<button class="mk-fab mk-fab--static" type="button" aria-label="分享">
  <span class="mk-ico mk-ico--external-link" aria-hidden="true"></span>
</button>
<!--/mk-stage-->
```
<button class="mk-fab" aria-label="编辑">
  <span class="mk-ico mk-ico--pencil" aria-hidden="true"></span>
</button>
```

### 链接

把 `<button>` 换成 `<a>` 并添加 `href`，可以使浮动按钮变为链接，此时还可以使用这些和链接相关的属性：`download`、`target`、`rel`。

<!--mk-demo title="Link" id="fab-link"-->
<!--mk-stage-->
<a class="mk-fab mk-fab--static" href="#docs/runtime" aria-label="跳转">
  <span class="mk-ico mk-ico--arrow-right" aria-hidden="true"></span>
</a>
<!--/mk-stage-->
```
<a class="mk-fab" href="#docs/runtime" aria-label="跳转">
  <span class="mk-ico mk-ico--arrow-right" aria-hidden="true"></span>
</a>
```

### 返回顶部

回到顶部不单独提供组件。给 `mk-fab` 添加 `data-mk-scroll-top`，点击即平滑回到页首；可附带阈值（如 `480`），固定 Fab 在滚动超过该值后淡入、回到页首后淡出，留空则常驻。静态演示不参与阈值显隐。

<!--mk-demo title="ScrollTop" id="fab-scroll-top"-->
<!--mk-stage-->
<button class="mk-fab mk-fab--static" type="button" data-mk-scroll-top="480" aria-label="返回顶部">
  <span class="mk-ico mk-ico--caret-up" aria-hidden="true"></span>
</button>
<!--/mk-stage-->
```
<button class="mk-fab" type="button" data-mk-scroll-top="480" aria-label="返回顶部">
  <span class="mk-ico mk-ico--caret-up" aria-hidden="true"></span>
</button>
```

### 静态定位

叠加 `mk-fab--static` 可取消固定定位，让浮动按钮回到文档流，用于文档演示与嵌入式面板。

<!--mk-demo title="Static" id="fab-static"-->
<!--mk-stage-->
<button class="mk-fab mk-fab--static" type="button" aria-label="新建静态">
  <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
</button>
<!--/mk-stage-->
```
<button class="mk-fab mk-fab--static" type="button" aria-label="新建">…</button>
```

## 运行时容器

加载遮罩、消息条和通知的容器会在调用对应 API 时由脚本自动创建。页面通常不需要手动编写这些节点；相关方法见 JavaScript API。

<!--mk-demo title="加载遮罩与提示容器" id="fixed-host-demo"-->
<!--mk-stage column-->
<div class="mk-panel mk-panel--sunken">
  <p class="mk-mt-0">遮罩与提示由 MKUI.loading、MKUI.toast、MKUI.notify 创建，容器节点固定定位并设置高 z-index。</p>
</div>
<!--/mk-stage-->
```
<div class="mk-loading is-open" role="status">
  <span class="mk-spinner"></span>
  <span class="mk-loading__text">正在载入</span>
</div>

<div class="mk-toast-host"></div>
<div class="mk-notify-host"></div>
```

<!--mk-table aria="Fab 浮动按钮 · 宿主结构 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-loading` / `.is-open` / `mk-loading__text` | 元素类 / 状态类 | — | 全屏加载遮罩与说明文本，由 MKUI.loading 控制 |
| `mk-toast-host` / `mk-notify-host` | 元素类 | — | 提示与通知的容器节点，脚本按需创建；提示容器按位置各保留一个 |

<!--mk-table aria="Fab 浮动按钮 · 宿主结构 属性表 2"-->
| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.loading.show(text)` / `MKUI.loading.hide()` | text：说明文本 | — | 显示与关闭全屏加载遮罩 |

## API

### 属性

<!--mk-table aria="Fab 浮动按钮 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-fab` | 元素类 | — | 固定右下浮动按钮，56px 方形主色表面，悬停上浮、按压缩进 |
| `mk-fab--static` | 布局修饰类 | — | 取消固定定位，回到文档流 |
| `aria-label` | 文本 | — | 纯图标形态的可读名称由 aria-label 提供 |
| `href` / `target` / `rel` / `download` | 链接属性 | — | 以 `<a>` 渲染时复用同一套表面与状态 |
| `data-mk-scroll-top` | 可选数值 | 空值：常驻 | 点击平滑回到页首；传入阈值后，固定 Fab 超过该滚动距离才显示，回到页首后隐藏；减弱动态时瞬时跳转 |

### 子元素

<!--mk-table aria="Fab 浮动按钮 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| `mk-ico` | 浮动按钮内的单个图标，居中显示 |
