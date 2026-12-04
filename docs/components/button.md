---
title: "Button 按钮"
category: components
order: 18
source: "#docs/button"
---
# Button 按钮

按钮用于触发表单提交、确认、删除或进入下一步等操作。可以组合使用不同的外观、尺寸、图标以及禁用和加载状态。只显示图标的按钮请使用 ButtonIcon。

## 使用方法

引入 `mkui.css` 和 `mkui.js`，为原生 `<button>` 添加 `mk-btn` 类即可。需要加载态切换时，用脚本提供的 `MKUI.btnLoading` 写入状态。

<!--mk-demo title="Button" id="button-usage"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary" type="button">Button</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--primary" type="button">Button</button>
```

## 示例

### 样式

使用样式修饰类设置按钮的主次层级。可选值包括 `mk-btn--primary`、`mk-btn--secondary`、`mk-btn--outline`、`mk-btn--ghost` 和 `mk-btn--link`。

<!--mk-demo title="主色、凸起、描边、轻量、文字" id="button-shape"-->
<!--mk-stage column-->
<div class="mk-row mk-gap-2 mk-wrap">
  <button class="mk-btn mk-btn--primary" type="button">主色</button>
  <button class="mk-btn mk-btn--secondary" type="button">凸起</button>
  <button class="mk-btn mk-btn--outline" type="button">描边</button>
  <button class="mk-btn mk-btn--ghost" type="button">轻量</button>
  <button class="mk-btn mk-btn--link" type="button">文字</button>
</div>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--primary" type="button">主色</button>
<button class="mk-btn mk-btn--secondary" type="button">凸起</button>
<button class="mk-btn mk-btn--outline" type="button">描边</button>
<button class="mk-btn mk-btn--ghost" type="button">轻量</button>
<button class="mk-btn mk-btn--link" type="button">文字</button>
```

### 全宽

添加 `mk-btn--block` 可以使按钮显示为块状元素，即占据全部宽度。

<!--mk-demo title="占满一行" id="button-block"-->
<!--mk-stage column-->
<button class="mk-btn mk-btn--primary mk-btn--block" type="button">Button</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--primary mk-btn--block" type="button">Button</button>
```

### 图标

在 `mk-btn--ico-<name>` 中指定图标名，可以在按钮左侧添加图标；叠加 `mk-btn--ico-end` 可以将图标放到右侧。也可以内联 `mk-ico` 元素。

<!--mk-demo title="Icon" id="button-icon-inline"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary mk-btn--ico-search" type="button">搜索</button>
<button class="mk-btn mk-btn--secondary mk-btn--ico-arrow-right mk-btn--ico-end" type="button">下一步</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--primary mk-btn--ico-search" type="button">搜索</button>
<button class="mk-btn mk-btn--secondary mk-btn--ico-arrow-right mk-btn--ico-end" type="button">下一步</button>
```

### 链接

把 `<button>` 换成 `<a>` 并设置 `href`，即可使按钮变为链接，此时还可以使用这些和链接相关的属性：`download`、`target`、`rel`。

<!--mk-demo title="Link" id="button-href"-->
<!--mk-stage-->
<a class="mk-btn mk-btn--secondary" href="#docs/button">Link</a>
<a class="mk-btn mk-btn--outline" href="#docs/button" target="_blank" rel="noopener">新窗口打开</a>
<!--/mk-stage-->
```
<a class="mk-btn mk-btn--secondary" href="#docs/button">Link</a>
```

### 禁用及 loading 状态

添加 `disabled` 属性可以禁用按钮；添加 `is-loading` 类可以为按钮添加加载中状态。需要保留键盘可达性但阻断动作时改用 `aria-disabled="true"`。

<!--mk-demo title="Disabled、Loading 与 Loading &amp; Disabled" id="button-disabled"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary" type="button" disabled>Disabled</button>
<button class="mk-btn mk-btn--secondary is-loading" type="button">Loading</button>
<button class="mk-btn mk-btn--outline is-loading" type="button" disabled>Loading &amp; Disabled</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--primary" type="button" disabled>Disabled</button>
<button class="mk-btn mk-btn--secondary is-loading" type="button">Loading</button>
```

### 语义色

使用 `mk-btn--danger`、`mk-btn--caution` 或 `mk-btn--info` 分别表示危险、需要注意和信息类操作。这些修饰类只改变按钮颜色，不改变按钮尺寸和形状。

<!--mk-demo title="危险、注意与信息" id="button-semantic"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--danger" type="button">删除文件</button>
<button class="mk-btn mk-btn--caution" type="button">覆盖文件</button>
<button class="mk-btn mk-btn--info" type="button">查看说明</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--danger" type="button">删除文件</button>
<button class="mk-btn mk-btn--caution" type="button">覆盖文件</button>
<button class="mk-btn mk-btn--info" type="button">查看说明</button>
```

