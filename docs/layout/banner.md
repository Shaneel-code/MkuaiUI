---
title: "Banner 公告条"
category: layout
order: 3
source: "#docs/shell-banner"
---
# Banner 公告条

公告条固定在页面顶部，用于持续展示站点级消息，例如版本发布、维护安排或活动通知。用户关闭后，公告条会从页面布局中移除。操作完成后的即时反馈更适合使用 Achieve 或 Snackbar。

## 使用方法

为容器添加 `mk-banner`，直接放入说明文本与操作链接；高对比场景追加 `mk-banner--dark`。

<!--mk-demo title="站点级通知" id="banner"-->
<!--mk-stage-->
<div class="mk-banner">
  <span>版本 {{version}} 已发布</span>
  <a class="mk-btn mk-btn--secondary mk-btn--sm" href="#docs/shell">查看变更</a>
</div>
<!--/mk-stage-->
```
<div class="mk-banner">
  <span>版本 {{version}} 已发布</span>
  <a class="mk-btn mk-btn--secondary mk-btn--sm" href="#">查看变更</a>
</div>
```

## 示例

### 深色表面

<!--mk-demo title="高对比提示"-->
<!--mk-stage-->
<div class="mk-banner mk-banner--dark">
  <span>维护窗口：周六 02:00–04:00</span>
  <a class="mk-btn mk-btn--outline mk-btn--sm" href="#docs/shell">详情</a>
</div>
<!--/mk-stage-->
```
<div class="mk-banner mk-banner--dark">
  <span>维护窗口：周六 02:00–04:00</span>
  <a class="mk-btn mk-btn--outline mk-btn--sm" href="#">详情</a>
</div>
```

## API

<!--mk-table aria="SiteShell 站点外壳 · Banner 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-banner` | 元素类 | — | 站点级公告条，单行排布文案与动作 |
| `mk-banner--dark` | 变体 | — | 深色表面，用于高对比提示 |

<!--mk-table aria="SiteShell 站点外壳 · Banner 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| 无专属子类名 | 内部 | 文案与按钮链接按行内间距排布，可直接放置 span 与按钮 |
