---
title: "Feedback 反馈组件选择指南"
category: components
order: 20
source: "#docs/feedback-choice"
---
# 反馈组件选择指南

操作完成后，页面需要向用户说明结果。MkuaiUI 提供四种反馈组件，分别适合不同长度、重要程度和交互需求。可以先根据下表选择，再查看对应组件的用法。

## 对照表

| 组件 | 出现位置 | 停留方式 | 可携带操作 | 适合的场景 |
| --- | --- | --- | --- | --- |
| [Actionbar 动作栏](#docs/actionbar) | 容器底部或视口底部，单行 | 到时自动收起，不排队 | 否 | 连续操作中的轻量确认，如「已保存」「已复制」 |
| [Snackbar 消息条](#docs/feedback-toast) | 容器内按位置堆叠 | 到时收回，可手动关闭 | 一条 | 结果加一个后续动作，如「已删除 · 撤销」 |
| [Notify 通知](#docs/feedback-notify) | 容器区域的卡片列表 | 默认 5 秒，可常驻 | 关闭入口 | 需要读完的信息，如「配置已重新载入」 |
| [Achieve 成就提示](#docs/achieve) | 页面右上角，滑入滑出 | 默认 4 秒，可常驻 | 关闭入口 | 里程碑、解锁与阶段完成 |

## 选择顺序

1. 信息只有一行、不需要用户做任何事：用 Actionbar。
2. 操作结果需要提供撤销或其他后续操作时，使用 Snackbar，并将操作按钮放在消息条中。
3. 信息有标题和正文、用户可能要读几秒：用 Notify。
4. 信息属于整页操作的结果，与某个局部区域无关：用 Achieve。
5. 需要用户明确作答才能继续：以上都不合适，改用 Dialog 或 `MKUI.confirm()`。

## 避免同时弹出

建议避免同时显示多种反馈。Actionbar 和 Snackbar 都出现在底部，同时显示容易互相遮挡；Notify 和 Achieve 同时弹出，也会让用户难以判断消息对应哪项操作。新反馈出现前，可以先关闭或替换仍在显示的旧消息。

## 使用方法

点击下面的按钮可以分别查看四种反馈的显示位置和停留时间。具体属性和脚本参数请参阅各组件章节。

<!--mk-demo title="四种反馈的形态对比" badge="可连续触发" id="feedback-choice-demo"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-actionbar="已保存">Actionbar</button>
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toast="已删除该条目">Snackbar</button>
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-notify="配置已重新载入。" data-mk-notify-title="同步完成">Notify</button>
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-achieve data-mk-title="构建完成" data-mk-message="样式表与脚本已输出。" data-mk-type="success">Achieve</button>
<!--/mk-stage-->
```
<button data-mk-actionbar="已保存">Actionbar</button>
<button data-mk-toast="已删除该条目">Snackbar</button>
<button data-mk-notify="配置已重新载入。" data-mk-notify-title="同步完成">Notify</button>
<button data-mk-achieve data-mk-title="构建完成" data-mk-type="success">Achieve</button>
```

## 页面级用法与脚本入口

四种反馈都支持通过 `data-mk-*` 属性声明，也可以在 JavaScript 中调用。Achieve 使用 `data-mk-achieve` 或 `MKUI.achieve(options)`；其他三种分别使用 `MKUI.actionbar()`、`MKUI.toast()` 和 `MKUI.notify()`。
