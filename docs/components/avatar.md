---
title: "Avatar 头像"
category: components
order: 13
source: "#docs/avatar"
---
# Avatar 头像

头像用于标识用户、团队或其他对象，支持文字、图标和图片三种形式，并提供多种尺寸与颜色。它可以用于列表、评论区和顶部账号入口，让不同区域的身份标识保持一致。

## 使用方法

引入 `mkui.css`，为元素添加 `mk-avatar` 类，在元素内放置字符、图标或图片。

<!--mk-demo title="Avatar" id="avatar-usage"-->
<!--mk-stage-->
<span class="mk-avatar">A</span>
<!--/mk-stage-->
```
<span class="mk-avatar">A</span>
```

## 示例

### 字符头像

可以在 `mk-avatar` 中使用任意文字作为头像，通常取名称首字母或编号。

<!--mk-demo title="字符头像" id="avatar-text"-->
<!--mk-stage-->
<div class="mk-row mk-gap-2">
  <span class="mk-avatar">A</span>
  <span class="mk-avatar">MK</span>
  <span class="mk-avatar">1</span>
</div>
<!--/mk-stage-->
```
<span class="mk-avatar">A</span>
<span class="mk-avatar">MK</span>
<span class="mk-avatar">1</span>
```

### 图标头像

可以在 `mk-avatar` 中放置图标元素作为头像，图标取图标章节的修饰类。

<!--mk-demo title="图标头像" id="avatar-icon"-->
<!--mk-stage-->
<div class="mk-row mk-gap-2">
  <span class="mk-avatar"><span class="mk-ico mk-ico--gear" aria-hidden="true"></span></span>
  <span class="mk-avatar mk-avatar--green"><span class="mk-ico mk-ico--star" aria-hidden="true"></span></span>
</div>
<!--/mk-stage-->
```
<span class="mk-avatar">
  <span class="mk-ico mk-ico--gear" aria-hidden="true"></span>
</span>
```

### 图片头像

在头像容器内放置 `mk-avatar__img` 图片元素，并设置 `src` 与 `alt`。图片居中裁切，四周保留 2px 内框与内描边，延续头像的凹凸质感；尺寸修饰类与堆叠容器继续适用。

<!--mk-demo title="图片头像" id="avatar-image"-->
<!--mk-stage-->
<div class="mk-row mk-gap-2">
  <span class="mk-avatar"><img class="mk-avatar__img" src="images/avatar-creeper.svg" alt="苦力怕头像"></span>
  <span class="mk-avatar mk-avatar--lg"><img class="mk-avatar__img" src="images/avatar-creeper.svg" alt="苦力怕头像"></span>
</div>
<!--/mk-stage-->
```
<span class="mk-avatar">
  <img class="mk-avatar__img"
       src="images/avatar-creeper.svg"
       alt="苦力怕头像">
</span>
<span class="mk-avatar mk-avatar--lg">
  <img class="mk-avatar__img" src="images/avatar-creeper.svg" alt="苦力怕头像">
</span>
```

### 尺寸

添加 `mk-avatar--sm` 或 `mk-avatar--lg` 切换尺寸档位：小尺寸 28px，默认 40px，大尺寸 56px。

<!--mk-demo title="小、默认与大尺寸" id="avatar-size"-->
<!--mk-stage-->
<div class="mk-row mk-gap-2">
  <span class="mk-avatar mk-avatar--sm">A</span>
  <span class="mk-avatar">MK</span>
  <span class="mk-avatar mk-avatar--lg">1</span>
</div>
<!--/mk-stage-->
```
<span class="mk-avatar mk-avatar--sm">A</span>
<span class="mk-avatar mk-avatar--lg">1</span>
```

### 色板

添加 `mk-avatar--green` 可以得到绿底色阶与白色文字的头像。

<!--mk-demo title="绿底色板" id="avatar-color"-->
<!--mk-stage-->
<div class="mk-row mk-gap-2">
  <span class="mk-avatar mk-avatar--green">MK</span>
  <span class="mk-avatar">UI</span>
</div>
<!--/mk-stage-->
```
<span class="mk-avatar mk-avatar--green">MK</span>
```

### 堆叠

把多个头像放进 `mk-avatar-group` 容器，相邻头像以负边距重叠，堆叠顺序由 DOM 顺序决定。

<!--mk-demo title="成员堆叠" id="avatar-group"-->
<!--mk-stage-->
<div class="mk-avatar-group">
  <span class="mk-avatar mk-avatar--green">MK</span>
  <span class="mk-avatar">UI</span>
  <span class="mk-avatar">1</span>
</div>
<!--/mk-stage-->
```
<div class="mk-avatar-group">
  <span class="mk-avatar mk-avatar--green">MK</span>
  <span class="mk-avatar">UI</span>
</div>
```

## API

### 属性

<!--mk-table aria="Avatar 头像 · API 属性表"-->
| 类名 / 属性 | 取值 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mk-avatar` | 元素类 | — | 身份方块，默认 40px 方形 |
| `mk-avatar--sm` / `--lg` | 尺寸修饰类 | 40px | 小尺寸 28px / 大尺寸 56px |
| `mk-avatar--green` | 色板修饰类 | — | 绿底色阶与白色文字 |
| `mk-avatar__img` | 子元素类 | — | 图片头像，居中裁切并保留 2px 内框 |
| `mk-avatar-group` | 容器类 | — | 负边距堆叠容器，用于成员列表 |

### 子元素

<!--mk-table aria="Avatar 头像 · API 属性表 2"-->
| 名称 | 说明 |
| --- | --- |
| 默认 | 自定义头像内容，可以为字母、汉字或图标元素 |
| `mk-avatar__img` | 图片元素类，设置 `src` 与 `alt`；与尺寸修饰类、堆叠容器配合使用 |
