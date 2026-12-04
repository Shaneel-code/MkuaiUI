---
title: "Slots 槽位容器"
category: components
order: 61
source: "#docs/slots"
---
# Slots 槽位容器

槽位容器把物品摆成格子，支持网格、横向、面板与流程四种排布，选中项用外描边，锁定格降低对比度。拖拽、放置与数据同步由业务代码处理；这里负责尺寸、间距与状态样式。

## 使用方法

为容器添加 `mk-slot-grid`，每个槽位使用 `mk-slot`；占用、选中与锁定分别追加 `mk-slot--filled`、`is-selected` 与 `mk-slot--locked`。

<!--mk-demo title="基础槽位" badge="3 列" id="slot-usage"-->
<!--mk-stage column-->
<div class="mk-slot-grid mk-slot-grid--3" role="group" aria-label="基础槽位示例">
  <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="示例位 1，12 份"><span class="mk-slot__count">12</span></button>
  <button type="button" class="mk-slot mk-slot--filled is-selected" aria-label="示例位 2，已选中"></button>
  <button type="button" class="mk-slot" aria-label="示例位 3，空"></button>
</div>
<!--/mk-stage-->
```
<div class="mk-slot-grid">
  <button class="mk-slot mk-slot--filled mk-slot--green" aria-label="示例位 1，12 份"><span class="mk-slot__count">12</span></button>
  <button class="mk-slot mk-slot--filled is-selected" aria-label="示例位 2，已选中"></button>
  <button class="mk-slot" aria-label="示例位 3，空"></button>
</div>
```

## 示例

### 状态标记

占用位使用凸起表面并显示计数；选中态追加 `is-selected` 外描边，锁定态降低对比度。

<!--mk-demo title="占用、选中与锁定" badge="4 列" id="slot-states"-->
<!--mk-stage column-->
<div class="mk-slot-grid" role="group" aria-label="槽位状态示例">
  <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="占用"><span class="mk-slot__count">12</span></button>
  <button type="button" class="mk-slot mk-slot--filled is-selected" aria-label="已选中"></button>
  <button type="button" class="mk-slot" aria-label="空位"></button>
  <button type="button" class="mk-slot mk-slot--locked" aria-label="已锁定" disabled></button>
</div>
<!--/mk-stage-->
```
<button class="mk-slot mk-slot--filled is-selected"></button>
<button class="mk-slot mk-slot--locked" disabled></button>
```

### 损耗条

<!--mk-demo title="三档损耗" badge="--mk-dur" id="slot-dur"-->
<!--mk-stage-->
<div class="mk-slot-grid mk-slot-grid--3" role="group" aria-label="三列槽位示例">
  <button type="button" class="mk-slot mk-slot--filled mk-slot--green mk-slot--dur-high" aria-label="损耗较低">
    <span class="mk-item-token mk-item-token--iron"></span>
    <span class="mk-slot__durability"></span>
  </button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--gold mk-slot--dur-mid" aria-label="损耗中等">
    <span class="mk-item-token mk-item-token--stick"></span>
    <span class="mk-slot__durability"></span>
  </button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--red mk-slot--dur-low" aria-label="损耗偏高">
    <span class="mk-item-token mk-item-token--coal"></span>
    <span class="mk-slot__durability"></span>
  </button>
</div>
<!--/mk-stage-->
```
<button class="mk-slot mk-slot--filled mk-slot--dur-mid">
  <span class="mk-slot__durability"></span>
</button>
```

### 网格排布

