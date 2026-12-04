---
title: "Breadcrumb 面包屑"
category: components
order: 17
source: "#docs/steps-breadcrumb"
---
# Breadcrumb 面包屑

面包屑显示当前页面在层级中的位置：父级提供返回链接，当前页只作位置标记，用 `aria-current="page"` 标注后不再可点。

## 使用方法

为容器添加 `mk-breadcrumb`，按层级顺序放入链接，末级表示当前页。

<!--mk-demo title="层级路径" id="breadcrumb"-->
<!--mk-stage-->
<nav class="mk-breadcrumb" aria-label="面包屑">
  <span><a href="#docs/quickstart">首页</a></span>
  <span><a href="#docs/quickstart">文档</a></span>
  <span>流程</span>
</nav>
<!--/mk-stage-->
```
<nav class="mk-breadcrumb" aria-label="面包屑">
  <span><a href="#docs/quickstart">首页</a></span>
  <span>流程</span>
</nav>
```

## API

<!--mk-table aria="流程 · Breadcrumb 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-breadcrumb` | 元素类 | — | 层级路径容器，项间自动插入斜线分隔 |
| `aria-label="面包屑"` | ARIA 属性 | — | 导航语义标签 |

<!--mk-table aria="流程 · Breadcrumb 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `span` | 路径项 | 单个层级节点 |
| `a` | 路径项内 | 可回跳的上层节点，末级不放链接 |
