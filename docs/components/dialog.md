---
title: "Dialog 对话框"
category: components
order: 28
source: "#docs/dialog-modal"
---
# Dialog 对话框

对话框用于显示需要用户确认或填写信息的临时内容。打开时会覆盖页面其他区域；关闭后，键盘焦点会返回打开对话框的元素。对话框通常包含标题、说明、内容和操作按钮。下面的示例以项目管理为场景，展示不同的关闭方式和尺寸。

## 使用方法

引入 `mkui.css` 和 `mkui.js`，编写带有 `hidden` 属性的 `mk-modal` 结构，再通过按钮上的 `data-mk-toggle="modal"` 和 `data-mk-target` 打开对话框。下面的示例会分别展示标题栏关闭按钮、点击遮罩关闭和固定对话框等情况。

<!--mk-demo title="基本结构：标题、描述与底部操作" id="dialog-usage"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary mk-btn--sm" type="button" data-mk-toggle="modal" data-mk-target="#doc-dialog-basic">打开对话框</button>
<!--/mk-stage-->
```
<button data-mk-toggle="modal" data-mk-target="#doc-dialog-basic">打开对话框</button>

<div class="mk-modal" id="doc-dialog-basic" role="dialog" aria-modal="true" hidden>
  <div class="mk-modal__cover"></div>
  <div class="mk-modal__panel">
    <div class="mk-modal__head">
      <h3 class="mk-modal__title">标题</h3>
    </div>
    <p class="mk-modal__desc">描述文本</p>
    <div class="mk-modal__body">内容区</div>
    <div class="mk-modal__foot">操作按钮</div>
  </div>
</div>
```

```html-raw
<div class="mk-modal" id="doc-dialog-basic" role="dialog" aria-modal="true" aria-labelledby="doc-dialog-basic-title" hidden>
          <div class="mk-modal__cover"></div>
          <div class="mk-modal__panel">
            <div class="mk-modal__head">
              <h3 class="mk-modal__title" id="doc-dialog-basic-title">重命名项目</h3>
            </div>
            <p class="mk-modal__desc">名称仅用于本地展示，不会同步到远端仓库。</p>
            <div class="mk-modal__body">
              <div class="mk-field">
                <label class="mk-label" for="doc-dialog-rename">项目名称</label>
                <input class="mk-input" id="doc-dialog-rename" type="text" value="示例项目">
              </div>
            </div>
            <div class="mk-modal__foot">
              <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-close>取消</button>
              <button class="mk-btn mk-btn--primary mk-btn--sm" type="button" data-mk-close>保存</button>
            </div>
          </div>
        </div>
```

## 示例

以下示例都围绕项目管理展开，包括重命名、新建、更新、删除和项目设置。每个示例侧重展示一种变化，例如关闭方式、对话框尺寸或标题图标。

### 关闭按钮

在标题栏右侧的关闭按钮上添加 `data-mk-close`，点击即可关闭对话框。本示例没有为遮罩添加该属性，因此点击遮罩不会关闭。

<!--mk-demo title="标题栏关闭按钮" id="dialog-close"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="modal" data-mk-target="#doc-dialog-close">打开对话框</button>
<!--/mk-stage-->
```
<div class="mk-modal__cover"></div>
<div class="mk-modal__panel">
  <div class="mk-modal__head">
    <h3 class="mk-modal__title">标题</h3>
    <button class="mk-modal__close" type="button" data-mk-close aria-label="关闭">…</button>
  </div>
</div>
```

```html-raw
<div class="mk-modal" id="doc-dialog-close" role="dialog" aria-modal="true" aria-labelledby="doc-dialog-close-title" hidden>
          <div class="mk-modal__cover"></div>
          <div class="mk-modal__panel">
            <div class="mk-modal__head">
              <h3 class="mk-modal__title" id="doc-dialog-close-title">新建项目</h3>
              <button class="mk-modal__close" type="button" data-mk-close aria-label="关闭"><span class="mk-ico mk-ico--close" aria-hidden="true"></span></button>
            </div>
            <p class="mk-mb-0">点击标题栏右侧的关闭按钮退出。</p>
          </div>
        </div>
```

