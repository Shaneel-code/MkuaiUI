---
title: "Select 下拉选择"
category: components
order: 58
source: "#docs/select"
---
# Select 下拉选择

下拉选择收起时显示当前值，展开后从选项列表中选择，适合选项较多的表单。单选、多选、只读、禁用与清空各自成节；底层仍是原生 `<select>`，键盘与移动端行为跟随系统。

## 形态与状态

- 单选：默认形态，选中项显示在触发按钮内。
- 多选：加 `multiple`，选中项以计数呈现，适合标签式筛选。
- 只读与禁用：只读字段保留焦点和当前值，但不允许修改；禁用字段不可聚焦，也不会参与表单提交。
- 清空：`data-mk-clear` 在已选时显示清除按钮。
- 定位与对齐：面板跟随触发按钮宽度，`data-mk-align` 可改为右对齐，靠近视口底部时自动向上展开。


## 使用方法

引入 `mkui.css`，将原生 `<select>` 放入 `mk-select-wrap` 容器，并添加 `mk-ico--caret-down` 箭头。脚本会在容器内生成自定义选项面板，使用灰色表面、2px 黑色边框和 40px 行高，并以品牌绿标记选中项。面板支持方向键、Home / End、首字母检索、Esc 和点击外部关闭。原生 `<select>` 仍负责表单值、必填校验和辅助技术读取；即使脚本未加载，也保留基础选择功能。只有“单选且设置了 `size`”时才使用系统列表框；设置 `multiple` 时使用自定义面板，点击选项可切换选中状态，面板不会自动关闭。面板展开和收起使用高度过渡；启用 `prefers-reduced-motion` 时会取消过渡效果。

<!--mk-demo title="Select" id="select-usage-demo"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="select-usage">访问策略</label>
  <div class="mk-select-wrap">
    <select class="mk-select" id="select-usage">
      <option>公开读取</option>
      <option>登录可见</option>
      <option>受限访问</option>
    </select>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-select-wrap">
  <select class="mk-select">
    <option>公开读取</option>
  </select>
  <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
</div>
```

## 示例

### 辅助文本

使用 `mk-label` 设置下拉选择上方的标签文本，使用 `mk-hint` 设置底部的帮助文本。

<!--mk-demo title="标签与帮助文本" id="select-helper-demo"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="select-helper">运行环境</label>
  <div class="mk-select-wrap">
    <select class="mk-select" id="select-helper">
      <option>生产环境</option>
      <option>预发布环境</option>
    </select>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
  <span class="mk-hint">切换环境后需要重新启动服务。</span>
</div>
<!--/mk-stage-->
```
<select class="mk-select" id="env">
  <option>生产环境</option>
</select>
```

### 禁用模式

通过添加 `disabled` 属性，可以禁用下拉选择，表面压暗、箭头降低对比度。禁用项不参与表单提交，也不能获得焦点；需要“可聚焦、可朗读、可提交，但不能修改”的语义时，使用只读模式。

<!--mk-demo title="禁用选择框" id="select-disabled-demo"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="select-disabled">构建目标</label>
  <div class="mk-select-wrap">
    <select class="mk-select" id="select-disabled" disabled>
      <option>由管理员配置</option>
    </select>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
</div>
<!--/mk-stage-->
```
<select class="mk-select" disabled>
  <option>由管理员配置</option>
</select>
```

### 错误状态

在下拉选择与字段容器上同时标记 `aria-invalid="true"`，即可呈现红色描边，并在字段下方配合 `mk-error` 给出说明。

<!--mk-demo title="未选择必需项" id="select-invalid-demo"-->
<!--mk-stage column-->
<div class="mk-field" aria-invalid="true">
  <label class="mk-label" for="select-invalid">运行环境</label>
  <div class="mk-select-wrap">
    <select class="mk-select" id="select-invalid" aria-invalid="true">
      <option>未选择</option>
      <option>预发布</option>
    </select>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
  <span class="mk-error">请选择运行环境。</span>
</div>
<!--/mk-stage-->
```
<select class="mk-select" aria-invalid="true">…</select>
<span class="mk-error">请选择运行环境。</span>
```

### 多选

为原生 `<select>` 添加 `multiple`，点击选项会切换选中状态并保持面板打开。字段内以标签展示已选项，超出 `data-mk-max-tags` 的部分折叠为 `+N`；原生控件仍负责表单值、`required` 校验与焦点。

<!--mk-demo title="多选与标签摘要" id="select-multiple-demo"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="select-multiple">可见范围</label>
  <div class="mk-select-wrap">
    <select class="mk-select" id="select-multiple" multiple data-mk-placeholder="选择可见范围" data-mk-max-tags="3">
      <option selected>公开读取</option>
      <option selected>登录可见</option>
      <option selected>受限访问</option>
      <option selected>仅管理员</option>
      <option>审计日志</option>
    </select>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
  <span class="mk-hint">点击选项切换选中，面板保持打开；摘要最多显示 3 个标签。</span>
</div>
<!--/mk-stage-->
```
<div class="mk-select-wrap">
  <select class="mk-select" multiple data-mk-max-tags="3">
    <option selected>公开读取</option>
    <option selected>登录可见</option>
    <option>审计日志</option>
  </select>
  <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
