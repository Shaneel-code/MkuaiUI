---
title: "Layout 布局"
category: layout
order: 1
source: "#docs/layout"
---
# Layout 布局

布局由容器宽度、区块间距与 12 列栅格组成，用来约束页面内容的横向范围与纵向节奏。桌面上按列分配，窄屏自动堆叠；断点与间距档位见下方表格。

## 使用方法

引入 `mkui.css` 即可，布局不依赖 `mkui.js`。用 `mk-container` 包裹页面内容，`mk-section` 划分纵向区块，`mk-grid` 与 `mk-cell--<n>` 完成分栏；断点已内置，不需要额外媒体查询。

<!--mk-demo title="十二列栅格"-->
<!--mk-stage column-->
<div class="mk-grid mk-grid--gap-sm">
  <div class="mk-cell mk-cell--4"><div class="mk-panel mk-panel--sunken">4</div></div>
  <div class="mk-cell mk-cell--4"><div class="mk-panel mk-panel--sunken">4</div></div>
  <div class="mk-cell mk-cell--4"><div class="mk-panel mk-panel--sunken">4</div></div>
  <div class="mk-cell mk-cell--6"><div class="mk-panel mk-panel--sunken">6</div></div>
  <div class="mk-cell mk-cell--6"><div class="mk-panel mk-panel--sunken">6</div></div>
  <div class="mk-cell mk-cell--3"><div class="mk-panel mk-panel--sunken">3</div></div>
  <div class="mk-cell mk-cell--3"><div class="mk-panel mk-panel--sunken">3</div></div>
  <div class="mk-cell mk-cell--6"><div class="mk-panel mk-panel--sunken">6</div></div>
</div>
<!--/mk-stage-->
```
<div class="mk-grid">
  <div class="mk-cell mk-cell--4">…</div>
  <div class="mk-cell mk-cell--8">…</div>
</div>
```

## Layout 接口

<!--mk-table aria="Layout 布局 · Layout 接口 属性表"-->
| 类名 | 作用 |
| --- | --- |
| `mk-container` | 最大宽度 1440px，左右留白 24px |
| `mk-container--narrow` | 最大宽度 960px |
| `mk-section` / `mk-section--tight` | 纵向区块，上下列宽 64 / 48px |
| `mk-grid` | 12 列栅格，列间距 24px；640px 以下收为单列，避免固定列间距挤压内容 |
| `mk-cell--2` … `mk-cell--9` | 960px 起占用对应列数；仅 2–9 档定义，其余档位未定义 |
| `mk-cell--sm-3` / `mk-cell--sm-4` / `mk-cell--sm-6` | 640px 起占用 3 / 4 / 6 列；同挂 `mk-cell--N` 时 960px 起由后者接管 |
| `mk-cell--5` / `mk-cell--7` | 非对称分栏，用于文案与接入摘要、代码与步骤等宽度需求不同的组合，960px 起生效 |
| `mk-row` / `mk-stack` | 横向与纵向弹性排列 |
| `mk-divider` / `mk-divider--strong` | 2px 分隔线，strong 为 4px |
