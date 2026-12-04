---
title: "TOC 页内目录"
category: layout
order: 7
source: "#docs/shell-toc"
---
# TOC 页内目录

页内目录收集当前页面的章节标题，随滚动高亮所在条目，点击后跳到对应位置。长页面在正文右侧放一个即可，窄屏收起；侧栏导航不要与它混用。放进 `mk-shell` 时给容器追加 `mk-shell--rail`，目录才会落在正文右侧。

## 使用方法

为容器添加 `mk-toc`，标题使用 `mk-toc__title`，条目链接按章节顺序排列，当前项挂载 `is-active`。页内锚点写作 `#docs/<页面>/<元素 id>`；文档站构建会为 `#id` 形式的页内链接自动补全前缀。

<!--mk-demo title="当前章节定位" id="toc"-->
<!--mk-stage-->
<aside class="mk-toc">
  <p class="mk-toc__title">本章节</p>
  <a href="#docs/shell-appbar" class="is-active">顶栏 App Bar</a>
  <a href="#docs/shell-banner">公告条 Banner</a>
  <a href="#docs/shell-cta">行动引导 CTA</a>
</aside>
<!--/mk-stage-->
```
<aside class="mk-toc">
  <p class="mk-toc__title">本章节</p>
  <a href="#section" class="is-active">章节</a>
</aside>
```

## API

<!--mk-table aria="SiteShell 站点外壳 · TOC 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-toc` | 元素类 | — | 页内目录容器，链接指向章节锚点 |
| `mk-toc--sub` | 变体 | — | 子级条目缩进，用于二级标题层级 |
| `is-active` | 运行时类 | — | 滚动定位到当前条目时的高亮 |

<!--mk-table aria="SiteShell 站点外壳 · TOC 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-toc__title` | 头部 | 目录标题文本 |
| `a` | 条目 | 章节链接，按顺序对应正文标题 |
