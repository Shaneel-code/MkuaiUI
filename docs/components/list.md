---
title: "List 列表"
category: components
order: 42
source: "#docs/list"
---
# List 列表

列表以 2px 分隔线逐行排列，行内由前置标记、主体与尾部状态组成。外框与投影与面板一致，行高随内容自适应；描述列表以键值对呈现属性，行尾状态可加修饰色标注在线等状态。

## 使用方法

为容器添加 `mk-list`，每个条目使用 `mk-list-item`，标题放在 `mk-list-item__body` 内；图标、辅助信息与尾部状态按需添加。

<!--mk-demo title="仅标题行" id="list-usage"-->
<!--mk-stage column-->
<ul class="mk-list">
  <li class="mk-list-item">
    <div class="mk-list-item__body"><span class="mk-list-item__title">样式表构建</span></div>
  </li>
</ul>
<!--/mk-stage-->
```
<ul class="mk-list">
  <li class="mk-list-item">
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">样式表构建</span>
    </div>
  </li>
</ul>
```

## 示例

### 带头像的列表

在标题行前放置 Avatar，并追加辅助信息与尾部状态，组成带头像的列表。

<!--mk-demo title="前置标记、主体与尾部状态"-->
<!--mk-stage column-->
<ul class="mk-list">
  <li class="mk-list-item">
    <span class="mk-avatar mk-avatar--sm mk-avatar--green">01</span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">样式表构建</span>
      <span class="mk-list-item__meta">十二节，按组件域拆分</span>
    </div>
    <span class="mk-list-item__end">已完成</span>
  </li>
  <li class="mk-list-item">
    <span class="mk-avatar mk-avatar--sm">02</span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">脚本绑定</span>
      <span class="mk-list-item__meta">声明式属性与接口并存</span>
    </div>
    <span class="mk-list-item__end">已完成</span>
  </li>
  <li class="mk-list-item">
    <span class="mk-avatar mk-avatar--sm">03</span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">文档校验</span>
      <span class="mk-list-item__meta">逐组件核对属性表</span>
    </div>
    <span class="mk-list-item__end">进行中</span>
  </li>
</ul>
<!--/mk-stage-->
```
<ul class="mk-list">
  <li class="mk-list-item">
    <span class="mk-avatar mk-avatar--sm mk-avatar--green">01</span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">样式表构建</span>
      <span class="mk-list-item__meta">十二节，按组件域拆分</span>
    </div>
    <span class="mk-list-item__end">已完成</span>
  </li>
</ul>
```

### 可点与激活行

<!--mk-demo title="按钮行变体与当前项"-->
<!--mk-stage column-->
<div class="mk-list">
  <button type="button" class="mk-list-item mk-list-item--button is-active">
    <span class="mk-list-item__icon"><span class="mk-ico mk-ico--star" aria-hidden="true"></span></span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">组件基座</span>
      <span class="mk-list-item__meta">当前选中条目</span>
    </div>
  </button>
  <button type="button" class="mk-list-item mk-list-item--button">
    <span class="mk-list-item__icon"><span class="mk-ico mk-ico--copy" aria-hidden="true"></span></span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">工具与资源</span>
      <span class="mk-list-item__meta">中性表面条目</span>
    </div>
  </button>
</div>
<!--/mk-stage-->
```
<div class="mk-list">
  <button class="mk-list-item mk-list-item--button is-active" type="button">
    <span class="mk-list-item__icon">
      <span class="mk-ico mk-ico--star"></span>
    </span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">组件基座</span>
      <span class="mk-list-item__meta">当前选中条目</span>
    </div>
  </button>
</div>
```

### 行内状态变体

<!--mk-demo title="头像、名称与状态" badge="静态序列"-->
<!--mk-stage column-->
<ul class="mk-list">
  <li class="mk-list-item">
    <span class="mk-avatar mk-avatar--sm">AL</span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">入门指南</span>
    </div>
    <span class="mk-list-item__end mk-list-item__end--online">在线</span>
  </li>
  <li class="mk-list-item">
    <span class="mk-avatar mk-avatar--sm">ST</span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">组件页</span>
    </div>
    <span class="mk-list-item__end mk-list-item__end--online">在线</span>
  </li>
  <li class="mk-list-item">
    <span class="mk-avatar mk-avatar--sm">KN</span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">常见问题</span>
    </div>
    <span class="mk-list-item__end">离开</span>
  </li>
</ul>
<!--/mk-stage-->
```
<ul class="mk-list">
  <li class="mk-list-item">
    <span class="mk-avatar mk-avatar--sm">AL</span>
    <div class="mk-list-item__body">
      <span class="mk-list-item__title">入门指南</span>
    </div>
    <span class="mk-list-item__end mk-list-item__end--online">在线</span>
  </li>
</ul>
```

## API

<!--mk-table aria="List 列表 · List 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-list` / `mk-list-item` | 元素类 | — | 列表容器与行结构 |
| `mk-list-item--button` | 变体 | — | 可点按钮行，带边框槽位表面 |
| `mk-list-item__end--online` | 状态变体 | — | 行尾在线状态，绿色文字 |
| `is-active` | 运行时类 | — | 按钮行当前选中态，内凹描边表面 |

<!--mk-table aria="List 列表 · List 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-list-item__icon` | 左侧 | 前置 34px 图标格槽位 |
| `mk-list-item__body` | 主体 | 行主体容器 |
| `mk-list-item__title` / `__meta` | 主体 | 标题与辅助信息 |
| `mk-list-item__end` | 右侧 | 后置状态或操作槽位 |

## 与描述列表的区别

键值型信息使用 [DescriptionList 描述列表](#docs/list-desc-head)：它按 `dt` / `dd` 成对排列，自带两列对齐与等宽值列。List 只负责单列的条目序列，两者不要交替使用。
