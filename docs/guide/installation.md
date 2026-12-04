---
title: "快速接入"
category: guide
order: 2
source: "#docs/install"
---
# 快速接入

你可以通过 CDN 加载 MkuaiUI，也可以下载发布包并部署到自己的站点。

<!--mk-demo title="文件清单"-->
```text
mkui/
├─ mkui.css                          样式表，含设计令牌、组件与图标映射
├─ mkui.js                           脚本，暴露 window.MKUI
└─ fonts/
   ├─ FusionPixel-12px-Proportional-SC-1…4.woff2   标题与正文字族（按 unicode-range 分 4 段）
   ├─ FusionPixel-12px-Monospaced-SC-1…4.woff2     等宽字族（分 4 段）
   ├─ NotoSans-Regular.woff2                   备用字体
   ├─ Mkuai-Icons.woff2                        界面图标字体（28 枚字形）
   ├─ LICENSE-FusionPixel-OFL.txt              文本字体许可（SIL OFL 1.1）
   ├─ LICENSE-FusionPixel-ark-pixel.txt        上游字族许可副本
   ├─ LICENSE-FusionPixel-cubic-11.txt         上游字族许可副本
   ├─ LICENSE-FusionPixel-galmuri.txt          上游字族许可副本
   └─ LICENSE-pixelarticons.txt                图标许可（MIT）
```

## CDN

在页面中通过 `<link>` 和 `<script>` 标签加载 jsDelivr CDN 上的文件，资源来自 GitHub 仓库的 `dist/` 目录。也可以下载发布包并部署到自己的服务器。字体会根据样式表中的相对路径自动加载。示例中的 `@main` 指向主分支，会随仓库更新；正式项目建议改用版本号（如 `@1.0.0`），避免资源随主分支变化。

<!--mk-demo title="CDN 页面模板"-->
```html
<!DOCTYPE html>
<html lang="zh-CN" class="mk-root">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Shaneel-code/MkuaiUI@main/dist/mkui.css">
  <script src="https://cdn.jsdelivr.net/gh/Shaneel-code/MkuaiUI@main/dist/mkui.js" defer></script>
</head>
<body class="mk-root">
  <button class="mk-btn mk-btn--primary" type="button">开始</button>
</body>
</html>
```

## 下载

发布包包含样式表、脚本、字体文件和许可说明。解压后，按示例中的相对路径放置 `mkui.css`、`mkui.js` 与 `fonts/` 目录。请保留字体目录与样式表之间的相对位置，否则浏览器可能无法加载字体。

```html-raw
<div class="mk-row mk-gap-2">
          <a class="mk-btn mk-btn--primary" href="https://github.com/Shaneel-code/MkuaiUI/archive/refs/heads/main.zip" download><span class="mk-ico mk-ico--download" aria-hidden="true"></span>下载 MkuaiUI</a>
        </div>
```

## 页面模板

页面根元素需要添加 mk-root 类。先加载 mkui.css，再加载页面自己的样式；mkui.js 使用 defer 加载，页面就绪后会自动初始化组件。

<!--mk-demo title="最小页面" badge="2 个文件"-->
<!--mk-stage column-->
<pre class="mk-code" data-lang="html">&lt;!DOCTYPE html&gt;
&lt;html lang="zh-CN" class="mk-root"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;
  &lt;link rel="stylesheet" href="mkui.css"&gt;
  &lt;script src="mkui.js" defer&gt;&lt;/script&gt;
&lt;/head&gt;
&lt;body class="mk-root"&gt;
  &lt;button class="mk-btn mk-btn--primary" type="button"&gt;开始&lt;/button&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
<!--/mk-stage-->

## 初始化

- <span class="mk-ico mk-ico--check" aria-hidden="true"></span> <div class="mk-list-item__body"> <span class="mk-list-item__title">自动绑定</span> <span class="mk-list-item__meta">脚本会在 DOMContentLoaded 后扫描 data-mk-toggle、data-mk-tab、data-mk-tip 等属性，并初始化页面中的声明式组件。</span> </div>
- <span class="mk-ico mk-ico--check" aria-hidden="true"></span> <div class="mk-list-item__body"> <span class="mk-list-item__title">增量初始化</span> <span class="mk-list-item__meta">通过 JavaScript 动态插入组件后，调用 MKUI.init(容器) 初始化新增节点。重复调用不会重复绑定；省略容器时，默认扫描整个文档。</span> </div>
- <span class="mk-ico mk-ico--check" aria-hidden="true"></span> <div class="mk-list-item__body"> <span class="mk-list-item__title">脚本接口</span> <span class="mk-list-item__meta">公开方法均可通过 window.MKUI 调用，参数、返回值和事件见「JavaScript API」章节。</span> </div>

## 主题防闪烁

<!--mk-demo title="在样式表加载前应用已保存的主题"-->
<!--mk-stage column-->
<pre class="mk-code" data-lang="js">// 置于 &lt;head&gt; 内、样式表之前，避免深色主题出现白屏闪烁
try {
  if (localStorage.getItem("mk-theme") === "dark") {
    document.documentElement.classList.add("mk-theme-dark");
  }
} catch (e) {}</pre>
<!--/mk-stage-->
