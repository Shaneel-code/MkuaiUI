---
title: "Popconfirm 气泡确认"
category: components
order: 52
source: "#docs/feedback-popconfirm"
---
# Popconfirm 气泡确认

气泡确认在操作点附近做一次轻量二次确认，适合删除、重置这类不可逆动作，确认后派发 `mk:confirm`。需要长说明或表单输入时改用 Dialog。

## 使用方法

在 `mk-dropdown` 中放置触发器与 `mk-dropdown__panel`，面板内使用 `mk-popconfirm`，确认与取消按钮分别挂载 `data-mk-popconfirm-ok` 与 `data-mk-popconfirm-cancel`。

<!--mk-demo title="二次确认" id="popconfirm"-->
<!--mk-stage-->
<div class="mk-dropdown">
  <button class="mk-btn mk-btn--danger mk-btn--sm" type="button" data-mk-popconfirm-toggle>删除版本</button>
  <div class="mk-dropdown__panel">
    <div class="mk-popconfirm">
      <p class="mk-popconfirm__text">删除后不可恢复，是否继续？</p>
      <div class="mk-popconfirm__actions">
        <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-popconfirm-cancel>取消</button>
        <button class="mk-btn mk-btn--danger mk-btn--sm" type="button" data-mk-popconfirm-ok data-mk-toast="版本已删除" data-mk-type="success">删除</button>
      </div>
    </div>
  </div>
</div>
<!--/mk-stage-->
```
<button data-mk-popconfirm-toggle>删除版本</button>
<div class="mk-popconfirm">
  <p class="mk-popconfirm__text">删除后不可恢复，是否继续？</p>
  <button data-mk-popconfirm-cancel>取消</button>
  <button data-mk-popconfirm-ok>删除</button>
</div>
```

## API

<!--mk-table aria="提示 · Popconfirm 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data-mk-popconfirm-toggle` | 声明式属性 | — | 点击展开或收起气泡确认框 |
| `data-mk-popconfirm-ok` | 声明式属性 | — | 确认按钮，点击后派发 mk:confirm 并收起 |
| `data-mk-popconfirm-cancel` | 声明式属性 | — | 取消按钮，点击后直接收起 |

<!--mk-table aria="提示 · Popconfirm 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-popconfirm__text` | 主体 | 确认文案 |
| `mk-popconfirm__actions` | 底部 | 取消与确认按钮组 |

<!--mk-table aria="提示 · Popconfirm 接口 属性表 3"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:confirm` | 确认按钮点击后 | 空对象 |
