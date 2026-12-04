---
title: "BottomAppBar 底部应用栏"
category: components
order: 16
source: "#docs/bottom-app-bar"
---
# BottomAppBar 底部应用栏

底部应用栏固定在视口下方，通常放置 3–5 个常用操作，也可以在中央突出显示一个浮动按钮。它用于承载操作按钮；页面一级导航请使用 NavigationBar。吸附和滚动收起的设置见下方示例。

## 使用方法

为容器添加 `mk-bottom-bar`，左右操作放入 `mk-bottom-bar__start`，中央主操作放入 `mk-bottom-bar__fab`；粘附视口时追加 `mk-bottom-bar--sticky`。

<!--mk-demo title="两端操作与中央主操作" badge="--sticky" id="bottom-app-bar-demo"-->
<!--mk-stage column-->
<div class="mk-bottom-bar mk-bottom-bar--sticky">
  <div class="mk-bottom-bar__start">
    <button class="mk-btn mk-btn--secondary mk-btn--sm mk-btn--icon" type="button" aria-label="上一页">
      <span class="mk-ico mk-ico--arrow-left" aria-hidden="true"></span>
    </button>
    <button class="mk-btn mk-btn--secondary mk-btn--sm mk-btn--icon" type="button" aria-label="下一页">
      <span class="mk-ico mk-ico--arrow-right" aria-hidden="true"></span>
    </button>
  </div>
  <div class="mk-bottom-bar__fab">
    <button class="mk-btn mk-btn--primary mk-btn--icon" type="button" aria-label="新建">
      <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
    </button>
  </div>
  <div class="mk-bottom-bar__end">
    <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button">草稿</button>
    <button class="mk-btn mk-btn--primary mk-btn--sm" type="button">发布</button>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-bottom-bar mk-bottom-bar--sticky">
  <div class="mk-bottom-bar__start">…</div>
  <div class="mk-bottom-bar__fab"><button class="mk-btn mk-btn--primary mk-btn--icon">…</button></div>
  <div class="mk-bottom-bar__end">…</div>
</div>
```

## 示例

### 滚动时隐藏

添加 `mk-bottom-bar--auto-hide` 并放入可滚动容器；向下滚动收起，向上滚动或回到顶部时恢复。

<!--mk-demo title="滚动容器中的自动收起" badge="--sticky --auto-hide" id="bottom-app-bar-auto-hide-demo"-->
<!--mk-stage scroll-->
<div class="mk-demo__scroll-body">
  <p class="mk-doc-section__text">在框内向下滚动，应用栏收起；向上滚动或回到顶部，应用栏恢复。中央主操作随整条应用栏一起移动。</p>
  <ul class="mk-list">
    <li class="mk-list-item">
      <div class="mk-list-item__body">
        <span class="mk-list-item__title">条目区域</span>
        <span class="mk-list-item__meta">两端对齐与中央主操作槽位</span>
      </div>
      <span class="mk-list-item__end">01</span>
    </li>
    <li class="mk-list-item">
      <div class="mk-list-item__body">
        <span class="mk-list-item__title">主操作</span>
        <span class="mk-list-item__meta">随整条应用栏一起收起与恢复</span>
      </div>
      <span class="mk-list-item__end">02</span>
    </li>
    <li class="mk-list-item">
      <div class="mk-list-item__body">
        <span class="mk-list-item__title">滚动手势</span>
        <span class="mk-list-item__meta">向下收起，向上恢复</span>
      </div>
      <span class="mk-list-item__end">03</span>
    </li>
    <li class="mk-list-item">
      <div class="mk-list-item__body">
        <span class="mk-list-item__title">滚动容器</span>
        <span class="mk-list-item__meta">自动跟随最近的可滚动父容器</span>
      </div>
      <span class="mk-list-item__end">04</span>
    </li>
    <li class="mk-list-item">
      <div class="mk-list-item__body">
        <span class="mk-list-item__title">页面滚动</span>
        <span class="mk-list-item__meta">没有滚动容器时跟随视口</span>
      </div>
      <span class="mk-list-item__end">05</span>
    </li>
    <li class="mk-list-item">
      <div class="mk-list-item__body">
        <span class="mk-list-item__title">焦点保护</span>
        <span class="mk-list-item__meta">焦点位于栏内时不自动收起</span>
      </div>
      <span class="mk-list-item__end">06</span>
    </li>
  </ul>
</div>
<div class="mk-bottom-bar mk-bottom-bar--sticky mk-bottom-bar--auto-hide">
  <div class="mk-bottom-bar__start">
    <button class="mk-btn mk-btn--secondary mk-btn--sm mk-btn--icon" type="button" aria-label="上一页">
      <span class="mk-ico mk-ico--arrow-left" aria-hidden="true"></span>
    </button>
    <button class="mk-btn mk-btn--secondary mk-btn--sm mk-btn--icon" type="button" aria-label="下一页">
      <span class="mk-ico mk-ico--arrow-right" aria-hidden="true"></span>
    </button>
  </div>
  <div class="mk-bottom-bar__fab">
    <button class="mk-btn mk-btn--primary mk-btn--icon" type="button" aria-label="新建">
      <span class="mk-ico mk-ico--plus" aria-hidden="true"></span>
    </button>
  </div>
  <div class="mk-bottom-bar__end">
    <button class="mk-btn mk-btn--secondary mk-btn--sm" type="button">草稿</button>
    <button class="mk-btn mk-btn--primary mk-btn--sm" type="button">发布</button>
  </div>
</div>
<!--/mk-stage-->
```
<!-- 放入任意可滚动容器 -->
<div class="mk-bottom-bar mk-bottom-bar--sticky mk-bottom-bar--auto-hide">
  <div class="mk-bottom-bar__start">…</div>
  <div class="mk-bottom-bar__fab"><button class="mk-btn mk-btn--primary mk-btn--icon">…</button></div>
  <div class="mk-bottom-bar__end">…</div>
</div>
```

## API

<!--mk-table aria="BottomAppBar 底部应用栏 · BottomAppBar 接口 属性表"-->
| 类名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-bottom-bar` | 元素类 | — | 底部应用栏容器，上边框 2px、内高光与 56px 最小高度 |
| `mk-bottom-bar--sticky` | 变体 | — | 粘附视口下缘；未启用自动收起时滚动保持可见 |
| `mk-bottom-bar--auto-hide` | 行为变体 | — | 向下滚动收起、向上滚动恢复，通常与 `--sticky` 组合 |
| `mk-bottom-bar--dark` | 变体 | — | 深色上下文，沿用顶栏的深色表面与文字 |
| `mk-bottom-bar__start` / `__end` | 子元素 | — | 左右两端操作组，两端对齐 |
| `mk-bottom-bar__fab` | 子元素 | — | 中央主操作槽位，抬起 16px 并与浮动按钮直径对齐 |
