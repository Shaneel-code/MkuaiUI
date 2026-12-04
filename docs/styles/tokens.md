---
title: "设计令牌"
category: styles
order: 3
source: "#docs/tokens"
---
# 设计令牌

颜色、间距、字体和动效等视觉参数通过 CSS 自定义属性集中定义在 :root 中。深色主题和局部深色容器会覆盖对应变量；少数像素细节（如高光、描边和纯黑、纯白）直接使用固定值。

浅色主题沿用 Minecraft 界面中常见的灰色阶：页面底色为 `#b6b6b6`，面板为 `#c6c6c6`，凹槽为 `#8b8b8b`。正文使用近黑灰，浮雕则通过白色高光和深灰暗边表现。

## 尺度

<!--mk-table aria="设计令牌 · 尺度 属性表"-->
| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--mk-s1` … `--mk-s9` | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 px | 间距与区块节奏 |
| `--mk-container` | 1440px | 页面最大宽度 |
| `--mk-reading` | 760px | 长文阅读宽度 |
| `--mk-header-h` | 72px | 顶栏高度与粘性偏移 |
| `--mk-dur` | 0.16s | 状态切换与浮层入场时长 |
| `--mk-dur-slow` | 0.32s | 轮播、骨架循环等长动画 |
| `--mk-ease` / `--mk-ease-out` / `--mk-ease-in-out` / `--mk-ease-snap` | 四组 cubic-bezier | 非线性缓动；状态切换与入场，无回弹曲线 |

## 字体、滚动与纹理

<!--mk-table aria="设计令牌 · 字体、滚动与纹理 属性表"-->
| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--mk-font-display` | Fusion Pixel 12 → Mono → Noto Sans | 标题与展示级文本 |
| `--mk-font-body` | Fusion Pixel 12 → Mono → Noto Sans | 正文、标签与控件 |
| `--mk-font-mono` | Fusion Pixel 12 Mono → Fusion Pixel 12 | 代码、计数与等宽信息 |
| `--mk-scroll-size` | 16px，内部滚动容器 12px | 像素滚动条的轨道厚度 |
| `--mk-tex-pixel` | 4px 点阵渐变 | 表面纹理，不引用图片资源 |

## 表面与文字

<!--mk-table aria="设计令牌 · 表面与文字 属性表"-->
| 变量 | 浅色值 | 深色值 |
| --- | --- | --- |
| `--mk-bg` | #b6b6b6 | #171615 |
| `--mk-surface` | #c6c6c6 | #262423 |
| `--mk-surface-3` | #8b8b8b | #3d3938 |
| `--mk-ink` | #222222 | #ede5e2 |
| `--mk-ink-3` | #464646 | #aba09c |
| `--mk-line` | #2b2b2b | #000000 |

## 色阶与语义

<!--mk-demo title="语义色"-->
<!--mk-stage-->
<span class="mk-badge mk-badge--success">成功</span>
<span class="mk-badge mk-badge--info">信息</span>
<span class="mk-badge mk-badge--caution">注意</span>
<span class="mk-badge mk-badge--danger">错误</span>
<span class="mk-badge mk-badge--green">品牌</span>
<span class="mk-badge mk-badge--dark">深色</span>
<!--/mk-stage-->
```
<span class="mk-badge mk-badge--success">成功</span>
<span class="mk-badge mk-badge--info">信息</span>
<span class="mk-badge mk-badge--caution">注意</span>
<span class="mk-badge mk-badge--danger">错误</span>
<span class="mk-badge mk-badge--green">品牌</span>
<span class="mk-badge mk-badge--dark">深色</span>
```

<!--mk-table aria="设计令牌 · 色阶与语义 属性表"-->
| 变量 | 值 | 说明 |
| --- | --- | --- |
| `--mk-green-1` / `-3` … `-6` | #a0e081 → #2a641c | 品牌主色阶五档，由浅至深 |
| `--mk-grey-1` … `--mk-grey-6` | #e8e8e8 → #262626 | 中性灰阶，用于区分界面层级 |
| `--mk-primary` / `--mk-primary-lo` | green-5 / green-6 | 主操作表面与唇线 |
| `--mk-danger` / `--mk-caution` / `--mk-info` | #ca3636 / #e2b923 / #0855db | 风险、注意与链接信息 |
| `--mk-primary-text` / `--mk-primary-text-hover` | #1b5213 / #14480e，深色 #8ed46b / #a0e081 | 品牌色可读文字与悬停文字，用于浅色表面上的链接、图标与勾选标记 |
| `--mk-danger-text` | #7f1a17，深色 #ff9a9a | 浅底危险文字，独立于 `--mk-danger-ink` |
| `--mk-placeholder` | #222222，深色 #d0c5c0 | 输入占位文字 |
| `--mk-focus` | #1157be | 键盘焦点描边 |