### 尺寸

添加 `mk-btn--xs`、`mk-btn--sm` 或 `mk-btn--lg` 切换高度档位；不带尺寸类时为 44px 标准高度，内边距与图标随之等比收放。

<!--mk-demo title="四档高度" id="button-size"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary mk-btn--xs" type="button">超小</button>
<button class="mk-btn mk-btn--primary mk-btn--sm" type="button">小号</button>
<button class="mk-btn mk-btn--primary" type="button">默认</button>
<button class="mk-btn mk-btn--primary mk-btn--lg" type="button">大号</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--primary mk-btn--lg" type="button">大号</button>
```

### 按钮组

把多个按钮放进 `mk-btn-group` 容器，并叠加 `mk-btn-group--joined` 合并相邻边框，用于分段动作与视图切换。

<!--mk-demo title="合并边框" id="button-group"-->
<!--mk-stage-->
<div class="mk-btn-group mk-btn-group--joined">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button">列表</button>
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button">网格</button>
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button">详情</button>
</div>
<!--/mk-stage-->
```
<div class="mk-btn-group mk-btn-group--joined">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button">列表</button>
</div>
```

## API

### 属性

<!--mk-table aria="Button 按钮 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-btn` | 元素类 | — | 基础按钮，不写形态修饰类时等同于 `mk-btn--secondary` |
| `mk-btn--primary` | 形态修饰类 | — | 品牌绿凸起表面，用于重要流程的最终操作，如保存、确认 |
| `mk-btn--secondary` | 形态修饰类 | 默认 | 中性凸起表面，用于取消、返回等次要操作 |
| `mk-btn--outline` | 形态修饰类 | — | 描边凸起，同一组动作里降一级 |
| `mk-btn--ghost` | 形态修饰类 | — | 弱描边轻量表面，用于工具栏与行内小动作 |
| `mk-btn--link` | 形态修饰类 | — | 无表面文字态，最低优先级 |
| `mk-btn--danger` / `--caution` / `--info` | 语义修饰类 | — | 破坏性、需谨慎与信息提示语义表面 |
| `mk-btn--xs` / `--sm` / `--lg` | 尺寸修饰类 | 44px 标准高 | 紧凑、小号与大号高度档位 |
| `mk-btn--block` | 布局修饰类 | — | 块级元素，占据父容器全部宽度 |
| `mk-btn--ico-<name>` | 图标修饰类 | — | 按类名挂载同名字体图标 |
| `mk-btn--ico-end` | 图标修饰类 | 前置 | 配合 `--ico-<name>` 把图标放到文字之后 |
| `is-loading` | 状态类 | — | 加载态，单点轨道居中并锁定宽度 |
| `disabled` | 原生属性 | false | 禁用按钮，移除唇线与浮雕并降低对比度 |
| `aria-disabled` | `true` | — | 视觉禁用但保留可聚焦，动作由脚本拦截 |
| `type` | `submit` / `reset` / `button` | `button` | 原生按钮类型，表单内提交须显式声明 |
| `href` / `target` / `rel` / `download` | 链接属性 | — | 以 `<a>` 渲染时复用同一套表面与状态 |

### 方法

<!--mk-table aria="Button 按钮 · API 属性表 2"-->
| 名称 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.btnLoading(el, state)` | 元素 / 布尔 | 无 | 切换按钮加载态，写入或移除 `is-loading` |

### 事件

<!--mk-table aria="Button 按钮 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| `focus` | 获得焦点时触发，直接透传原生事件 |
| `blur` | 失去焦点时触发，直接透传原生事件 |

### 子元素

<!--mk-table aria="Button 按钮 · API 属性表 4"-->
| 名称 | 说明 |
| --- | --- |
| 默认 | 按钮的文本 |
| `mk-ico` | 按钮左侧的图标，随尺寸档位等比缩放 |
| `mk-ico` + `mk-btn--ico-end` | 按钮右侧的图标 |

### CSS 自定义属性

<!--mk-table aria="Button 按钮 · API 属性表 5"-->
| 名称 | 默认值 | 说明 |
| --- | --- | --- |
| `--mk-btn-spin` | 按表面预设 | 加载指示颜色，随形态自动取对比色 |
