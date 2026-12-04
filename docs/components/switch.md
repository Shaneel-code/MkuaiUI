---
title: "Switch 开关"
category: components
order: 67
source: "#docs/switch"
---
# Switch 开关

开关用于即时生效的开 / 关设置，拨动后立刻改变状态。如果选择结果要随表单一起提交，或需要二次确认，改用 Checkbox 或 Radio。

## 使用方法

引入 `mkui.css`，用 `<label class="mk-switch">` 包住带 `role="switch"` 的原生复选框、轨道与文本。

<!--mk-demo title="Switch" id="switch-usage"-->
<!--mk-stage-->
<label class="mk-switch">
  <input type="checkbox" role="switch">
  <span class="mk-switch__track" aria-hidden="true"></span>
  <span class="mk-switch__label">自动保存</span>
</label>
<!--/mk-stage-->
```
<label class="mk-switch">
  <input type="checkbox" role="switch">
  <span class="mk-switch__track" aria-hidden="true"></span>
  <span class="mk-switch__label">自动保存</span>
</label>
```

## 示例

### 选中状态

当开关被选中时，`checked` 属性的值为 `true`，滑块移至轨道右侧。

<!--mk-demo title="默认开启" id="switch-checked"-->
<!--mk-stage-->
<label class="mk-switch">
  <input type="checkbox" role="switch" checked>
  <span class="mk-switch__track" aria-hidden="true"></span>
  <span class="mk-switch__label">离线预览</span>
</label>
<!--/mk-stage-->
```
<input type="checkbox" role="switch" checked>
```

### 禁用状态

添加 `disabled` 属性后开关进入禁用态，轨道压暗且不可交互。

<!--mk-demo title="关闭禁用与开启禁用" id="switch-disabled"-->
<!--mk-stage column-->
<div class="mk-row mk-gap-3 mk-wrap">
  <label class="mk-switch">
    <input type="checkbox" role="switch" disabled>
    <span class="mk-switch__track" aria-hidden="true"></span>
    <span class="mk-switch__label">关闭且禁用</span>
  </label>
  <label class="mk-switch">
    <input type="checkbox" role="switch" disabled checked>
    <span class="mk-switch__track" aria-hidden="true"></span>
    <span class="mk-switch__label">开启且禁用</span>
  </label>
</div>
<!--/mk-stage-->
```
<input type="checkbox" role="switch" disabled>
<input type="checkbox" role="switch" disabled checked>
```

## API

### 属性

<!--mk-table aria="Switch 开关 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-switch` | 元素类 | — | 开关标签容器，隐藏原生复选框 |
| `role="switch"` | ARIA 属性 | — | 开关语义，挂在原生 checkbox 上 |
| `checked` | 原生属性 | false | 是否为开启状态 |
| `disabled` | 原生属性 | false | 是否为禁用状态 |
| `name` / `value` | 原生属性 | `on` | 随表单提交的字段名与字段值 |

### 事件

<!--mk-table aria="Switch 开关 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| `change` | 选中状态变更时触发 |
| `input` | 选中状态变更时触发 |

### 子元素

<!--mk-table aria="Switch 开关 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| `mk-switch__track` | 开关轨道与滑块 |
| `mk-switch__label` | 开关文本 |
