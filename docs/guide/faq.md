---
title: "常见问题"
category: guide
order: 3
source: "#docs/faq"
---
# 常见问题

如果组件没有正常显示或交互，请先检查资源路径和根元素设置，再确认脚本是否完成初始化。常见问题如下。

## 排查顺序

- <span class="mk-ico mk-ico--alert" aria-hidden="true"></span> <div class="mk-list-item__body"> <span class="mk-list-item__title">字体显示为方块或缺字</span> <span class="mk-list-item__meta">字体路径由 mkui.css 中的 @font-face 规则决定。请确认发布包中的 fonts/ 目录与样式表保持正确的相对位置，并检查字体文件是否完整上传。也可以在浏览器开发者工具的 Network 面板中确认字体请求是否成功，以及服务器是否返回正确的 WOFF2 MIME 类型。</span> </div>
- <span class="mk-ico mk-ico--alert" aria-hidden="true"></span> <div class="mk-list-item__body"> <span class="mk-list-item__title">组件没有样式</span> <span class="mk-list-item__meta">请确认页面根元素带有 mk-root 类，并且 mkui.css 在页面自有样式之前加载。如果你手动裁剪了样式表，还需保留组件依赖的设计令牌和表面变量。</span> </div>
- <span class="mk-ico mk-ico--alert" aria-hidden="true"></span> <div class="mk-list-item__body"> <span class="mk-list-item__title">图标不显示</span> <span class="mk-list-item__meta">图标由本地图标字体渲染。请同时添加 mk-ico 基类和 mk-ico--&lt;name&gt; 修饰类；按钮也可以使用 mk-btn--ico-&lt;name&gt; 直接挂载对应图标，无需单独编写图标节点。</span> </div>
- <span class="mk-ico mk-ico--alert" aria-hidden="true"></span> <div class="mk-list-item__body"> <span class="mk-list-item__title">脚本交互无效</span> <span class="mk-list-item__meta">请确认 mkui.js 已加载。静态页面会自动初始化；通过 JavaScript 后续插入的节点，需要调用 MKUI.init(容器)。重复初始化同一节点不会重复绑定事件。</span> </div>
- <span class="mk-ico mk-ico--alert" aria-hidden="true"></span> <div class="mk-list-item__body"> <span class="mk-list-item__title">深色模式没有保持</span> <span class="mk-list-item__meta">切换主题后，选择结果会保存在 localStorage 的 mk-theme 项中，并在下次加载时读取。如果首屏出现明暗闪烁，可参考「深色模式」章节，在样式表加载前设置 mk-theme-dark 类。</span> </div>
- <span class="mk-ico mk-ico--alert" aria-hidden="true"></span> <div class="mk-list-item__body"> <span class="mk-list-item__title">组件名称对照</span> <span class="mk-list-item__meta">如果你熟悉其他 UI 组件库，可以参考下表查找功能相近的组件。MkuaiUI 的 CSS 类名统一使用 <code>mk-</code> 前缀。</span> </div>

## 常见组件名称对照

<!--mk-table aria="常见问题 · 命名对照 属性表"-->
| 通用名称 | 本库章节 | 说明 |
| --- | --- | --- |
| App Bar | TopAppBar 顶部应用栏 | 站点顶部粘性栏，含品牌位与导航 |
| Bottom App Bar | BottomAppBar 底部应用栏 | 底部操作栏，中央可抬起主操作 |
| Navigation Bar | NavigationBar 底部导航栏 | 移动端底部一级导航 |
| Navigation Rail | NavigationRail 侧边导航轨 | 窄栏纵向一级导航 |
| Navigation Drawer | NavigationDrawer 侧边抽屉栏 | 分组折叠的侧边导航，窄屏转为抽屉导航栏 |
| Snackbar | Snackbar 消息条 | 轻量浮层提示；瞬时动作反馈归入 Actionbar 动作栏 |
| Alert | Achieve 成就提示 | 早期版本称为 Alert 提示条；从 1.0 起统一使用 Achieve 名称，旧类名不再兼容 |
| Text Field | TextField 文本框 | 输入、多行文本与前后缀组合 |
| Select | Select 下拉选择 | 原生下拉的像素化外壳 |
| Checkbox / Radio / Switch | Checkbox / Radio / Switch | 三项选择控件各自成章 |
| FileInput | FileInput 文件选择 | 文件选择入口，上传与存储由业务代码处理 |
| Slider / RangeSlider / SegmentedButton / Stepper | Slider 滑块 / RangeSlider 范围滑块 / SegmentedButton 分段按钮 / Stepper 数值步进 | 滑块与范围分别成章 |
| Progress | LinearProgress 线性进度 | 线性填充进度条 |
| Accordion | Accordion 折叠面板 | 按标题分组、可单开或多开的内容折叠 |
| Menu / Dropdown | Menu 菜单 / Dropdown 下拉组件 | 菜单面板与下拉浮层分别成章 |

## 可访问性

组件尽量沿用原生 HTML 语义，并提供键盘操作和清晰可见的焦点样式。

- <div class="mk-list-item__body"> <span class="mk-list-item__title">焦点可见</span> <span class="mk-list-item__meta">键盘焦点显示为 2px 蓝色描边，并根据控件类型增加白色内环，确保浅色和深色表面上都能看清。</span> </div>
- <div class="mk-list-item__body"> <span class="mk-list-item__title">浮层焦点管理</span> <span class="mk-list-item__meta">浮层打开时会记录触发它的元素并锁定背景滚动；按 Tab 会在浮层内移动焦点，关闭后焦点返回触发元素。</span> </div>
- <div class="mk-list-item__body"> <span class="mk-list-item__title">状态属性</span> <span class="mk-list-item__meta">选中、展开、禁用与进度分别对应 aria-selected、aria-expanded、aria-disabled 与 aria-valuenow。</span> </div>
- <div class="mk-list-item__body"> <span class="mk-list-item__title">动效降级</span> <span class="mk-list-item__meta">系统启用减少动态效果偏好时，会停用过渡、扫光和轮播等非必要动画。</span> </div>

## 浏览器兼容性

样式使用 CSS 自定义属性、`conic-gradient`、`aspect-ratio` 和 `:where()` 等特性；脚本使用 `CustomEvent`、`WeakMap`、`IntersectionObserver` 和 Pointer Events。

<!--mk-table aria="常见问题 · 浏览器兼容性 属性表"-->
| 环境 | 最低版本 | 说明 |
| --- | --- | --- |
| Chromium 内核 | 88 | 本文档列出的组件与交互均可用 |
| Firefox | 89 | 图标放大依赖 zoom 属性，122 起生效；此前版本保持 16px |
| Safari | 15.4 | aspect-ratio 与 conic-gradient 可用 |
| 较旧版本浏览器 | — | 部分动效会停用，页面仍保留基本布局和内容 |
