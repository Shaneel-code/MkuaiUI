---
title: "DescriptionList 描述列表"
category: components
order: 27
source: "#docs/list-desc-head"
---
# DescriptionList 描述列表

描述列表以键值对展示信息，适合呈现版本号、依赖、配置项或物品属性。默认采用两列对齐，并用分隔线区分各行；数值需要逐位对齐时使用 `mk-desc--mono`，放入深色提示块时可使用 `mk-desc--tooltip`。

## 使用方法

为容器添加 `mk-desc`，按原生 `dt` 与 `dd` 成对写入键值，左右两列自动对齐。版本号、坐标等需要逐位对齐的数值叠加 `mk-desc--mono`；如果要在深色提示块中紧凑展示键值，可以使用 `mk-desc--tooltip`。

<!--mk-demo title="键值对" id="list-desc"-->
<!--mk-stage column-->
<dl class="mk-desc">
  <dt>版本</dt><dd>1.0.0</dd>
  <dt>依赖</dt><dd>无</dd>
  <dt>许可</dt><dd>MIT</dd>
</dl>
<!--/mk-stage-->
```
<dl class="mk-desc">
  <dt>版本</dt><dd>1.0.0</dd>
  <dt>依赖</dt><dd>无</dd>
  <dt>许可</dt><dd>MIT</dd>
</dl>
```

## 等宽数值

添加 `mk-desc--mono` 只把值列切到等宽字族，键名列保持正文比例字，用于版本号、构建号与校验值这类需要逐位对齐的内容。

<!--mk-demo title="等宽值列"-->
<!--mk-stage column-->
<dl class="mk-desc mk-desc--mono">
  <dt>版本</dt><dd>1.0.0</dd>
  <dt>构建</dt><dd>20261126</dd>
  <dt>校验</dt><dd>4f2a9c7e</dd>
</dl>
<!--/mk-stage-->
```
<dl class="mk-desc mk-desc--mono">
  <dt>版本</dt><dd>1.0.0</dd>
  <dt>构建</dt><dd>20261126</dd>
  <dt>校验</dt><dd>4f2a9c7e</dd>
</dl>
```

## 物品提示

添加 `mk-desc--tooltip` 可去掉外框、浮雕和行线，并让两列宽度贴合内容。将它放在深色面板中，可用于展示类似游戏物品提示的属性信息。

<!--mk-demo title="无框紧排"-->
<!--mk-stage-->
<div class="mk-panel mk-panel--dark">
  <dl class="mk-desc mk-desc--tooltip">
    <dt>耐久</dt><dd>156 / 250</dd>
    <dt>攻击</dt><dd>7</dd>
    <dt>附魔</dt><dd>锋利 V</dd>
  </dl>
</div>
<!--/mk-stage-->
```
<div class="mk-panel mk-panel--dark">
  <dl class="mk-desc mk-desc--tooltip">
    <dt>耐久</dt><dd>156 / 250</dd>
  </dl>
</div>
```

## API

<!--mk-table aria="List 列表 · DescriptionList 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-desc` | 元素类 | — | 键值描述列表容器，使用 dl、dt、dd 结构 |
| `mk-desc--mono` | 变体 | — | 值列改用等宽字族，键名列保持比例字 |
| `mk-desc--tooltip` | 变体 | — | 去掉外框、浮雕与行线，列宽收缩到内容宽度 |

<!--mk-table aria="List 列表 · DescriptionList 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `dl` | 容器 | 行按两列栅格排列，键列收紧到内容宽度，值列占满剩余 |
| `dt` | 左侧 | 键名，次级文字色，与值同字号 |
| `dd` | 右侧 | 键值，主文字色 |
