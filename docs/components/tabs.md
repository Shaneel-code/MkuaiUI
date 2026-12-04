---
title: "Tabs 标签页"
category: components
order: 69
source: "#docs/tabs"
---
# Tabs 标签页

标签页在同一区域切换几组同级内容，一次只显示一个面板。方向键可在标签间移动，默认选中第一个或标记 `is-active` 的标签；切换只改可见性，已填内容不会丢失。

## 使用方法

引入 `mkui.css` 和 `mkui.js`，用 `mk-tabs` 包裹标签组与面板；每个标签用 `data-mk-tab="#面板id"` 绑定目标面板。

<!--mk-demo title="Tabs" id="tabs-usage"-->
<!--mk-stage column-->
<div class="mk-tabs">
  <div class="mk-tabs__list" role="tablist" aria-label="示例标签">
    <button class="mk-tabs__tab" type="button" role="tab" id="tab-a" aria-selected="true" aria-controls="panel-a" data-mk-tab="#panel-a">Tab 1</button>
    <button class="mk-tabs__tab" type="button" role="tab" id="tab-b" aria-selected="false" aria-controls="panel-b" tabindex="-1" data-mk-tab="#panel-b">Tab 2</button>
  </div>
  <div class="mk-tabs__panel" id="panel-a" role="tabpanel" aria-labelledby="tab-a">
    <p class="mk-mb-0">第一个面板。</p>
  </div>
  <div class="mk-tabs__panel" id="panel-b" role="tabpanel" aria-labelledby="tab-b" hidden>
    <p class="mk-mb-0">第二个面板。</p>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-tabs">
  <div class="mk-tabs__list" role="tablist">
    <button class="mk-tabs__tab" role="tab" aria-selected="true" aria-controls="panel-1" data-mk-tab="#panel-1">Tab 1</button>
  </div>
  <div class="mk-tabs__panel" id="panel-1" role="tabpanel">…</div>
</div>
```

### 键盘与默认选中

- 左右方向键在同组标签间移动，`Home` / `End` 跳到首尾。
- 默认选中第一个标签；需要指定时给对应按钮加 `is-active` 并同步 `aria-selected`。
- 切换只改变面板可见性，已填写的表单内容保留，不会重建。
- 标签数量超过一行时横向滚动，不做换行。

## 示例

### 图标

在标签文本前放置 `mk-ico` 元素，即可为标签添加图标。

<!--mk-demo title="带图标的标签" id="tabs-icon"-->
<!--mk-stage column-->
<div class="mk-tabs">
  <div class="mk-tabs__list" role="tablist" aria-label="图标标签">
    <button class="mk-tabs__tab" type="button" role="tab" id="tab-icon-a" aria-selected="true" aria-controls="panel-icon-a" data-mk-tab="#panel-icon-a"><span class="mk-ico mk-ico--star" aria-hidden="true"></span>Star</button>
    <button class="mk-tabs__tab" type="button" role="tab" id="tab-icon-b" aria-selected="false" aria-controls="panel-icon-b" tabindex="-1" data-mk-tab="#panel-icon-b"><span class="mk-ico mk-ico--gear" aria-hidden="true"></span>Gear</button>
  </div>
  <div class="mk-tabs__panel" id="panel-icon-a" role="tabpanel" aria-labelledby="tab-icon-a"><p class="mk-mb-0">Star 面板。</p></div>
  <div class="mk-tabs__panel" id="panel-icon-b" role="tabpanel" aria-labelledby="tab-icon-b" hidden><p class="mk-mb-0">Gear 面板。</p></div>
</div>
<!--/mk-stage-->
```
<button class="mk-tabs__tab" role="tab">
  <span class="mk-ico mk-ico--star"></span>Star
