---
title: "HUD 状态条"
category: components
order: 38
source: "#docs/hud"
---
# HUD 状态条

HUD 状态条用一排像素心形显示生命值，支持满格、半格和空槽三种状态。组件只负责显示，不计算伤害、回复或生命值上限；颜色可以通过 CSS 变量或预设变体调整。

## 使用方法

为容器添加 `mk-hud`，每个心形使用 `mk-hud__icon mk-hud__icon--heart`；半格与空槽追加 `mk-hud__icon--half` 与 `mk-hud__icon--empty`。

<!--mk-demo title="满格 / 半格 / 空槽" badge="立体心形"-->
<!--mk-stage column-->
<div class="mk-hud" role="group" aria-label="生命值示例：6.5 / 10">
<span class="mk-hud__icon mk-hud__icon--heart" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--half" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--empty" aria-hidden="true"></span>
            </div>
<!--/mk-stage-->
```
<div class="mk-hud">
  <span class="mk-hud__icon mk-hud__icon--heart"></span>
  <span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--half"></span>
  <span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--empty"></span>
</div>
```

## 示例

### 配色

<!--mk-demo title="预设变体与自定义变量" badge="参数换色"-->
<!--mk-stage column-->
<div class="mk-row">
  <div class="mk-stack mk-demo-stack"><span class="mk-text-xs">粉色</span><div class="mk-hud mk-hud--pink" role="group" aria-label="粉色心形示例"><span class="mk-hud__icon mk-hud__icon--heart" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--half" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--empty" aria-hidden="true"></span></div></div>
  <div class="mk-stack mk-demo-stack"><span class="mk-text-xs">紫色</span><div class="mk-hud mk-hud--purple" role="group" aria-label="紫色心形示例"><span class="mk-hud__icon mk-hud__icon--heart" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--half" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--empty" aria-hidden="true"></span></div></div>
  <div class="mk-stack mk-demo-stack"><span class="mk-text-xs">金色</span><div class="mk-hud mk-hud--gold" role="group" aria-label="金色心形示例"><span class="mk-hud__icon mk-hud__icon--heart" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--half" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--empty" aria-hidden="true"></span></div></div>
  <div class="mk-stack mk-demo-stack"><span class="mk-text-xs">青色</span><div class="mk-hud mk-hud--cyan" role="group" aria-label="青色心形示例"><span class="mk-hud__icon mk-hud__icon--heart" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--half" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--empty" aria-hidden="true"></span></div></div>
  <div class="mk-stack mk-demo-stack"><span class="mk-text-xs">自定义</span><div class="mk-hud mk-demo-hud-custom" role="group" aria-label="自定义心形示例"><span class="mk-hud__icon mk-hud__icon--heart" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--half" aria-hidden="true"></span><span class="mk-hud__icon mk-hud__icon--heart mk-hud__icon--empty" aria-hidden="true"></span></div></div>
</div>
<!--/mk-stage-->
```
<div class="mk-hud mk-hud--gold">…</div>
<div class="mk-hud" style="--mk-hud-color:#6fc0ff;--mk-hud-empty:#1d4a66">…</div>
```

## API

<!--mk-table aria="HUD 状态条 · HUD 接口 属性表"-->
| 类名 / 属性 | 说明 |
| --- | --- |
| `mk-hud` / `--column` | 图标序列容器，默认横向，可改为纵向排列并同步设置配色变量 |
| `mk-hud__icon--heart` + `--half\|--empty` | 心形图标：满格、半格、空槽 |
| `mk-hud--pink` / `--purple` / `--gold` / `--cyan` | 预设配色变体，写在容器上 |

<!--mk-table aria="HUD 状态条 · HUD 接口 属性表 2"-->
| CSS 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `--mk-hud-color` | `--mk-heart` | 满格与半格主色 |
| `--mk-hud-empty` | `--mk-heart-lo` | 空槽轮廓色 |
