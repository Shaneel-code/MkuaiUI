---
title: "Timeline 时间轴"
category: components
order: 71
source: "#docs/timeline-track"
---
# Timeline 时间轴

时间轴按时间顺序记录事件，左侧竖线串联时间、标题与状态，节点用方块标记。适合操作记录、任务历史与版本变更；节点状态由 `is-done` 与 `is-active` 控制。

## 使用方法

为容器添加 `mk-timeline`，每个节点包含时间、标题与状态；已完成节点追加 `is-done`。

<!--mk-demo title="已完成、当前与待处理"-->
<!--mk-stage column-->
<ul class="mk-timeline">
  <li class="is-done">
    <span class="mk-timeline__time">08:40</span>
    <span class="mk-timeline__title">样式表写入</span>
  </li>
  <li class="is-done">
    <span class="mk-timeline__time">09:15</span>
    <span class="mk-timeline__title">脚本绑定完成</span>
  </li>
  <li>
    <span class="mk-timeline__time">10:02</span>
    <span class="mk-timeline__title">文档核对</span>
  </li>
</ul>
<!--/mk-stage-->
```
<ul class="mk-timeline">
  <li class="is-done">
    <span class="mk-timeline__time">08:40</span>
    <span class="mk-timeline__title">样式表写入</span>
  </li>
  <li>
    <span class="mk-timeline__time">10:02</span>
    <span class="mk-timeline__title">文档核对</span>
  </li>
</ul>
```

## API

<!--mk-table aria="层级结构 · Timeline 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-timeline` | 元素类 | — | 时间轴列表容器，左侧竖线串联节点 |
| `li.is-done` | 状态类 | — | 已完成节点，方块标记填主色；无该类为待处理 |

<!--mk-table aria="层级结构 · Timeline 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-timeline__time` | 节点内 | 时间文本 |
| `mk-timeline__title` | 节点内 | 节点标题 |
