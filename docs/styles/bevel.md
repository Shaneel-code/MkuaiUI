---
title: "凹凸边框"
category: styles
order: 6
source: "#docs/bevel"
---
# 凹凸边框

凹凸边框用于给组件表面增加立体层次，适用于按钮、标签、输入框、槽位、面板和弹层等元素。不同类型的元素使用不同处理方式：可按压控件采用左上高光、右下暗边的凸起效果；输入框、槽位、代码块等采用方向相反的凹陷效果；卡片、列表和弹层等容器则保留顶部高光与底部唇线。所有实体表面使用 2px 主描边，虚线用于占位和空状态。为组件或容器添加 `data-mk-bevel="raised"` 或 `data-mk-bevel="sunken"`，即可调整该范围内的浮雕方向，内部槽位和面板会继承这一设置。按钮仍使用原有的 2px 外框和 6px 底部唇线，不受该属性影响。

<!--mk-demo title="同一组槽位的两种边框" badge="data-mk-bevel"-->
<!--mk-stage-->
<div>
  <p class="mk-slot-caption">凹陷 sunken</p>
  <div class="mk-slot-grid mk-slot-grid--3" role="group" data-mk-bevel="sunken" aria-label="凹陷槽位示例">
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="木板"><span class="mk-item-token mk-item-token--plank"></span></button>
    <button type="button" class="mk-slot" aria-label="空槽位"></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--gold" aria-label="木棍"><span class="mk-item-token mk-item-token--stick"></span></button>
  </div>
</div>
<div>
  <p class="mk-slot-caption">凸起 raised</p>
  <div class="mk-slot-grid mk-slot-grid--3" role="group" data-mk-bevel="raised" aria-label="凸起槽位示例">
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="木板"><span class="mk-item-token mk-item-token--plank"></span></button>
    <button type="button" class="mk-slot" aria-label="空槽位"></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--gold" aria-label="木棍"><span class="mk-item-token mk-item-token--stick"></span></button>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-slot-grid" data-mk-bevel="sunken">…</div>
<div class="mk-slot-grid" data-mk-bevel="raised">…</div>

<!-- 也可写在容器上，让内部槽位与面板一起切换 -->
<div class="mk-slot-panel" data-mk-bevel="raised">…</div>
```

## 工具类

如果目标元素本身没有内置浮雕，不必复制 `box-shadow`：直接加 `mk-bevel`、`mk-bevel--raise` 或 `mk-bevel--recess`，三选一即可绘制对应阴影，边框、背景与内边距仍由元素自己决定。需要按压反馈时再加 `mk-pressable`；它只提供过渡与按下阴影，不携带按钮的悬停配色、禁用态和焦点环，因此不会污染其他组件。

<!--mk-demo title="任意元素套用浮雕与按压" badge="工具类" id="bevel-utils"-->
<!--mk-stage grid-->
<div class="mk-panel mk-bevel"><div><code>mk-bevel</code></div><span class="mk-slot-caption">容器面板</span></div>
<div class="mk-panel mk-bevel--raise"><div><code>mk-bevel--raise</code></div><span class="mk-slot-caption">凸起控件</span></div>
<div class="mk-panel mk-bevel--recess"><div><code>mk-bevel--recess</code></div><span class="mk-slot-caption">内凹表面</span></div>
<div class="mk-panel mk-bevel mk-pressable" role="button" tabindex="0" aria-label="按压工具演示"><div><code>mk-bevel + mk-pressable</code></div><span class="mk-slot-caption">按住查看按压</span></div>
<!--/mk-stage-->
```
<div class="mk-bevel">容器面板</div>
<div class="mk-bevel--raise">凸起控件</div>
<div class="mk-bevel--recess">内凹表面</div>

<!-- 任意可交互表面：按压只改阴影，配色仍由自身决定 -->
<div class="mk-bevel mk-pressable" role="button" tabindex="0">按住查看按压</div>
```

## 凹凸边框接口

<!--mk-table aria="凹凸边框 · 凹凸边框接口 属性表"-->
| 类 / 属性 / 变量 | 说明 |
| --- | --- |
| `mk-bevel` | 直接绘制容器面板浮雕；适合已有边框与背景的普通元素 |
| `mk-bevel--raise` | 直接绘制凸起控件浮雕，用于非按钮的小型可点表面 |
| `mk-bevel--recess` | 直接绘制内凹表面浮雕，用于自建输入区或槽位容器 |
| `mk-pressable` | 通用按压反馈：补过渡与按下阴影，不改变背景、边框、禁用态与焦点 |
| `--mk-press-shadow` | 可选，覆盖 `mk-pressable` 的按下阴影；缺省读取 `--mk-press-recess` |
| `data-mk-bevel="raised\|sunken"` | 凸起或凹陷；可写在组件自身或任意祖先容器上，内部界面组件继承 |
| `--mk-bevel-raise` | 凸起控件：顶部与左侧高光，底部与右侧背光；按钮、选中槽位、分页与箭头读取 |
| `--mk-bevel-recess` | 内凹表面：顶部与左侧背光，底部与右侧高光；输入框、分段控制器、文件区与槽位读取 |
| `--mk-bevel-panel` | 容器面板：顶部高光与底部唇线；面板、卡片、列表、弹层与槽位容器读取 |
| `--mk-press-recess` | 按压内凹组合：描边翻转成内凹方向，顶部压唇并叠加轻压暗；按钮、步进器与悬浮按钮按压态使用 |
