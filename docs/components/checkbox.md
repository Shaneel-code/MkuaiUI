---
title: "Checkbox 复选框"
category: components
order: 23
source: "#docs/checkbox"
---
# Checkbox 复选框

复选框用于多选：在一组选项中勾选任意个，或单独控制一个开 / 关项。需要即时生效的设置项改用 Switch；不确定态与整组禁用的写法见下方小节。

## 基础用法与高级状态

基础用法只需 `<input type="checkbox">` 和一段 `<label>`，选中、禁用与必填都由原生属性表达，不需要脚本。

以下情况属于高级状态，单独处理：

- 不确定态：需要脚本把 DOM 属性 `indeterminate` 置为 `true`，只在视觉上呈现第三种状态，提交值仍是选中或未选中。
- 全选联动：由业务代码根据子项数量写入不确定态与选中态。
- 分组禁用：把 `disabled` 加在 `<fieldset>` 上，整组一起失效。


## 使用方法

引入 `mkui.css`，用 `<label class="mk-check">` 包住原生 `<input type="checkbox">`、方块标记与文本，选中语义与表单提交沿用浏览器实现。

<!--mk-demo title="Checkbox" id="checkbox-usage"-->
<!--mk-stage-->
<label class="mk-check">
  <input type="checkbox">
  <span class="mk-check__box" aria-hidden="true"></span>
  <span class="mk-check__label">Checkbox</span>
</label>
<!--/mk-stage-->
```
<label class="mk-check">
  <input type="checkbox">
  <span class="mk-check__box" aria-hidden="true"></span>
  <span class="mk-check__label">Checkbox</span>
</label>
```

## 示例

### 选中状态

复选框选中时，`checked` 属性值为 `true`。添加 `checked` 属性可以使复选框默认处于选中状态；选中后方块填充品牌绿、对勾转为白色，表面沿用凸起浮雕描边。

<!--mk-demo title="默认选中" id="checkbox-checked"-->
<!--mk-stage-->
<label class="mk-check">
  <input type="checkbox" checked>
  <span class="mk-check__box" aria-hidden="true"></span>
  <span class="mk-check__label">启用缓存</span>
</label>
<!--/mk-stage-->
```
<label class="mk-check">
  <input type="checkbox" checked>
  <span class="mk-check__box" aria-hidden="true"></span>
  <span class="mk-check__label">启用缓存</span>
</label>
```

### 禁用状态

添加 `disabled` 属性可以禁用复选框，禁用后移除浮雕并降低对比度。

<!--mk-demo title="未选中禁用与选中禁用" id="checkbox-disabled"-->
<!--mk-stage column-->
<div class="mk-row mk-gap-3 mk-wrap">
  <label class="mk-check">
    <input type="checkbox" disabled>
    <span class="mk-check__box" aria-hidden="true"></span>
    <span class="mk-check__label">保留草稿</span>
  </label>
  <label class="mk-check">
    <input type="checkbox" disabled checked>
    <span class="mk-check__box" aria-hidden="true"></span>
    <span class="mk-check__label">锁定版本</span>
  </label>
</div>
<!--/mk-stage-->
```
<input type="checkbox" disabled>
<input type="checkbox" disabled checked>
```

### 不确定状态

原生复选框的 `indeterminate` 是 DOM property，无法用同名字符串属性声明；本库以 `data-mk-indeterminate` 承接，初始化时写入 property 并在用户操作后自动清除，方块内绘制横向短横。

<!--mk-demo title="部分选中" id="checkbox-indeterminate"-->
<!--mk-stage-->
<label class="mk-check">
  <input type="checkbox" data-mk-indeterminate>
  <span class="mk-check__box" aria-hidden="true"></span>
  <span class="mk-check__label">部分资源</span>
</label>
<!--/mk-stage-->
```
<label class="mk-check">
  <input type="checkbox" data-mk-indeterminate>
  <span class="mk-check__box" aria-hidden="true"></span>
  <span class="mk-check__label">部分资源</span>
</label>
```

## API

### 属性

<!--mk-table aria="Checkbox 复选框 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-check` | 元素类 | — | 复选框标签容器，隐藏原生控件 |
| `checked` | 原生属性 | false | 是否为选中状态 |
| `data-mk-indeterminate` | 声明式属性 | — | 声明半选态，初始化时写入 `indeterminate` property，用户操作后清除 |
| `disabled` | 原生属性 | false | 是否为禁用状态 |
| `required` | 原生属性 | false | 提交表单时是否必填 |
| `name` | 原生属性 | — | 复选框名称，将与表单数据一起提交 |
| `value` | 原生属性 | `on` | 复选框的值，将与表单数据一起提交 |
| `data-mk-select-row` | 声明式属性 | — | 行首复选框参与表格全选联动 |
| `data-mk-select-all` | 声明式属性 | — | 表格全选框，联动同表全部行首复选框 |

### 事件

<!--mk-table aria="Checkbox 复选框 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| `change` | 选中状态变更时触发 |
| `input` | 选中状态变更时触发 |
| `invalid` | 表单字段验证未通过时触发 |

### 子元素

<!--mk-table aria="Checkbox 复选框 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| `mk-check__box` | 方块选择标记，受 `checked`、`indeterminate` 与 `disabled` 驱动 |
| `mk-check__label` | 复选框文本 |