</div>
```

### 只读模式

在原生控件或容器上添加 `data-mk-readonly`，或设置 `aria-readonly="true"`。只读字段保留选择结果与焦点能力，但不会展开面板，也不会响应方向键、Enter 或首字母检索；外观降为压暗表面，与禁用态区分。

<!--mk-demo title="只读选择框" id="select-readonly-demo"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="select-readonly">运行环境</label>
  <div class="mk-select-wrap">
    <select class="mk-select" id="select-readonly" data-mk-readonly="true">
      <option selected>生产环境</option>
      <option>预发布环境</option>
      <option>开发环境</option>
    </select>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
  <span class="mk-hint">只读字段可聚焦、可提交，但不可展开或修改。</span>
</div>
<!--/mk-stage-->
```
<select class="mk-select" data-mk-readonly="true">
  <option selected>生产环境</option>
</select>
```

### 可清空

添加 `data-mk-clearable` 后，字段在有值时显示清空按钮。单选优先回到第一个 `value=""` 的未禁用选项；没有该选项时置为未选择，并显示 `data-mk-placeholder`。多选会取消全部选中。清空后派发 `input`、`change` 与 `mk:select-clear`。

<!--mk-demo title="可清空选择" id="select-clearable-demo"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="select-clearable">运行环境</label>
  <div class="mk-select-wrap">
    <select class="mk-select" id="select-clearable" data-mk-clearable="true" data-mk-placeholder="选择运行环境">
      <option value="prod" selected>生产环境</option>
      <option value="stage">预发布环境</option>
      <option value="dev">开发环境</option>
    </select>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
  <span class="mk-hint">清空后回到未选择状态，并显示占位文本。</span>
</div>
<!--/mk-stage-->
```
<select class="mk-select"
  data-mk-clearable="true"
  data-mk-placeholder="选择运行环境">
  <option value="prod" selected>生产环境</option>
  <option value="stage">预发布环境</option>
</select>
```

### 下拉菜单位置

默认根据视口空间自动向上或向下翻转；`data-mk-placement="top"` 强制向上，`"bottom"` 强制向下。浮层始终保持 6px 间距与 8px 视口边距。

<!--mk-demo title="强制向上展开" id="select-placement-demo"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="select-placement">集群</label>
  <div class="mk-select-wrap">
    <select class="mk-select" id="select-placement" data-mk-placement="top">
      <option selected>生产集群</option>
      <option>预发布集群</option>
      <option>开发集群</option>
    </select>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
  <span class="mk-hint">面板固定向上展开，不受下方剩余空间影响。</span>
</div>
<!--/mk-stage-->
```
<select class="mk-select" data-mk-placement="top">
  <option selected>生产集群</option>
</select>
```

### 文本右对齐

添加 `data-mk-align="end"` 或 `"right"`，字段值与占位文本贴右，选项面板的标签与分组标题同步右对齐。右对齐时由脚本绘制文本层，避免 Chromium 原生下拉文本不跟随 `text-align`。

<!--mk-demo title="右对齐选择" id="select-align-demo"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="select-align">运行环境</label>
  <div class="mk-select-wrap">
    <select class="mk-select" id="select-align" data-mk-align="end">
      <option selected>生产环境</option>
      <option>预发布环境</option>
      <option>开发环境</option>
    </select>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
  <span class="mk-hint">字段文本、占位文本与选项标签右对齐。</span>
</div>
<!--/mk-stage-->
```
<select class="mk-select" data-mk-align="end">
  <option selected>生产环境</option>
