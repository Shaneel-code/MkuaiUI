---
title: "Skeleton 骨架屏"
category: components
order: 59
source: "#docs/progress-skeleton"
---
# Skeleton 骨架屏

骨架屏会在数据返回前预留内容空间，并用灰色块示意页面结构，减少加载完成后页面跳动。结构已知、等待时间短时用它；不知道要等多久或整块区域被替换时用 Loading。

## 使用方法

为容器添加 `mk-skeleton`，按内容尺寸追加 `--title` 等修饰类；加载完成后用真实节点替换占位块。

<!--mk-demo title="标题与正文占位" id="skeleton-usage"-->
<!--mk-stage column-->
<span class="mk-skeleton mk-skeleton--title"></span>
<span class="mk-skeleton"></span>
<!--/mk-stage-->
```
<span class="mk-skeleton mk-skeleton--title"></span>
<span class="mk-skeleton"></span>
```

## API

<!--mk-table aria="状态 · Skeleton 接口 属性表"-->
| 类名 / 属性 | 类型 / 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-skeleton` | 元素类 | — | 占位块，带脉冲动画 |
| `mk-skeleton--title` | 变体 | — | 标题尺寸档位 |
