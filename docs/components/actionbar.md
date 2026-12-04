---
title: "Actionbar 动作栏"
category: components
order: 11
source: "#docs/actionbar"
---
# Actionbar 动作栏

Actionbar 用于显示简短、即时的操作反馈。它通常出现在屏幕底部，以单行文字呈现，没有背景和边框，默认居中显示，并可设置强调或弱化语气。提示到时自动收起，不占用页面布局，也不会排队等待。放在指定容器中时，提示会显示在容器底部；以 body 为容器时，则固定在视口底部，并默认向上偏移 88px，以避开底部导航或工具栏。显示时机和文案由调用方决定，调用入口为 `MKUI.actionbar(host, text, options)`。

只需显示一行结果、且不需要提供撤销操作时，适合使用 Actionbar。需要附带操作按钮或较长说明时，选择 Snackbar 或 Notify。更多区别见 [反馈组件选择指南](#docs/feedback-choice)。

## 使用方法

为容器添加 `data-mk-actionbar-host`，再调用 `MKUI.actionbar(host, text, options)` 设置提示内容和显示选项。以 `body` 为容器时，提示会固定在视口底部。

<!--mk-demo title="按钮触发 · 底部居中提示" badge="1.8s" id="actionbar-demo"-->
<!--mk-stage screen-->
<button type="button" class="mk-btn mk-btn--secondary" data-mk-actionbar="设置已保存">触发动作</button>
<!--/mk-stage-->
```
<div data-mk-actionbar-host>
  <button class="mk-btn mk-btn--secondary" data-mk-actionbar="设置已保存">触发动作</button>
</div>
```

## 示例

### 强调语气

添加 `data-mk-actionbar-tone="gold"` 可突出提示文字，适合强调重要结果或需要用户留意的信息。

<!--mk-demo title="强调文本" id="actionbar-gold-demo"-->
<!--mk-stage screen-->
<button type="button" class="mk-btn mk-btn--primary" data-mk-actionbar="附近还有未保存的修改，暂时不能离开" data-mk-actionbar-tone="gold">触发强调动作</button>
<!--/mk-stage-->
```
<button data-mk-actionbar="附近还有未保存的修改，暂时不能离开" data-mk-actionbar-tone="gold">触发强调动作</button>
```

## API

<!--mk-table aria="提示 · Actionbar 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 说明 |
| --- | --- | --- |
| `mk-actionbar` | 元素类 | 无底纹单行提示，多行时纵向排列并居中 |
| `mk-actionbar--overlay` / `--fixed` | 变体 | 容器内底部居中 / 视口底部居中（默认抬高 88px） |
| `mk-actionbar__line--gold` / `--dim` | 修饰 | 强调文本 / 弱化说明 |
| `--mk-actionbar-offset` | CSS 变量 | 容器内（overlay）距底距离，默认 20px |
| `--mk-actionbar-offset-fixed` | CSS 变量 | 固定于视口（fixed）时的距底距离，默认 88px |
| `is-visible` | 状态类 | 显示态，透明度与位移过渡后自动移除 |
| `data-mk-actionbar="文案"` | 声明式属性 | 点击元素即在容器 `data-mk-actionbar-host` 触发 |
| `data-mk-actionbar-tone` | 声明式属性 | `plain` / `gold` / `dim`，缺省 plain |
| `MKUI.actionbar(host, text, options)` | 方法 | host 缺省为 body；options 支持 tone 与 duration |
| 自动收起 | 运行时行为 | 到时移除，同一容器只保留一条 |
