---
title: "SegmentedButton 分段按钮"
category: components
order: 57
source: "#docs/segmented-button"
---
# SegmentedButton 分段按钮

分段按钮把 2–5 个互斥或并列的选项并成一条控件，选中项用内凹表面与 `aria-pressed` 表示。选项少且需要一直可见时用它；选项多或需要搜索时改用 Select。

## 模式与状态

- 单选：一组里只能选一个，选中项由 `aria-pressed="true"` 表达。
- 多选：允许同时选中多项，按业务需要自行限制上限。
- 导航链接：把按钮换成 `<a>`，选中态用 `aria-current="page"`。
- 禁用与加载：单个分片可禁用；加载态由 `MKUI.btnLoading` 写入，不改变选中状态。
- 数量：建议每组放置 2–5 个选项；选项更多时可改用 Select 或 Menu。


## 使用方法

为容器添加 `mk-segmented`，直接子项使用 `button` 承担选择、`a[href]` 承担导航；组级用 `data-mk-mode` 指定单选或多选。

不写模式属性时为单选；点击切换唯一选中项，点击已选中项不重复派发事件。

<!--mk-demo title="隐式单选" id="segmented-default-demo"-->
<!--mk-stage column-->
<div class="mk-segmented" role="group" aria-label="密度">
  <button type="button" data-value="compact">紧凑</button>
  <button type="button" data-value="normal" aria-pressed="true">标准</button>
  <button type="button" data-value="relaxed">宽松</button>
</div>
<!--/mk-stage-->
```
<div class="mk-segmented" role="group" aria-label="密度">
  <button type="button" data-value="compact">紧凑</button>
  <button type="button" data-value="normal" aria-pressed="true">标准</button>
  <button type="button" data-value="relaxed">宽松</button>
</div>
```

## 示例

### 全宽显示

容器加 `mk-segmented--block` 后改为弹性布局，各段等分父容器宽度，适合表单行或移动端筛选条。

<!--mk-demo title="等分宽度" id="segmented-block-demo"-->
<!--mk-stage column-->
<div class="mk-segmented mk-segmented--block" role="group" aria-label="统计周期">
  <button type="button" data-value="day">日</button>
  <button type="button" data-value="week" aria-pressed="true">周</button>
  <button type="button" data-value="month">月</button>
  <button type="button" data-value="year">年</button>
</div>
<!--/mk-stage-->
```
<div class="mk-segmented mk-segmented--block" role="group" aria-label="统计周期">
  <button type="button" data-value="day">日</button>
  <button type="button" data-value="week" aria-pressed="true">周</button>
  <button type="button" data-value="month">月</button>
  <button type="button" data-value="year">年</button>
</div>
```

### 单选模式

显式声明 `data-mk-mode="single"`，同一时间只有一项 `aria-pressed="true"`。方向键切换选中，Home / End 到首尾。

<!--mk-demo title="显式单选与键盘切换" id="segmented-single-demo"-->
<!--mk-stage column-->
<div class="mk-segmented" data-mk-mode="single" role="group" aria-label="视图">
  <button type="button" data-value="list">列表</button>
  <button type="button" data-value="grid" aria-pressed="true">网格</button>
  <button type="button" data-value="board">看板</button>
</div>
<!--/mk-stage-->
```
<div class="mk-segmented" data-mk-mode="single" role="group" aria-label="视图">
  <button type="button" data-value="list">列表</button>
  <button type="button" data-value="grid" aria-pressed="true">网格</button>
  <button type="button" data-value="board">看板</button>
</div>
```

### 多选模式

`data-mk-mode="multiple"` 时各段独立切换，`aria-pressed` 分别维护；`mk:change` 同时给出 `values` 数组与逗号连接的 `value`。

<!--mk-demo title="独立切换" id="segmented-multiple-demo"-->
<!--mk-stage column-->
<div class="mk-segmented" data-mk-mode="multiple" role="group" aria-label="文本样式">
  <button type="button" data-value="bold" aria-pressed="true">粗体</button>
  <button type="button" data-value="italic">斜体</button>
  <button type="button" data-value="underline" aria-pressed="true">下划线</button>
  <button type="button" data-value="strike">删除线</button>
</div>
<!--/mk-stage-->
```
<div class="mk-segmented" data-mk-mode="multiple" role="group" aria-label="文本样式">
  <button type="button" data-value="bold" aria-pressed="true">粗体</button>
  <button type="button" data-value="italic">斜体</button>
  <button type="button" data-value="underline" aria-pressed="true">下划线</button>
  <button type="button" data-value="strike">删除线</button>
</div>
```

### 图标

图标放在分段内部，使用 `mk-ico` 并标记 `aria-hidden="true"`；图标与文字由固定间距对齐，颜色随选中、禁用状态继承。

<!--mk-demo title="图标与文本" id="segmented-icon-demo"-->
<!--mk-stage column-->
<div class="mk-segmented" role="group" aria-label="快捷操作">
  <button type="button" data-value="star" aria-pressed="true"><span class="mk-ico mk-ico--star" aria-hidden="true"></span>星标</button>
  <button type="button" data-value="search"><span class="mk-ico mk-ico--search" aria-hidden="true"></span>搜索</button>
  <button type="button" data-value="settings"><span class="mk-ico mk-ico--gear" aria-hidden="true"></span>设置</button>
