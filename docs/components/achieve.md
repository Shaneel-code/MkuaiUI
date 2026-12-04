---
title: "Achieve 成就提示"
category: components
order: 12
source: "#docs/achieve"
---
# Achieve 成就提示

Achieve 用于提示里程碑、解锁或阶段完成等重要结果。提示从右上角滑入，默认显示 4 秒后自动收起；金色小标题、图标和主标题用于突出成就信息。图标和关闭按钮都可以按需省略；持续时间设为 0 时，提示会一直显示，直到用户将其关闭。组件支持成功、信息、注意和错误四种状态。

简短的操作结果使用 Snackbar；需要标题、正文或操作按钮的通知使用 Notify；等待任务完成时使用 Loading。四种反馈组件的区别见 [反馈组件选择指南](#docs/feedback-choice)。

## 使用方法

在触发元素上添加 `data-mk-achieve`，再通过 `data-mk-title`、`data-mk-message`、`data-mk-type` 和 `data-mk-duration` 设置标题、正文、状态和显示时长。

显示图标和金色小标题，4 秒后自动收起。

<!--mk-demo title="右上角滑入与自动收回"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary" type="button"
  data-mk-achieve
  data-mk-eyebrow="已完成"
  data-mk-title="首次构建通过"
  data-mk-message="配置、样式与脚本均已生成。"
  data-mk-type="success"
  data-mk-duration="4000">显示提示</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--primary" type="button"
  data-mk-achieve
  data-mk-eyebrow="已完成"
  data-mk-title="构建完成"
  data-mk-message="样式表与脚本已输出，共 2 个文件。"
  data-mk-type="success"
  data-mk-duration="4000">显示提示</button>
```

## 示例

### 无图标

省略图标格，只保留小标题、标题与说明，适合文案本身已经足够清楚时。

<!--mk-demo title="不带图标"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--outline" type="button"
  data-mk-achieve
  data-mk-icon="false"
  data-mk-eyebrow="已解锁"
  data-mk-title="新成就：整理达人"
  data-mk-message="归档文档目录，获得 1 枚徽章。"
  data-mk-type="info"
  data-mk-duration="4000">显示无图标提示</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--outline" type="button"
  data-mk-achieve
  data-mk-icon="false"
  data-mk-eyebrow="进度更新"
  data-mk-title="更新提示"
  data-mk-message="新版本已就绪，刷新页面即可获取。"
  data-mk-type="info"
  data-mk-duration="4000">显示无图标提示</button>
```

### 手动关闭

启用关闭按钮并将持续时间设为 0，提示保持显示，由用户点击关闭按钮收回；保留正数持续时间时，自动收回与手动关闭同时可用。

<!--mk-demo title="关闭按钮与常驻"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--outline" type="button"
  data-mk-achieve
  data-mk-closable="true"
  data-mk-eyebrow="注意"
  data-mk-title="徽章即将过期"
  data-mk-message="3 枚限时徽章将在 24 小时后失效。"
  data-mk-type="caution"
  data-mk-duration="0">显示可关闭提示</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--outline" type="button"
  data-mk-achieve
  data-mk-closable="true"
  data-mk-eyebrow="注意"
  data-mk-title="加载提示"
  data-mk-message="字体文件较大，首次加载会产生一次额外请求。"
  data-mk-type="caution"
  data-mk-duration="0">显示可关闭提示</button>
```

## 命名沿革

该组件在早期版本中称为 Alert。自 1.0 起，组件类名统一为 `mk-achieve`，旧类名不再兼容；`MKUI.achieve()`、`data-mk-achieve` 和 `mk:achieve` 事件的写法保持不变。

## API

### 属性

<!--mk-table aria="提示 · API 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-achieve` | 元素类 | — | 提示卡片，横向排布图标格、文案与关闭位 |
| `mk-achieve--success\|--info\|--caution\|--danger` | 语义变体 | `success` | 成功、信息、注意与错误图标色 |
| `mk-achieve--no-icon` | 修饰类 | — | 省略图标格，仅保留文案 |
| `mk-achieve-host` | 容器 | — | 右上角固定队列，脚本首次调用时创建 |
| `data-mk-achieve` | 声明式属性 | — | 点击按钮后弹出提示 |
| `data-mk-duration` | 毫秒 | `4000` | 自动收回时长，设为 0 表示常驻 |
| `data-mk-icon="false"` | 布尔属性 | `true` | 关闭左侧图标格 |
| `data-mk-closable="true"` | 布尔属性 | `false` | 显示右侧关闭按钮 |
| `data-mk-dismiss=".mk-achieve"` | 声明式属性 | — | 静态提示条中，点击关闭按钮移除自身 |

### 方法

<!--mk-table aria="提示 · API 方法表"-->
| 名称 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.achieve(options)` | eyebrow / title / message / type / duration / icon / closable | `mk-achieve` 元素 | 弹出右上角提示；duration 为 0 时常驻。type 支持 success、info、caution、danger，并接受 warning、error 两个别名，分别映射为 caution、danger |

```html
MKUI.achieve({
  eyebrow: "已完成",
  title: "构建完成",
  message: "样式表与脚本已输出。",
  type: "success",
  duration: 4000,
  icon: true,
  closable: false
});
```

### 事件

<!--mk-table aria="提示 · API 事件表"-->
| 名称 | 说明 |
| --- | --- |
| `mk:achieve` | 提示条挂载后触发，detail 携带 type、title 与 message |

### 子元素

<!--mk-table aria="提示 · API 子元素表"-->
| 名称 | 位置 | 说明 |
| --- | --- | --- |
| `mk-achieve__icon` | 左侧 | 40px 内凹图标格，可放 `mk-item-token` 或 `mk-ico` |
| `mk-achieve__body` | 主体 | 小标题、标题与说明容器 |
| `mk-achieve__eyebrow` | 首行 | 金色小标题，例如「已完成」 |
| `mk-achieve__title` | 标题行 | 状态名称 |
| `mk-achieve__desc` | 说明行 | 结果说明文本 |
| `mk-achieve__close` | 右侧 | 28px 凸起方块关闭位，仅在启用 closable 时出现 |
