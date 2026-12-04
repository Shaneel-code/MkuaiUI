---
title: "JavaScript API"
category: reference
order: 1
source: "#docs/js-api"
---
# JavaScript API

所有 JavaScript 接口都通过全局对象 `window.MKUI` 调用。静态页面可以直接使用 `data-mk-*` 属性声明组件；通过 JavaScript 动态插入的节点，则需要在插入后调用 `MKUI.init(容器)` 完成初始化。下表按用途列出公开接口；仍为兼容旧版本而保留的方法会单独注明。

## 最小调用示例

动态插入页面的组件需要调用一次初始化方法；打开浮层或显示提示时，可以直接使用下方的便捷方法。

```js
// 动态插入后绑定
container.insertAdjacentHTML("beforeend", '<button class="mk-btn mk-btn--primary" data-mk-toggle="modal" data-mk-target="#confirm">保存</button>');
MKUI.init(container);

// 打开对话框
const dlg = MKUI.modal("#confirm");
dlg.open();

// 发送消息条
MKUI.toast("配置已保存", { type: "success" });

// 切换主题
MKUI.theme.toggle();
```

错误处理：如果选择器没有匹配到元素，`init` 会抛出 `TypeError`；`get` 和 `modal` 则会返回 `null`。调用这些方法后，请先检查返回值再继续操作。

## 初始化与实例

<!--mk-table aria="JavaScript API · 初始化与实例 属性表"-->
| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `MKUI.version` | 字符串 | 当前脚本的版本号，可用于确认线上文件与文档是否一致 |
| `MKUI.init(root?)` | MKUI | 按注册表扫描并绑定根节点内的全部声明式组件，已在实例表中的元素跳过。root 可为选择器、元素或 document，选择器未命中或类型非法时抛出 `TypeError` |
| `MKUI.destroy(root?)` | MKUI | 完整卸载 root 内由 MKUI 建立的监听、浮层、动画、滚动观察、Select、轮播与方形进度控制器，并移除脚本生成的节点；不传 root 时卸载整页并重置全局锁与内联滚动样式。root 校验规则与 `init` 相同 |
| `MKUI.register(selector, factory)` | MKUI | 登记组件工厂；`init` 对每个未接管元素调用一次 `factory(el)`，返回实例则写入实例表 |
| `MKUI.get(el)` | 实例或 null | 读取元素实例，el 可为选择器；未初始化返回 `null` |
| `MKUI.Modal(el, opts?)` / `Drawer` / `SearchPalette` | 实例控制对象 | 浮层实例构造入口，按组件类型初始化；与 `MKUI.get` 共享同一实例 |

## 浮层控制

可以使用下面三个方法打开、关闭或切换浮层。它们与声明式属性使用相同的行为；对同一个元素重复调用时会复用已有实例。

<!--mk-table aria="JavaScript API · 浮层控制 属性表"-->
| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `MKUI.modal(el, opts?)` | 实例控制对象 | 返回 `open`、`close`、`toggle`、`isOpen`、`getState`、`destroy`；el 可为选择器。opts 仅 `static`；重复调用会合并新 options 并复用同一实例 |
| `MKUI.drawer(el, opts?)` | 实例控制对象 | 与 `modal` 相同，用于抽屉导航栏；只暴露公开方法 |
| `MKUI.searchPalette(opts)` | 实例控制对象 | 搜索面板，opts.items 为 label、tag、run；返回 `open`、`close`、`toggle`、`isOpen`、`getState`、`destroy` |

## 反馈提示

四种反馈组件适用于不同场景，选择方式见「反馈组件选择指南」：Snackbar 用于带有后续操作的简短反馈，Notify 用于显示标题和正文，Achieve 用于突出重要结果，Actionbar 则显示一行即时提示。

<!--mk-table aria="JavaScript API · 反馈提示 属性表"-->
| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `MKUI.toast(text, opts?)` | 元素 | 消息条，opts 支持 type、duration、position、action、closable、lines 与 closeOnOutside |
| `MKUI.notify(opts)` | 元素 | 通知卡片，默认 5 秒自动关闭，duration 为 0 时常驻 |
| `MKUI.achieve(opts)` | 元素 | 成就提示；type 支持 success、info、caution、danger，并接受 warning、error 别名 |
| `MKUI.actionbar(target?, text, opts?)` | 元素 | 动作栏提示；target 缺省为 document.body，传入容器时贴容器底部。opts 支持 tone、duration |
| `MKUI.confirm(opts)` / `alert(opts)` / `prompt(opts)` | Promise | 内建对话框；prompt resolve 输入字符串，取消或遮罩关闭 resolve `null` |
| `MKUI.loading.show(text)` / `hide()` | 元素 / 无 | 全屏加载层 |

## 表单与交互状态

<!--mk-table aria="JavaScript API · 表单与交互状态 属性表"-->
| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `MKUI.validate(form)` | 布尔 | 集中校验并标记非法字段 |
| `MKUI.btnLoading(el, state)` | 无 | 切换按钮加载态 |
| `MKUI.btnPressed(el, state)` | 无 | 写入可选中图标按钮的 `aria-pressed` |
| `MKUI.chat.append(chatEl, { author, text })` | 元素或 null | 向聊天记录追加一行并滚动到底；chatEl 可为聊天容器或记录容器，最多保留 60 行。旧的 `(log, author, text)` 调用仍兼容，按弃用处理 |