</div>
<!--/mk-stage-->
```
<div class="mk-segmented" role="group" aria-label="快捷操作">
  <button type="button" data-value="star" aria-pressed="true">
    <span class="mk-ico mk-ico--star" aria-hidden="true"></span>星标
  </button>
  <button type="button" data-value="search">
    <span class="mk-ico mk-ico--search" aria-hidden="true"></span>搜索
  </button>
  <button type="button" data-value="settings">
    <span class="mk-ico mk-ico--gear" aria-hidden="true"></span>设置
  </button>
</div>
```

### 链接

直接子项写成 `a[href]` 时作为导航分段，不参与选中值，也不派发 `mk:change`；当前页用 `aria-current="page"` 获得品牌绿选中面。

<!--mk-demo title="当前页与相邻章节" id="segmented-link-demo"-->
<!--mk-stage column-->
<div class="mk-segmented" role="group" aria-label="文档章节">
  <a href="#docs/segmented-button" aria-current="page">分段按钮</a>
  <a href="#docs/button">按钮</a>
  <a href="#docs/icons">图标</a>
</div>
<!--/mk-stage-->
```
<div class="mk-segmented" role="group" aria-label="文档章节">
  <a href="#docs/segmented-button" aria-current="page">分段按钮</a>
  <a href="#docs/button">按钮</a>
  <a href="#docs/icons">图标</a>
</div>
```

### 禁用

整组禁用写 `data-mk-disabled`，运行时同步 `aria-disabled`、`is-disabled`，移出 Tab 顺序并拦截点击；单个 `button` 也可使用原生 `disabled`。

<!--mk-demo title="整组禁用" id="segmented-disabled-demo"-->
<!--mk-stage column-->
<div class="mk-segmented" data-mk-disabled role="group" aria-label="发布通道">
  <button type="button" data-value="stable" aria-pressed="true">稳定版</button>
  <button type="button" data-value="beta">测试版</button>
  <button type="button" data-value="nightly">每日构建</button>
</div>
<!--/mk-stage-->
```
<div class="mk-segmented" data-mk-disabled role="group" aria-label="发布通道">
  <button type="button" data-value="stable" aria-pressed="true">稳定版</button>
  <button type="button" data-value="beta">测试版</button>
  <button type="button" data-value="nightly">每日构建</button>
</div>
```

### 加载中

在分段上写 `data-mk-loading` 或 `is-loading`：文字与图标隐藏，中心绘制像素旋转点，并退出 Tab 顺序、阻止点击；选中分段加载时旋转点自动转为白色。

<!--mk-demo title="条目级加载" id="segmented-loading-demo"-->
<!--mk-stage column-->
<div class="mk-segmented" role="group" aria-label="部署目标">
  <button type="button" data-value="local">本地</button>
  <button type="button" data-value="cloud" aria-pressed="true" data-mk-loading>云端</button>
  <button type="button" data-value="remote">远程</button>
</div>
<!--/mk-stage-->
```
<div class="mk-segmented" role="group" aria-label="部署目标">
  <button type="button" data-value="local">本地</button>
  <button type="button" data-value="cloud" aria-pressed="true" data-mk-loading>云端</button>
  <button type="button" data-value="remote">远程</button>
</div>
```

## API

<!--mk-table aria="滑块 Slider · SegmentedButton 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-segmented` | 元素类 | — | 分段容器；2px 黑框、内凹浮雕，直接子项横向排列 |
| `mk-segmented--block` | 变体 | — | 全宽显示，各段等分父容器宽度 |
| `data-mk-mode="single\|multiple"` | 声明式属性 | single | 选择模式；multiple 为多选，缺省或非法值按单选处理 |
| `role="group"` | ARIA 属性 | group | 容器语义；脚本会把旧 tablist 纠正为 group |
| `aria-label` | ARIA 属性 | — | 组名称，建议始终提供 |
| `aria-pressed="true\|false"` | ARIA 属性 | false | `button` 条目选中态；初始化兼容 aria-selected 与 is-active |
| `data-value` | 声明式属性 | 条目文本 | 分段取值；缺省时取文本并剔除图标字符 |
| `data-mk-disabled` | 声明式属性 | 关 | 整组禁用，运行时补 aria-disabled 与 is-disabled |
| `aria-disabled="true"` | ARIA 属性 | — | 整组或条目禁用；链接条目使用此属性 |
| `disabled` | 原生属性 | 关 | 禁用单个 button 条目 |
| `data-mk-loading` / `is-loading` | 声明式属性 / 状态类 | 关 | 条目加载，运行时补 aria-busy 并阻止选择 |
| `href` | 原生属性 | — | 链接条目目标；链接不参与选择值 |
| `aria-current="page"` | ARIA 属性 | — | 链接条目的当前页选中态 |

<!--mk-table aria="滑块 Slider · SegmentedButton 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `button` | 直接子项 | 可选条目；建议 type="button"，选中态由 aria-pressed 表达 |
| `a[href]` | 直接子项 | 链接条目；受整组禁用与 aria-disabled 控制，不派发 mk:change |
| `mk-ico` | 条目内 | 可选图标；建议 aria-hidden="true" |

<!--mk-table aria="滑块 Slider · SegmentedButton 接口 属性表 3"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:change` | 单选选中项变化；多选任一选中项切换；链接不触发 | 单选 value；多选 value（逗号连接）与 values 数组 |

单选点击已选中项不重复派发；多选每次切换都派发。方向键在单选模式下同时切换选中，在多选模式下只移动焦点。