</button>
```

### 徽标

标签内可以放置 `mk-badge`，用于标注条数或新内容提醒。

<!--mk-demo title="带徽标的标签" id="tabs-badge"-->
<!--mk-stage column-->
<div class="mk-tabs">
  <div class="mk-tabs__list" role="tablist" aria-label="徽标标签">
    <button class="mk-tabs__tab" type="button" role="tab" id="tab-badge-a" aria-selected="true" aria-controls="panel-badge-a" data-mk-tab="#panel-badge-a">全部 <span class="mk-badge">12</span></button>
    <button class="mk-tabs__tab" type="button" role="tab" id="tab-badge-b" aria-selected="false" aria-controls="panel-badge-b" tabindex="-1" data-mk-tab="#panel-badge-b">未读 <span class="mk-badge mk-badge--danger">3</span></button>
  </div>
  <div class="mk-tabs__panel" id="panel-badge-a" role="tabpanel" aria-labelledby="tab-badge-a"><p class="mk-mb-0">全部内容。</p></div>
  <div class="mk-tabs__panel" id="panel-badge-b" role="tabpanel" aria-labelledby="tab-badge-b" hidden><p class="mk-mb-0">未读内容。</p></div>
</div>
<!--/mk-stage-->
```
<button class="mk-tabs__tab" role="tab">未读 <span class="mk-badge mk-badge--danger">3</span></button>
```

### 自定义内容

面板内可以放置任意元素，切换时只切换面板的 `hidden` 状态，面板内容保持原位，不重建 DOM。

<!--mk-demo title="面板内的自定义内容" id="tabs-custom"-->
<!--mk-stage column-->
<div class="mk-tabs">
  <div class="mk-tabs__list" role="tablist" aria-label="自定义面板">
    <button class="mk-tabs__tab" type="button" role="tab" id="tab-custom-a" aria-selected="true" aria-controls="panel-custom-a" data-mk-tab="#panel-custom-a">概览</button>
    <button class="mk-tabs__tab" type="button" role="tab" id="tab-custom-b" aria-selected="false" aria-controls="panel-custom-b" tabindex="-1" data-mk-tab="#panel-custom-b">设置</button>
  </div>
  <div class="mk-tabs__panel" id="panel-custom-a" role="tabpanel" aria-labelledby="tab-custom-a">
    <div class="mk-row mk-gap-3 mk-wrap">
      <span class="mk-badge mk-badge--success">运行中</span>
      <span class="mk-text-sm">在线 8 人 · 版本 1.0.0</span>
    </div>
  </div>
  <div class="mk-tabs__panel" id="panel-custom-b" role="tabpanel" aria-labelledby="tab-custom-b" hidden>
    <label class="mk-switch">
      <input type="checkbox" role="switch" checked>
      <span class="mk-switch__track" aria-hidden="true"></span>
      <span class="mk-switch__label">开启白名单</span>
    </label>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-tabs__panel" id="panel-custom-a" role="tabpanel">…</div>
```

## API

### 属性

<!--mk-table aria="Tabs 标签页 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-tabs` | 元素类 | — | 标签页面板容器，底部整条基线 |
| `mk-tabs__tab` | 元素类 | — | 标签按钮，选中项顶部色条 |
| `data-mk-tab="#panel"` | 声明式属性 | — | 标签按钮绑定目标面板 |
| `data-mk-tabs="#容器"` | 声明式属性 | — | 指定标签分组作用域，缺省时向上就近查找 `.mk-tabs` |
| `aria-selected` / `aria-controls` / `aria-labelledby` | ARIA 属性 | — | 选中态与标签-面板互相关联 |
| `hidden` | 原生属性 | — | 非当前面板的隐藏标记 |

### 事件

<!--mk-table aria="Tabs 标签页 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| `mk:tab` | 标签切换后在分组作用域派发，detail 为 `{ panel, index }`：`panel` 是目标面板选择器或 id，`index` 是当前标签在组内的序号 |

### 子元素

<!--mk-table aria="Tabs 标签页 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| `mk-tabs__list` | 标签按钮组，`role="tablist"` |
| `mk-tabs__tab` | 标签按钮，`role="tab"` |
| `mk-tabs__panel` | 内容面板，`role="tabpanel"`，非当前项挂 `hidden` |
