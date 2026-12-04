---
title: "字体与排版"
category: styles
order: 2
source: "#docs/typography"
---
# 字体与排版

全站使用像素字体。标题和正文采用 Fusion Pixel 12，数字、代码等需要等宽排列的内容采用同族的 Mono 版本；缺少字形时回退到 Noto Sans。字体包含拉丁字母和中日韩字符，字号主要使用 13、15 和 16px，以保持整体排版协调。

<!--mk-demo title="标题阶梯"-->
<!--mk-stage column-->
<h1 class="mk-h1 mk-mb-0">一级标题</h1>
<h2 class="mk-h2 mk-mb-0">二级标题</h2>
<h3 class="mk-h3 mk-mb-0">三级标题</h3>
<h4 class="mk-h4 mk-mb-0">四级标题</h4>
<h5 class="mk-h5 mk-mb-0">五级标题</h5>
<h6 class="mk-h6 mk-mb-0">六级标题</h6>
<!--/mk-stage-->
```
<h1 class="mk-h1">一级标题</h1>
```

<!--mk-demo title="字族分工" badge="三级令牌"-->
<!--mk-stage column-->
<div class="mk-stack mk-gap-1">
  <span class="mk-hint">--mk-font-display · Fusion Pixel 12</span>
  <p class="mk-h3 mk-mb-0">Display 标题 0123456789</p>
</div>
<div class="mk-stack mk-gap-1">
  <span class="mk-hint">--mk-font-body · Fusion Pixel 12</span>
  <p class="mk-mb-0">正文段落与控件标签使用同一像素字族，中文由同一字形表承载。</p>
</div>
<div class="mk-stack mk-gap-1">
  <span class="mk-hint">--mk-font-mono · Fusion Pixel 12 Mono</span>
  <p class="mk-mono mk-mb-0">const theme = MKUI.theme.current();</p>
</div>
<!--/mk-stage-->
```
<div class="mk-stack mk-gap-1">
<span class="mk-hint">--mk-font-display · Fusion Pixel 12</span>
<p class="mk-h3 mk-mb-0">Display 标题 0123456789</p>
</div>
<div class="mk-stack mk-gap-1">
<span class="mk-hint">--mk-font-body · Fusion Pixel 12</span>
<p class="mk-mb-0">正文段落与控件标签使用同一像素字族，中文由同一字形表承载。</p>
</div>
<div class="mk-stack mk-gap-1">
<span class="mk-hint">--mk-font-mono · Fusion Pixel 12 Mono</span>
<p class="mk-mono mk-mb-0">const theme = MKUI.theme.current();</p>
</div>
```

<!--mk-demo title="辅助样式"-->
<!--mk-stage column-->
<p class="mk-eyebrow">段落小标题</p>
<p class="mk-lead mk-mb-0">导语用于页面开篇，字号略大、行高 1.75、最大宽度 68 字符。</p>
<p class="mk-text-sm mk-mb-0">正文辅助字号为 15px，用于表格说明与元信息。</p>
<p class="mk-text-xs mk-muted mk-mb-0">最小字号为 13px，仅用于标签、时间与版权信息。</p>
<!--/mk-stage-->
```
<p class="mk-eyebrow">段落小标题</p>
<p class="mk-lead mk-mb-0">导语用于页面开篇，字号略大、行高 1.75、最大宽度 68 字符。</p>
<p class="mk-text-sm mk-mb-0">正文辅助字号为 15px，用于表格说明与元信息。</p>
<p class="mk-text-xs mk-muted mk-mb-0">最小字号为 13px，仅用于标签、时间与版权信息。</p>
```

<!--mk-demo title="长文容器"-->
<!--mk-stage column-->
<div class="mk-prose">
  <p>mk-prose 用于控制长文的阅读宽度，并统一段落、列表和行内代码的间距与样式，适合说明文档和规范页面。</p>
  <blockquote class="mk-blockquote">引文使用左侧 4px 色条与浅表面，不使用斜体。</blockquote>
  <pre class="mk-code mk-mb-0">const value = MKUI.version;</pre>
</div>
<!--/mk-stage-->

```html
<div class="mk-prose">
<p>mk-prose 用于控制长文的阅读宽度，并统一段落、列表和行内代码的间距与样式，适合说明文档和规范页面。</p>
<blockquote class="mk-blockquote">引文使用左侧 4px 色条与浅表面，不使用斜体。</blockquote>
<pre class="mk-code mk-mb-0">const value = MKUI.version;</pre>
</div>
```

## 代码块

mk-code 在普通代码容器的基础上提供语法高亮。你可以通过 data-lang 指定 HTML、CSS 或 JavaScript；未指定时，脚本会尝试根据内容识别语言。语法颜色由 --mk-code-* 令牌控制，并随主题切换。复制按钮使用 data-mk-copy，复制内容仍为原始文本。

<!--mk-demo title="标记语言" badge="HTML"-->
<!--mk-stage column-->
<pre class="mk-code" data-lang="html">&lt;section class="mk-panel"&gt;
  &lt;h3 class="mk-panel__title"&gt;标题&lt;/h3&gt;
  &lt;p class="mk-panel__subtitle"&gt;说明文本&lt;/p&gt;
&lt;/section&gt;</pre>
<!--/mk-stage-->

<!--mk-demo title="样式表" badge="CSS"-->
<!--mk-stage column-->
<pre class="mk-code" data-lang="css">:root {
  --mk-primary: #3c8527;
}

.mk-btn--primary {
  border-color: var(--mk-primary);
  box-shadow: inset 2px 2px 0 var(--mk-hi);
}</pre>
<!--/mk-stage-->

<!--mk-demo title="脚本" badge="JavaScript"-->
<!--mk-stage column-->
<pre class="mk-code" data-lang="js">function copyText(text) {
  // 写入剪贴板，失败时回退到 execCommand
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text);
  }
  return Promise.reject(new Error("clipboard unavailable"));
}</pre>
<!--/mk-stage-->

<!--mk-table aria="二级标题 · 代码块 属性表"-->
| 名称 | 说明 |
| --- | --- |
| `mk-code` | 代码容器，等宽字族、12px 横向滚动轨道、2px 外框与内凹描边 |
| `data-lang` | 声明语言：html、css、js；留空时按内容自动识别，识别为纯文本则保持原样 |
| `data-highlighted` | 脚本完成分词后写入的只读标记，用于排查未生效的代码块 |
| `tok-tag\|attr\|str\|com\|kw\|num\|sel\|prop\|punc` | 分词结果类，颜色由下列令牌决定 |
| `--mk-code-tag` / `--mk-code-attr` | 标记名与属性名配色 |
| `--mk-code-str` / `--mk-code-com` | 字符串与注释配色 |
| `--mk-code-kw` / `--mk-code-num` | 关键字与数值配色 |
| `MKUI.highlight(code, lang)` | 返回分词后的 HTML 字符串，供动态插入的代码块复用 |