### 标题图标

在标题栏左侧加入 `mk-modal__icon` 图标槽，可以显示状态图标。叠加 `mk-modal__icon--caution` 或 `mk-modal__icon--danger` 可更改图标颜色，同时保持标题居中。

<!--mk-demo title="告警图标槽" id="dialog-icon"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="modal" data-mk-target="#doc-dialog-icon">打开告警对话框</button>
<!--/mk-stage-->
```
<div class="mk-modal__head">
  <div class="mk-modal__icon mk-modal__icon--caution" aria-hidden="true">
    <span class="mk-ico mk-ico--alert"></span>
  </div>
  <h3 class="mk-modal__title">上传未完成</h3>
</div>
```

```html-raw
<div class="mk-modal" id="doc-dialog-icon" role="dialog" aria-modal="true" aria-labelledby="doc-dialog-icon-title" hidden>
          <div class="mk-modal__cover"></div>
          <div class="mk-modal__panel">
            <div class="mk-modal__head">
              <div class="mk-modal__icon mk-modal__icon--caution" aria-hidden="true"><span class="mk-ico mk-ico--alert"></span></div>
              <h3 class="mk-modal__title" id="doc-dialog-icon-title">上传未完成</h3>
            </div>
            <div class="mk-modal__body">
              <p>有 3 个文件校验未通过，请检查格式后重新上传。</p>
            </div>
            <div class="mk-modal__foot">
              <button class="mk-btn mk-btn--primary mk-btn--sm" type="button" data-mk-close>返回</button>
            </div>
          </div>
        </div>
```

### 遮罩关闭

为遮罩添加 `data-mk-close` 后，点击遮罩即可关闭。本示例省略标题栏关闭按钮和操作区，用户可以点击遮罩或按 Esc 退出。

<!--mk-demo title="遮罩关闭" id="dialog-mask"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="modal" data-mk-target="#doc-dialog-mask">打开对话框</button>
<!--/mk-stage-->
```
<div class="mk-modal__cover" data-mk-close></div>
```

```html-raw
<div class="mk-modal" id="doc-dialog-mask" role="dialog" aria-modal="true" aria-labelledby="doc-dialog-mask-title" hidden>
          <div class="mk-modal__cover" data-mk-close></div>
          <div class="mk-modal__panel">
            <div class="mk-modal__head"><h3 class="mk-modal__title" id="doc-dialog-mask-title">更新项目信息</h3></div>
            <div class="mk-modal__body"><p class="mk-mb-0">点击遮罩或按 Esc 退出本对话框。</p></div>
          </div>
        </div>
```

### 静态退出

为对话框添加 `data-mk-static` 后，点击遮罩或按 Esc 都不会关闭窗口，用户只能通过面板内的操作按钮退出。

<!--mk-demo title="禁用遮罩与 Esc" id="dialog-static"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="modal" data-mk-target="#doc-dialog-static">打开对话框</button>
<!--/mk-stage-->
```
<div class="mk-modal" data-mk-static>…</div>
```

```html-raw
<div class="mk-modal" id="doc-dialog-static" role="dialog" aria-modal="true" aria-labelledby="doc-dialog-static-title" data-mk-static hidden>
          <div class="mk-modal__cover"></div>
          <div class="mk-modal__panel">
            <div class="mk-modal__head">
              <h3 class="mk-modal__title" id="doc-dialog-static-title">项目设置</h3>
            </div>
            <div class="mk-modal__body"><p class="mk-mb-0">遮罩点击与 Esc 已禁用，只能通过操作按钮退出。</p></div>
            <div class="mk-modal__foot"><button class="mk-btn mk-btn--primary mk-btn--sm" type="button" data-mk-close>知道了</button></div>
          </div>
        </div>
```

### 尺寸档位

默认档为 480px；叠加 `mk-modal--sm`、`mk-modal--lg`、`mk-modal--xl` 分别得到 352px、720px、960px，每个档位单独演示；内容超出视口时在 `mk-modal__body` 内独立滚动。

