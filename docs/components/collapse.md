---
title: "Accordion 折叠面板"
category: components
order: 25
source: "#docs/content-accordion"
---
# Accordion 折叠面板

折叠面板把长内容按标题分组，一次展开一组或同时展开多组，适合 FAQ、设置分组与目录。条目可默认展开，也可再嵌一层子分组；英文名统一为 Accordion，样式类沿用 `mk-accordion`。

## 使用方法

为容器添加 `mk-accordion`，每组使用 `mk-accordion__item`，展开状态写在 `aria-expanded`；组级属性控制单开或多开。

<!--mk-demo title="多开模式" id="accordion"-->
<!--mk-stage column-->
<div class="mk-accordion">
  <div class="mk-accordion__item">
    <button class="mk-accordion__trigger" type="button" aria-expanded="true" aria-controls="doc-acc-1">
      <span>样式表分节顺序</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-accordion__panel" id="doc-acc-1">
      字体、令牌、重置与排版、图标、布局、操作、表单、表面、导航、浮层、内容、页面框架与响应式。
    </div>
  </div>
  <div class="mk-accordion__item">
    <button class="mk-accordion__trigger" type="button" aria-expanded="false" aria-controls="doc-acc-2">
      <span>如何覆盖组件外观</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-accordion__panel" id="doc-acc-2" hidden>
      重定义对应的自定义属性即可整体调整，避免逐条覆盖声明。
    </div>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-accordion">
  <div class="mk-accordion__item">
    <button class="mk-accordion__trigger" aria-expanded="true">标题</button>
    <div class="mk-accordion__panel">内容</div>
  </div>
</div>
```

## 示例

### 单开模式

在容器上添加 `data-mk-single`，同一时刻只展开一项；展开第二项时第一项自动收起。

<!--mk-demo title="同时只展开一项" id="accordion-single"-->
<!--mk-stage column-->
<div class="mk-accordion" data-mk-single>
  <div class="mk-accordion__item">
    <button class="mk-accordion__trigger" type="button" aria-expanded="true" aria-controls="doc-acc-single-1">
      <span>令牌与色阶</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-accordion__panel" id="doc-acc-single-1">
      品牌绿、中性灰与语义色由令牌定义。
    </div>
  </div>
  <div class="mk-accordion__item">
    <button class="mk-accordion__trigger" type="button" aria-expanded="false" aria-controls="doc-acc-single-2">
      <span>排版阶梯</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-accordion__panel" id="doc-acc-single-2" hidden>
      标题、正文和辅助信息使用统一的字号层级，便于快速浏览。
    </div>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-accordion" data-mk-single>
  <div class="mk-accordion__item">…</div>
</div>
```

### 默认打开

在 `mk-accordion__item` 上写 `data-mk-open`，脚本初始化时展开该条目并同步 `aria-expanded` 与面板可见性；单开模式下只有第一个标记条目生效。也可直接写 `aria-expanded="true"` 并省略面板的 `hidden`。

<!--mk-demo title="首项默认展开" id="accordion-default"-->
<!--mk-stage column-->
<div class="mk-accordion">
  <div class="mk-accordion__item" data-mk-open>
    <button class="mk-accordion__trigger" type="button" aria-expanded="false" aria-controls="doc-acc-default-1">
      <span>令牌与色阶</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-accordion__panel" id="doc-acc-default-1" hidden>
      品牌绿、中性灰与语义色由令牌定义，组件引用变量，不内联色值。
    </div>
  </div>
  <div class="mk-accordion__item">
    <button class="mk-accordion__trigger" type="button" aria-expanded="false" aria-controls="doc-acc-default-2">
      <span>排版阶梯</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-accordion__panel" id="doc-acc-default-2" hidden>
      标题、正文和辅助信息使用统一的字号层级，便于快速浏览。
    </div>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-accordion__item" data-mk-open>
  <button class="mk-accordion__trigger" aria-expanded="false" aria-controls="doc-acc-default-1">…</button>
  <div class="mk-accordion__panel" id="doc-acc-default-1" hidden>…</div>
</div>
```

### 嵌套

把下一级 `mk-accordion` 放进面板即可嵌套。每个分组只管理自身直属条目：内层展开不会收起外层，外层切换也不会误收起内层。

<!--mk-demo title="外层与内层独立展开" id="accordion-nested"-->
<!--mk-stage column-->
<div class="mk-accordion">
  <div class="mk-accordion__item">
    <button class="mk-accordion__trigger" type="button" aria-expanded="true" aria-controls="doc-acc-nest-1">
      <span>组件分组</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-accordion__panel" id="doc-acc-nest-1">
      按操作、表单与表面三域组织组件；内层分组可单独折叠。
      <div class="mk-accordion">
        <div class="mk-accordion__item">
          <button class="mk-accordion__trigger" type="button" aria-expanded="true" aria-controls="doc-acc-nest-1a">
            <span>操作</span>
            <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
          </button>
          <div class="mk-accordion__panel" id="doc-acc-nest-1a">
            按钮、图标按钮、开关与分段控件。
          </div>
        </div>
        <div class="mk-accordion__item">
          <button class="mk-accordion__trigger" type="button" aria-expanded="false" aria-controls="doc-acc-nest-1b">
            <span>表单</span>
            <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
          </button>
          <div class="mk-accordion__panel" id="doc-acc-nest-1b" hidden>
            输入框、选择控件与校验提示。
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="mk-accordion__item">
    <button class="mk-accordion__trigger" type="button" aria-expanded="false" aria-controls="doc-acc-nest-2">
      <span>浮层</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-accordion__panel" id="doc-acc-nest-2" hidden>
      对话框、抽屉导航栏、提示与搜索面板。
    </div>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-accordion__panel">
  <div class="mk-accordion">
    <div class="mk-accordion__item">…</div>
  </div>
</div>
```

## API

<!--mk-table aria="内容 · Accordion 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-accordion` | 元素类 | — | 折叠面板容器，默认多开 |
| `data-mk-single` | 声明式属性 | 多开 | 单开模式，同时只展开一项 |
| `data-mk-open` | 声明式属性 | — | 标在条目上，初始化时展开该项并同步 `aria-expanded`；单开模式下仅第一个生效 |

<!--mk-table aria="内容 · Accordion 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-accordion__item` | 条目 | 折叠项容器 |
| `mk-accordion__trigger` | 头部 | 标题按钮，aria-expanded 同步展开态 |
| `mk-accordion__panel` | 主体 | 内容面板，可继续嵌套下一级 `mk-accordion` |

<!--mk-table aria="内容 · Accordion 接口 属性表 3"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:accordion` | 折叠项展开或收起 | open |
