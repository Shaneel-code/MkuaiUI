---
title: "Tooltip 气泡提示"
category: components
order: 73
source: "#docs/feedback-tip"
---
# Tooltip 气泡提示

Tooltip 在鼠标悬停或键盘聚焦时显示简短说明，适合解释按钮或图标的用途。它不适合放置可点击内容或较长说明；这类内容请使用 Popconfirm 或 Panel。触屏设备不支持悬停，重要信息应直接显示在页面上。

## 两种提示

- 简单提示：一句话说明按钮或图标的作用，用 `data-mk-tip` 即可，悬停与键盘聚焦都会显示，移开或按 `Esc` 收起。
- 复杂提示：需要标题、多行说明或可点击内容时，请改用 Popconfirm 或 Panel。


## 使用方法

引入 `mkui.css` 和 `mkui.js`，在触发元素上添加 `data-mk-tip="文案"`。鼠标悬停或键盘聚焦时，脚本会显示对应的提示气泡。

<!--mk-demo title="Plain tooltip" id="tooltip-usage"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-tip="提示气泡由脚本生成">悬停查看</button>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--secondary mk-btn--sm" data-mk-tip="提示气泡由脚本生成">悬停查看</button>
```

## 示例

### 位置

通过 `data-mk-tip-pos` 设置气泡方位，取值为 `top` 或 `bottom`，缺省为上方。

<!--mk-demo title="上方与下方" id="tooltip-placement"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-tip="位于触发元素上方" data-mk-tip-pos="top">上方提示</button>
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-tip="位于触发元素下方" data-mk-tip-pos="bottom">下方提示</button>
<!--/mk-stage-->
```
<button data-mk-tip="位于触发元素下方" data-mk-tip-pos="bottom">下方提示</button>
```

### 富文本提示

在触发元素上添加 `data-mk-tip-item`，即可使用结构化提示。浮层内容放在 `mk-tip__panel` 中，可包含标题、说明和元信息；边框与标题颜色可通过 `--common`（普通）或 `--rare`（强调）设置。

<!--mk-demo title="版本与状态提示" id="tooltip-rich"-->
<!--mk-stage-->
<div class="mk-row mk-gap-2">
  <button type="button" class="mk-btn mk-btn--secondary mk-btn--sm" data-mk-tip-item aria-label="构建产物，版本 1.0.0">
    构建产物
    <span class="mk-tip__panel mk-tip__panel--common">
      <span class="mk-tip__title">构建产物</span>
      <span class="mk-tip__line">版本 1.0.0</span>
      <span class="mk-tip__meta">状态：稳定</span>
    </span>
  </button>
  <button type="button" class="mk-btn mk-btn--secondary mk-btn--sm" data-mk-tip-item aria-label="实验版本，分支 next">
    实验版本
    <span class="mk-tip__panel mk-tip__panel--rare">
      <span class="mk-tip__title">实验版本</span>
      <span class="mk-tip__line">分支：next</span>
      <span class="mk-tip__line mk-tip__line--gold">包含未发布改动</span>
      <span class="mk-tip__meta">状态：实验</span>
    </span>
  </button>
</div>
<!--/mk-stage-->
```
<button class="mk-btn mk-btn--secondary mk-btn--sm" data-mk-tip-item aria-label="构建产物，版本 1.0.0">
  构建产物
  <span class="mk-tip__panel mk-tip__panel--common">
    <span class="mk-tip__title">构建产物</span>
    <span class="mk-tip__line">版本 1.0.0</span>
    <span class="mk-tip__meta">状态：稳定</span>
  </span>
</button>
```

## API

### 属性

<!--mk-table aria="提示 · API 属性表 5"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data-mk-tip="文案"` | 声明式属性 | — | 纯文本气泡内容，悬停或聚焦时显示 |
| `data-mk-tip-pos` | `top\|bottom` | `top` | 气泡方位；`bottom` 时由脚本追加 `mk-tip--bottom` |
| `data-mk-tip-item` | 声明式属性 | — | 切换为富文本提示格式，浮层由 `mk-tip__panel` 承载 |
| `mk-tip` / `mk-tip--bottom` | 状态类 | — | 运行时由脚本补写；默认向上，不加修饰类 |
| `aria-label` | 文本 | — | 纯图标触发元素的名称，同时作为富文本提示的无障碍描述 |

### 子元素

<!--mk-table aria="提示 · API 属性表 6"-->
| 名称 | 说明 |
| --- | --- |
| `mk-tip__panel` | 富文本提示的浮层容器 |
| `mk-tip__panel--common` / `--rare` | 强调档配色：边框取 `--mk-rarity-common` / `--mk-rarity-rare`，标题同步着色；其余档位覆写这两处即可 |
| `mk-tip__title` | 提示标题 |
| `mk-tip__line` / `--gold` | 说明行与金色强调行 |
| `mk-tip__meta` | 底部元信息，如状态、版本 |
