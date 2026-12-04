---
title: "Drawer 抽屉导航栏"
category: components
order: 30
source: "#docs/dialog-drawer"
---
# Drawer 抽屉导航栏

Drawer 会从视口边缘滑出，适合放置筛选条件、详情或临时操作。打开时会锁定背景滚动。它是通用抽屉容器；用于站点多级导航的分组侧栏请使用 NavigationDrawer。

## 与其它导航组件的分工

| 组件 | 位置 | 承担的内容 |
| --- | --- | --- |
| Drawer | 侧边，由按钮触发 | 详情、筛选或临时操作面板 |
| NavigationDrawer | 侧边，常驻或窄屏变抽屉 | 分组导航链接 |
| NavigationRail | 左侧窄栏 | 桌面宽屏的一级导航 |
| NavigationBar | 底部 | 移动端的一级导航 |
| BottomAppBar | 底部 | 操作集合与中央主操作 |
| TopAppBar | 顶部 | 品牌与主导航 |

两者的区别在于用途：页面导航链接使用 Navigation 系列；筛选、详情和临时操作等内容放在 Drawer 中。


## 使用方法

触发器添加 `data-mk-toggle="drawer"` 并用 `data-mk-target` 指向抽屉；抽屉使用 `mk-drawer`，方位由 `mk-drawer--left` 或 `mk-drawer--right` 二选一。

<!--mk-demo title="侧向面板" id="drawer"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="drawer" data-mk-target="#doc-drawer">打开抽屉导航栏</button>
<!--/mk-stage-->
```
<button data-mk-toggle="drawer" data-mk-target="#doc-drawer">打开抽屉导航栏</button>

<div class="mk-drawer mk-drawer--right" id="doc-drawer" role="dialog" aria-modal="true" hidden>
  <div class="mk-drawer__cover" data-mk-close></div>
  <div class="mk-drawer__panel">
    <div class="mk-drawer__head">
      <h3 class="mk-modal__title">标题</h3>
      <button class="mk-modal__close" type="button" data-mk-close aria-label="关闭">
        <span class="mk-ico mk-ico--close" aria-hidden="true"></span>
      </button>
    </div>
    <div class="mk-drawer__body">导航或详情内容</div>
  </div>
</div>
```

## API

<!--mk-table aria="浮层 · Drawer 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data-mk-toggle="drawer"` + `data-mk-target="#id"` | 声明式属性 | — | 点击展开抽屉导航栏，再次点击切换关闭 |
| `mk-drawer--left\|right` | 方位变体 | — | 显式二选一：left 左侧滑入，right 右侧滑入 |
| `mk-drawer--nav` | 变体 | — | 导航型变体，窄屏下承载侧边导航，链接跳转后自动收起 |
| `data-mk-close` | 声明式属性 | — | 遮罩与关闭按钮均可挂载；`data-mk-static` 同样生效 |

<!--mk-table aria="浮层 · Drawer 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-drawer__cover` | 背景层 | 遮罩，默认挂载 data-mk-close |
| `mk-drawer__panel` | 面板 | 抽屉导航栏主体，外轮廓与对话框面板一致 |
| `mk-drawer__head` | 头部 | 标题栏，复用对话框头部的压暗底、内高光、白色标题与硬投影 |
| `mk-drawer__body` | 主体 | 内容区 |

<!--mk-table aria="浮层 · Drawer 接口 属性表 3"-->
| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.drawer(target, options)` | 选择器或元素；options 仅 static | 实例控制对象 | 返回 `open()`、`close()`、`toggle()`、`isOpen()`；重复调用会合并 options 并复用实例 |

<!--mk-table aria="浮层 · Drawer 接口 属性表 4"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:drawer:open` / `mk:drawer:opened` | 抽屉导航栏开始打开 / 打开动画结束后 | { inst, instance } |
| `mk:drawer:close` / `mk:drawer:closed` | 抽屉导航栏开始关闭 / 关闭动画结束后 | { inst, instance } |
