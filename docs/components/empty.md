---
title: "Empty 空状态"
category: components
order: 32
source: "#docs/progress-empty"
---
# Empty 空状态

空状态用于说明当前区域为什么没有内容，并告诉用户接下来可以做什么。首次使用、筛选无结果和加载失败应分别说明原因，而不是一律显示「暂无数据」。加载中使用 Skeleton 或 Loading，错误信息则使用 Achieve 或 Notify。

## 三种空状态

- 首次空白：还没有任何数据，文案说明能做什么，并给出主操作。
- 筛选无结果：说明当前条件没有匹配项，提供清除筛选的入口。
- 加载失败：说明失败原因并提供重试，不要与空数据混用同一个插画。

Empty 只负责呈现当前没有内容的状态。加载过程使用 Skeleton 或 Loading；需要说明错误原因时，使用 Achieve 或 Notify。


## 使用方法

为容器添加 `mk-empty`，图标位使用 `mk-empty__icon`，下方放入说明与主操作按钮。

<!--mk-demo title="搜索无结果" id="empty-usage"-->
<!--mk-stage-->
<div class="mk-empty">
  <span class="mk-empty__icon"><span class="mk-ico mk-ico--lg mk-ico--search" aria-hidden="true"></span></span>
  <span class="mk-empty__title">没有找到匹配结果</span>
</div>
<!--/mk-stage-->
```
<div class="mk-empty">
  <span class="mk-empty__icon"><span class="mk-ico mk-ico--lg mk-ico--search"></span></span>
  <span class="mk-empty__title">没有找到匹配结果</span>
</div>
```

## 示例

### 说明与操作

补充说明与操作入口按需添加，操作位置可放按钮或链接。

<!--mk-demo title="说明与主操作" id="empty-action"-->
<!--mk-stage-->
<div class="mk-empty">
  <span class="mk-empty__icon"><span class="mk-ico mk-ico--lg mk-ico--search" aria-hidden="true"></span></span>
  <span class="mk-empty__title">没有找到匹配结果</span>
  <p class="mk-empty__text">调整关键词后重新检索。</p>
  <div class="mk-empty__action">
    <button type="button" class="mk-btn mk-btn--secondary mk-btn--sm">清除筛选</button>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-empty">
  <span class="mk-empty__icon">…</span>
  <span class="mk-empty__title">没有找到匹配结果</span>
  <p class="mk-empty__text">调整关键词后重新检索。</p>
  <div class="mk-empty__action">…操作按钮…</div>
</div>
```

## API

<!--mk-table aria="状态 · Empty 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-empty` | 元素类 | — | 空状态容器，居中排布图标、标题与说明 |

<!--mk-table aria="状态 · Empty 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-empty__icon` | 顶部 | 图标容器 |
| `mk-empty__title` | 主体 | 空状态标题 |
| `mk-empty__text` | 标题下方 | 补充说明 |
| `mk-empty__action` | 底部 | 操作按钮位 |
