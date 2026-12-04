---
title: "SquareProgress 方形进度条"
category: components
order: 63
source: "#docs/square-progress"
---
# SquareProgress 方形进度条

方形进度条用逐格点亮的方式显示进度，适合资源加载、任务完成度这类需要画面感的等待。支持静态写入进度与循环播放两种模式，格子排列由组件自己生成。

## 使用方法

容器使用 `mk-square-progress`，内部只保留 `mk-square-progress__canvas`；静态进度写在 `data-value`，运行中调用 `MKUI.progress(el, value)` 写入 0–100。循环播放通过 `data-mk-square-loop` 启用，停留与退场时长分别由 `data-mk-square-hold`、`data-mk-square-exit` 控制。地图排列只在轮次切换时由组件内部随机生成，没有外部调用入口。

<!--mk-demo title="静态进度" badge="0–100" id="square-progress-usage"-->
<!--mk-stage column-->
<div class="mk-square-progress" id="square-progress-demo" data-value="64" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" aria-label="数据加载进度">
  <canvas class="mk-square-progress__canvas" width="128" height="128" aria-hidden="true"></canvas>
</div>
<!--/mk-stage-->
```
<div class="mk-square-progress" id="loading-progress" data-value="64" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" aria-label="数据加载进度">
  <canvas class="mk-square-progress__canvas" width="128" height="128" aria-hidden="true"></canvas>
</div>

MKUI.progress("#loading-progress", 80);
```

## 示例

### 写入进度

下方滑块只用于演示写入：拖动时通过 `data-mk-square-progress` 把数值同步到进度容器，画布与 `aria-valuenow` 一并更新。

<!--mk-demo title="数据加载" badge="0–100"-->
<!--mk-stage column-->
<div class="mk-stack mk-demo-stack-narrow">
  <div class="mk-square-progress" id="square-progress-write-demo" data-value="64" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" aria-label="数据加载进度">
    <canvas class="mk-square-progress__canvas" width="128" height="128" aria-hidden="true"></canvas>
  </div>
  <div class="mk-slider" data-ticks="5">
    <input class="mk-slider__input" type="range" min="0" max="100" value="64" data-mk-square-progress="#square-progress-write-demo" aria-label="数据加载进度">
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-square-progress" id="loading-progress" data-value="64" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64">
  <canvas class="mk-square-progress__canvas" width="128" height="128" aria-hidden="true"></canvas>
</div>
<input type="range" data-mk-square-progress="#loading-progress">
```

### 循环播放

每轮从 0 播放到 100，到达 100 后停留 900ms，淡出并收缩 420ms；随后组件内部生成新的地图排列，从 0 淡入下一轮，无限循环。默认每轮 6000ms，进入视口自动播放，离开视口自动暂停。

<!--mk-demo title="循环播放" badge="6000ms / 轮"-->
<!--mk-stage column-->
<div class="mk-stack mk-demo-stack-narrow">
  <div class="mk-square-progress mk-square-progress--loop" id="square-progress-loop-demo" data-mk-square-loop="6000" data-mk-square-hold="900" data-mk-square-exit="420" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="循环任务进度">
    <canvas class="mk-square-progress__canvas" width="128" height="128" aria-hidden="true"></canvas>
  </div>
  <button type="button" class="mk-btn" data-mk-square-loop-toggle="#square-progress-loop-demo" data-label-pause="暂停" data-label-play="继续">暂停</button>
</div>
<!--/mk-stage-->
```
<div class="mk-square-progress mk-square-progress--loop" id="upload-progress" data-mk-square-loop="6000" data-mk-square-hold="900" data-mk-square-exit="420" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="循环任务进度">
  <canvas class="mk-square-progress__canvas" width="128" height="128" aria-hidden="true"></canvas>
</div>
<button class="mk-btn" type="button" data-mk-square-loop-toggle="#upload-progress" data-label-pause="暂停" data-label-play="继续">暂停</button>
```

## API

<!--mk-table aria="SquareProgress 方形进度条 · SquareProgress 接口 属性表"-->
| 类名 / 属性 | 说明 |
| --- | --- |
| `mk-square-progress` | 方形进度容器，208px 宽；无外框、内边距、状态文字与百分比 |
| `mk-square-progress--sm` | 紧凑尺寸，104px 宽 |
| `mk-square-progress--loop` | 循环变体；带 `data-mk-square-loop` 时自动添加，负责退场与入场过渡 |
| `mk-square-progress__canvas` | 128×128 逻辑画布，裁切到地图区域后按 2× 显示 208×208；紧凑尺寸显示 104×104 |
| `data-value` | 初始进度 0–100，缺省为 0 |
| `data-mk-square-progress` | 挂载在 `input[type="range"]`，值为进度容器的选择器；拖动即写入进度 |
| `data-mk-square-loop` | 循环周期，单位 ms，默认 6000；存在即启用循环播放 |
| `data-mk-square-hold` | 100% 停留时长，默认 900ms |
| `data-mk-square-exit` | 退场与入场时长，默认 420ms |
| `data-mk-square-loop-toggle` | 暂停/继续按钮，值为循环容器选择器 |
| `role="progressbar"` | 进度语义；脚本补齐 min/max，写入时同步 `aria-valuenow` 与 `aria-valuetext` |
| `MKUI.progress(el, value)` | 写入进度并重绘方形画布 |
| `MKUI.squareLoop(el, options?)` | 循环控制器；返回 play、pause、toggle、restart、destroy、isRunning 与 state |
| `squareLoop` 的 `autoObserve` | 存在 IntersectionObserver 时按 25% 可见阈值自动播放/暂停，优先于 autoplay；`data-mk-square-loop` 自动初始化时默认开启 |
| `mk:progress` | 进度写入后冒泡，`detail.value` 为 0–100 数值 |
| `mk:square-loop` | 循环阶段事件，`detail.phase` 为 play / hold / exit / next / pause / resume / stop，`detail.cycle` 为轮次 |

<!--mk-table aria="SquareProgress 方形进度条 · SquareProgress 接口 属性表 2"-->
| CSS 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `--mk-square-empty` | `#535353` | 未加载数据格 |
| `--mk-square-init` | `#989898` | 初始化区域与数据格起始色 |
| `--mk-square-main` | `#80b252` | 主色，用于已加载数据格与中心方块 |
| `--mk-square-alt` | `#303572` | 辅助色，用于第二层中心方块 |
| `--mk-square-soft` | `#cccccc` | 浅色数据格与第三层中心方块 |
| `--mk-square-complete` | `#ffffff` | 完成高光与中心方块 |
