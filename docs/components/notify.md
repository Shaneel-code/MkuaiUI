---
title: "Notify 通知"
category: components
order: 48
source: "#docs/feedback-notify"
---
# Notify 通知

Notify 用于展示需要用户阅读的通知，例如配置重新载入、任务异常或状态变化。通知以卡片形式显示在指定容器内，可包含图标、标题、正文和关闭按钮，默认 5 秒后自动关闭；将时长设为 0 后，卡片会一直保留，直到用户手动关闭。卡片结构也可静态复用，`--locked` 用于标记尚未达成或解锁的条目。只需提示一行操作结果时，改用 Actionbar 或 Achieve。四种反馈组件的区别见 [反馈组件选择指南](#docs/feedback-choice)。

## 使用方法

为触发器添加 `data-mk-notify` 与正文，标题、语义色与停留时长分别由 `data-mk-notify-title`、`data-mk-type`、`data-mk-notify-duration` 指定。

<!--mk-demo title="基础通知" id="notify-usage"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-notify="配置文件已重新载入。" data-mk-notify-title="同步完成">通知卡片</button>
<!--/mk-stage-->
```
<button data-mk-notify="配置文件已重新载入。" data-mk-notify-title="同步完成">通知卡片</button>
```

## 示例

### 自动关闭与常驻

<!--mk-demo title="默认关闭与常驻" badge="duration" id="notify-duration"-->
<!--mk-stage column-->
<div class="mk-row mk-gap-2">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-notify="配置文件被外部修改，建议重新载入。" data-mk-notify-title="同步提醒" data-mk-type="warning">自动关闭</button>
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-notify="构建产物已校验通过。" data-mk-notify-title="构建结果" data-mk-type="success" data-mk-notify-duration="0">常驻卡片</button>
</div>
<!--/mk-stage-->
```
<!-- 默认 5 秒自动关闭 -->
<button data-mk-notify="配置文件被外部修改。" data-mk-notify-title="同步提醒" data-mk-type="warning">通知</button>

<!-- 时长设为 0，保留到用户关闭 -->
<button data-mk-notify="构建产物已校验通过。" data-mk-notify-title="构建结果" data-mk-notify-duration="0">常驻卡片</button>
```

### 静态卡片

<!--mk-demo title="不依赖触发器的卡片结构" id="notify-static"-->
<!--mk-stage column-->
<div class="mk-notify-card mk-notify-card--success">
  <span class="mk-notify-card__icon mk-icon-tile"><span class="mk-ico mk-ico--star" aria-hidden="true"></span></span>
  <div class="mk-notify-card__body">
    <span class="mk-notify-card__title">同步完成</span>
    <p class="mk-notify-card__desc">配置文件已重新载入。</p>
  </div>
</div>
<div class="mk-notify-card mk-notify-card--locked">
  <span class="mk-notify-card__icon mk-icon-tile"><span class="mk-ico mk-ico--gear" aria-hidden="true"></span></span>
  <div class="mk-notify-card__body">
    <span class="mk-notify-card__title">构建结果</span>
    <p class="mk-notify-card__desc">卡片结构可静态复用。</p>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-notify-card mk-notify-card--success">
  <span class="mk-notify-card__icon mk-icon-tile">
    <span class="mk-ico mk-ico--star"></span>
  </span>
  <div class="mk-notify-card__body">
    <span class="mk-notify-card__title">同步完成</span>
    <p class="mk-notify-card__desc">配置文件已重新载入。</p>
  </div>
</div>
```

## API

<!--mk-table aria="提示 · Notify 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data-mk-notify="正文"` | 声明式属性 | — | 点击后在容器区域显示一张通知卡片 |
| `data-mk-notify-title` | 声明式属性 | 通知 | 卡片标题 |
| `data-mk-notify-duration` | 毫秒数 | 5000 | 自动关闭延时，0 表示保留到用户关闭 |
| `data-mk-type` | `success\|info\|warning\|error` | `success` | 卡片语义色 |
| `mk-notify-card` | 元素类 | — | 常驻卡片结构，可静态复用 |
| `mk-notify-card--locked` | 变体 | — | 未达成或未开启条目，压低对比度 |
| `mk-notify-card--success\|info\|warning\|error` | 语义变体 | — | 标题与图标着色 |

<!--mk-table aria="提示 · Notify 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-notify-card__icon` | 左侧 | 图标位，可放 `mk-ico` 或复用 `mk-icon-tile` |
| `mk-notify-card__body` | 主体 | 标题与描述容器 |
| `mk-notify-card__title` / `__desc` | 主体 | 卡片标题与说明 |
| `mk-notify-card__close` | 右侧 | 关闭入口，可选 |

<!--mk-table aria="提示 · Notify 接口 属性表 3"-->
| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.notify(options)` | title / message / type / duration | 元素 | 显示一张通知卡片，默认 5 秒后自动关闭，duration 为 0 时常驻 |
