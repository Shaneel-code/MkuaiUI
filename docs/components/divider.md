---
title: "Divider 分隔线"
category: components
order: 29
source: "#docs/divider"
---
# Divider 分隔线

分隔线用于区分列表项、表单组或页面区块，只负责视觉分组，不提供交互。需要在多组内容之间切换时，请使用 Tabs。

## 使用方法

引入 `mkui.css`，为块级元素添加 `mk-divider` 类即可撑满父容器并绘制 2px 实线；需要语义化写法时改用 `<hr class="mk-hr">`。

<!--mk-demo title="Divider" id="divider-usage"-->
<!--mk-stage column-->
<p class="mk-text-sm mk-mb-0">上方内容</p>
<div class="mk-divider"></div>
<p class="mk-text-sm mk-mb-0">下方内容</p>
<!--/mk-stage-->
```
<p>上方内容</p>
<div class="mk-divider"></div>
<p>下方内容</p>
```

## 示例

### 加强线

添加 `mk-divider--strong` 得到 4px 加强线，用于主次层级的切换。

<!--mk-demo title="加强线" id="divider-strong"-->
<!--mk-stage column-->
<div class="mk-divider mk-divider--strong"></div>
<!--/mk-stage-->
```
<div class="mk-divider mk-divider--strong"></div>
```

### 虚线

使用 `<hr class="mk-hr mk-hr--dashed">` 得到虚线分隔，适合表示占位与待填内容。

<!--mk-demo title="虚线" id="divider-dashed"-->
<!--mk-stage column-->
<hr class="mk-hr mk-hr--dashed">
<!--/mk-stage-->
```
<hr class="mk-hr mk-hr--dashed">
```

### 垂直

添加 `mk-hr--vertical` 可以把分隔线转为纵向，高度随所在行；用于行内分组时无需额外容器。

<!--mk-demo title="行内分组" id="divider-vertical"-->
<!--mk-stage-->
<div class="mk-row mk-gap-2">
  <span>分组一</span>
  <hr class="mk-hr mk-hr--vertical">
  <span>分组二</span>
  <hr class="mk-hr mk-hr--vertical">
  <span>分组三</span>
</div>
<!--/mk-stage-->
```
<span>分组一</span>
<hr class="mk-hr mk-hr--vertical">
<span>分组二</span>
```

### 设置项分组

在一组并列的设置项之间插入分隔线，组与组之间改用加强线，读者一眼能看出层级。

<!--mk-demo title="设置项分组" id="divider-settings"-->
<!--mk-stage column-->
<div class="mk-text-sm">账号与安全</div>
<div class="mk-divider"></div>
<div class="mk-text-sm">通知与提醒</div>
<div class="mk-divider"></div>
<div class="mk-text-sm">数据与存储</div>
<div class="mk-divider mk-divider--strong"></div>
<div class="mk-text-sm">关于本应用</div>
<!--/mk-stage-->
```
<div>账号与安全</div>
<div class="mk-divider"></div>
<div>通知与提醒</div>
<div class="mk-divider"></div>
<div>数据与存储</div>
<div class="mk-divider mk-divider--strong"></div>
<div>关于本应用</div>
```

## API

### 属性

<!--mk-table aria="Divider 分隔线 · API 属性表"-->
| 类名 | 取值 | 说明 |
| --- | --- | --- |
| `mk-divider` | 元素类 | 2px 实线分隔，宽度撑满父容器 |
| `mk-divider--strong` | 修饰类 | 4px 加强线，用于主次层级切换 |
| `mk-hr` | 元素类 | 语义化 `<hr>` 写法 |
| `mk-hr--dashed` | 修饰类 | 虚线变体 |
| `mk-hr--vertical` | 修饰类 | 行内纵向分隔，高度随所在行 |
