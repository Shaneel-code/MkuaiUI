---
title: "Tree 树"
category: components
order: 75
source: "#docs/tree-heading"
---
# Tree 树

树形控件展示层级数据，例如目录、分类或组织架构。父节点可展开收起，选中与展开状态分别用 `aria-selected` 与 `aria-expanded` 表示，方向键可遍历节点。

## 键盘操作

- 上下方向键在同级节点间移动，左右方向键收起或展开当前节点。
- `Home` / `End` 跳到首尾节点，`Enter` 选中当前节点。
- 展开状态写入 `aria-expanded`，选中状态写入 `aria-selected`，读屏可据此播报层级。
- 层级过深会压缩文字的可用宽度。通常建议不超过四级；层级更多时，可以考虑使用分栏布局。


## 使用方法

为容器添加 `mk-tree`，每个节点使用 `mk-tree__node`。可展开节点添加 `data-mk-tree-node`，并通过 `aria-expanded` 标记展开状态。

<!--mk-demo title="树形控件" id="tree"-->
<!--mk-stage column-->
<ul class="mk-tree">
  <li>
    <span class="mk-tree__node" role="button" tabindex="0" data-mk-tree-node aria-expanded="true">
      <span class="mk-ico mk-ico--caret-right" aria-hidden="true"></span>
      <span class="mk-mono">css/</span>
    </span>
    <ul>
      <li><span class="mk-tree__node">mkui.css</span></li>
    </ul>
  </li>
  <li>
    <span class="mk-tree__node" role="button" tabindex="0" data-mk-tree-node aria-expanded="false">
      <span class="mk-ico mk-ico--caret-right" aria-hidden="true"></span>
      <span class="mk-mono">js/</span>
    </span>
    <ul hidden>
      <li><span class="mk-tree__node">mkui.js</span></li>
    </ul>
  </li>
</ul>
<!--/mk-stage-->
```
<ul class="mk-tree">
  <li>
    <span class="mk-tree__node" data-mk-tree-node aria-expanded="true">
      <span class="mk-ico mk-ico--caret-right" aria-hidden="true"></span>
      <span class="mk-mono">css/</span>
    </span>
    <ul>
      <li><span class="mk-tree__node">mkui.css</span></li>
    </ul>
  </li>
</ul>
```

## API

<!--mk-table aria="层级结构 · Tree 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-tree` | 元素类 | — | 树形层级容器 |
| `data-mk-tree-node` + `aria-expanded="true\|false"` | 声明式属性 | false | 可展开节点，展开状态由属性同步 |

<!--mk-table aria="层级结构 · Tree 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-tree__node` | 行内 | 节点与展开箭头容器 |
| 嵌套 `ul` | 子级 | 子级列表，收起时挂 hidden |

<!--mk-table aria="层级结构 · Tree 接口 属性表 3"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:tree` | 节点展开或收起 | open |
