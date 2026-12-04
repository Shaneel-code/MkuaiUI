---
title: "Carousel 轮播"
category: components
order: 21
source: "#docs/content-carousel"
---
# Carousel 轮播

轮播用于在同一位置浏览多页内容，例如图片、公告或卡片组。用户可以通过前后按钮、指示点或方向键切换；窄屏下每次显示一页，容器高度会按内容自动调整，避免切换时页面跳动。

## 使用方法

为容器添加 `mk-carousel`，内部放入 `mk-carousel__viewport` 与 `mk-carousel__track`，每页作为轨道子项。

<!--mk-demo title="自动播放与点选" id="carousel"-->
<!--mk-stage column-->
<div class="mk-carousel" data-mk-autoplay="6000">
  <div class="mk-carousel__viewport">
    <div class="mk-carousel__track">
      <div class="mk-carousel__slide mk-carousel__slide--dark">
        <p class="mk-eyebrow">第一屏</p>
        <h3 class="mk-carousel__title">组件状态</h3>
        <p class="mk-mb-0">每一页都可以放置独立内容，也可以组合图片、标题和说明文字。</p>
      </div>
      <div class="mk-carousel__slide mk-carousel__slide--green">
        <p class="mk-eyebrow">第二屏</p>
        <h3 class="mk-carousel__title">排版示例</h3>
        <p class="mk-mb-0">标题、正文和辅助信息使用统一的字号层级，便于快速浏览。</p>
      </div>
    </div>
  </div>
  <button class="mk-carousel__arrow mk-carousel__arrow--prev" type="button" aria-label="上一屏">
    <span class="mk-ico mk-ico--caret-left" aria-hidden="true"></span>
  </button>
  <button class="mk-carousel__arrow mk-carousel__arrow--next" type="button" aria-label="下一屏">
    <span class="mk-ico mk-ico--caret-right" aria-hidden="true"></span>
  </button>
  <div class="mk-carousel__dots">
    <button class="mk-carousel__dot" type="button" aria-current="true" aria-label="第一屏"></button>
    <button class="mk-carousel__dot" type="button" aria-label="第二屏"></button>
  </div>
</div>
<!--/mk-stage-->
```
<div class="mk-carousel" data-mk-autoplay="6000">
  <div class="mk-carousel__viewport">
    <div class="mk-carousel__track">
      <div class="mk-carousel__slide">…</div>
      <div class="mk-carousel__slide">…</div>
    </div>
  </div>
  <button class="mk-carousel__arrow mk-carousel__arrow--prev" type="button" aria-label="上一屏">
    <span class="mk-ico mk-ico--caret-left" aria-hidden="true"></span>
  </button>
  <button class="mk-carousel__arrow mk-carousel__arrow--next" type="button" aria-label="下一屏">
    <span class="mk-ico mk-ico--caret-right" aria-hidden="true"></span>
  </button>
  <div class="mk-carousel__dots">
    <button class="mk-carousel__dot" type="button" aria-current="true" aria-label="第一屏"></button>
    <button class="mk-carousel__dot" type="button" aria-label="第二屏"></button>
  </div>
</div>
```

## API

<!--mk-table aria="内容 · Carousel 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-carousel` | 元素类 | — | 轮播容器，轨道按屏平移 |
| `data-mk-autoplay="毫秒"` | 声明式属性 | 关闭 | 自动播放间隔，悬停暂停 |
| `mk-carousel__slide--green\|--dark` | 语义变体 | — | 屏内表面配色 |

<!--mk-table aria="内容 · Carousel 接口 属性表 2"-->
| 子元素 | 位置 | 说明 |
| --- | --- | --- |
| `mk-carousel__viewport` / `__track` / `__slide` | 结构 | 视口、平移轨道与单屏内容 |
| `mk-carousel__arrow--prev\|--next` | 两侧 | 前后切换按钮 |
| `mk-carousel__dots` / `__dot` | 底部 | 指示点组与单个指示点 |

<!--mk-table aria="内容 · Carousel 接口 属性表 3"-->
| 事件 | 触发时机 | detail |
| --- | --- | --- |
| `mk:slide` | 轮播切换到某一屏 | index |
