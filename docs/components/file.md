---
title: "FileInput 文件选择"
category: components
order: 34
source: "#docs/form-file"
---
# FileInput 文件选择

FileInput 在原生 `input[type=file]` 外提供像素风格的显示外壳，用于选择文件并显示文件名。表单校验由浏览器原生约束和 `MKUI.validate()` 处理；文件上传和存储需要由接入页面实现。

## 使用方法

用 `label` 包裹原生 `input[type=file]` 并添加 `mk-file`，内部依次放入图标、`mk-file__title` 与 `mk-file__hint`。

<!--mk-demo title="标题、说明与拖拽悬停态" id="form-file-demo"-->
<!--mk-stage column-->
<label class="mk-file">
  <input type="file">
  <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
  <span class="mk-stack mk-gap-2">
    <span class="mk-file__title">选择字体文件</span>
    <span class="mk-file__hint">支持 woff2，单个文件不超过 2 MB</span>
  </span>
</label>
<!--/mk-stage-->
```
<label class="mk-file">
  <input type="file">
  <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
  <span class="mk-stack mk-gap-2">
    <span class="mk-file__title">选择字体文件</span>
    <span class="mk-file__hint">支持 woff2，单个文件不超过 2 MB</span>
  </span>
</label>
```

## 示例

### 禁用入口

<!--mk-demo title="原生 disabled"-->
<!--mk-stage column-->
<label class="mk-file">
  <input type="file" disabled>
  <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
  <span class="mk-stack mk-gap-2">
    <span class="mk-file__title">选择文件</span>
    <span class="mk-file__hint">禁用后压暗表面并停止交互</span>
  </span>
</label>
<!--/mk-stage-->
```
<label class="mk-file">
  <input type="file" disabled>
  <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
  <span class="mk-stack mk-gap-2">
    <span class="mk-file__title">选择文件</span>
    <span class="mk-file__hint">禁用后压暗表面并停止交互</span>
  </span>
</label>
```

### 表单提交

<!--mk-demo title="字段与提交重置动作区"-->
<!--mk-stage column-->
<form class="mk-form" novalidate>
  <div class="mk-field">
    <label class="mk-label" for="doc-form-name-2">输出名称</label>
    <input class="mk-input" id="doc-form-name-2" type="text" required>
  </div>
  <div class="mk-form__actions">
    <button class="mk-btn mk-btn--primary" type="submit">提交</button>
    <button class="mk-btn mk-btn--secondary" type="reset">重置</button>
    <span class="mk-hint">MKUI.validate(form) 可执行一次集中校验。</span>
  </div>
</form>
<!--/mk-stage-->
```
<form class="mk-form" novalidate>
  <div class="mk-field">
    <label class="mk-label" for="doc-form-name">输出名称</label>
    <input class="mk-input" id="doc-form-name" type="text" required>
  </div>
  <div class="mk-form__actions">
    <button class="mk-btn mk-btn--primary" type="submit">提交</button>
    <button class="mk-btn mk-btn--secondary" type="reset">重置</button>
  </div>
</form>
```

## API

<!--mk-table aria="FileInput 文件选择 · FileInput 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-file` | 元素类 | — | 文件选择入口，虚线描边凹槽表面 |
| `is-drag` | 运行时类 | — | 拖拽悬停态，主色描边与浅底 |
| `disabled` | 原生属性 | 关 | 挂在 input[type=file] 上，禁用文件选择 |
| `accept` / `multiple` | 原生属性 | 关 | 限定文件类型与多文件选择 |
| `mk-form` / `mk-form__actions` | 元素类 / 子元素 | — | 表单容器与底部动作区 |

<!--mk-table aria="FileInput 文件选择 · FileInput 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `input[type=file]` | 隐藏层 | 原生文件控件，定位为 1px 透明位 |
| 前置 `mk-ico` | 左侧 | 加号或类型图标 |
| `mk-file__title` / `mk-file__hint` | 右侧 | 标题与说明文本，包在 mk-stack 内纵向排列 |

<!--mk-table aria="FileInput 文件选择 · FileInput 接口 属性表 3"-->
| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.validate(form)` | 选择器或表单元素 | boolean | 集中校验，非法字段写入 aria-invalid |
