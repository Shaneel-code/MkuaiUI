---
title: "ButtonIcon 图标按钮"
category: components
order: 19
source: "#docs/button-icon"
---
# ButtonIcon 图标按钮

图标按钮适合放在顶栏、工具栏或列表行尾等空间有限的位置，用来触发明确的操作。按钮可以只显示图标，也可以搭配简短文字；纯图标按钮必须提供 `aria-label`，可切换状态时用 `aria-pressed` 表示是否选中。

## 使用方法

在 `mk-btn` 上添加 `mk-btn--icon`，并放入 `mk-ico` 图标元素。纯图标按钮需要通过 `aria-label` 提供可读名称。

<!--mk-demo title="ButtonIcon" id="button-icon-usage"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary mk-btn--icon" type="button" aria-label="搜索">
  <span class="mk-ico mk-ico--search" aria-hidden="true"></span>
</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--primary mk-btn--icon" type="button" aria-label="搜索">
  <span class="mk-ico mk-ico--search" aria-hidden="true"></span>
</button>
```

## 示例

### 图标

使用 `mk-ico--<name>` 指定图标名称，也可以在 `mk-btn--ico-<name>` 中直接挂载同名字体图标。

<!--mk-demo title="Icon" id="button-icon-icon"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--icon" type="button" aria-label="搜索">
  <span class="mk-ico mk-ico--search" aria-hidden="true"></span>
</button>
<button class="mk-btn mk-btn--secondary mk-btn--icon mk-btn--ico-refresh" type="button" aria-label="刷新"></button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--secondary mk-btn--icon" type="button" aria-label="搜索">
  <span class="mk-ico mk-ico--search" aria-hidden="true"></span>
</button>
```

### 外观

使用形态修饰类设置图标按钮的形状。可选值包括 `mk-btn--primary`、`mk-btn--secondary`、`mk-btn--outline` 和 `mk-btn--ghost`。

<!--mk-demo title="主色、凸起、描边、轻量" id="button-icon-shape"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary mk-btn--icon mk-btn--ico-plus" type="button" aria-label="新建"></button>
<button class="mk-btn mk-btn--secondary mk-btn--icon mk-btn--ico-pencil" type="button" aria-label="编辑"></button>
<button class="mk-btn mk-btn--outline mk-btn--icon mk-btn--ico-download" type="button" aria-label="下载"></button>
<button class="mk-btn mk-btn--ghost mk-btn--icon mk-btn--ico-delete" type="button" aria-label="删除"></button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--primary mk-btn--icon mk-btn--ico-plus" type="button" aria-label="新建"></button>
<button class="mk-btn mk-btn--outline mk-btn--icon mk-btn--ico-download" type="button" aria-label="下载"></button>
```

### 尺寸

添加 `mk-btn--sm` 或 `mk-btn--lg` 设置尺寸档位，高度与宽度保持相等：小号收为 32px 见方，大号放大到 48px 见方。

<!--mk-demo title="小号与默认" id="button-icon-size"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--icon mk-btn--sm" type="button" aria-label="搜索">
  <span class="mk-ico mk-ico--search" aria-hidden="true"></span>
</button>
<button class="mk-btn mk-btn--primary mk-btn--icon" type="button" aria-label="刷新">
  <span class="mk-ico mk-ico--refresh" aria-hidden="true"></span>
</button>
<button class="mk-btn mk-btn--outline mk-btn--icon mk-btn--lg" type="button" aria-label="设置">
  <span class="mk-ico mk-ico--gear" aria-hidden="true"></span>
</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--outline mk-btn--icon mk-btn--lg" type="button" aria-label="设置">
  <span class="mk-ico mk-ico--gear" aria-hidden="true"></span>
</button>
```

### 可选中

叠加 `mk-btn--selectable` 后，图标按钮可切换选中状态。点击时，脚本会切换 `aria-pressed`；如果页面未声明该属性，则先补为 `false`。选中态显示为内凹的品牌绿表面。需要同组按钮互斥时，可在业务回调中取消其他按钮的选中状态。

<!--mk-demo title="点击切换选中态" id="button-icon-selectable"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--icon mk-btn--selectable" type="button" aria-label="收藏" aria-pressed="false">
  <span class="mk-ico mk-ico--star" aria-hidden="true"></span>
</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--secondary mk-btn--icon mk-btn--selectable" type="button" aria-label="收藏" aria-pressed="false">
  <span class="mk-ico mk-ico--star" aria-hidden="true"></span>