</select>
```

### 前后文本及图标

在容器内加入 `mk-select__prefix` 与 `mk-select__suffix`，可组合文本与图标。脚本按两者实际宽度写入 `--mk-select-pad-start` 与 `--mk-select-pad-end`，让字段文本避开装饰，并在出现清空按钮时额外让位。

<!--mk-demo title="前后缀文本与图标" id="select-adornments-demo"-->
<!--mk-stage column-->
<div class="mk-field">
  <label class="mk-label" for="select-adornments">运行环境</label>
  <div class="mk-select-wrap">
    <select class="mk-select" id="select-adornments">
      <option selected>生产环境</option>
      <option>预发布环境</option>
      <option>开发环境</option>
    </select>
    <span class="mk-select__prefix" aria-hidden="true"><span class="mk-ico mk-ico--search"></span>环境</span>
    <span class="mk-select__suffix" aria-hidden="true"><span class="mk-ico mk-ico--gear"></span>配置</span>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
  <span class="mk-hint">前后缀宽度会写入内边距，长文本也不会压住选中值。</span>
</div>
<!--/mk-stage-->
```
<div class="mk-select-wrap">
  <select class="mk-select">…</select>
  <span class="mk-select__prefix">
    <span class="mk-ico mk-ico--search"></span>环境
  </span>
  <span class="mk-select__suffix">
    <span class="mk-ico mk-ico--gear"></span>配置
  </span>
  <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
</div>
```

## API

### 属性

<!--mk-table aria="Select 下拉选择 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-select` | 元素类 | — | 原生 select 的像素化触发器，显示当前值并承载表单语义与校验 |
| `mk-select-wrap` | 容器类 | — | 箭头、前后缀、清空按钮与自定义选项面板的容器容器 |
| `mk-select__list` | 脚本生成 | — | 自定义选项浮层，固定定位；`data-mk-placement` 可强制方向，否则自动翻转 |
| `mk-select__option` | 脚本生成 | — | 选项行，40px 行高；选中行为品牌绿底与右侧对勾，多选可同时存在多行 |
| `mk-select__display` / `__tags` / `__tag` | 脚本生成 | — | 多选摘要层与标签；超出 `data-mk-max-tags` 时显示 `+N` |
| `mk-select__clear` | 脚本生成 | — | 可清空时生成的按钮，仅在启用、非只读且有值时显示 |
| `mk-select__prefix` / `__suffix` | 作者声明 | — | 字段内侧的前后文本及图标，宽度由脚本写入内边距 |
| `value` | 原生属性 | 首项 | 选择框的值，将与表单数据一起提交 |
| `multiple` | 原生属性 | false | 启用多选，使用自定义面板；点击选项切换选中并保持展开，值通过 `selectedOptions` 读取 |
| `data-mk-max-tags` | 1–6 | 3 | 多选摘要最多显示的标签数，其余折叠为 `+N` |
| `data-mk-placeholder` | 字符串 | 多选为“请选择” | 未选择时显示的占位文本；单选清空且无空值选项时同样生效 |
| `data-mk-clearable` | 布尔属性 | — | 在有值时显示清空按钮；可写在 select 或 wrap 上 |
| `data-mk-readonly` | 布尔属性 | — | 只读：保留焦点与提交能力，但拦截展开、键盘选择与清空；可写在 select 或 wrap 上 |
| `aria-readonly="true"` | 状态属性 | — | 只读语义的等价写法；脚本会同步到原生控件 |
| `data-mk-align` | `end` / `right` | — | 字段值、占位文本与选项标签右对齐 |
| `data-mk-placement` | `top` / `bottom` / `auto` | `auto` | 面板展开方向；`auto` 按视口空间翻转 |
| `name` | 原生属性 | — | 选择框的名称，将与表单数据一起提交 |
| `size` | 原生属性 | — | 仅单选且存在时按系统列表框处理，不生成自定义面板 |
| `disabled` | 原生属性 | false | 禁用状态：不参与提交、不可聚焦，并压暗表面与装饰 |
| `required` | 原生属性 | false | 提交表单时是否必填，由原生控件校验 |
| `aria-invalid="true"` | 状态属性 | — | 错误态描边，配合 `mk-error` 文案；可标在 select 或字段容器上 |

### 事件

<!--mk-table aria="Select 下拉选择 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| `change` | 选中的值变更时触发，由原生 select 派发；多选每次切换都会触发 |
| `input` | 值在用户操作下变更时触发 |
| `mk:select-clear` | 清空按钮实际改变了值时触发，在 `input` 与 `change` 之后派发 |
| `focus` / `blur` | 获得或失去焦点时触发；只读模式仍可聚焦 |
| `invalid` | 表单字段验证未通过时触发 |

### 子元素

<!--mk-table aria="Select 下拉选择 · API 属性表 3"-->
| 名称 | 说明 |
| --- | --- |
| 默认 | 原生 `<option>` 选项；`<optgroup>` 会绘制为分组标题 |
| `mk-select-wrap > .mk-ico` | 右侧下拉箭头，随禁用、错误态与展开状态变色或翻转 |
| `mk-select__prefix` / `__suffix` | 可选的前后文本及图标；只使用 `mk-ico` 时也会自动让位 |
| `data-mk-*` | 可写在 `<select>` 或 `mk-select-wrap` 上；同名时 select 优先 |
