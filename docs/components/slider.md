---
title: "Slider 滑块"
category: components
order: 60
source: "#docs/slider"
---
# Slider 滑块

滑块在一个区间内选择一个数值，拖动或用方向键调整，适合音量、亮度、缩放这类连续取值。需要同时选上下限时用 RangeSlider，刻度与读数按需叠加。

## 使用方法

为容器添加 `mk-slider`，内部放入带 `mk-slider__input` 的 `input[type=range]`；刻度、指示器与步进通过容器属性叠加。

默认只保留轨道与滑块，不显示读数。需要展示当前值时，可在容器内加入 `mk-slider__value`。

<!--mk-demo title="默认" id="form-range-demo"-->
<!--mk-stage column-->
<div class="mk-slider">
  <input class="mk-slider__input" type="range" min="0" max="100" value="48" aria-label="缩放比例">
</div>
<!--/mk-stage-->
```
<div class="mk-slider">
  <input class="mk-slider__input" type="range" min="0" max="100" value="48" aria-label="缩放比例">
</div>
```

## 示例

### 数值指示器

在容器上添加 `data-indicator`，滑块上方会出现跟随滑块移动的数值气泡；`data-suffix` 用于追加单位。气泡只在拖动或键盘调整时淡入，停止操作、失焦或指针离开滑块后淡出。

<!--mk-demo title="拖动时淡入"-->
<!--mk-stage column-->
<div class="mk-slider" data-indicator data-suffix="%">
  <input class="mk-slider__input" type="range" min="0" max="100" value="48" aria-label="带指示器的缩放比例">
</div>
<!--/mk-stage-->
```
<div class="mk-slider" data-indicator data-suffix="%">
  <input class="mk-slider__input" type="range" min="0" max="100" value="48" aria-label="带指示器的缩放比例">
</div>
```

### 刻度

在容器上添加 `data-ticks="5"`，脚本会在轨道下方生成等距刻线。数量支持 2–21，首尾刻线对齐轨道两端，刻度仅作视觉参照，不改变取值。

<!--mk-demo title="五格刻线"-->
<!--mk-stage column-->
<div class="mk-slider" data-ticks="5" data-suffix="%">
  <input class="mk-slider__input" type="range" min="0" max="100" value="48" aria-label="带刻度的缩放比例">
</div>
<!--/mk-stage-->
```
<div class="mk-slider" data-ticks="5" data-suffix="%">
  <input class="mk-slider__input" type="range" min="0" max="100" value="48" aria-label="带刻度的缩放比例">
</div>
```

### 禁用状态

在原生输入框上添加 `disabled`。轨道、滑块与常驻读数会同步压暗，拖动、点击和键盘操作全部停止，数值气泡不会出现。

<!--mk-demo title="不可交互"-->
<!--mk-stage column-->
<div class="mk-slider" data-suffix="%">
  <input class="mk-slider__input" type="range" min="0" max="100" value="32" disabled aria-label="禁用示例">
  <span class="mk-slider__value">32%</span>
</div>
<!--/mk-stage-->
```
<div class="mk-slider" data-suffix="%">
  <input class="mk-slider__input" type="range" min="0" max="100" value="32" disabled aria-label="禁用示例">
  <span class="mk-slider__value">32%</span>
</div>
```

### 步进间隔

步进由原生 `step` 属性控制，拖动、方向键和刻度都会按同一间隔对齐。右侧 `mk-slider__value` 是可选的常驻读数。

<!--mk-demo title="每格 10"-->
<!--mk-stage column-->
<div class="mk-slider" data-suffix="%">
  <input class="mk-slider__input" type="range" min="0" max="100" step="10" value="50" aria-label="步进缩放比例">
  <span class="mk-slider__value">50%</span>
</div>
<!--/mk-stage-->
```
<div class="mk-slider" data-suffix="%">
  <input class="mk-slider__input" type="range" min="0" max="100" step="10" value="50" aria-label="步进缩放比例">
  <span class="mk-slider__value">50%</span>
</div>
```

### 组合

能力按属性叠加，不需要额外变体类。下面将“指示器 + 刻度 + 步进”组合在同一个滑块上。

<!--mk-demo title="多能力组合"-->
<!--mk-stage column-->
<div class="mk-slider" data-indicator data-ticks="5" data-suffix="%">
  <input class="mk-slider__input" type="range" min="0" max="100" step="10" value="50" aria-label="组合缩放比例">
</div>
<!--/mk-stage-->
```
<div class="mk-slider" data-indicator data-ticks="5" data-suffix="%">
  <input class="mk-slider__input" type="range" min="0" max="100" step="10" value="50" aria-label="组合缩放比例">
</div>
```

## API

<!--mk-table aria="滑块 Slider · Slider 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-slider` | 元素类 | — | 单值滑块容器，横向排布轨道与可选读数 |
| `mk-slider__input` | 元素类 | — | 原生 `input[type=range]`，取值与键盘操作由浏览器承担 |
| `data-indicator` | 声明式属性 | 无 | 生成上方数值气泡，拖动或键盘调整时淡入，停止操作、失焦或指针离开后淡出 |
| `data-ticks` | 声明式属性 | 无 | 生成刻度，取 2–21；未写数量时按 5 条生成 |
| `data-suffix` | 声明式属性 | 空 | 气泡与常驻读数的单位后缀 |
| `min` / `max` / `step` / `value` | 原生属性 | — | 取值范围、步长与初始值 |
| `disabled` | 原生属性 | 无 | 禁用拖动、点击与键盘操作，并压暗轨道和滑块 |
| `aria-label` | ARIA 属性 | — | 滑块用途，无可见标签时必填 |

<!--mk-table aria="滑块 Slider · Slider 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-slider__control` | 轨道容器 | 由脚本自动生成；有指示器或刻度时承载绝对定位层 |
| `mk-slider__indicator` | 轨道上方 | 数值气泡，由 `data-indicator` 生成 |
| `mk-slider__ticks` | 轨道下方 | 刻度层，由 `data-ticks` 生成 |
| `mk-slider__value` | 右侧 | 可选的常驻读数，随拖动同步写入 |

<!--mk-table aria="滑块 Slider · Slider 接口 属性表 3"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:input` | 拖动或键盘调整时取值变化 | value：当前数值 |
| `mk:change` | 取值提交后 | value：当前数值 |
