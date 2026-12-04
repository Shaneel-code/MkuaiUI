---
title: "深色模式"
category: styles
order: 1
source: "#docs/dark-mode"
---
# 深色模式

在页面根元素上添加 mk-theme-dark 类即可启用深色模式。主题切换按钮使用 data-mk-theme-toggle，选择结果会保存到 localStorage 的 mk-theme 项。若只想让某个区块使用深色外观，可以为它添加 mk-panel--dark。

## 切换与持久化

<!--mk-demo title="声明式开关"-->
<!--mk-stage column-->
<div class="mk-row mk-gap-2">
              <button class="mk-btn mk-btn--secondary" type="button" data-mk-theme-toggle data-mk-theme-label="深色">切换主题</button>
              <button class="mk-btn mk-btn--outline" type="button" data-mk-theme-set="dark">MKUI.theme.set</button>
            </div>
            <pre class="mk-code" data-lang="js">MKUI.theme.current();     // "light" | "dark"
MKUI.theme.set("dark");   // 写入 localStorage 并派发 mk:theme
MKUI.theme.toggle();</pre>
<!--/mk-stage-->

## 令牌覆盖

<!--mk-table aria="深色模式 · 令牌覆盖 属性表"-->
| 令牌 | 浅色 | 深色 | 用途 |
| --- | --- | --- | --- |
| `--mk-bg` | `#b6b6b6` | `#171615` | 页面底色 |
| `--mk-surface` | `#c6c6c6` | `#262423` | 面板与控件表面 |
| `--mk-surface-2` | — | — | 悬停与选中底层 |
| `--mk-ink` / `--mk-ink-2` / `--mk-ink-3` | 近黑灰 | 近白灰 | 主文字、次级文字与弱化文字 |
| `--mk-line` / `--mk-line-2` / `--mk-line-3` | — | — | 外框、分隔与内凹描边 |

## 深色上下文

如果只想让页面中的某个区域采用深色外观，为该区域添加 mk-panel--dark 即可。它会同时调整容器及内部元素的表面和文字颜色，不影响页面其他部分。

<!--mk-demo title="局部重定义表面与文字变量" id="dark-context"-->
<!--mk-stage grid-->
<div class="mk-panel mk-panel--dark">
  <h3 class="mk-panel__title">深色面板</h3>
  <p class="mk-panel__subtitle">容器内文字、描边与表面随令牌一起切换。</p>
  <div class="mk-row mk-gap-2">
    <button class="mk-btn mk-btn--primary mk-btn--sm" type="button">主操作</button>
    <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button">次操作</button>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-panel mk-panel--dark">…</div>
```
