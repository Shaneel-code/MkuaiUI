---
title: "TextField 文本框"
category: components
order: 70
source: "#docs/form-input"
---
# TextField 文本框

文本框承担单行输入、多行文本、密码与日期时间等原生类型，并统一外观与错误提示。基础输入、辅助文本、校验与输入组各自成节；各类型的浏览器差异见兼容性说明。

## 输入类型

各类型共用同一套外壳，差异来自原生 `<input type>`：

- 单行文本：默认类型，承载短文本与数字。
- 多行文本：改用 `<textarea>`，高度由 `rows` 决定。
- 密码：`type="password"`，可配 `data-mk-password-toggle` 按钮切换可见性。
- 日期与时间：`date`、`time`、`datetime-local` 由浏览器提供选择器，外观随系统与浏览器变化，接入前先确认目标浏览器支持情况。
- 只读与禁用：`readonly` 保留焦点与复制能力，`disabled` 不提交、不聚焦，按语义选择。


## 使用方法

引入 `mkui.css` 和 `mkui.js`，用 `mk-field` 容器包住标签、输入框与辅助文本，为输入框添加 `mk-input` 类。

<!--mk-demo title="文本框" id="text-field-usage"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="tf-usage">标签文本</label>
  <input class="mk-input" id="tf-usage" type="text" placeholder="占位文本">
</div>
<!--/mk-stage-->
```
<div class="mk-field">
  <label class="mk-label" for="name">标签文本</label>
  <input class="mk-input" id="name" type="text" placeholder="占位文本">
</div>
```

## 示例

### 标签与占位文本

使用 `mk-label` 设置字段上方的标签文本，使用 `placeholder` 属性设置未输入时的占位文本。

<!--mk-demo title="标签与必填星号" id="text-field-label"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="tf-label">资源名称 <span class="mk-label__required">*</span></label>
  <input class="mk-input" id="tf-label" type="text" placeholder="输入资源名称" required>
</div>
<!--/mk-stage-->
```
<label class="mk-label" for="name">资源名称 <span class="mk-label__required">*</span></label>
<input class="mk-input" id="name" type="text" required>
```

### 辅助文本

使用 `mk-hint` 设置字段底部的帮助文本；校验失败时改用 `mk-error`，通过后在 `mk-field.is-valid` 下显示 `mk-success`。

<!--mk-demo title="帮助、错误与成功" id="text-field-helper"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="tf-helper">资源名称</label>
  <input class="mk-input" id="tf-helper" type="text">
  <span class="mk-hint">名称将作为输出文件的前缀，仅支持字母、数字与连字符。</span>
</div>
<div class="mk-field" aria-invalid="true">
  <label class="mk-label" for="tf-error">资源链接</label>
  <input class="mk-input" id="tf-error" type="text" placeholder="缺少协议前缀" aria-invalid="true">
  <span class="mk-error">链接必须以 http:// 或 https:// 开头。</span>
</div>
<div class="mk-field is-valid">
  <label class="mk-label" for="tf-ok">端口号</label>
  <input class="mk-input" id="tf-ok" type="text" value="25565">
  <span class="mk-success">端口号可用。</span>
</div>
<!--/mk-stage-->
```
<div class="mk-field">
  <input class="mk-input" type="text">
  <span class="mk-hint">辅助说明</span>
</div>
<div class="mk-field" aria-invalid="true">
  <input class="mk-input" aria-invalid="true">
  <span class="mk-error">错误说明</span>
</div>
```

### 前后文本及图标

使用 `mk-input-group` 在输入框左右拼接 `mk-input-group__addon` 文本块，相邻边框自动合并。

<!--mk-demo title="前缀文本" id="text-field-affix"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="tf-affix">服务地址</label>
  <div class="mk-input-group">
    <span class="mk-input-group__addon">https://</span>
    <input class="mk-input" id="tf-affix" type="text" placeholder="example.com/api">
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-input-group">
  <span class="mk-input-group__addon">https://</span>
  <input class="mk-input" type="text">
