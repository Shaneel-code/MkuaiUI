---
title: "Dropdown 下拉组件"
category: components
order: 31
source: "#docs/dropdown"
---
# Dropdown 下拉组件

Dropdown 用于在触发元素旁打开浮层，并管理浮层的显示和收起。菜单内容通常由 Menu 组件提供。它支持点击、悬停、右键和在光标位置打开等方式。

## 使用方法

容器使用 `.mk-dropdown`，触发器添加 `data-mk-toggle="dropdown"`，`data-mk-target` 指向面板；行为参数写在容器上，面板内使用 `mk-menu` 组织条目。

<!--mk-demo title="基础下拉" id="menu-demo"-->
<!--mk-stage-->
<div class="mk-dropdown">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="dropdown" data-mk-target="#doc-menu-nav" aria-expanded="false">
    打开菜单
  </button>
  <div class="mk-dropdown__panel" id="doc-menu-nav">
    <ul class="mk-menu" role="menu">
      <li class="mk-menu__item" role="menuitem" tabindex="-1">新建文件</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">导入配置</li>
    </ul>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-dropdown">
  <button data-mk-toggle="dropdown" data-mk-target="#menu">打开菜单</button>
  <div class="mk-dropdown__panel" id="menu">
    <ul class="mk-menu">
      <li class="mk-menu__item">新建文件</li>
      <li class="mk-menu__item">导入配置</li>
    </ul>
  </div>
</div>
```

## 示例

### 方位

<!--mk-demo title="右对齐与向上展开" id="dropdown-placement-demo"-->
<!--mk-stage-->
<div class="mk-dropdown mk-dropdown--right">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="dropdown" data-mk-target="#doc-menu-right" aria-expanded="false">
    右对齐
  </button>
  <div class="mk-dropdown__panel" id="doc-menu-right">
    <ul class="mk-menu" role="menu">
      <li class="mk-menu__item" role="menuitem" tabindex="-1">账户设置</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">退出登录</li>
    </ul>
  </div>
</div>
<div class="mk-dropdown mk-dropdown--up">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="dropdown" data-mk-target="#doc-menu-up" aria-expanded="false">
    向上展开
  </button>
  <div class="mk-dropdown__panel" id="doc-menu-up">
    <ul class="mk-menu" role="menu">
      <li class="mk-menu__item" role="menuitem" tabindex="-1">收起筛选</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">重置条件</li>
    </ul>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-dropdown mk-dropdown--right">…</div>
<div class="mk-dropdown mk-dropdown--up">…</div>
```

### 禁用状态

容器添加 `is-disabled` 与 `data-mk-disabled`，触发器保留 `disabled` 与 `aria-disabled="true"`；禁用后不响应点击、悬停或右键。

<!--mk-demo title="禁用后不响应触发" id="dropdown-disabled-demo"-->
<!--mk-stage-->
<div class="mk-dropdown is-disabled" data-mk-disabled>
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" disabled aria-disabled="true" data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-disabled-menu" aria-expanded="false">
    版本管理
  </button>
  <div class="mk-dropdown__panel" id="doc-dropdown-disabled-menu">
    <ul class="mk-menu" role="menu">
      <li class="mk-menu__item" role="menuitem" tabindex="-1">发布版本</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">归档版本</li>
    </ul>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-dropdown is-disabled" data-mk-disabled>
  <button disabled aria-disabled="true"
    data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-disabled-menu">版本管理</button>
  <div class="mk-dropdown__panel" id="doc-dropdown-disabled-menu">…</div>
</div>
```

### 悬停触发

容器设置 `data-mk-trigger="hover"`；指针进入触发器展开，移出容器收起。触发器仍保留 `data-mk-toggle="dropdown"` 以同步 `aria-expanded`。

<!--mk-demo title="指针进入展开，移出收起" id="dropdown-hover-demo"-->
<!--mk-stage-->
<div class="mk-dropdown" data-mk-trigger="hover">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-hover-menu" aria-expanded="false">
    悬停展开
  </button>
  <div class="mk-dropdown__panel" id="doc-dropdown-hover-menu">
    <ul class="mk-menu" role="menu">
      <li class="mk-menu__group-title" role="presentation">筛选条件</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">全部记录</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">仅未读</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">仅收藏</li>
    </ul>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-dropdown" data-mk-trigger="hover">
  <button data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-hover-menu">悬停展开</button>
  <div class="mk-dropdown__panel" id="doc-dropdown-hover-menu">…</div>
</div>
```

### 右键触发

容器设置 `data-mk-trigger="contextmenu"`；在触发器上右键展开，面板定位到光标处。再次右键、点击外部或按 Esc 收起。

<!--mk-demo title="右键在光标处展开" id="dropdown-contextmenu-demo"-->
<!--mk-stage-->
<div class="mk-dropdown" data-mk-trigger="contextmenu">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-context-menu" aria-expanded="false">
    右键打开
  </button>
  <div class="mk-dropdown__panel" id="doc-dropdown-context-menu">
    <ul class="mk-menu" role="menu">
      <li class="mk-menu__item" role="menuitem" tabindex="-1">复制链接</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">在新窗口打开</li>
      <li class="mk-menu__sep" role="separator"></li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">查看详情</li>
    </ul>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-dropdown" data-mk-trigger="contextmenu">
  <button data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-context-menu">右键打开</button>
  <div class="mk-dropdown__panel" id="doc-dropdown-context-menu">…</div>
