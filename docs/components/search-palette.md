---
title: "Search Palette 搜索面板"
category: components
order: 56
source: "#docs/dialog-search-palette"
---
# Search Palette 搜索面板

Search Palette 从页面顶部打开。输入关键词可筛选条目，使用方向键移动选项、按 Enter 选择，适合快速查找组件、文档或命令。面板负责搜索和选择；选中后执行的操作由条目回调决定。

## 使用方法

触发器添加 `data-mk-toggle="search-palette"` 与 `data-mk-target`，面板由 `MKUI.searchPalette(options)` 创建，条目通过 `items` 传入。

<!--mk-demo title="组件检索" id="search-palette"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="search-palette" data-mk-target="#doc-search-palette">打开搜索面板</button>
<!--/mk-stage-->
```
<button data-mk-toggle="search-palette" data-mk-target="#doc-search-palette">打开搜索面板</button>

MKUI.searchPalette({
  placeholder: "搜索组件或文档",
  items: [
    { label: "Dialog 对话框", tag: "浮层", run: function (item) { /* … */ } }
  ]
});
```

## API

<!--mk-table aria="浮层 · Search Palette 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data-mk-toggle="search-palette"` + `data-mk-target="#id"` | 声明式属性 | — | 点击打开搜索面板 |
| `data-mk-close` / `data-mk-static` | 声明式属性 | 关 | 关闭与屏蔽 Esc 关闭 |

<!--mk-table aria="浮层 · Search Palette 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-search-palette__cover` | 背景层 | 遮罩 |
| `mk-search-palette__input` | 顶部 | 检索输入 |
| `mk-search-palette__list` | 主体 | 条目列表 |
| `mk-search-palette__item` / `__label` | 条目 | 单条搜索结果与分类标签，选中项挂 is-active |

<!--mk-table aria="浮层 · Search Palette 接口 属性表 3"-->
| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.searchPalette(options)` | placeholder / items（label / tag / run） | 实例控制对象 | 返回 `open()`、`close()`、`toggle()`、`isOpen()`，不暴露面板内部字段 |

<!--mk-table aria="浮层 · Search Palette 接口 属性表 4"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:search` | 搜索结果被选中 | item |
