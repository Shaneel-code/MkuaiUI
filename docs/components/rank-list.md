---
title: "RankList 排行列表"
category: components
order: 55
source: "#docs/rank-list"
---
# RankList 排行列表

RankList 按名次展示名称和数值，名称左对齐，数值右对齐并以金色突出。适合榜单和统计排名；数据顺序由接入页面决定，组件负责排版和文字层级。

## 使用方法

为容器添加 `mk-rank-list`，标题使用 `mk-rank-list__title`，每行由 `mk-rank-list__row` 包裹名称与数值。

<!--mk-demo title="标题与右对齐数值" badge="静态结构"-->
<!--mk-stage-->
<div class="mk-rank-list">
  <p class="mk-rank-list__title">访问排行</p>
  <div class="mk-rank-list__row"><span class="mk-rank-list__label">入门指南</span><span class="mk-rank-list__value">12 次</span></div>
  <div class="mk-rank-list__row"><span class="mk-rank-list__label">组件页</span><span class="mk-rank-list__value">9 次</span></div>
  <div class="mk-rank-list__row"><span class="mk-rank-list__label">常见问题</span><span class="mk-rank-list__value">4 次</span></div>
</div>
<!--/mk-stage-->
```
<div class="mk-rank-list">
  <p class="mk-rank-list__title">访问排行</p>
  <div class="mk-rank-list__row">
    <span class="mk-rank-list__label">入门指南</span>
    <span class="mk-rank-list__value">12 次</span>
  </div>
</div>
```

## API

<!--mk-table aria="RankList 排行列表 · RankList 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-rank-list` | 元素类 | — | 排行列表容器 |

<!--mk-table aria="RankList 排行列表 · RankList 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-rank-list__title` | 顶部 | 居中标题 |
| `mk-rank-list__row` | 条目行 | 名称与数值的单行结构 |
| `mk-rank-list__label` | 左侧 | 条目名称 |
| `mk-rank-list__value` | 右侧 | 金色数值，按等宽字族对齐 |
