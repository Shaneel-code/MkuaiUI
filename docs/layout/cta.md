---
title: "CTA 行动引导区"
category: layout
order: 4
source: "#docs/shell-cta"
---
# CTA 行动引导区

CTA 行动引导区通常放在页面或内容段落的末尾，用简短文字说明下一步，并提供一个主要按钮。它只负责标题、说明和按钮的排版，不处理具体业务；一个页面通常保留一个主要行动引导区即可。

## 使用方法

为容器添加 `mk-cta`，内部放入 `mk-cta__title`、`mk-cta__text` 与主次按钮。

<!--mk-demo title="页面级引导" id="cta"-->
<!--mk-stage-->
<div class="mk-cta">
  <div>
    <h3 class="mk-cta__title">开始接入 MkuaiUI</h3>
    <p class="mk-cta__text">文档覆盖全部组件的类名、属性与事件。</p>
  </div>
  <div class="mk-cta__actions">
    <a class="mk-btn mk-btn--secondary" href="#docs/quickstart">阅读快速接入</a>
    <a class="mk-btn mk-btn--secondary" href="#docs/button">组件清单</a>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-cta">
  <div><h3 class="mk-cta__title">开始接入</h3></div>
  <div class="mk-cta__actions"><a class="mk-btn mk-btn--secondary">查看组件文档</a></div>
</div>
```

## API

<!--mk-table aria="SiteShell 站点外壳 · CTA 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-cta` | 元素类 | — | 行动区容器，标题组与按钮组左右分置，窄屏堆叠 |

<!--mk-table aria="SiteShell 站点外壳 · CTA 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-cta__title` | 主体 | 行动区标题 |
| `mk-cta__text` | 标题下方 | 说明文本 |
| `mk-cta__actions` | 右侧槽位 | 主次按钮组 |
