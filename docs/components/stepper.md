---
title: "Stepper 数值步进"
category: components
order: 65
source: "#docs/stepper"
---
# Stepper 数值步进

数值步进把减号、输入框与加号并成一行，适合数量、份数这类小范围整数输入。步长由 `data-step` 决定，输入仍走原生 `input[type=number]`，用 `min` / `max` 约束范围。

## 使用方法

为容器添加 `mk-stepper`，两侧按钮挂载 `data-step` 表示增减量，中间放入 `mk-stepper__input` 承担原生数值输入。

<!--mk-demo title="加减按钮与数值输入"-->
<!--mk-stage column-->
<div class="mk-stepper">
  <button type="button" data-step="-1" aria-label="减少">
    <span class="mk-ico mk-ico--minus" aria-hidden="true"></span>
  </button>
  <input class="mk-stepper__input" type="number" value="4" min="1" max="24" step="1" aria-label="列数">
  <button type="button" data-step="1" aria-label="增加">
    <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
  </button>
</div>
<!--/mk-stage-->
```
<div class="mk-stepper">
  <button type="button" data-step="-1" aria-label="减少">
    <span class="mk-ico mk-ico--minus" aria-hidden="true"></span>
  </button>
  <input class="mk-stepper__input" type="number" value="4" min="1" max="24" step="1" aria-label="列数">
  <button type="button" data-step="1" aria-label="增加">
    <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
  </button>
</div>
```

## API

<!--mk-table aria="滑块 Slider · Stepper 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-stepper` | 元素类 | — | 数值步进容器，两侧为加减按钮 |
| `data-step="±1"` | 声明式属性 | — | 按钮增量，正负数决定加减方向 |
| `type="number"` + `min` / `max` / `step` | 原生属性 | — | 输入范围约束，越界时按钮自动禁用 |

<!--mk-table aria="滑块 Slider · Stepper 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-stepper__input` | 中间 | 数值输入框 |

<!--mk-table aria="滑块 Slider · Stepper 接口 属性表 3"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:change` | 按钮点击或输入提交后取值变更 | value：当前数值 |
