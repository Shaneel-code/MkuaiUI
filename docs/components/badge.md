---
title: "Badge 徽标"
category: components
order: 14
source: "#docs/badge"
---
# Badge 徽标

徽标用于在图标或文字旁显示数量和简短状态。数字徽标可表示未读数量，状态徽标可表示在线或离线，提醒点则表示有新内容。徽标适合放短数字或短标签；需要补充说明时，使用 Achieve 或 Notify。

## 使用方法

引入 `mkui.css`，为行内元素添加 `mk-badge` 并把数字或文字写在元素内；纯样式组件，不需要加载 `mkui.js`。

<!--mk-demo title="基础徽标" id="badge-usage"-->
<!--mk-stage-->
<span class="mk-badge">12</span>
<!--/mk-stage-->
```
<span class="mk-badge">12</span>
```

## 示例

### 未读计数

叠加 `mk-badge--count` 得到等宽数字与 24px 最小底座，再用 `mk-badge--danger` 标红；超过上限时由业务把文本写为 `99+`，计数为 0 时移除徽标或加 `hidden`；本库不对数值做截断，徽标宽度随文本自适应。

<!--mk-demo title="1 / 12 / 99+" id="badge-count"-->
<!--mk-stage-->
<div class="mk-row">
  <span class="mk-badge mk-badge--count mk-badge--danger">1</span>
  <span class="mk-badge mk-badge--count mk-badge--danger">12</span>
  <span class="mk-badge mk-badge--count mk-badge--danger">99+</span>
</div>
<!--/mk-stage-->
```
<span class="mk-badge mk-badge--count mk-badge--danger">1</span>
<span class="mk-badge mk-badge--count mk-badge--danger">12</span>
<span class="mk-badge mk-badge--count mk-badge--danger">99+</span>
```

### 圆点提醒

叠加 `mk-badge--dot` 得到 10px 无文本提醒点，默认使用红色背景，不添加凸起或凹陷效果；元素内不放字符，含义由 `aria-label` 说明。

<!--mk-demo title="有新内容" id="badge-dot"-->
<!--mk-stage-->
<div class="mk-row">
  <span class="mk-badge mk-badge--dot" role="img" aria-label="有新内容"></span>
  <span class="mk-hint">未读提醒点，仅表达“有新内容”，不携带数量</span>
</div>
<!--/mk-stage-->
```
<span class="mk-badge mk-badge--dot" aria-label="有新内容"></span>
```

### 图标角标

用 `mk-badge-anchor` 包裹图标按钮，再给徽标加 `mk-badge--float`，徽标绝对定位到容器右上角；容器按钮的 `aria-label` 承担数量信息，角标本身对读屏隐藏。

<!--mk-demo title="压在图标按钮右上角" id="badge-float"-->
<!--mk-stage-->
<div class="mk-badge-anchor">
  <button class="mk-btn mk-btn--secondary mk-btn--icon" type="button" aria-label="消息，99 条以上未读">
    <span class="mk-ico mk-ico--dots" aria-hidden="true"></span>
  </button>
  <span class="mk-badge mk-badge--count mk-badge--danger mk-badge--float" aria-hidden="true">99+</span>
</div>
<!--/mk-stage-->
```
<div class="mk-badge-anchor">
  <button class="mk-btn mk-btn--secondary mk-btn--icon" type="button" aria-label="消息，99 条以上未读">
    <span class="mk-ico mk-ico--dots" aria-hidden="true"></span>
  </button>
  <span class="mk-badge mk-badge--count mk-badge--danger mk-badge--float" aria-hidden="true">99+</span>
</div>
```

### 语义状态

使用语义修饰类设置徽标的状态。可选值包括 `mk-badge--success`、`mk-badge--info`、`mk-badge--caution`、`mk-badge--danger` 和 `mk-badge--dark`。

<!--mk-demo title="默认、成功、信息、注意、错误与深色" id="badge-semantic"-->
<!--mk-stage column-->
<div class="mk-row mk-gap-2 mk-wrap">
  <span class="mk-badge">默认</span>
  <span class="mk-badge mk-badge--success">成功</span>
  <span class="mk-badge mk-badge--info">信息</span>
  <span class="mk-badge mk-badge--caution">注意</span>
  <span class="mk-badge mk-badge--danger">错误</span>
  <span class="mk-badge mk-badge--dark">深色</span>
</div>
<!--/mk-stage-->
```
<span class="mk-badge">默认</span>
<span class="mk-badge mk-badge--success">成功</span>
<span class="mk-badge mk-badge--info">信息</span>
<span class="mk-badge mk-badge--caution">注意</span>
<span class="mk-badge mk-badge--danger">错误</span>
<span class="mk-badge mk-badge--dark">深色</span>
```

### 描边

叠加 `mk-badge--outline` 去掉底色填充，只保留 2px 外框，适合低强调标记。

<!--mk-demo title="无底色填充" id="badge-outline"-->
<!--mk-stage-->
<span class="mk-badge mk-badge--outline">描边</span>
<!--/mk-stage-->
```
<span class="mk-badge mk-badge--outline">描边</span>
```

### 品牌绿

叠加 `mk-badge--green` 使用品牌绿底色阶，用于站点强调标记。

<!--mk-demo title="品牌色" id="badge-green"-->
<!--mk-stage-->
<span class="mk-badge mk-badge--green">稳定</span>
<!--/mk-stage-->
```
<span class="mk-badge mk-badge--green">稳定</span>
```

## API

### 属性

<!--mk-table aria="Badge 徽标 · Badge API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-badge` | 元素类 | — | 徽标基类，2px 外框、22px 最小高度、凸起浮雕与零字距 |
| `mk-badge--count` | 形态修饰类 | — | 计数徽标，等宽数字、24px 最小底座，适合未读数与 99+ |
| `mk-badge--dot` | 形态修饰类 | — | 10px 无文本圆点，默认使用红色背景，不添加凸起或凹陷效果 |
| `mk-badge--float` | 定位修饰类 | — | 绝对定位到容器右上角，偏移 -8px，需与 `mk-badge-anchor` 配合 |
| `mk-badge-anchor` | 容器类 | — | 相对定位的行内容器，包裹图标按钮或列表行 |
| `mk-badge--success` | 语义修饰类 | — | 成功状态，绿底色阶与白色文字 |
| `mk-badge--info` | 语义修饰类 | — | 信息状态，蓝色阶与白色文字 |
| `mk-badge--caution` | 语义修饰类 | — | 注意状态，黄色阶与深色文字 |
| `mk-badge--danger` | 语义修饰类 | — | 错误状态，红色阶与白色文字 |
| `mk-badge--dark` | 语义修饰类 | — | 深色表面，用于浅色底上的强对比标记 |
| `mk-badge--green` | 色板修饰类 | — | 绿底色阶 |
| `mk-badge--outline` | 表面修饰类 | — | 轻量描边表面，无底色填充 |
| `aria-label` | 状态属性 | — | 无文本徽标（圆点、角标）用它说明含义 |
| `aria-hidden="true"` | 状态属性 | — | 容器按钮已用 `aria-label` 携带数量时，角标对读屏隐藏 |
| `hidden` | 原生属性 | — | 计数为 0 时隐藏徽标，由业务切换 |

### 子元素

<!--mk-table aria="Badge 徽标 · Badge API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| 默认 | 徽标内的文本或数字；`mk-badge--dot` 不放置内容 |
