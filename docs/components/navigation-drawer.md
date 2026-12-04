---
title: "NavigationDrawer 侧边抽屉栏"
category: components
order: 46
source: "#docs/nav-sidenav"
---
# NavigationDrawer 侧边抽屉栏

NavigationDrawer 用于组织站点的多级导航。链接按分组排列，点击分组标题可展开或收起；当前页面以左侧主色条标记。窄屏下，它会改为抽屉形式显示。需要临时展示筛选条件或详情内容时，请使用通用的 Drawer。

## 使用方法

为容器添加 `mk-sidenav`，每个分组使用 `mk-sidenav__group` 与 `mk-sidenav__head`，链接放在 `mk-sidenav__links` 内，展开状态写在 `aria-expanded`。

<!--mk-demo title="分组与选中项" id="sidenav"-->
<!--mk-stage-->
<nav class="mk-sidenav" aria-label="示例侧边栏">
  <div class="mk-sidenav__group" data-expanded="true">
    <button type="button" class="mk-sidenav__head" aria-expanded="true">
      <span class="mk-ico mk-ico--home" aria-hidden="true"></span>
      <span class="mk-sidenav__head-label">分组</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-sidenav__links">
      <a href="#docs/navigation-bar" class="is-active"><span class="mk-sidenav__label">当前项</span></a>
      <a href="#docs/navigation-bar"><span class="mk-sidenav__label">同级项</span></a>
      <a href="#docs/navigation-bar"><span class="mk-sidenav__label">同级项</span></a>
    </div>
  </div>
  <div class="mk-sidenav__group" data-expanded="false">
    <button type="button" class="mk-sidenav__head" aria-expanded="false">
      <span class="mk-ico mk-ico--dots" aria-hidden="true"></span>
      <span class="mk-sidenav__head-label">另一分组</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-sidenav__links">
      <a href="#docs/navigation-bar"><span class="mk-sidenav__label">延伸项</span></a>
    </div>
  </div>
</nav>
<!--/mk-stage-->
```
<nav class="mk-sidenav" aria-label="侧边导航">
  <div class="mk-sidenav__group" aria-expanded="true">
    <button type="button" class="mk-sidenav__head" aria-expanded="true">
      <span class="mk-ico mk-ico--home" aria-hidden="true"></span>
      <span class="mk-sidenav__head-label">分组</span>
      <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
    </button>
    <div class="mk-sidenav__links">
      <a href="#" class="is-active"><span class="mk-sidenav__label">当前项</span></a>
      <a href="#"><span class="mk-sidenav__label">同级项</span></a>
    </div>
  </div>
</nav>
```

## API

<!--mk-table aria="导航 · SideNav 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-sidenav` | 元素类 | — | 侧边导航容器 |
| `mk-sidenav__group` | 子元素 | — | 可折叠分组，`aria-expanded` 表达展开 / 收起态 |
| `aria-expanded` | ARIA 属性 | `false` | 分组默认状态：`true` 默认展开，`false` 默认折叠；组根节点与组头按钮需保持一致 |
| `mk-sidenav__head` | 子元素 | — | 分组标题按钮，含分组图标、标题文字与展开箭头 |
| `mk-sidenav__head-label` | 子元素 | — | 分组标题文字包裹层 |
| `mk-sidenav__links` | 子元素 | — | 分组下属链接容器，展开收起按实测内容高度补间（0.32s ease-in-out），中途反向从当前高度续补；展开时透明度从 0 渐显，收起只随高度裁切；上内边距承担组内间距，末帧隐藏不影响下方排版；箭头旋转 180°，减少动态偏好下直接切换 |
| `mk-sidenav__label` | 子元素 | — | 链接文字包裹层 |
| `is-active` | 运行时类 | — | 当前项左侧绿色指示条，内嵌浅底与对角 recess 描边 |
| `mk-drawer--nav` | 变体 | — | 窄屏抽屉导航栏 |

<!--mk-table aria="导航 · SideNav 接口 属性表 2"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:sidenav-group` | 分组切换时在分组根节点派发 | expanded：切换后的展开状态 |
