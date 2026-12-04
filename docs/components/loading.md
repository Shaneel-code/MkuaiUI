---
title: "Loading 加载层"
category: components
order: 43
source: "#docs/dialog-loading"
---
# Loading 加载层

加载层盖住当前任务区域并显示进度文案，防止重复提交。覆盖范围由调用时选择的容器决定，`MKUI.loading.show()` 与 `hide()` 成对使用；按钮内的短等待改用按钮的 loading 状态。

## 使用方法

调用 `MKUI.loading.show(text)` 创建覆盖当前区域的加载层，任务结束后调用 `MKUI.loading.hide()` 移除。

<!--mk-demo title="旋转指示与文案" id="loading-usage"-->
<!--mk-stage-->
<div class="mk-row mk-gap-3">
  <span class="mk-spinner" aria-hidden="true"></span>
  <span class="mk-text-sm">正在生成样式表</span>
</div>
<!--/mk-stage-->
```
<span class="mk-spinner" aria-hidden="true"></span>

MKUI.loading.show("正在生成样式表");
MKUI.loading.hide();
```

## API

<!--mk-table aria="浮层 · Loading 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-loading` | 元素类 | — | 阻塞加载层，由脚本创建并挂载到 body |
| `mk-spinner` | 元素类 | — | 旋转指示器，置于加载层内 |
| `mk-loading__text` | 元素类 | — | 进度文案，与旋转指示器并排 |

<!--mk-table aria="浮层 · Loading 接口 属性表 2"-->
| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.loading.show(text)` | text 进度文案，可选 | — | 显示阻塞加载层，重复调用只更新文案 |
| `MKUI.loading.hide()` | — | — | 关闭加载层并移除节点 |