</div>
```

### 在光标处打开

容器设置 `data-mk-at-cursor` 与 `data-mk-trigger="click contextmenu"`；左键或右键点击区域内任意位置，菜单都以该指针坐标作为左上角展开，靠近视口边缘时自动回正。键盘触发会退回到区域下方定位。

<!--mk-demo title="左键或右键点击区域，在指针处展开" id="dropdown-at-cursor-demo"-->
<!--mk-stage-->
<div class="mk-dropdown" data-mk-at-cursor data-mk-trigger="click contextmenu">
  <div class="mk-dropdown__zone" role="button" tabindex="0" aria-haspopup="menu" aria-expanded="false" data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-cursor-menu">
    <span class="mk-dropdown__zone-hint">在此区域单击左键或右键</span>
    <span class="mk-dropdown__zone-note">菜单在指针位置展开</span>
  </div>
  <div class="mk-dropdown__panel" id="doc-dropdown-cursor-menu">
    <ul class="mk-menu" role="menu">
      <li class="mk-menu__item" role="menuitem" tabindex="-1">复制</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">粘贴</li>
      <li class="mk-menu__sep" role="separator"></li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">检查更新</li>
    </ul>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-dropdown" data-mk-at-cursor
  data-mk-trigger="click contextmenu">
  <div class="mk-dropdown__zone" role="button" tabindex="0"
    data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-cursor-menu">
    在此区域单击左键或右键
  </div>
  <div class="mk-dropdown__panel" id="doc-dropdown-cursor-menu">…</div>
</div>
```

### 保持菜单打开

默认选择条目后收起；容器添加 `data-mk-keep-open` 后，条目选择与悬停移出都不收起，仍可由点击外部或 Esc 关闭。

<!--mk-demo title="选择条目后保持展开" id="dropdown-keep-open-demo"-->
<!--mk-stage-->
<div class="mk-dropdown" data-mk-keep-open>
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-keep-menu" aria-expanded="false">
    保持展开
  </button>
  <div class="mk-dropdown__panel" id="doc-dropdown-keep-menu">
    <ul class="mk-menu" role="menu">
      <li class="mk-menu__group-title" role="presentation">显示密度</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">紧凑视图</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">标准视图</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">舒适视图</li>
    </ul>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-dropdown" data-mk-keep-open>
  <button data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-keep-menu">保持展开</button>
  <div class="mk-dropdown__panel" id="doc-dropdown-keep-menu">…</div>
</div>
```

### 打开 / 关闭延时

容器设置 `data-mk-open-delay` 与 `data-mk-close-delay`，单位为毫秒，取值 0 至 2000；适合悬停触发，避免指针扫过时误开或误关。

<!--mk-demo title="进入 180ms 展开，移出 260ms 收起" id="dropdown-delay-demo"-->
<!--mk-stage-->
<div class="mk-dropdown" data-mk-trigger="hover" data-mk-open-delay="180" data-mk-close-delay="260">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-delay-menu" aria-expanded="false">
    延时展开
  </button>
  <div class="mk-dropdown__panel" id="doc-dropdown-delay-menu">
    <ul class="mk-menu" role="menu">
      <li class="mk-menu__item" role="menuitem" tabindex="-1">同步全部设置</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">仅同步外观</li>
      <li class="mk-menu__item" role="menuitem" tabindex="-1">仅同步快捷键</li>
    </ul>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-dropdown" data-mk-trigger="hover"
  data-mk-open-delay="180" data-mk-close-delay="260">
  <button data-mk-toggle="dropdown" data-mk-target="#doc-dropdown-delay-menu">延时展开</button>
  <div class="mk-dropdown__panel" id="doc-dropdown-delay-menu">…</div>
</div>
```

## API

<!--mk-table aria="导航 · Dropdown 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-dropdown` / `mk-dropdown__panel` | 元素类 | — | 下拉组件容器与锚定面板，面板复用菜单表面 |
| `mk-dropdown--right` / `--up` | 方位变体 | — | 面板右对齐或向上展开 |
| `is-disabled` / `data-mk-disabled` | 状态类 / 布尔属性 | 关 | 禁用容器，不响应触发并隐藏面板；触发器同时设置 disabled 与 aria-disabled |
| `data-mk-trigger` | `click` / `hover` / `contextmenu`；可组合 `click contextmenu` | `click` | 触发方式：点击、悬停或右键；空格组合可同时响应左右键，悬停以容器为进入与移出范围 |
| `data-mk-at-cursor` | 布尔属性 | 关 | 面板以触发坐标定位，靠近视口边缘自动回正，优先于方位变体；右键触发始终使用光标位置 |
| `data-mk-keep-open` | 布尔属性 | 关 | 选择条目或悬停移出后保持展开；点击外部或 Esc 仍可关闭 |
| `data-mk-open-delay` / `data-mk-close-delay` | 毫秒数 0–2000 | `0` | 延迟展开或收起，悬停触发常用 |
| `data-mk-toggle="dropdown"` + `data-mk-target` | 声明式属性 | — | 触发器开关，目标可为容器或面板 |
| `aria-expanded` | `true` / `false` | `false` | 由脚本同步触发器展开状态 |
| `aria-disabled="true"` | ARIA 属性 | 关 | 触发器或菜单项禁用态，保留占位与可读性 |
| `is-at-cursor` | 运行时类 | — | 打开时由脚本添加；面板改为固定定位并读取坐标变量 |

<!--mk-table aria="导航 · Dropdown 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-dropdown__zone` | 触发器 | 大面积点击区域，配合 `role="button"` 与 `tabindex="0"` 使用 |
| `mk-menu` | 面板内 | 菜单列表容器 |
| `mk-menu__group-title` | 分组首行 | 分组标题 |
| `mk-menu__item` / `__item__tag` | 条目 / 右侧 | 菜单项与右侧快捷键或类型标签 |
| `mk-menu__sep` | 分组之间 | 分隔线，role="separator" |

<!--mk-table aria="导航 · Dropdown 接口 属性表 3"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:dropdown` | 下拉组件开关 | open |
