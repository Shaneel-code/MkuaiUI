---
title: "Steps 步骤"
category: components
order: 66
source: "#docs/steps-stepper"
---
# Steps 步骤

步骤条按顺序展示流程进度，已完成、当前与待处理三种状态分别由 `is-done` 与 `is-active` 标记。它只做展示，步骤切换由业务代码决定；需要点击跳转时用 Tabs 或链接。

## 使用方法

为容器添加 `mk-steps`，按流程顺序放入步骤项，已完成与当前节点分别使用 `is-done` 与 `is-active`。

<!--mk-demo title="阶段与完成态" id="stepper-demo"-->
<!--mk-stage-->
<ol class="mk-steps">
  <li class="is-done">读取配置</li>
  <li class="is-done">生成样式</li>
  <li class="is-active">输出文件</li>
  <li>校验结果</li>
</ol>
<!--/mk-stage-->
```
<ol class="mk-steps">
  <li class="is-done">读取配置</li>
  <li class="is-active">输出文件</li>
  <li>校验结果</li>
</ol>
```

## API

<!--mk-table aria="流程 · Steps 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-steps` | 元素类 | — | 步骤条有序列表容器，编号由计数器生成 |
| `li.is-done` | 状态类 | — | 已完成阶段，编号方块填主色 |
| `li.is-active` | 状态类 | — | 当前阶段，高对比描边 |
| 无状态类 | 默认态 | — | 待处理阶段，使用默认表面 |

<!--mk-table aria="流程 · Steps 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `li` | 阶段项 | 编号方块与阶段文本 |
