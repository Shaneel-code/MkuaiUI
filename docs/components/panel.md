---
title: "Panel 面板"
category: components
order: 51
source: "#docs/surface"
---
# Panel 面板

Panel 是通用内容容器，提供默认、平面、凸起、凹陷、深色和强调等外观。页面主体通常使用默认样式；嵌套区域可使用平面或凹陷样式，需要突出显示时再使用深色或强调样式。

## 使用方法

为容器添加 `mk-panel`，直接放入标题、副标题与正文；表面变体只追加修饰类，不改变内部结构。

<!--mk-demo title="基础面板" id="panel-usage"-->
<!--mk-stage-->
<div class="mk-panel">面板内容</div>
<!--/mk-stage-->
```
<div class="mk-panel">面板内容</div>
```

## 示例

### 表面变体

<!--mk-demo title="默认、平、凸、凹与强调"-->
<!--mk-stage grid-->
<div class="mk-panel">panel 面板</div>
<div class="mk-panel mk-panel--flat">flat 平面</div>
<div class="mk-panel mk-panel--raised">raised 凸起</div>
<div class="mk-panel mk-panel--sunken">sunken 凹陷</div>
<div class="mk-panel mk-panel--accent">accent 强调</div>
<!--/mk-stage-->
```
<div class="mk-panel">panel 面板</div>
<div class="mk-panel mk-panel--flat">flat 平面</div>
<div class="mk-panel mk-panel--raised">raised 凸起</div>
<div class="mk-panel mk-panel--sunken">sunken 凹陷</div>
<div class="mk-panel mk-panel--accent">accent 强调</div>
```

### 标题与副标题

<!--mk-demo title="头部标题槽位"-->
<!--mk-stage column-->
<div class="mk-panel">
  <h3 class="mk-panel__title">面板标题</h3>
  <p class="mk-panel__subtitle">副标题说明面板用途与适用场景。</p>
  <p>面板主体内容直接排在标题槽位之后。</p>
</div>
<!--/mk-stage-->
```
<div class="mk-panel">
  <h3 class="mk-panel__title">面板标题</h3>
  <p class="mk-panel__subtitle">副标题说明</p>
  <p>主体内容</p>
</div>
```

## API

<!--mk-table aria="Panel 面板 · Panel 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-panel` | 元素类 | — | 基础容器，2px 外框与内高光 |
| `mk-panel--flat\|raised\|sunken\|accent` | 表面变体 | — | 平面、凸起、凹陷与强调表面 |
| `mk-panel--dark` | 变体 | — | 局部重定义表面与文字变量，形成深色上下文 |

<!--mk-table aria="Panel 面板 · Panel 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-panel__title` | 头部 | 面板标题 |
| `mk-panel__subtitle` | 标题下方 | 副标题说明文本 |