## 进度与动画

<!--mk-table aria="JavaScript API · 进度与动画 属性表"-->
| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `MKUI.progress(el, value)` | 数值 | 写入进度并同步 aria-valuenow；方形进度条同时重绘画布 |
| `MKUI.squareLoop(el, options?)` | 控制器 | 启动方形进度条循环；options 支持 duration、hold、exit、autoplay |

## 主题与工具

<!--mk-table aria="JavaScript API · 主题与工具 属性表"-->
| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `MKUI.theme.set\|toggle\|current` | — | 主题读写与切换 |
| `MKUI.copy(text)` | Promise | 复制文本 |
| `MKUI.highlight(code, lang)` | HTML 字符串 | 返回经过转义与着色标记的代码 HTML；lang 支持 html、css、js、javascript，未知语言按纯文本转义 |

## 声明式属性

将这些属性写在 HTML 元素上，MKUI.init 会自动识别并初始化对应组件。

<!--mk-table aria="JavaScript API · 声明式属性 属性表"-->
| 属性 | 作用域 | 说明 |
| --- | --- | --- |
| `data-mk-toggle` | 按钮 | 仅接受 modal、drawer、dropdown、search-palette 四种值；未知值忽略且不打开浮层 |
| `data-mk-target` | 按钮 | 目标选择器 |
| `data-mk-close` | 浮层内元素 | 关闭所属浮层 |
| `data-mk-tab` | 标签按钮 | 切换到指定面板 |
| `data-mk-tip` / `data-mk-tip-pos` | 任意元素 | 悬停气泡与位置 |
| `data-mk-sort` / `data-sort-value` | 表头 / 单元格 | 排序开关与排序取值 |
| `data-mk-select-all` / `data-mk-select-row` | 复选框 | 表格多选联动 |
| `data-mk-copy` / `data-mk-dismiss` | 按钮 | 复制与移除容器 |
| `data-mk-toast` / `data-mk-notify` | 按钮 | 触发消息条或通知 |
| `data-mk-theme-toggle` / `data-mk-scroll-top` | 按钮 | 主题切换与回到页首，后者可按数值阈值显隐 |
| `data-mk-password-toggle` | 按钮 | 切换同级输入框密码可见性 |
| `data-mk-tree-node` / `data-step` | 树节点 / 步进按钮 | 层级展开与数值增减 |
| `data-mk-square-progress` | 滑块 | 写入方形进度条进度 |
| `data-mk-square-loop` / `data-mk-square-loop-toggle` | 容器 / 按钮 | 启用循环播放与暂停、继续 |

## 事件

组件事件统一使用 `mk:` 前缀，并会冒泡到 `document`。建议将事件监听器绑定在具体组件或其容器上，避免接收无关事件。

<!--mk-table aria="JavaScript API · 事件 属性表"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:<component>:<phase>` | 浮层状态机，component 为 modal、drawer、search-palette，phase 为 open、opened、close、closed | `{ instance }`，instance 为实例控制对象 |
| `mk:tab` | 标签切换 | `{ panel, index }` |
| `mk:accordion` | 折叠展开 | open |
| `mk:slide` | 轮播切换 | index |
| `mk:change` | 分段、步进、滑块、范围滑块 | value 或 values |
| `mk:progress` | 进度写入 | value |
| `mk:square-loop` | 方形进度条循环阶段切换 | phase、cycle |
| `mk:sort` / `mk:validate` / `mk:invalid` | 表格与表单 | column、desc / form |
| `mk:toast` / `mk:toast-action` / `mk:toast-close` | 消息条创建、操作按钮点击与关闭 | message、type、position / message、type、action / message、type、reason |
| `mk:achieve` | 成就提示创建 | type、title、message |
| `mk:copy` / `mk:theme` | 复制与主题切换 | text / theme |
| `mk:search` | 搜索面板选中条目，或命令面板筛选 | `{ item }`；脚本面板的 item 含 label、tag、run，声明式面板的 item 含 label |
| `mk:dropdown` | 下拉组件开关 | open |
| `mk:tree` | 树节点展开或收起 | open |
| `mk:input` | 滑块与范围滑块拖动中取值 | value 或 values |
| `mk:confirm` | 气泡确认二次确认 | — |
| `mk:dismiss` | 可关闭标签进入关闭动画 | `{ element }` |
| `mk:chat-send` | 聊天输入提交 | value |
| `mk:select-clear` | Select 清除按钮 | — |
| `mk:sidenav-group` | 侧边导航分组展开或收起 | expanded |
| `mk:view` | 文档站在首页与文档视图之间切换时派发，脚本据此重绘根滚动条 | — |
| `mk:docpage` | 文档站翻到另一篇文档时派发，detail 为 `{ id }`；同样用于重绘滚动条 | `{ id }` |
