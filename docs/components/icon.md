---
title: "Icon 图标"
category: components
order: 39
source: "#docs/icons"
---
# Icon 图标

图标由本地图标字体渲染，颜色会随文字颜色变化，不依赖位图文件。组件只支持已提供的图标名称；只显示图标的按钮请使用 ButtonIcon。

## 图标名称与清单

图标以字体形式提供，类名写作 `mk-ico--<name>`，`<name>` 就是图标名称，例如 `mk-ico--search`。名称大小写敏感，写错时该字形不显示，也不会有占位方块。

下方的图标名称表列出了当前可用的图标。新增图标时，需要同时提供字体字形和对应的样式映射，仅添加 CSS 类名不会生成图标。


## 使用方法

引入 `mkui.css`，为行内元素添加 `mk-ico` 基类，并用 `mk-ico--<name>` 指定图标名；装饰性图标补 `aria-hidden="true"`。

<!--mk-demo title="Icon" id="icon-usage"-->
<!--mk-stage-->
<span class="mk-ico mk-ico--star" aria-hidden="true"></span>
<!--/mk-stage-->
```
<span class="mk-ico mk-ico--star" aria-hidden="true"></span>
```

## 示例

### 尺寸

图标默认 16px；叠加 `mk-ico--lg` 放大到 24px，随排版字号一起放大时仍保持方块对齐。

<!--mk-demo title="默认与放大" id="icon-size"-->
<!--mk-stage-->
<div class="mk-row mk-gap-3">
  <span class="mk-ico mk-ico--star" aria-hidden="true"></span>
  <span class="mk-ico mk-ico--lg mk-ico--star" aria-hidden="true"></span>
</div>
<!--/mk-stage-->
```
<span class="mk-ico mk-ico--lg mk-ico--star" aria-hidden="true"></span>
```

### 旋转

叠加 `mk-ico--spin` 可以让图标持续旋转，用于加载中的轻量指示；需要独立指示器时改用 `mk-spinner`。

<!--mk-demo title="旋转与指示器" id="icon-spin"-->
<!--mk-stage-->
<div class="mk-row mk-gap-3">
  <span class="mk-ico mk-ico--spin mk-ico--refresh" aria-hidden="true"></span>
  <span class="mk-ico mk-ico--spin mk-ico--dots" aria-hidden="true"></span>
  <span class="mk-spinner" aria-hidden="true"></span>
</div>
<!--/mk-stage-->
```
<span class="mk-ico mk-ico--spin mk-ico--refresh" aria-hidden="true"></span>
<span class="mk-spinner" aria-hidden="true"></span>
```

### 按钮内图标

按钮可以通过 `mk-btn--ico-<name>` 添加图标，无需单独编写图标元素；叠加 `mk-btn--ico-end` 可将图标移到文字右侧。当前支持的图标名称包括：`search`、`arrow-right`、`caret-down`、`plus`、`refresh`、`delete`、`download`、`pencil`；其余图标用 `mk-ico` 元素内联。

<!--mk-demo title="前缀与后缀" id="icon-button"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary mk-btn--ico-search" type="button">搜索</button>
<button class="mk-btn mk-btn--secondary mk-btn--ico-arrow-right mk-btn--ico-end" type="button">下一步</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--primary mk-btn--ico-search" type="button">搜索</button>
```

### 图标名

图标集为固定形状清单，修饰类名与图标名一一对应；未列出的名称不会渲染字形。

<!--mk-demo title="内置形状" id="icon-list"-->
<!--mk-stage grid-->
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span><span class="mk-hint">caret-down</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--caret-up" aria-hidden="true"></span><span class="mk-hint">caret-up</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--caret-left" aria-hidden="true"></span><span class="mk-hint">caret-left</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--caret-right" aria-hidden="true"></span><span class="mk-hint">caret-right</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--close" aria-hidden="true"></span><span class="mk-hint">close</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--check" aria-hidden="true"></span><span class="mk-hint">check</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--plus" aria-hidden="true"></span><span class="mk-hint">plus</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--minus" aria-hidden="true"></span><span class="mk-hint">minus</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--menu" aria-hidden="true"></span><span class="mk-hint">menu</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--search" aria-hidden="true"></span><span class="mk-hint">search</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--copy" aria-hidden="true"></span><span class="mk-hint">copy</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--star" aria-hidden="true"></span><span class="mk-hint">star</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--play" aria-hidden="true"></span><span class="mk-hint">play</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--dots" aria-hidden="true"></span><span class="mk-hint">dots</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--home" aria-hidden="true"></span><span class="mk-hint">home</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--gear" aria-hidden="true"></span><span class="mk-hint">gear</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--download" aria-hidden="true"></span><span class="mk-hint">download</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--upload" aria-hidden="true"></span><span class="mk-hint">upload</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--external-link" aria-hidden="true"></span><span class="mk-hint">external-link</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--pencil" aria-hidden="true"></span><span class="mk-hint">pencil</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--delete" aria-hidden="true"></span><span class="mk-hint">delete</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--alert" aria-hidden="true"></span><span class="mk-hint">alert</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--info" aria-hidden="true"></span><span class="mk-hint">info</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--arrow-up" aria-hidden="true"></span><span class="mk-hint">arrow-up</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--arrow-down" aria-hidden="true"></span><span class="mk-hint">arrow-down</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--arrow-left" aria-hidden="true"></span><span class="mk-hint">arrow-left</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--arrow-right" aria-hidden="true"></span><span class="mk-hint">arrow-right</span></div>
<div class="mk-stack mk-gap-2"><span class="mk-ico mk-ico--refresh" aria-hidden="true"></span><span class="mk-hint">refresh</span></div>
<!--/mk-stage-->
```
<span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
```

## API

### 属性

<!--mk-table aria="Icon 图标 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-ico` | 元素类 | — | 图标基类，16px 方块与 `currentColor` 着色 |
| `mk-ico--<name>` | 名称修饰类 | — | 按名称挂载字形，见页面图标名清单 |
| `mk-ico--lg` | 尺寸修饰类 | 16px | 放大到 24px |
| `mk-ico--spin` | 状态修饰类 | — | 持续旋转，用于加载指示 |
| `aria-hidden` | `true` | — | 装饰性图标对读屏隐藏 |

### 子元素

<!--mk-table aria="Icon 图标 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| 无 | 图标由字体字形渲染，元素内不放置文本 |
