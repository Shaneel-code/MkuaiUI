---
title: "Form 表单"
category: components
order: 36
source: "#docs/form"
---
# Form 表单

表单把输入、选择、开关、数值与文件控件组合成一次提交，并统一处理校验与错误提示。结构与各控件分别成章，本章只讲容器、校验与提交；`MKUI.validate()` 把浏览器约束转成可见提示。

## 使用方法

为表单容器添加 `mk-form`，字段放在 `mk-field` 内，标签、控件与辅助文本按原生结构排列，底部由 `mk-form__actions` 收拢提交与重置。

<!--mk-demo title="单个字段与提交" id="form-usage-demo"-->
<!--mk-stage column-->
<form class="mk-form" id="doc-form-usage">
  <div class="mk-field">
    <label class="mk-label" for="doc-form-usage-name">名称</label>
    <input class="mk-input" id="doc-form-usage-name" name="name" type="text" placeholder="例如：theme" required>
  </div>
  <div class="mk-form__actions">
    <button class="mk-btn mk-btn--primary mk-btn--sm" type="submit">保存</button>
  </div>
</form>
<!--/mk-stage-->
```
<form class="mk-form">
  <div class="mk-field">
    <label class="mk-label">名称</label>
    <input class="mk-input" name="name" required>
  </div>
  <div class="mk-form__actions">
    <button class="mk-btn mk-btn--primary" type="submit">保存</button>
  </div>
</form>
```

## 示例

### 基础组合

<!--mk-demo title="字段、复选与提交重置" id="form-demo"-->
<!--mk-stage column-->
<form class="mk-form" id="doc-form-demo">
  <div class="mk-field">
    <label class="mk-label" for="doc-form-name">资源名称 <span class="mk-label__required">*</span></label>
    <input class="mk-input" id="doc-form-name" name="name" type="text" placeholder="例如：world" required minlength="3">
    <span class="mk-hint">至少 3 个字符，提交前由 MKUI.validate(form) 校验。</span>
  </div>
  <div class="mk-check-row">
    <label class="mk-check">
      <input type="checkbox" name="cache" checked>
      <span class="mk-check__box" aria-hidden="true"></span>
      <span class="mk-check__label">启用缓存</span>
    </label>
    <label class="mk-check">
      <input type="checkbox" name="compress">
      <span class="mk-check__box" aria-hidden="true"></span>
      <span class="mk-check__label">压缩输出</span>
    </label>
  </div>
  <div class="mk-form__actions">
    <button class="mk-btn mk-btn--primary mk-btn--sm" type="submit">保存</button>
    <button class="mk-btn mk-btn--secondary mk-btn--sm" type="reset">重置</button>
  </div>
</form>
<!--/mk-stage-->
```
<form class="mk-form">
  <div class="mk-field">
    <label class="mk-label">资源名称</label>
    <input class="mk-input" required minlength="3">
  </div>
  <label class="mk-check">
    <input type="checkbox">
    <span class="mk-check__box"></span>
    <span class="mk-check__label">启用缓存</span>
  </label>
  <div class="mk-form__actions">
    <button class="mk-btn mk-btn--primary" type="submit">保存</button>
  </div>
</form>
```

## API

<!--mk-table aria="Form 表单 · Form 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-form` | 元素类 | — | 表单容器，组织字段与动作区 |
| `mk-field` | 元素类 | — | 字段行，包裹标签、控件与辅助信息 |
| `mk-form__actions` | 子元素 | — | 底部提交/重置动作区 |
| `aria-invalid="true"` / `mk-error` | 状态 / 子元素 | — | 错误态描边与原因文案；`mk-field.is-valid` 下错误文案隐藏，显示 `mk-success` |
| `readonly` / `required` | 原生属性 | 关 | 只读与必填为原生约束属性；必填标签星号用 `mk-label__required` |
| `novalidate` | 原生属性 | 关 | 关闭浏览器默认气泡，改由 MKUI.validate 集中校验 |

<!--mk-table aria="Form 表单 · Form 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-label` / `mk-label__required` | 字段上方 | 字段标签与必填星号 |
| `mk-hint` / `mk-error` / `mk-success` | 控件下方 | 辅助说明、错误原因与校验通过文案 |

<!--mk-table aria="Form 表单 · Form 接口 属性表 3"-->
| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `MKUI.validate(form)` | 选择器或表单元素 | boolean | 遍历字段执行约束校验，为非法字段写入 aria-invalid 并回填错误文案 |

<!--mk-table aria="Form 表单 · Form 接口 属性表 4"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:validate` | 表单校验通过 | form |
| `mk:invalid` | 表单校验未通过 | form |
