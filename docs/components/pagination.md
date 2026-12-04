---
title: "Pagination 分页"
category: components
order: 50
source: "#docs/steps-pagination"
---
# Pagination 分页

分页控件提供上一页、下一页和页码跳转，当前页以主色块标记，到达第一页或最后一页时会禁用相应按钮。组件负责维护页码并派发事件；列表数据需要由接入页面根据当前页码加载。

## 使用方法

为容器添加 `mk-pagination`，内部放入上一页、页码与下一页按钮；当前页与边界禁用由状态类控制。

<!--mk-demo title="页码与前后翻页" id="pagination"-->
<!--mk-stage-->
<ul class="mk-pagination">
  <li><a class="mk-pagination__btn" href="#docs/steps-pagination" aria-disabled="true">上一页</a></li>
  <li><a class="mk-pagination__btn" href="#docs/steps-pagination">1</a></li>
  <li><a class="mk-pagination__btn" href="#docs/steps-pagination" aria-current="page">2</a></li>
  <li><a class="mk-pagination__btn" href="#docs/steps-pagination">3</a></li>
  <li><span class="mk-pagination__ellipsis" aria-hidden="true">…</span></li>
  <li><a class="mk-pagination__btn" href="#docs/steps-pagination">12</a></li>
  <li><a class="mk-pagination__btn" href="#docs/steps-pagination">下一页</a></li>
</ul>
<!--/mk-stage-->
```
<ul class="mk-pagination">
  <li><a class="mk-pagination__btn" aria-current="page" href="#">1</a></li>
  <li><a class="mk-pagination__btn" href="#">2</a></li>
</ul>
```

## API

<!--mk-table aria="流程 · Pagination 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-pagination` | 元素类 | — | 分页列表容器 |
| `mk-pagination__btn` | 元素类 | — | 页码与前后翻页按钮，可挂在 a 或 button |
| `mk-pagination__ellipsis` | 子元素 | — | 页码省略占位，不参与跳转 |
| `aria-current="page"` | ARIA 属性 | — | 当前页按钮高亮，等价运行时 is-active |
| `aria-disabled="true"` | ARIA 属性 | 关 | 边界翻页按钮禁用态 |

<!--mk-table aria="流程 · Pagination 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `li` | 条目 | 页码或翻页项容器 |
