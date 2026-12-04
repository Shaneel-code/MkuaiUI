---
title: "Stat 统计块"
category: components
order: 64
source: "#docs/progress-stat"
---
# Stat 统计块

统计块用「标题 + 数值 + 单位 + 变化」展示一个关键指标，例如本月构建次数、当前在线人数。它只负责排版与层级，数值由业务代码传入。

## 使用方法

为容器添加 `mk-stat`，指标名、数值与变化标识分别使用 `mk-stat__label`、`mk-stat__value` 与尾部状态。

<!--mk-demo title="Stat" id="stat-usage"-->
<!--mk-stage-->
<div class="mk-stat">
  <span class="mk-stat__label">组件数</span>
  <span class="mk-stat__value">52</span>
  <span class="mk-stat__delta mk-stat__delta--down">较上一版 -1</span>
</div>
<!--/mk-stage-->
```
<div class="mk-stat">
  <span class="mk-stat__label">组件数</span>
  <span class="mk-stat__value">52</span>
  <span class="mk-stat__delta mk-stat__delta--down">较上一版 -1</span>
</div>
```

## 示例

### 并列陈列

多个指标可放入网格并排陈列，每块保持独立标注与变化方向。

<!--mk-demo title="两个指标" id="stat-grid"-->
<!--mk-stage grid-->
<div class="mk-stat">
  <span class="mk-stat__label">组件数</span>
  <span class="mk-stat__value">52</span>
  <span class="mk-stat__delta mk-stat__delta--down">较上一版 -1</span>
</div>
<div class="mk-stat">
  <span class="mk-stat__label">脚本体积</span>
  <span class="mk-stat__value">18.2</span>
  <span class="mk-stat__delta mk-stat__delta--down">未压缩 KB</span>
</div>
<!--/mk-stage-->
```
<div class="mk-grid mk-grid--gap-sm">
  <div class="mk-cell mk-cell--6"><div class="mk-stat">…</div></div>
  <div class="mk-cell mk-cell--6"><div class="mk-stat">…</div></div>
</div>
```

## API

<!--mk-table aria="状态 · Stat 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-stat` | 元素类 | — | 指标块容器，数值使用等宽字族 |
| `mk-stat__delta--down` | 变体 | — | 下降/减少标注色阶，缺省为上升色阶 |

<!--mk-table aria="状态 · Stat 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-stat__label` | 首行 | 指标名 |
| `mk-stat__value` | 主体 | 指标数值 |
| `mk-stat__delta` | 右侧 | 增减标注 |