<!--mk-demo title="小尺寸 · 352px" id="dialog-size-sm"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="modal" data-mk-target="#doc-dialog-sm">打开小尺寸对话框</button>
<!--/mk-stage-->
```
<div class="mk-modal mk-modal--sm">…</div>
```

<!--mk-demo title="大尺寸 · 720px" id="dialog-size-lg"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="modal" data-mk-target="#doc-dialog-lg">打开大尺寸对话框</button>
<!--/mk-stage-->
```
<div class="mk-modal mk-modal--lg">…</div>
```

<!--mk-demo title="特大尺寸 · 960px" id="dialog-size-xl"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="modal" data-mk-target="#doc-dialog-xl">打开特大尺寸对话框</button>
<!--/mk-stage-->
```
<div class="mk-modal mk-modal--xl">…</div>
```

```html-raw
<div class="mk-modal mk-modal--sm" id="doc-dialog-sm" role="dialog" aria-modal="true" aria-labelledby="doc-dialog-sm-title" hidden>
          <div class="mk-modal__cover"></div>
          <div class="mk-modal__panel">
            <div class="mk-modal__head">
              <h3 class="mk-modal__title" id="doc-dialog-sm-title">删除项目</h3>
            </div>
            <div class="mk-modal__body"><p class="mk-mb-0">将从本地目录移除 64 个缓存文件，删除后无法恢复。</p></div>
            <div class="mk-modal__foot">
              <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-close>取消</button>
              <button class="mk-btn mk-btn--danger mk-btn--sm" type="button" data-mk-close>删除</button>
            </div>
          </div>
        </div>
```

```html-raw
<div class="mk-modal mk-modal--lg" id="doc-dialog-lg" role="dialog" aria-modal="true" aria-labelledby="doc-dialog-lg-title" hidden>
          <div class="mk-modal__cover"></div>
          <div class="mk-modal__panel">
            <div class="mk-modal__head">
              <h3 class="mk-modal__title" id="doc-dialog-lg-title">服务条款</h3>
            </div>
            <div class="mk-modal__body">
              <p>接口调用频率上限为每分钟 60 次，超出后返回 429 状态码。</p>
              <p class="mk-mb-0">批量导出需在权限申请通过后启用，异常请求将被限流。</p>
            </div>
            <div class="mk-modal__foot">
              <button class="mk-btn mk-btn--primary mk-btn--sm" type="button" data-mk-close>已了解</button>
            </div>
          </div>
        </div>
```

```html-raw
<div class="mk-modal mk-modal--xl" id="doc-dialog-xl" role="dialog" aria-modal="true" aria-labelledby="doc-dialog-xl-title" hidden>
          <div class="mk-modal__cover"></div>
          <div class="mk-modal__panel">
            <div class="mk-modal__head">
              <h3 class="mk-modal__title" id="doc-dialog-xl-title">面板内容</h3>
            </div>
            <div class="mk-modal__body">
              <p>面板宽度上限 960px，适合承载多列设置项与表单；内容超出视口时在内容区独立滚动，标题栏与操作行保持固定。</p>
            </div>
            <div class="mk-modal__foot">
              <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-close>取消</button>
              <button class="mk-btn mk-btn--primary mk-btn--sm" type="button" data-mk-close>应用</button>
            </div>
          </div>
        </div>
```

### 深色面板

叠加 `mk-modal--dark` 切换面板、标题栏与内部控件的局部变量，适用于需要降低界面亮度的场景。

<!--mk-demo title="深色面板" id="dialog-dark"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-toggle="modal" data-mk-target="#doc-dialog-dark">打开深色对话框</button>
<!--/mk-stage-->
```
<div class="mk-modal mk-modal--dark">…</div>
```