<!--mk-demo title="列数由令牌控制" badge="6 列"-->
<!--mk-stage-->
<div class="mk-slot-grid mk-demo-slot-grid-6" role="group" aria-label="六列槽位示例">
  <button type="button" class="mk-slot mk-slot--filled mk-slot--blue" aria-label="示例位 1"><span class="mk-item-token mk-item-token--diamond"></span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="示例位 2"><span class="mk-item-token mk-item-token--plank"></span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--gold" aria-label="示例位 3"><span class="mk-item-token mk-item-token--stick"></span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--grey" aria-label="示例位 4"><span class="mk-item-token mk-item-token--coal"></span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--red" aria-label="示例位 5"><span class="mk-item-token mk-item-token--redstone"></span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--blue" aria-label="示例位 6"><span class="mk-item-token mk-item-token--iron"></span></button>
  <button type="button" class="mk-slot" aria-label="示例位 7，空"></button>
  <button type="button" class="mk-slot" aria-label="示例位 8，空"></button>
  <button type="button" class="mk-slot" aria-label="示例位 9，空"></button>
  <button type="button" class="mk-slot" aria-label="示例位 10，空"></button>
  <button type="button" class="mk-slot" aria-label="示例位 11，空"></button>
  <button type="button" class="mk-slot" aria-label="示例位 12，空"></button>
</div>
<!--/mk-stage-->
```
<div class="mk-slot-grid" style="--mk-slot-cols: 6">
  <button class="mk-slot mk-slot--filled mk-slot--blue">…</button>
</div>
```

### 横向排布

<!--mk-demo title="单行与贴边唇线" badge="--row"-->
<!--mk-stage-->
<div class="mk-slot-grid mk-slot-grid--row" role="group" aria-label="横向排布示例">
  <button type="button" class="mk-slot mk-slot--filled mk-slot--green is-selected" aria-label="示例位 1，12 份，已选中"><span class="mk-item-token mk-item-token--plank"></span><span class="mk-slot__count">12</span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="示例位 2，8 份"><span class="mk-item-token mk-item-token--plank"></span><span class="mk-slot__count">8</span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--gold" aria-label="示例位 3，16 份"><span class="mk-item-token mk-item-token--stick"></span><span class="mk-slot__count">16</span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--grey" aria-label="示例位 4，4 份"><span class="mk-item-token mk-item-token--coal"></span><span class="mk-slot__count">4</span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--blue" aria-label="示例位 5，3 份"><span class="mk-item-token mk-item-token--iron"></span><span class="mk-slot__count">3</span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--red" aria-label="示例位 6，2 份"><span class="mk-item-token mk-item-token--redstone"></span><span class="mk-slot__count">2</span></button>
  <button type="button" class="mk-slot mk-slot--filled mk-slot--blue" aria-label="示例位 7，1 份"><span class="mk-item-token mk-item-token--diamond"></span></button>
  <button type="button" class="mk-slot" aria-label="示例位 8，空"></button>
  <button type="button" class="mk-slot" aria-label="示例位 9，空"></button>
</div>
<!--/mk-stage-->
```
<div class="mk-slot-grid mk-slot-grid--row" aria-label="横向排布">
  <button class="mk-slot mk-slot--filled mk-slot--green is-selected" aria-label="示例位 1，12 份，已选中">
    <span class="mk-item-token mk-item-token--plank"></span>
    <span class="mk-slot__count">12</span>
  </button>
  <button class="mk-slot" aria-label="示例位 2，空"></button>
</div>
```

### 面板排布

