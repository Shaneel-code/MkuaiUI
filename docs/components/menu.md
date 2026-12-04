---
title: "Menu 菜单"
category: components
order: 44
source: "#docs/menu"
---
# Menu 菜单

菜单把若干操作项收进一个面板，可分组、加标签或禁用，既可独立嵌入面板，也作为 Dropdown 与抽屉的内容。它只提供条目样式与键盘导航，打开与定位由外层容器负责。

## 使用方法

为容器添加 `mk-menu`，条目使用 `mk-menu__item`；分组标题、右侧标签与分隔线分别使用 `mk-menu__group-title`、`mk-menu__item__tag` 与 `mk-menu__sep`。

<!--mk-demo title="Menu" id="menu-usage"-->
<!--mk-stage-->
<ul class="mk-menu" role="menu">
  <li class="mk-menu__item" role="menuitem" tabindex="-1">新建文件</li>
  <li class="mk-menu__item" role="menuitem" tabindex="-1">导入配置</li>
</ul>
<!--/mk-stage-->
```
<ul class="mk-menu" role="menu">
  <li class="mk-menu__item" role="menuitem">新建文件</li>
  <li class="mk-menu__item" role="menuitem">导入配置</li>
</ul>
```

## 示例

### 分组与状态

分组标题、右侧标签、禁用态与分隔线按需叠加，保持同一套焦点与按压反馈。

<!--mk-demo title="分组、标签、禁用与分隔" id="menu-states"-->
<!--mk-stage-->
<ul class="mk-menu" role="menu">
  <li class="mk-menu__group-title" role="presentation">文件</li>
  <li class="mk-menu__item" role="menuitem" tabindex="-1">新建文件</li>
  <li class="mk-menu__item" role="menuitem" tabindex="-1">导入配置</li>
  <li class="mk-menu__sep" role="separator"></li>
  <li class="mk-menu__group-title" role="presentation">交付</li>
  <li class="mk-menu__item" role="menuitem" tabindex="-1">导出样式<span class="mk-menu__item__tag">CSS</span></li>
  <li class="mk-menu__item" role="menuitem" tabindex="-1" aria-disabled="true">删除版本</li>
</ul>
<!--/mk-stage-->
```
<ul class="mk-menu">
  <li class="mk-menu__group-title">文件</li>
  <li class="mk-menu__item">新建文件</li>
  <li class="mk-menu__sep" role="separator"></li>
  <li class="mk-menu__item">导出样式<span class="mk-menu__item__tag">CSS</span></li>
  <li class="mk-menu__item" aria-disabled="true">删除版本</li>
</ul>
```

## API

<!--mk-table aria="导航 · Menu 接口 属性表"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-menu` | 面板内 | 菜单列表容器，最小宽度 208px |
| `mk-menu__group-title` | 分组首行 | 分组标题，弱化字色 |
| `mk-menu__item` / `__item__tag` | 条目 / 右侧 | 菜单项与右侧快捷键或类型标签 |
| `mk-menu__sep` | 分组之间 | 分隔线，role="separator" |
| `aria-disabled="true"` | 条目 | 禁用态，保留占位与可读性 |
