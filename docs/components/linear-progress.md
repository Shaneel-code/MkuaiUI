---
title: "LinearProgress 线性进度"
category: components
order: 41
source: "#docs/progress-progress"
---
# LinearProgress 线性进度

线性进度条显示一个可计算的完成比例，例如上传进度或表单完成度。总时长未知时用 Loading 或 Skeleton；方形网格动画用 SquareProgress。

## 使用方法

引入 `mkui.css` 和 `mkui.js`，用 `mk-progress` 容器包住 `mk-progress__bar`，以 `data-value` 初始化进度，脚本负责写入与同步。

<!--mk-demo title="LinearProgress" id="linear-usage"-->
<!--mk-stage column-->
<div class="mk-progress" data-value="30" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="30" aria-label="完成任务进度">
  <div class="mk-progress__bar"></div>
</div>
<!--/mk-stage-->
```
<div class="mk-progress" data-value="30" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="30">
  <div class="mk-progress__bar"></div>
</div>
```

## 示例

### 设定进度

进度条默认按 0–100 的比例换算填充宽度，通过 `data-value` 设定初始进度；需要在运行时推进时，用 `MKUI.progress(el, value)` 或在按钮上挂 `data-mk-progress` 写入。

<!--mk-demo title="写入 40 与 85" badge="data-value" id="linear-set"-->
<!--mk-stage column-->
<div class="mk-progress" id="pg-demo" data-value="24" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="24" aria-label="进度">
  <div class="mk-progress__bar"></div>
</div>
<div class="mk-row mk-gap-2">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-progress="#pg-demo" data-value="40">写入 40</button>
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-progress="#pg-demo" data-value="85">写入 85</button>
</div>
<!--/mk-stage-->
```
<div class="mk-progress" id="progress" data-value="24"><div class="mk-progress__bar"></div></div>
<button data-mk-progress="#progress" data-value="85">写入 85</button>
MKUI.progress("#progress", 40);
```

### 居中数值

在容器内放置 `mk-progress__value` 并叠加 `mk-progress--level`，可以把百分比读数悬在轨道上方居中显示。

<!--mk-demo title="可见读数" id="linear-level"-->
<!--mk-stage column-->
<div class="mk-progress mk-progress--level" id="pg-center" data-value="65" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="65" aria-label="居中数值进度">
  <div class="mk-progress__bar"></div>
  <span class="mk-progress__value">65%</span>
</div>
<div class="mk-row mk-gap-2">
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-progress="#pg-center" data-value="40">写入 40</button>
  <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-progress="#pg-center" data-value="85">写入 85</button>
</div>
<!--/mk-stage-->
```
<div class="mk-progress mk-progress--level" data-value="65">
  <div class="mk-progress__bar"></div>
  <span class="mk-progress__value">65%</span>
</div>
```

### 颜色

使用 `mk-progress--pink`、`--purple` 或 `--red` 切换预设填充色；任意颜色直接给 `--mk-progress-color` 与 `--mk-progress-lo` 赋值即可。

<!--mk-demo title="预设与自定义色" id="linear-color"-->
<!--mk-stage column-->
<div class="mk-progress mk-progress--pink" data-value="78" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="78" aria-label="粉色进度条"><div class="mk-progress__bar"></div></div>
<div class="mk-progress mk-progress--purple" data-value="34" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="34" aria-label="紫色进度条"><div class="mk-progress__bar"></div></div>
<div class="mk-progress mk-progress--red" data-value="52" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="52" aria-label="红色进度条"><div class="mk-progress__bar"></div></div>
<div class="mk-progress mk-demo-progress-gold" data-value="65" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="65" aria-label="自定义颜色进度条"><div class="mk-progress__bar"></div></div>
<!--/mk-stage-->
```
<div class="mk-progress mk-progress--pink" data-value="78"><div class="mk-progress__bar"></div></div>
<div class="mk-progress" style="--mk-progress-color: #d9a03c; --mk-progress-lo: #8d6116">…</div>
```

## API

### 属性

<!--mk-table aria="状态 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-progress` | 元素类 | — | 线性进度容器，`data-value` 初始化当前比例 |
| `mk-progress--level` | 修饰类 | — | 读数悬在轨道上方居中显示 |
| `mk-progress--pink` / `--purple` / `--red` | 修饰类 | — | 粉、紫、红三组预设填充 |
| `data-value` | 声明式属性 | — | 静态初始进度 0–100，页面加载时写入 `--mk-value` |
| `aria-valuemin` / `aria-valuemax` / `aria-valuenow` | ARIA 属性 | 0 / 100 / — | 进度语义，随数值写入同步 |

### 方法

<!--mk-table aria="状态 · API 属性表 2"-->
| 名称 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.progress(el, value)` | 选择器或元素；0–100 数值 | number | 写入数值并同步 `aria-valuenow` 与可见标签 |

### 事件

<!--mk-table aria="状态 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| `mk:progress` | 进度值写入后触发，detail 携带 value |

### 子元素

<!--mk-table aria="状态 · API 属性表 4"-->
| 名称 | 说明 |
| --- | --- |
| `mk-progress__bar` | 轨道内的填充条 |
| `mk-progress__value` | 百分比标签，默认叠在轨道中央 |

### CSS 自定义属性

<!--mk-table aria="状态 · API 属性表 5"-->
| 名称 | 默认值 | 说明 |
| --- | --- | --- |
| `--mk-progress-color` | `--mk-primary` | 填充色 |
| `--mk-progress-lo` | `--mk-primary-lo` | 填充的暗部描边 |
| `--mk-value` | — | 0 至 100 的进度值，按百分比换算填充宽度 |
