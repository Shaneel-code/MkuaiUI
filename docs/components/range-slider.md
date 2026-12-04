---
title: "RangeSlider 范围滑块"
category: components
order: 54
source: "#docs/range-slider"
---
# RangeSlider 范围滑块

RangeSlider 使用两个滑块分别设置最小值和最大值，适合价格区间或时间范围筛选。两个滑块不会互相穿越，拖动、方向键和刻度都遵循相同的步进规则。只需选择单个数值时，使用 Slider。

## 属性索引

| 属性 | 作用 | 说明 |
| --- | --- | --- |
| `min` / `max` | 取值区间 | 缺省为 0 到 100 |
| `step` | 步长 | 拖动与方向键共用同一粒度 |
| `data-start` / `data-end` | 双滑块初值 | 顺序颠倒时自动交换 |
| `data-ticks` | 刻度 | 按区间等分绘制 |
| `data-indicator` | 浮出读数 | 拖动时跟随手柄，松开后隐藏 |

双滑块互相约束：拖到对侧时停在相邻位置，不会穿越。键盘操作与单值滑块一致，左右方向键按 `step` 调整，`Home` / `End` 跳到区间两端。


## 使用方法

为容器添加 `mk-range`，在 `mk-range__track` 中放置填充层与两个 `mk-range__thumb`，范围与初值写在 `data-min`、`data-max`、`data-start`、`data-end`。

默认只保留轨道、选中区间与两个滑块，不显示读数。需要常驻读数时，在容器内加入 `mk-range__value`。

<!--mk-demo title="双滑块，无附加标记" id="range-slider-demo"-->
<!--mk-stage column-->
<div class="mk-range" data-mk-range data-min="0" data-max="100" data-start="30" data-end="70">
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-range" data-mk-range data-min="0" data-max="100" data-start="30" data-end="70">
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
</div>
```

## 示例

### 禁用状态

容器添加 `data-disabled` 或 `aria-disabled="true"`。轨道、选中区间、滑块与读数同步压暗，拖动、点击与键盘操作全部停止，滑块退出 Tab 顺序。

<!--mk-demo title="不可交互" id="range-slider-disabled-demo"-->
<!--mk-stage column-->
<div class="mk-range" data-mk-range data-min="0" data-max="100" data-start="20" data-end="60" data-suffix="%" data-disabled>
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
  <span class="mk-range__value">20% – 60%</span>
</div>
<!--/mk-stage-->
```
<div class="mk-range" data-mk-range data-min="0" data-max="100"
  data-start="20" data-end="60" data-suffix="%" data-disabled>
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
  <span class="mk-range__value">20% – 60%</span>
</div>
```

### 范围

`data-min` 与 `data-max` 定义轨道两端的可用取值，默认 0–100。下方将范围设为 0–1000，初始区间为 200–800。

<!--mk-demo title="自定义 0–1000" id="range-slider-bounds-demo"-->
<!--mk-stage column-->
<div class="mk-range" data-mk-range data-min="0" data-max="1000" data-start="200" data-end="800" data-suffix=" MB">
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
  <span class="mk-range__value">200 MB – 800 MB</span>
</div>
<!--/mk-stage-->
```
<div class="mk-range" data-mk-range data-min="0" data-max="1000"
  data-start="200" data-end="800" data-suffix=" MB">
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
  <span class="mk-range__value">200 MB – 800 MB</span>
</div>
```

### 步进间隔

`data-step` 控制拖动、方向键与取值的对齐间隔，默认 1。下方每格 10，两侧滑块只会落在 10 的整数倍上。

<!--mk-demo title="每格 10" id="range-slider-step-demo"-->
<!--mk-stage column-->
<div class="mk-range" data-mk-range data-min="0" data-max="100" data-step="10" data-start="20" data-end="80" data-suffix="%">
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
  <span class="mk-range__value">20% – 80%</span>
</div>
<!--/mk-stage-->
```
<div class="mk-range" data-mk-range data-min="0" data-max="100"
  data-step="10" data-start="20" data-end="80" data-suffix="%">
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
  <span class="mk-range__value">20% – 80%</span>
</div>
```

### 刻度标记

容器添加 `data-ticks="5"`，轨道下方生成等距刻线。数量支持 2–21，首尾刻线对齐轨道两端，刻度只作视觉参照，不改变取值。

<!--mk-demo title="五格刻线" id="range-slider-ticks-demo"-->
<!--mk-stage column-->
<div class="mk-range" data-mk-range data-min="0" data-max="240" data-start="40" data-end="180" data-ticks="5">
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-range" data-mk-range data-min="0" data-max="240"
  data-start="40" data-end="180" data-ticks="5">
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
</div>
```

### 数值指示器

容器添加 `data-indicator`，两侧滑块上方各出现一个数值气泡，`data-suffix` 用于追加单位。气泡只在拖动或键盘调整时淡入，停止操作、失焦或指针离开后淡出。

<!--mk-demo title="拖动时显示两侧读数" id="range-slider-indicator-demo"-->
<!--mk-stage column-->
<div class="mk-range" data-mk-range data-min="0" data-max="100" data-start="25" data-end="75" data-suffix="%" data-indicator>
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-range" data-mk-range data-min="0" data-max="100"
  data-start="25" data-end="75" data-suffix="%" data-indicator>
  <div class="mk-range__track">
    <div class="mk-range__fill"></div>
    <div class="mk-range__thumb" aria-label="下限"></div>
    <div class="mk-range__thumb" aria-label="上限"></div>
  </div>
</div>
```

## API

<!--mk-table aria="滑块 Slider · RangeSlider 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-range` + `data-mk-range` | 元素类 / 声明式属性 | — | 范围滑块容器；脚本按指针位置换算取值，并维护两侧滑块的上下限 |
| `data-min` / `data-max` | 声明式属性 | `0` / `100` | 轨道两端的可用取值 |
| `data-step` | 声明式属性 | `1` | 拖动、方向键与取值的对齐间隔 |
| `data-start` / `data-end` | 声明式属性 | `min` / `max` | 两个滑块的初始取值，超出范围时自动收敛 |
| `data-suffix` | 声明式属性 | 空 | 读数与气泡的单位后缀 |
| `data-indicator` | 声明式属性 | 无 | 为两侧滑块生成数值气泡，拖动或键盘调整时淡入，停止操作、失焦或指针离开后淡出 |
| `data-ticks` | 声明式属性 | 无 | 在轨道下方生成刻度，取 2–21；未写数量时按 5 条生成 |
| `data-disabled` / `aria-disabled="true"` | 声明式属性 / ARIA 属性 | 无 | 禁用两侧滑块，压暗轨道、填充与滑块，并将滑块移出 Tab 顺序 |

<!--mk-table aria="滑块 Slider · RangeSlider 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-range__track` | 主体 | 轨道，同时承载气泡与刻度 |
| `mk-range__fill` | 轨道内 | 选中区间填充 |
| `mk-range__thumb`（×2） | 轨道内 | 两侧滑块，取值下限不超过上限；建议分别写 `aria-label="下限"` 与 `aria-label="上限"` |
| `mk-range__value` | 右侧 | 可选的常驻区间读数，随拖动同步写入 |
| `mk-range__indicator` | 轨道上方 | 两侧数值气泡，由 `data-indicator` 生成 |
| `mk-range__ticks` | 轨道下方 | 刻度层，由 `data-ticks` 生成 |

<!--mk-table aria="滑块 Slider · RangeSlider 接口 属性表 3"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:input` | 拖动或键盘调整时取值变化 | values：两侧取值数组 |
| `mk:change` | 指针释放或键盘调整提交后 | values：两侧取值数组 |