</button>
```

### 链接

把 `<button>` 换成 `<a>` 并添加 `href`，可使图标按钮变为链接，此时还可使用这些和链接相关的属性：`download`、`target`、`rel`。

<!--mk-demo title="Link" id="button-icon-link"-->
<!--mk-stage-->
<a class="mk-btn mk-btn--secondary mk-btn--icon" href="#docs/button-icon" aria-label="站内链接">
  <span class="mk-ico mk-ico--arrow-right" aria-hidden="true"></span>
</a>
<a class="mk-btn mk-btn--outline mk-btn--icon" href="#docs/button-icon" target="_blank" rel="noopener" aria-label="新窗口打开">
  <span class="mk-ico mk-ico--external-link" aria-hidden="true"></span>
</a>
<!--/mk-stage-->
```
<a class="mk-btn mk-btn--secondary mk-btn--icon" href="#docs/button-icon" aria-label="站内链接">
  <span class="mk-ico mk-ico--arrow-right" aria-hidden="true"></span>
</a>
```

### 禁用及 loading 状态

添加 `disabled` 属性可禁用图标按钮；添加 `is-loading` 类可为图标按钮添加加载中状态。

<!--mk-demo title="Disabled、Loading 与 Loading &amp; Disabled" id="button-icon-disabled"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--icon" type="button" aria-label="禁用" disabled>
  <span class="mk-ico mk-ico--search" aria-hidden="true"></span>
</button>
<button class="mk-btn mk-btn--secondary mk-btn--icon is-loading" type="button" aria-label="加载中"></button>
<button class="mk-btn mk-btn--outline mk-btn--icon is-loading" type="button" aria-label="加载中" disabled></button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--secondary mk-btn--icon" type="button" aria-label="禁用" disabled>
  <span class="mk-ico mk-ico--search" aria-hidden="true"></span>
</button>
<button class="mk-btn mk-btn--secondary mk-btn--icon is-loading" type="button" aria-label="加载中"></button>
```

### 文字与图标的位置

按钮同时包含文字和图标时，可使用 `mk-btn--ico-end` 将图标放到文字右侧。只显示图标时，不需要这个修饰类。

<!--mk-demo title="图标置于文字之后" id="button-icon-end"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--square mk-btn--ico-arrow-right mk-btn--ico-end" type="button">下一步</button>
<button class="mk-btn mk-btn--outline mk-btn--square mk-btn--ico-caret-down mk-btn--ico-end" type="button">展开</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--secondary mk-btn--square mk-btn--ico-arrow-right mk-btn--ico-end" type="button">下一步</button>
```

## API

### 属性

<!--mk-table aria="ButtonIcon 图标按钮 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-btn--icon` | 形态修饰类 | — | 正方形纯图标按钮，隐藏文字，宽高相等 |
| `mk-btn--primary` / `--secondary` / `--outline` / `--ghost` | 形态修饰类 | `--secondary` | 图标按钮的形状 |
| `mk-btn--ico-<name>` | 图标修饰类 | — | 按类名挂载同名字体图标，等价于内联 `mk-ico` |
| `mk-btn--ico-end` | 图标修饰类 | 前置 | 配合 `--ico-<name>` 把图标放到文字之后 |
| `mk-btn--selectable` | 行为修饰类 | — | 点击在 `aria-pressed` 的 true / false 间切换，选中态为内凹品牌绿表面 |
| `mk-btn--sm` / `--lg` | 尺寸修饰类 | 44px 见方 | 小号 32px 见方 / 大号 48px 见方 |
| `is-loading` | 状态类 | — | 加载态，单点轨道居中并锁定宽度 |
| `disabled` | 原生属性 | false | 禁用图标按钮 |
| `aria-pressed` | `true` / `false` | `false` | 可选中图标按钮的选中状态，由脚本写入，选中态样式据此生效 |
| `aria-label` | 文本 | — | 纯图标形态不含文字，可读名称由 aria-label 提供 |
| `aria-hidden` | `true` | — | 图标节点对读屏隐藏，名称交由按钮承担 |
| `href` / `target` / `rel` / `download` | 链接属性 | — | 以 `<a>` 渲染时复用同一套表面与状态 |

### 方法

<!--mk-table aria="ButtonIcon 图标按钮 · API 属性表 2"-->
| 名称 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.btnLoading(el, state)` | 元素 / 布尔 | 无 | 切换图标按钮的加载态，写入或移除 `is-loading` |
| `MKUI.btnPressed(el, state)` | 元素 / 布尔 | 无 | 写入 `aria-pressed`，传 false 取消选中，用于外部状态接管 |

### 事件

<!--mk-table aria="ButtonIcon 图标按钮 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| `click` | 点击时透传原生事件；可选中图标按钮同时切换 `aria-pressed` |
| `focus` | 获得焦点时触发 |
| `blur` | 失去焦点时触发 |

### 子元素

<!--mk-table aria="ButtonIcon 图标按钮 · API 属性表 4"-->
| 名称 | 说明 |
| --- | --- |
| `mk-ico` | 图标按钮的图标，居中显示的唯一内容 |
| 文本节点 | `mk-btn--square` 形态下的单字标签 |
