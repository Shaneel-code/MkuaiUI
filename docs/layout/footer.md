---
title: "Footer 页脚"
category: layout
order: 6
source: "#docs/shell-footer"
---
# Footer 页脚

页脚通常位于页面底部，用于展示品牌信息、版权与许可说明，以及按类别整理的站点链接。窄屏下，各列会自动改为纵向排列。

## 使用方法

为容器添加 `mk-site-footer`，内容放入 `mk-site-footer__inner`，品牌区使用 `mk-site-footer__brand`。

<!--mk-demo title="品牌与分组链接" id="footer"-->
<!--mk-stage column-->
<footer class="mk-site-footer">
  <div class="mk-site-footer__inner">
    <div class="mk-site-footer__brand">
      <span class="mk-appbar__mark mk-appbar__mark--icon" aria-hidden="true"><img src="images/logo-mark.svg" alt="" width="36" height="36" draggable="false"></span>
      <span>MkuaiUI</span>
      <span class="mk-hint">版本 {{version}}</span>
    </div>
    <div>
      <h3>文档</h3>
      <ul>
        <li><a href="#docs/shell">页面框架</a></li>
        <li><a href="#docs/typography">代码块</a></li>
      </ul>
    </div>
    <div>
      <h3>组件</h3>
      <ul>
        <li><a href="#docs/button">按钮</a></li>
        <li><a href="#docs/form">表单</a></li>
      </ul>
    </div>
  </div>
</footer>
<!--/mk-stage-->
```
<footer class="mk-site-footer">
  <div class="mk-site-footer__inner">…</div>
</footer>
```

## API

<!--mk-table aria="SiteShell 页面框架 · Footer 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-site-footer` | 元素类 | — | 页脚容器，含品牌区与底部信息行 |

<!--mk-table aria="SiteShell 页面框架 · Footer 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-site-footer__inner` | 结构包裹 | 页脚内边距与栅格容器 |
| `mk-site-footer__brand` | 左侧 | 品牌区，含标记与说明 |
| `mk-site-footer__bottom` | 底部行 | 版权与次级链接 |
