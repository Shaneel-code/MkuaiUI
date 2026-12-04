---
title: "Table 表格"
category: components
order: 68
source: "#docs/table"
---
# Table 表格

表格把多列数据排成可比较的行，表头可吸顶并支持排序，首列可放多选框做批量操作。排序、多选与工具栏都依赖对应的数据属性，逐项见下方小节。

## 能力与属性

- 排序：表头加 `data-mk-sort`，单元格加 `data-sort-value` 提供排序依据，点击表头在升序、降序之间切换。
- 行选择：行首复选框加 `data-mk-select-row`。
- 全选：表头复选框加 `data-mk-select-all`，勾选后同步所有行。
- 工具栏：表格上方自行放置搜索、筛选与导出按钮，组件负责样式与间距。
- 吸顶表头：用 `mk-table-wrap` 包住表格并限定 `max-height`，滚动时表头保持在上方。


## 使用方法

为容器添加 `mk-table-wrap`，内部放入 `mk-table`；表头、数据行与单元格使用原生表格结构，排序和多选由数据属性启用。

<!--mk-demo title="表头与数据行" id="table-base"-->
<!--mk-stage column-->
<div class="mk-table-wrap">
  <table class="mk-table" aria-label="Table 表格 · 基础表格 示例数据表">
    <thead>
      <tr><th scope="col">组件</th><th scope="col">类别</th><th scope="col">维护方式</th></tr>
    </thead>
    <tbody>
      <tr><td>Button</td><td>操作</td><td>样式表</td></tr>
    </tbody>
  </table>
</div>
<!--/mk-stage-->
```
<div class="mk-table-wrap">
  <table class="mk-table">
    <thead>
      <tr><th>组件</th><th>类别</th><th>维护方式</th></tr>
    </thead>
    <tbody>
      <tr><td>Button</td><td>操作</td><td>样式表</td></tr>
    </tbody>
  </table>
</div>
```

## 示例

### 工具栏组合

工具栏是 Table 的可选组合，不是默认结构；下列同时使用 Input、Select 与 Button。

<!--mk-demo title="搜索框、类别筛选与批量导出"-->
<!--mk-stage column-->
<div class="mk-table-toolbar">
  <input class="mk-input" type="search" placeholder="搜索组件" aria-label="搜索组件">
  <div class="mk-select-wrap">
    <select class="mk-select" aria-label="按类别筛选">
      <option>全部类别</option>
      <option>操作</option>
      <option>数据</option>
      <option>浮层</option>
    </select>
    <span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span>
  </div>
  <span class="mk-table-toolbar__spacer"></span>
  <button type="button" class="mk-btn mk-btn--secondary mk-btn--sm">批量导出</button>
</div>
<div class="mk-table-wrap">
  <table class="mk-table mk-table--hover" aria-label="Table 表格 · 工具栏组合 示例数据表">
    <thead>
      <tr><th scope="col">组件</th><th scope="col">类别</th><th scope="col">维护方式</th></tr>
    </thead>
    <tbody>
      <tr><td>Button</td><td>操作</td><td>样式表</td></tr>
      <tr><td>Table</td><td>数据</td><td>样式表 + 脚本</td></tr>
      <tr><td>Search Palette</td><td>浮层</td><td>样式表 + 脚本</td></tr>
    </tbody>
  </table>
</div>
<!--/mk-stage-->
```
<div class="mk-table-toolbar">
  <input class="mk-input" type="search" placeholder="搜索组件">
  <div class="mk-select-wrap">
    <select class="mk-select">
      <option>全部类别</option>
      <option>操作</option>
      <option>数据</option>
    </select>
    <span class="mk-ico mk-ico--caret-down"></span>
  </div>
  <span class="mk-table-toolbar__spacer"></span>
  <button class="mk-btn mk-btn--secondary mk-btn--sm">批量导出</button>
</div>
<div class="mk-table-wrap">
  <table class="mk-table mk-table--hover">
    <thead>
      <tr><th>组件</th><th>类别</th><th>维护方式</th></tr>
    </thead>
    <tbody>
      <tr><td>Button</td><td>操作</td><td>样式表</td></tr>
      <tr><td>Table</td><td>数据</td><td>样式表 + 脚本</td></tr>
      <tr><td>Search Palette</td><td>浮层</td><td>样式表 + 脚本</td></tr>
    </tbody>
  </table>
</div>
```

### 排序与多选

<!--mk-demo title="列头排序与全选联动"-->
<!--mk-stage column-->
<div class="mk-table-wrap">
  <table class="mk-table mk-table--select" aria-label="Table 表格 · 排序与多选 示例数据表">
    <thead>
      <tr>
        <th scope="col"><label class="mk-check"><input type="checkbox" data-mk-select-all aria-label="全选"><span class="mk-check__box" aria-hidden="true"></span></label></th>
        <th scope="col" data-mk-sort>组件</th>
        <th scope="col" data-mk-sort>类别</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><label class="mk-check"><input type="checkbox" data-mk-select-row aria-label="选择按钮"><span class="mk-check__box" aria-hidden="true"></span></label></td>
        <td>Button</td><td>操作</td>
      </tr>
      <tr>
        <td><label class="mk-check"><input type="checkbox" data-mk-select-row aria-label="选择表格"><span class="mk-check__box" aria-hidden="true"></span></label></td>
        <td>Table</td><td>数据</td>
      </tr>
    </tbody>
  </table>
</div>
<!--/mk-stage-->
```
<div class="mk-table-wrap">
  <table class="mk-table mk-table--select">
    <thead>
      <tr>
        <th>
          <label class="mk-check">
            <input type="checkbox" data-mk-select-all>
            <span class="mk-check__box"></span>
          </label>
        </th>
        <th data-mk-sort>组件</th>
        <th data-mk-sort>类别</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <label class="mk-check">
            <input type="checkbox" data-mk-select-row>
            <span class="mk-check__box"></span>
          </label>
        </td>
        <td>Button</td><td>操作</td>
      </tr>
    </tbody>
  </table>
</div>
```

## API

<!--mk-table aria="Table 表格 · Table 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-table` / `mk-table-wrap` | 元素类 | — | 基础表格与横向滚动容器 |
| `mk-table--zebra` / `--hover` | 变体 | — | 隔行底色与悬停高亮 |
| `mk-table--select` | 变体 | — | 首列收窄至 44px，供复选框使用 |
| `th[data-mk-sort]` | 声明式属性 | — | 点击切换升序与降序，按数值或单元格文本比较 |
| `data-mk-select-all` / `data-mk-select-row` | 声明式属性 | — | 全选与单行选择联动，选中行添加 is-selected |
| `is-sorted-asc` / `is-sorted-desc` | 运行时类 | — | 当前排序列头的升降序标记 |

<!--mk-table aria="Table 表格 · Table 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-table-toolbar` / `__spacer` | 表格上方 | 工具栏容器；spacer 将右侧操作推至行尾 |
| `thead th` | 表头 | 列头，可挂排序与全选复选框 |
| `tbody tr` / `td` | 主体 | 数据行与单元格，选中行挂 is-selected |

<!--mk-table aria="Table 表格 · Table 接口 属性表 3"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:sort` | 排序完成后在表格上派发 | column, desc |
