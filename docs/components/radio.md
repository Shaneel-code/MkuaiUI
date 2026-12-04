---
title: "Radio 单选框"
category: components
order: 53
source: "#docs/radio"
---
# Radio 单选框

单选框在一组选项中选择一项，同组共用 `name`，同一时刻只有一个选中。整组禁用用 `fieldset disabled`；需要多选改用 Checkbox，需要即时开关用 Switch。

## 使用方法

引入 `mkui.css`，用 `<label class="mk-radio">` 包住原生 `<input type="radio">`、圆点标记与文本；同组选项共用同一个 `name` 即可互斥。

<!--mk-demo title="同 name 组内单选" id="radio-usage"-->
<!--mk-stage column-->
<div class="mk-check-row">
  <label class="mk-radio">
    <input type="radio" name="radio-basic" value="chinese" checked>
    <span class="mk-radio__box" aria-hidden="true"></span>
    <span class="mk-radio__label">Chinese</span>
  </label>
  <label class="mk-radio">
    <input type="radio" name="radio-basic" value="english">
    <span class="mk-radio__box" aria-hidden="true"></span>
    <span class="mk-radio__label">English</span>
  </label>
</div>
<!--/mk-stage-->
```
<label class="mk-radio">
  <input type="radio" name="lang" value="chinese" checked>
  <span class="mk-radio__box" aria-hidden="true"></span>
  <span class="mk-radio__label">Chinese</span>
</label>
```

## 示例

### 选中状态

同组的单选框共用 `name`，任一时刻只有一项的 `checked` 为 `true`。也可以单独使用一个单选框，忽略组的概念。

<!--mk-demo title="组内选中" id="radio-checked"-->
<!--mk-stage column-->
<div class="mk-check-row">
  <label class="mk-radio">
    <input type="radio" name="radio-mode" checked>
    <span class="mk-radio__box" aria-hidden="true"></span>
    <span class="mk-radio__label">标准模式</span>
  </label>
  <label class="mk-radio">
    <input type="radio" name="radio-mode">
    <span class="mk-radio__box" aria-hidden="true"></span>
    <span class="mk-radio__label">严格模式</span>
  </label>
</div>
<label class="mk-radio">
  <input type="radio" name="radio-single" checked>
  <span class="mk-radio__box" aria-hidden="true"></span>
  <span class="mk-radio__label">Radio</span>
</label>
<!--/mk-stage-->
```
<input type="radio" name="mode" checked>
<input type="radio" name="mode">
```

### 禁用状态

在单个单选框上添加 `disabled` 属性即可禁用它；需整组禁用时，逐项添加 `disabled` 或在外层容器上使用 `fieldset` 的 `disabled`。

<!--mk-demo title="整项禁用" id="radio-disabled"-->
<!--mk-stage column-->
<div class="mk-check-row">
  <label class="mk-radio">
    <input type="radio" name="radio-disabled-demo">
    <span class="mk-radio__box" aria-hidden="true"></span>
    <span class="mk-radio__label">可选中</span>
  </label>
  <label class="mk-radio">
    <input type="radio" name="radio-disabled-demo" disabled>
    <span class="mk-radio__box" aria-hidden="true"></span>
    <span class="mk-radio__label">已禁用</span>
  </label>
</div>
<div class="mk-check-row">
  <label class="mk-radio">
    <input type="radio" name="radio-disabled-checked" checked disabled>
    <span class="mk-radio__box" aria-hidden="true"></span>
    <span class="mk-radio__label">选中且禁用</span>
  </label>
</div>
<!--/mk-stage-->
```
<input type="radio" name="mode" disabled>
<input type="radio" name="mode" checked disabled>
```

## API

### 属性

<!--mk-table aria="Radio 单选框 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-radio` | 元素类 | — | 单选框标签容器，隐藏原生控件 |
| `name` | 原生属性 | — | 同组互斥归属，组内仅一项可选 |
| `value` | 原生属性 | — | 当前单选项的值，随表单提交 |
| `checked` | 原生属性 | false | 当前单选项是否已选中 |
| `disabled` | 原生属性 | false | 是否禁用当前单选项 |
| `required` | 原生属性 | false | 提交表单时是否必填其中一项 |

### 事件

<!--mk-table aria="Radio 单选框 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| `change` | 选中该单选项时触发 |
| `input` | 选中值变化时触发 |

### 子元素

<!--mk-table aria="Radio 单选框 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| `mk-radio__box` | 方块圆点标记，受 `checked` 与 `disabled` 驱动 |
| `mk-radio__label` | 单选框文本 |