<!--mk-demo title="标题行、网格与底栏" badge="静态结构"-->
<!--mk-stage column-->
<div class="mk-slot-panel" role="group" aria-label="面板排布示例">
  <div class="mk-slot-panel__head">
    <p class="mk-slot-panel__title">槽位面板</p>
    <span class="mk-slot-panel__meta">27 格</span>
  </div>
  <div class="mk-slot-grid" role="group" aria-label="槽位状态示例">
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green is-selected" aria-label="示例位 1，12 份，已选中"><span class="mk-item-token mk-item-token--plank"></span><span class="mk-slot__count">12</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="示例位 2，8 份"><span class="mk-item-token mk-item-token--plank"></span><span class="mk-slot__count">8</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--gold" aria-label="示例位 3，16 份"><span class="mk-item-token mk-item-token--stick"></span><span class="mk-slot__count">16</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--grey" aria-label="示例位 4，4 份"><span class="mk-item-token mk-item-token--coal"></span><span class="mk-slot__count">4</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--blue" aria-label="示例位 5，3 份"><span class="mk-item-token mk-item-token--iron"></span><span class="mk-slot__count">3</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--red" aria-label="示例位 6，2 份"><span class="mk-item-token mk-item-token--redstone"></span><span class="mk-slot__count">2</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--blue" aria-label="示例位 7，1 份"><span class="mk-item-token mk-item-token--diamond"></span></button>
    <button type="button" class="mk-slot" aria-label="示例位 8，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 9，空"></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="示例位 10，16 份"><span class="mk-item-token mk-item-token--plank"></span><span class="mk-slot__count">16</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--gold" aria-label="示例位 11，8 份"><span class="mk-item-token mk-item-token--stick"></span><span class="mk-slot__count">8</span></button>
    <button type="button" class="mk-slot" aria-label="示例位 12，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 13，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 14，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 15，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 16，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 17，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 18，空"></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--grey" aria-label="示例位 19，24 份"><span class="mk-item-token mk-item-token--coal"></span><span class="mk-slot__count">24</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--blue" aria-label="示例位 20，6 份"><span class="mk-item-token mk-item-token--iron"></span><span class="mk-slot__count">6</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--red" aria-label="示例位 21，4 份"><span class="mk-item-token mk-item-token--redstone"></span><span class="mk-slot__count">4</span></button>
    <button type="button" class="mk-slot" aria-label="示例位 22，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 23，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 24，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 25，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 26，空"></button>
    <button type="button" class="mk-slot" aria-label="示例位 27，空"></button>
  </div>
  <div class="mk-slot-panel__divider"></div>
  <div class="mk-slot-grid mk-slot-grid--row mk-slot-grid--bare" role="group" aria-label="面板底栏示例">
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green is-selected" aria-label="底栏位 1，12 份，已选中"><span class="mk-item-token mk-item-token--plank"></span><span class="mk-slot__count">12</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="底栏位 2，8 份"><span class="mk-item-token mk-item-token--plank"></span><span class="mk-slot__count">8</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--gold" aria-label="底栏位 3，16 份"><span class="mk-item-token mk-item-token--stick"></span><span class="mk-slot__count">16</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--grey" aria-label="底栏位 4，4 份"><span class="mk-item-token mk-item-token--coal"></span><span class="mk-slot__count">4</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--blue" aria-label="底栏位 5，3 份"><span class="mk-item-token mk-item-token--iron"></span><span class="mk-slot__count">3</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--red" aria-label="底栏位 6，2 份"><span class="mk-item-token mk-item-token--redstone"></span><span class="mk-slot__count">2</span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--blue" aria-label="底栏位 7，1 份"><span class="mk-item-token mk-item-token--diamond"></span></button>
    <button type="button" class="mk-slot" aria-label="底栏位 8，空"></button>
    <button type="button" class="mk-slot" aria-label="底栏位 9，空"></button>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-slot-panel">
  <div class="mk-slot-panel__head">
    <p class="mk-slot-panel__title">槽位面板</p>
    <span class="mk-slot-panel__meta">27 格</span>
  </div>
  <div class="mk-slot-grid">
    <button class="mk-slot mk-slot--filled mk-slot--green">…</button>
  </div>
  <div class="mk-slot-panel__divider"></div>
  <div class="mk-slot-grid mk-slot-grid--row mk-slot-grid--bare">…</div>
