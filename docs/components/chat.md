---
title: "Chat 聊天框"
category: components
order: 22
source: "#docs/chat"
---
# Chat 聊天框

聊天框由左下角日志区与可展开的输入行组成：日志保留最近若干条并向上滚动，收起时仅显示日志与快捷键提示；点击日志或按快捷键展开输入，回车提交并收起，Esc 放弃。组件负责界面与提交事件 `mk:chat-send`，消息的发送去向由业务代码处理。

## 使用方法

为容器添加 `mk-chat`，日志区使用 `mk-chat__log`，输入行保持原生表单结构；提交时派发 `mk:chat-send` 事件。

<!--mk-demo title="左下角日志 · 点击或快捷键展开" badge="Alt+T" id="chat-demo"-->
<!--mk-stage screen screen-bottom-->
<div class="mk-chat" data-mk-chat data-mk-chat-key="t">
  <div class="mk-chat__log" role="log" aria-live="polite" aria-label="聊天记录">
    <p class="mk-chat__line"><span class="mk-chat__author">系统</span><span class="mk-chat__text">已连接到工作区。</span></p>
  </div>
  <p class="mk-chat__hint">按 Alt+T，或点击此处输入消息</p>
  <form class="mk-chat__form">
    <span class="mk-chat__prompt" aria-hidden="true">&gt;</span>
    <input class="mk-chat__field" type="text" aria-label="输入消息" placeholder="输入消息后回车" autocomplete="off">
    <button class="mk-chat__send" type="submit">发送</button>
  </form>
</div>
<!--/mk-stage-->
```
<!-- data-mk-chat-key 指定与 Alt 组合的展开键，缺省为 t -->
<div class="mk-chat" data-mk-chat data-mk-chat-key="t">
  <div class="mk-chat__log" role="log" aria-live="polite">
    <p class="mk-chat__line">
      <span class="mk-chat__author">系统</span>
      <span class="mk-chat__text">已连接到工作区。</span>
    </p>
  </div>
  <p class="mk-chat__hint">按 Alt+T，或点击此处输入消息</p>
  <form class="mk-chat__form">
    <span class="mk-chat__prompt" aria-hidden="true">&gt;</span>
    <input class="mk-chat__field" type="text" aria-label="输入消息" autocomplete="off">
    <button class="mk-chat__send" type="submit">发送</button>
  </form>
</div>
```

## API

<!--mk-table aria="提示 · Chat 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 说明 |
| --- | --- | --- |
| `mk-chat` | 元素类 | 聊天框外壳，宽度 320px |
| `is-open` | 状态类 | 输入行展开，日志可继续滚动 |
| `data-mk-chat` | 声明式属性 | 启用点击与快捷键展开 |
| `data-mk-chat-key` | 声明式属性 | 展开键位，默认与 Alt 组合，缺省 `t`；`data-mk-chat-shortcut="plain"` 改为裸键 |
| `MKUI.chat.append(chatEl, { author, text })` | 方法 | 追加一条记录并滚动到底；chatEl 可为 `.mk-chat` 或 `.mk-chat__log`，返回行元素或 `null` |

<!--mk-table aria="提示 · Chat 接口 属性表 2"-->
| 子元素 / 事件 | 位置 | 说明 |
| --- | --- | --- |
| `mk-chat__log` / `__line` | 日志区 | 滚动容器与单条记录 |
| `mk-chat__author` / `__text` | 行内 | 作者名与正文，正文可换行 |
| `mk-chat__hint` | 收起态 | 快捷键提示，展开后隐藏 |
| `mk-chat__form` / `__prompt` / `__field` / `__send` | 输入行 | 输入区、提示符、文本框与提交按钮 |
| `mk:chat-send` | 事件 | 回车或发送后触发，detail.value 为消息正文 |