```html-raw
<div class="mk-modal mk-modal--dark" id="doc-dialog-dark" role="dialog" aria-modal="true" aria-labelledby="doc-dialog-dark-title" hidden>
          <div class="mk-modal__cover"></div>
          <div class="mk-modal__panel">
            <div class="mk-modal__head">
              <h3 class="mk-modal__title" id="doc-dialog-dark-title">深色面板</h3>
            </div>
            <p class="mk-mb-0">面板、标题栏与内部控件共用一套深色变量，适用于需要降低界面亮度的场景。</p>
            <div class="mk-modal__foot">
              <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-close>取消</button>
              <button class="mk-btn mk-btn--primary mk-btn--sm" type="button" data-mk-close>确定</button>
            </div>
          </div>
        </div>
```

## API

### 属性

<!--mk-table aria="浮层 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data-mk-toggle="modal"` + `data-mk-target="#id"` | 声明式属性 | — | 点击打开对话框，再次点击切换关闭 |
| `data-mk-close` | 声明式属性 | — | 关闭最近浮层，遮罩与关闭按钮均可挂载 |
| `data-mk-static` | 声明式属性 | 关 | 屏蔽 Esc 与遮罩关闭 |
| `mk-modal--sm` / `--lg` / `--xl` | 尺寸修饰类 | md | 面板宽度档位：默认 480px，sm 352px，lg 720px，xl 960px |
| `mk-modal--dark` | 表面修饰类 | — | 深色面板，标题栏与内部控件继承局部变量 |
| `mk-modal__icon--caution` / `--danger` | 语义修饰类 | — | 图标槽着色，默认沿用正文墨色 |
| `hidden` | 原生属性 | — | 关闭状态标记，脚本切换 |

### 方法

<!--mk-table aria="浮层 · API 属性表 2"-->
| 名称 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.modal(target, options)` | 选择器或元素；options 仅 static | 实例控制对象 | 返回 `open()`、`close()`、`toggle()`、`isOpen()`；重复调用会合并 options 并复用实例 |
| `MKUI.alert(options)` | title / message / okText / dark | `Promise<boolean>` | 单按钮提示框，仅确定关闭 |
| `MKUI.confirm(options)` | title / message / okText / cancelText / danger / dark | `Promise<boolean>` | 确认框，确定 resolve true，取消或遮罩关闭 resolve false |
| `MKUI.prompt(options)` | title / message / value / placeholder / type / okText / cancelText / dark | `Promise<string\|null>` | 输入型对话框，取消时 resolve null |

### 事件

<!--mk-table aria="浮层 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| `mk:modal:open` / `mk:modal:opened` | 对话框开始打开 / 打开动画结束后触发，detail 为 `{ inst, instance }` |
| `mk:modal:close` / `mk:modal:closed` | 对话框开始关闭 / 关闭动画结束后触发，detail 为 `{ inst, instance }` |
| `mk:drawer:open` / `mk:drawer:opened` / `mk:drawer:close` / `mk:drawer:closed` | 抽屉开始打开 / 打开结束 / 开始关闭 / 关闭结束，detail 为 `{ inst, instance }` |
| `mk:search-palette:open` / `mk:search-palette:opened` / `mk:search-palette:close` / `mk:search-palette:closed` | 搜索面板开始打开 / 打开结束 / 开始关闭 / 关闭结束，detail 为 `{ inst, instance }` |

### 子元素

<!--mk-table aria="浮层 · API 属性表 4"-->
| 名称 | 说明 |
| --- | --- |
| `mk-modal__cover` | 遮罩层，压暗背景；需要点击遮罩关闭时再挂载 `data-mk-close` |
| `mk-modal__panel` | 对话框主体，黑色外框与四向浮雕 |
| `mk-modal__head` / `__title` / `__close` | 压暗标题栏、居中标题与右上关闭按钮 |
| `mk-modal__icon` | 标题栏左侧 36px 内凹图标槽，可省略 |
| `mk-modal__desc` | 标题栏下方的次级说明，空内容自动隐藏；写在内容区时跟随内容排版 |
| `mk-modal__body` | 内容区，超出视口时独立滚动 |
| `mk-modal__foot` | 底部操作行，凹槽分隔、按钮等宽居中 |
