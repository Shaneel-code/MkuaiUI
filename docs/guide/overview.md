---
title: "概述"
category: guide
order: 1
source: "#docs/quickstart"
---
# 概述

MkuaiUI 由 CSS 样式表和 JavaScript 脚本组成。下面通过一个最小页面示例说明接入方式。

## 快速入门

在页面中引入 mkui.css 和 mkui.js，即可开始使用组件。

发布包中的文件结构与字体文件见 [快速接入](#docs/install) 章节。

### 引入文件

在页面的 `<head>` 中引入样式表和脚本：

<!--mk-demo title="引入文件"-->
```
<link rel="stylesheet" href="mkui.css">
<script src="mkui.js" defer></script>
```

使用图标时，还需将 `fonts/Mkuai-Icons.woff2` 一并部署。图标类名与可用名称见 [Icon 图标](#docs/icons) 章节。

除图标字体外，组件的基本样式与交互只需引入上述两个文件。

## 完整页面示例

将以下代码保存为 HTML 文件即可运行，之后可按需添加其他组件。

<!--mk-demo title="页面模板"-->
```
<!doctype html>
<html lang="zh-CN" class="mk-root">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="mkui.css">
  <script src="mkui.js" defer></script>
  <title>Hello, world!</title>
</head>
<body class="mk-root">
  <button class="mk-btn" type="button">Hello, world!</button>
</body>
</html>
```
