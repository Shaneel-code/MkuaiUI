---
title: "Snackbar 消息条"
category: components
order: 62
source: "#docs/feedback-toast"
---
# Snackbar 消息条

Snackbar 用于显示简短的操作反馈，默认在指定容器内短暂出现后自动关闭，也可以设置为常驻、允许手动关闭或附带一个操作按钮。与 Actionbar 相比，Snackbar 有独立的背景卡片，并且可以提供后续操作；Actionbar 则只显示一行文字。四种反馈组件的区别见 [反馈组件选择指南](#docs/feedback-choice)。

## 使用方法

引入 `mkui.css` 和 `mkui.js`，在任意元素上挂 `data-mk-toast="文案"` 即可压入消息条；缺省显示在底部居中，脚本按位置建立独立容器，同位置内按序堆叠。

<!--mk-demo title="瞬时结果" id="snackbar-usage"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary mk-btn--sm" type="button" data-mk-toast="配置已保存">显示消息条</button>
<!--/mk-stage-->
```
<button data-mk-toast="配置已保存">显示消息条</button>
```

## 示例

### 位置

通过 `data-mk-toast-position` 指定容器位置，可选 `top-left`、`top-center`、`top-right`、`bottom-left`、`bottom-center` 与 `bottom-right`，缺省为 `bottom-center`。各位置使用独立容器，不互相覆盖。

<!--mk-demo title="六向定位" id="snackbar-position"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--ghost mk-btn--sm" type="button" data-mk-toast="消息条位于左上角" data-mk-toast-position="top-left">左上</button>
<button class="mk-btn mk-btn--ghost mk-btn--sm" type="button" data-mk-toast="消息条位于顶部居中" data-mk-toast-position="top-center">上中</button>
<button class="mk-btn mk-btn--ghost mk-btn--sm" type="button" data-mk-toast="消息条位于右上角" data-mk-toast-position="top-right">右上</button>
<button class="mk-btn mk-btn--ghost mk-btn--sm" type="button" data-mk-toast="消息条位于左下角" data-mk-toast-position="bottom-left">左下</button>
<button class="mk-btn mk-btn--ghost mk-btn--sm" type="button" data-mk-toast="消息条位于底部居中" data-mk-toast-position="bottom-center">下中</button>
<button class="mk-btn mk-btn--ghost mk-btn--sm" type="button" data-mk-toast="消息条位于右下角" data-mk-toast-position="bottom-right">右下</button>
<!--/mk-stage-->
```
<button data-mk-toast="消息条位于顶部居中" data-mk-toast-position="top-center">上中</button>
```

### 操作按钮

通过 `data-mk-toast-action="文案"` 在消息条右侧加入操作按钮。按钮点击后关闭消息条并派发 `mk:toast-action`；使用 `MKUI.toast` 时可通过 `action.onClick` 接入业务处理。

<!--mk-demo title="单条操作" id="snackbar-action"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary mk-btn--sm" type="button" data-mk-toast="文件已移入回收站" data-mk-toast-action="撤销" data-mk-toast-duration="5000">显示带操作消息条</button>
<!--/mk-stage-->
```
<button data-mk-toast="文件已移入回收站" data-mk-toast-action="撤销" data-mk-toast-duration="5000">显示带操作消息条</button>
```

### 可关闭

设置 `data-mk-toast-closable="true"` 后消息条右侧出现关闭按钮。需要用户自行处理时把 `data-mk-toast-duration` 设为 `0`，消息条保持到关闭按钮被点击或外部关闭生效。

<!--mk-demo title="手动关闭" id="snackbar-closable"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toast="构建日志已更新" data-mk-toast-closable="true" data-mk-toast-duration="0">显示可关闭消息条</button>
<!--/mk-stage-->
```
<button data-mk-toast="构建日志已更新" data-mk-toast-closable="true" data-mk-toast-duration="0">显示可关闭消息条</button>
```

### 文本行数

通过 `data-mk-toast-lines` 限制正文行数，取值为 `1` 至 `4`，`0` 表示不限制。超出部分截断并显示省略号，行数只约束文本，操作按钮与关闭按钮始终保留。

<!--mk-demo title="两行截断" id="snackbar-lines"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toast="同步任务已完成，新增 128 个文件，更新 36 个文件，跳过 12 个未变更文件。详细记录已写入本地日志，可在任务面板查看。" data-mk-toast-lines="2" data-mk-toast-duration="4000">显示两行消息条</button>
<!--/mk-stage-->
```
<button data-mk-toast="同步任务已完成，新增 128 个文件……" data-mk-toast-lines="2">显示两行消息条</button>
```

### 自动关闭延时

通过 `data-mk-toast-duration` 或 `MKUI.toast` 的 `options.duration` 指定停留毫秒数，到期后自动移除；`0` 表示常驻，缺省为 `2600`。同一容器内按序堆叠，不覆盖前一条。

<!--mk-demo title="五秒停留" id="snackbar-delay"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toast="5 秒后自动关闭" data-mk-toast-duration="5000">显示 5 秒消息条</button>
<!--/mk-stage-->
```
<button data-mk-toast="5 秒后自动关闭" data-mk-toast-duration="5000">显示 5 秒消息条</button>
```

### 点击外部区域关闭

设置 `data-mk-toast-outside="true"` 后，用户按下消息条以外的区域即可关闭当前消息条；消息条内部的操作与关闭按钮不会触发外部关闭。通常与 `data-mk-toast-duration="0"` 搭配使用。

<!--mk-demo title="外部关闭" id="snackbar-outside"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toast="点击消息条以外的区域关闭" data-mk-toast-outside="true" data-mk-toast-duration="0">显示外部关闭消息条</button>
<!--/mk-stage-->
```
<button data-mk-toast="点击消息条以外的区域关闭" data-mk-toast-outside="true" data-mk-toast-duration="0">显示外部关闭消息条</button>
```

### 语义色

通过 `data-mk-type` 设置消息条的语义，可选值包括 `success`、`info`、`warning` 与 `error`，缺省为 `success`。

<!--mk-demo title="成功、信息、注意与错误" id="snackbar-type"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary mk-btn--sm" type="button" data-mk-toast="配置已保存" data-mk-type="success">成功</button>
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toast="链接已复制" data-mk-type="info">信息</button>
<button class="mk-btn mk-btn--caution mk-btn--sm" type="button" data-mk-toast="配额即将用尽" data-mk-type="warning">注意</button>
<button class="mk-btn mk-btn--danger mk-btn--sm" type="button" data-mk-toast="写入失败" data-mk-type="error">错误</button>
<!--/mk-stage-->
```
<button data-mk-toast="写入失败" data-mk-type="error">错误</button>
```

## API

### 属性

<!--mk-table aria="提示 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data-mk-toast="文案"` | 声明式属性 | — | 点击后在指定位置的容器压入一条消息条 |
| `data-mk-type` | `success\|info\|warning\|error` | `success` | 消息条语义色 |
| `data-mk-toast-position` | `top-left\|top-center\|top-right\|bottom-left\|bottom-center\|bottom-right` | `bottom-center` | 容器位置 |
| `data-mk-toast-action="文案"` | 按钮文案 | — | 在消息条右侧加入操作按钮，点击后关闭并派发事件 |
| `data-mk-toast-closable` | `true\|false` | `false` | 显示关闭按钮 |
| `data-mk-toast-lines` | `0–4` | `0` | 正文最大行数，`0` 表示不限制 |
| `data-mk-toast-duration` | 毫秒 | `2600` | 自动关闭延时，`0` 表示常驻 |
| `data-mk-toast-outside` | `true\|false` | `false` | 点击消息条以外的区域关闭 |
| `mk-toast--error` / `--info` / `--warning` | 语义修饰类 | — | 静态消息条的语义色 |
| `mk-toast--clamp` | 行数修饰类 | — | 配合 `--mk-toast-lines` 截断正文 |

### 方法

<!--mk-table aria="提示 · API 属性表 2"-->
| 名称 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.toast(text, options)` | text 文案；options.type / duration / position / action / closable / lines / closeOnOutside；action 可传文案或 `{ label, onClick }` | `mk-toast` 元素 | 压入一条消息条，按 options 控制位置、操作、关闭与延时 |

### 事件

<!--mk-table aria="提示 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| `mk:toast` | 消息条压入后触发，detail 携带 message、type 与 position |
| `mk:toast-action` | 操作按钮点击后触发，detail 携带 message、type 与 action |
| `mk:toast-close` | 消息条开始关闭时触发，detail 携带 message、type 与 reason（timeout、action、close、outside） |

### 子元素

<!--mk-table aria="提示 · API 属性表 4"-->
| 名称 | 说明 |
| --- | --- |
| `mk-toast-host` | 按位置建立的固定容器，同位置消息条在其中排队 |
| `mk-toast` | 消息条本体，由脚本写入对应容器 |
| `mk-toast__text` | 正文，支持行数截断 |
| `mk-toast__action` | 可选操作按钮 |
| `mk-toast__close` | 可选关闭按钮 |