</div>
```

### 只读模式

添加 `readonly` 属性可以将文本框设置为只读模式，表面压暗但保留可聚焦与可复制。

<!--mk-demo title="只读字段" id="text-field-readonly"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="tf-ro">版本编号</label>
  <input class="mk-input" id="tf-ro" type="text" value="1.0.0" readonly>
  <span class="mk-hint">只读字段用于展示不可修改的既有值。</span>
</div>
<!--/mk-stage-->
```
<input class="mk-input" type="text" value="1.0.0" readonly>
```

### 禁用模式

添加 `disabled` 属性可以禁用文本框，禁用后不可编辑、不可聚焦，并降低对比度。

<!--mk-demo title="禁用字段" id="text-field-disabled"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="tf-disabled">构建目标</label>
  <input class="mk-input" id="tf-disabled" type="text" value="由管理员配置" disabled>
</div>
<!--/mk-stage-->
```
<input class="mk-input" type="text" value="由管理员配置" disabled>
```

### 多行文本框

将 `<input>` 换成 `<textarea class="mk-textarea">` 即可输入多行文本，最小高度与文本框保持一致。

<!--mk-demo title="文本域" id="text-field-textarea"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="tf-textarea">备注</label>
  <textarea class="mk-textarea" id="tf-textarea" placeholder="填写变更说明"></textarea>
</div>
<!--/mk-stage-->
```
<textarea class="mk-textarea" placeholder="填写变更说明"></textarea>
```

### 密码框

使用 `type="password"` 呈现密码输入；在输入组内放置 `data-mk-password-toggle` 按钮，可以切换同级输入框的密码可见性。

<!--mk-demo title="显示与隐藏口令" id="text-field-password"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="tf-password">访问口令</label>
  <div class="mk-input-group">
    <input class="mk-input" id="tf-password" type="password" value="mkui-demo">
    <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button" data-mk-password-toggle aria-pressed="false" aria-label="显示密码">显示</button>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-input-group">
  <input class="mk-input" type="password">
  <button data-mk-password-toggle>显示</button>
</div>
```

### 日期与时间

原生 `date`、`time`、`datetime-local` 与 `month` 类型复用同一表面与等宽字族。

<!--mk-demo title="日期与时间" id="text-field-date"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="tf-date">生效日期</label>
  <input class="mk-input" id="tf-date" type="date" value="2026-11-16">
</div>
<div class="mk-field">
  <label class="mk-label" for="tf-time">截止时间</label>
  <input class="mk-input" id="tf-time" type="time" value="18:30">
</div>
<!--/mk-stage-->
```
<input class="mk-input" type="date" value="2026-11-16">
<input class="mk-input" type="time" value="18:30">
```

## API

### 属性

<!--mk-table aria="TextField 文本框 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-input` / `mk-textarea` | 元素类 | — | 文本与多行文本的像素化外壳，最小高度 48px |
| `mk-field` | 容器类 | — | 字段外壳，纵向排列标签、控件与辅助文本 |
| `type` | 原生属性 | `text` | `text\|password\|url\|email\|search\|tel\|number\|date\|time\|datetime-local\|month\|week` |
| `placeholder` | 原生属性 | — | 未输入时的占位文本 |
| `required` | 原生属性 | false | 必填约束；标签红色星号由 `mk-label__required` 呈现 |
| `readonly` | 原生属性 | false | 只读：表面压暗，不参与可编辑态交互 |
| `disabled` | 原生属性 | false | 禁用：不可编辑且不可聚焦 |
| `aria-invalid="true"` | 状态属性 | — | 校验失败态描边，配合 `mk-error` 文案 |
| `data-mk-password-toggle` | 声明式属性 | — | 切换同级输入框的密码可见性 |

### 事件

<!--mk-table aria="TextField 文本框 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| `input` | 输入内容变化时触发 |
| `change` | 值提交变更时触发 |
| `focus` / `blur` | 获得或失去焦点时触发 |
| `invalid` | 表单字段验证未通过时触发 |

### 子元素

<!--mk-table aria="TextField 文本框 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| `mk-label` / `mk-label__required` | 字段上方的标签与必填星号 |
| `mk-input-group__addon` | 前后缀文本槽位，相邻边框合并 |
| `mk-hint` / `mk-error` / `mk-success` | 字段下方的帮助文本、错误说明与成功提示 |
