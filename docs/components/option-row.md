---
title: "OptionRow 选项行"
category: components
order: 49
source: "#docs/option-row"
---
# OptionRow 选项行

选项行是设置页的一行：左侧标题与说明，右侧放开关、下拉或数值控件，整行可点。它只负责行布局与悬停高亮，右侧控件的行为由对应组件自己处理。

## 使用方法

为整行添加 `mk-option-row`，内部用 `mk-option-row__body` 放标题与说明，右侧 `mk-option-row__control` 放置开关、状态值或图标。

<!--mk-demo title="标题、说明与右侧控件" id="option-row-usage"-->
<!--mk-stage column-->
<button type="button" class="mk-option-row" aria-pressed="true">
  <span class="mk-option-row__body">
    <span class="mk-option-row__title">选项</span>
    <span class="mk-option-row__desc">整行可点，右侧放置控件</span>
  </span>
  <span class="mk-option-row__control"><span class="mk-switch"><input type="checkbox" checked hidden><span class="mk-switch__track"></span></span></span>
</button>
<!--/mk-stage-->
```
<button class="mk-option-row">
  <span class="mk-option-row__body">
    <span class="mk-option-row__title">选项</span>
    <span class="mk-option-row__desc">说明</span>
  </span>
  <span class="mk-option-row__control">…控件…</span>
</button>
```

## 示例

### 右侧状态

<!--mk-demo title="开关、导航值与纯数值" badge="可点整行"-->
<!--mk-stage column-->
<button type="button" class="mk-option-row" aria-pressed="true">
  <span class="mk-option-row__body">
    <span class="mk-option-row__title">音效</span>
    <span class="mk-option-row__desc">界面与操作提示音</span>
  </span>
  <span class="mk-option-row__control"><span class="mk-switch"><input type="checkbox" checked hidden><span class="mk-switch__track"></span></span></span>
</button>
<button type="button" class="mk-option-row">
  <span class="mk-option-row__body">
    <span class="mk-option-row__title">语言</span>
    <span class="mk-option-row__desc">界面显示语言</span>
  </span>
  <span class="mk-option-row__control"><span class="mk-option-row__value">简体中文</span><span class="mk-ico mk-ico--caret-right" aria-hidden="true"></span></span>
</button>
<button type="button" class="mk-option-row">
  <span class="mk-option-row__body">
    <span class="mk-option-row__title">渲染距离</span>
    <span class="mk-option-row__desc">区块加载范围</span>
  </span>
  <span class="mk-option-row__control"><span class="mk-option-row__value">12 区块</span></span>
</button>
<!--/mk-stage-->
```
<button class="mk-option-row">
  <span class="mk-option-row__body">
    <span class="mk-option-row__title">标题</span>
    <span class="mk-option-row__desc">说明</span>
  </span>
  <span class="mk-option-row__control">…控件…</span>
</button>
```

### 链接形态

<!--mk-demo title="整行渲染为跳转链接"-->
<!--mk-stage column-->
<a class="mk-option-row" href="#docs/option-row">
  <span class="mk-option-row__body">
    <span class="mk-option-row__title">服务器列表</span>
    <span class="mk-option-row__desc">查看已保存的服务器地址</span>
  </span>
  <span class="mk-option-row__control"><span class="mk-ico mk-ico--caret-right" aria-hidden="true"></span></span>
</a>
<!--/mk-stage-->
```
<a class="mk-option-row" href="#docs/option-row">
  <span class="mk-option-row__body">…</span>
  <span class="mk-option-row__control">…</span>
</a>
```

## API

<!--mk-table aria="OptionRow 选项行 · OptionRow 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-option-row` | 元素类 | — | 整行可点容器，悬停浅底高亮，支持键盘焦点环 |
| `aria-pressed` | ARIA 属性 | — | 行内开关状态由原生控件与该属性共同表达 |
| `href / target / rel` | 链接属性 | — | 设置 href 后整行渲染为 `<a>` |

<!--mk-table aria="OptionRow 选项行 · OptionRow 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-option-row__body` | 左侧 | 标题与说明分组容器 |
| `mk-option-row__title` / `mk-option-row__desc` | 左侧 | 标题与说明文本 |
| `mk-option-row__control` | 右侧 | 控件槽位，复用开关、下拉等表单类 |
| `mk-option-row__value` | 右侧 | 纯文本状态值，使用等宽字族 |