</div>
```

### 流程排布

<!--mk-demo title="多格、箭头与结果位" badge="64px 结果位"-->
<!--mk-stage column-->
<div class="mk-slot-flow" role="group" aria-label="流程排布示例">
  <div class="mk-slot-grid mk-slot-grid--3 mk-slot-grid--step">
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="输入位 1"><span class="mk-item-token mk-item-token--plank"></span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="输入位 2"><span class="mk-item-token mk-item-token--plank"></span></button>
    <button type="button" class="mk-slot" aria-label="输入位 3，空"></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="输入位 4"><span class="mk-item-token mk-item-token--plank"></span></button>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--green" aria-label="输入位 5"><span class="mk-item-token mk-item-token--plank"></span></button>
    <button type="button" class="mk-slot" aria-label="输入位 6，空"></button>
    <button type="button" class="mk-slot" aria-label="输入位 7，空"></button>
    <button type="button" class="mk-slot" aria-label="输入位 8，空"></button>
    <button type="button" class="mk-slot" aria-label="输入位 9，空"></button>
  </div>
  <div class="mk-slot-flow__arrow" aria-hidden="true"></div>
  <div class="mk-slot-flow__result">
    <p class="mk-slot-caption">结果位</p>
    <button type="button" class="mk-slot mk-slot--filled mk-slot--gold mk-slot-flow__output" aria-label="结果位示例">
      <span class="mk-item-token mk-item-token--plank"></span>
    </button>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-slot-flow">
  <div class="mk-slot-grid mk-slot-grid--3 mk-slot-grid--step">
    <button class="mk-slot mk-slot--filled mk-slot--green">…</button>
  </div>
  <div class="mk-slot-flow__arrow" aria-hidden="true"></div>
  <div class="mk-slot-flow__result">
    <p class="mk-slot-caption">结果位</p>
    <button class="mk-slot mk-slot--filled mk-slot--gold mk-slot-flow__output">…</button>
  </div>
</div>
```

## API

<!--mk-table aria="Slots 槽位容器 · Slots 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 说明 |
| --- | --- | --- |
| `mk-slot` | 元素类 | 44px 方格，空位为凹槽表面 |
| `mk-slot--filled` + `--green\|--grey\|--gold\|--red\|--blue` | 变体 | 占用位表面与五档色板，凸起描边由底色深浅推导 |
| `is-selected` / `aria-selected="true"` | 状态类 | 选中态外描边，与焦点环互不冲突 |
| `mk-slot--locked` / `disabled` | 状态类 | 锁定态，移除浮雕并降低对比度 |
| `mk-slot-grid` | 排布 | 网格容器，默认 9 列，可横向滚动 |
| `mk-slot-grid--3` / `--row` / `--bare` / `--step` | 排布变体 | 三列、单行、去壳嵌入、紧排内凹格 |
| `mk-slot-panel` | 排布 | 面板容器：标题行、网格、分隔线与底栏 |
| `mk-slot-flow` | 排布 | 流程容器：多格、箭头与结果位 |

<!--mk-table aria="Slots 槽位容器 · Slots 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-slot__count` | 右下 | 计数角标，带 2px 投影，任意底色可读 |
| `mk-slot__durability` | 底部 | 损耗进度条，由 `--dur-high\|--dur-mid\|--dur-low` 调色 |
| `mk-item-token` | 居中 | 图标色块，代表占用位的视觉占位 |
| `mk-slot-panel__head` / `__title` / `__meta` / `__divider` | 面板 | 标题行、计数信息与分区分隔线 |
| `mk-slot-flow__arrow` / `__result` / `__output` | 流程 | 纯 CSS 箭头、结果组与 64px 结果位 |
| `mk-slot-caption` | 结果位 | 等宽小字标注 |

<!--mk-table aria="Slots 槽位容器 · Slots 接口 属性表 3"-->
| 令牌 | 默认值 | 说明 |
| --- | --- | --- |
| `--mk-slot-size` | 44px | 方格边长，排布与子件同源 |
| `--mk-slot-cols` | 9 | 网格列数 |
| `--mk-slot-gap` | --mk-s1 | 方格间距 |
| `--mk-scroll-size` | 12px | 容器横向溢出时的滚动条宽度 |
