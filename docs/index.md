# MkuaiUI 文档

MkuaiUI 是像素硬边风格的前端组件库：2px 边框、分档阴影、绿色主色，无渐变柔和过渡。样式由 `mkui.css` 提供，交互由 `mkui.js` 补齐，两者均可独立引入。

> 文档以 Markdown 为唯一来源。`guide/`、`styles/`、`components/`、`layout/`、`reference/` 下的每个文件对应站点中的一个页面，运行 `npm run docs` 重建站点，新增页面只需新建文件。

- 首次接入：从 [概述](guide/overview.md) 开始，按 [快速接入](guide/installation.md) 引入文件。
- 找组件：见下方「组件」分组，按字母序排列。
- 查接口：见 [函数与接口](reference/js-api.md) 与 [契约文件](reference/contract.json)。

## 开发指南

从引入文件到主题接入的完整流程；按章节顺序阅读可完成一次接入。构建与维护属维护者文档，已移出本分组。

<!-- mk:index:guide:start -->
| 页面 | 说明 |
| --- | --- |
| [概述](guide/overview.md) | MkuaiUI 由 CSS 样式表和 JavaScript 脚本组成。 |
| [快速接入](guide/installation.md) | 你可以通过 CDN 加载 MkuaiUI，也可以下载发布包并部署到自己的站点。 |
| [常见问题](guide/faq.md) | 如果组件没有正常显示或交互，请先检查资源路径和根元素设置，再确认脚本是否完成初始化。 |
<!-- mk:index:guide:end -->

## 样式

设计令牌、字体、表面、纹理与工具类，决定全局观感，宜先于组件阅读。

<!-- mk:index:styles:start -->
| 页面 | 说明 |
| --- | --- |
| [深色模式](styles/dark-mode.md) | 在页面根元素上添加 mk-theme-dark 类即可启用深色模式。 |
| [字体与排版](styles/typography.md) | 全站使用像素字体。 |
| [设计令牌](styles/tokens.md) | 颜色、间距、字体和动效等视觉参数通过 CSS 自定义属性集中定义在 :root 中。 |
| [工具类](styles/utilities.md) | 工具类用于调整分隔线、间距、对齐方式、弹性布局、显示状态和表面纹理。 |
| [纹理](styles/texture.md) | 点阵纹理由 CSS 渐变绘制，可以叠加在组件或面板表面，无需图片资源。 |
| [凹凸边框](styles/bevel.md) | 凹凸边框用于给组件表面增加立体层次，适用于按钮、标签、输入框、槽位、面板和弹层等元素。 |
| [滚动条](styles/scrollbar.md) | 滚动条替换浏览器默认外观。 |
<!-- mk:index:styles:end -->

## 布局

页面骨架与站点外壳：容器、栅格、顶部与底部结构、页脚与页内目录。

<!-- mk:index:layout:start -->
| 页面 | 说明 |
| --- | --- |
| [Banner 公告条](layout/banner.md) | 公告条固定在页面顶部，用于持续展示站点级消息，例如版本发布、维护安排或活动通知。 |
| [CTA 行动引导区](layout/cta.md) | CTA 行动引导区通常放在页面或内容段落的末尾，用简短文字说明下一步，并提供一个主要按钮。 |
| [Footer 页脚](layout/footer.md) | 页脚通常位于页面底部，用于展示品牌信息、版权与许可说明，以及按类别整理的站点链接。 |
| [Hero 主视觉](layout/hero.md) | Hero 是页面顶部的介绍区，通常包含标题、简介和操作按钮，也可以在右侧放置摘要卡。 |
| [Layout 布局](layout/layout.md) | 布局由容器宽度、区块间距与 12 列栅格组成，用来约束页面内容的横向范围与纵向节奏。 |
| [TOC 页内目录](layout/toc.md) | 页内目录收集当前页面的章节标题，随滚动高亮所在条目，点击后跳到对应位置。 |
| [TopAppBar 顶部应用栏](layout/top-app-bar.md) | TopAppBar 固定在页面顶部，通常将品牌或返回入口放在左侧、主导航放在中间、主题切换和主要操作放在右侧。 |
<!-- mk:index:layout:end -->

## 组件

单一职责的界面单元，按英文名字母序排列。每页结构一致：使用方法 → 示例 → API。

<!-- mk:index:components:start -->
| 页面 | 说明 |
| --- | --- |
| [Accordion 折叠面板](components/collapse.md) | 折叠面板把长内容按标题分组，一次展开一组或同时展开多组，适合 FAQ、设置分组与目录。 |
| [Achieve 成就提示](components/achieve.md) | Achieve 用于提示里程碑、解锁或阶段完成等重要结果。 |
| [Actionbar 动作栏](components/actionbar.md) | Actionbar 用于显示简短、即时的操作反馈。 |
| [Avatar 头像](components/avatar.md) | 头像用于标识用户、团队或其他对象，支持文字、图标和图片三种形式，并提供多种尺寸与颜色。 |
| [Badge 徽标](components/badge.md) | 徽标用于在图标或文字旁显示数量和简短状态。 |
| [BottomAppBar 底部应用栏](components/bottom-app-bar.md) | 底部应用栏固定在视口下方，通常放置 3–5 个常用操作，也可以在中央突出显示一个浮动按钮。 |
| [Breadcrumb 面包屑](components/breadcrumb.md) | 面包屑显示当前页面在层级中的位置：父级提供返回链接，当前页只作位置标记，用 aria-current="page" 标注后不再可点。 |
| [Button 按钮](components/button.md) | 按钮用于触发表单提交、确认、删除或进入下一步等操作。 |
| [ButtonIcon 图标按钮](components/button-icon.md) | 图标按钮适合放在顶栏、工具栏或列表行尾等空间有限的位置，用来触发明确的操作。 |
| [Card 卡片](components/card.md) | 卡片用于组织相互独立的内容块，可包含图片或图标、分类标签、标题、正文和页脚。 |
| [Carousel 轮播](components/carousel.md) | 轮播用于在同一位置浏览多页内容，例如图片、公告或卡片组。 |
| [Chat 聊天框](components/chat.md) | 聊天框由左下角日志区与可展开的输入行组成：日志保留最近若干条并向上滚动，收起时仅显示日志与快捷键提示；点击日志或按快捷键展开输入，回车提交并收起，Esc 放弃。 |
| [Checkbox 复选框](components/checkbox.md) | 复选框用于多选：在一组选项中勾选任意个，或单独控制一个开 / 关项。 |
| [Chip 标签](components/chip.md) | 标签表示一个可交互的小对象：筛选条件、已选条目或输入后的分词结果。 |
| [DescriptionList 描述列表](components/description-list.md) | 描述列表以键值对展示信息，适合呈现版本号、依赖、配置项或物品属性。 |
| [Dialog 对话框](components/dialog.md) | 对话框用于显示需要用户确认或填写信息的临时内容。 |
| [Divider 分隔线](components/divider.md) | 分隔线用于区分列表项、表单组或页面区块，只负责视觉分组，不提供交互。 |
| [Drawer 抽屉导航栏](components/drawer.md) | Drawer 会从视口边缘滑出，适合放置筛选条件、详情或临时操作。 |
| [Dropdown 下拉组件](components/dropdown.md) | Dropdown 用于在触发元素旁打开浮层，并管理浮层的显示和收起。 |
| [Empty 空状态](components/empty.md) | 空状态用于说明当前区域为什么没有内容，并告诉用户接下来可以做什么。 |
| [Fab 浮动按钮](components/fab.md) | 浮动按钮固定在视口的一角，用于突出页面上最常用的操作，例如回到顶部或新建内容。 |
| [Feedback 反馈组件选择指南](components/feedback-choice.md) | 操作完成后，页面需要向用户说明结果。 |
| [FileInput 文件选择](components/file.md) | FileInput 在原生 input[type=file] 外提供像素风格的显示外壳，用于选择文件并显示文件名。 |
| [Form 表单](components/form.md) | 表单把输入、选择、开关、数值与文件控件组合成一次提交，并统一处理校验与错误提示。 |
| [HUD 状态条](components/hud.md) | HUD 状态条用一排像素心形显示生命值，支持满格、半格和空槽三种状态。 |
| [Icon 图标](components/icon.md) | 图标由本地图标字体渲染，颜色会随文字颜色变化，不依赖位图文件。 |
| [LinearProgress 线性进度](components/linear-progress.md) | 线性进度条显示一个可计算的完成比例，例如上传进度或表单完成度。 |
| [List 列表](components/list.md) | 列表以 2px 分隔线逐行排列，行内由前置标记、主体与尾部状态组成。 |
| [Loading 加载层](components/loading.md) | 加载层盖住当前任务区域并显示进度文案，防止重复提交。 |
| [Menu 菜单](components/menu.md) | 菜单把若干操作项收进一个面板，可分组、加标签或禁用，既可独立嵌入面板，也作为 Dropdown 与抽屉的内容。 |
| [NavigationBar 底部导航栏](components/navigation-bar.md) | NavigationBar 用于在页面底部展示 3–5 个一级页面入口。 |
| [NavigationDrawer 侧边抽屉栏](components/navigation-drawer.md) | NavigationDrawer 用于组织站点的多级导航。 |
| [NavigationRail 侧边导航轨](components/navigation-rail.md) | NavigationRail 是桌面端的窄型侧边导航栏，宽度为 80px，默认显示图标；添加 mk-rail--label 后，文字也会始终显示。 |
| [Notify 通知](components/notify.md) | Notify 用于展示需要用户阅读的通知，例如配置重新载入、任务异常或状态变化。 |
| [OptionRow 选项行](components/option-row.md) | 选项行是设置页的一行：左侧标题与说明，右侧放开关、下拉或数值控件，整行可点。 |
| [Pagination 分页](components/pagination.md) | 分页控件提供上一页、下一页和页码跳转，当前页以主色块标记，到达第一页或最后一页时会禁用相应按钮。 |
| [Panel 面板](components/panel.md) | Panel 是通用内容容器，提供默认、平面、凸起、凹陷、深色和强调等外观。 |
| [Popconfirm 气泡确认](components/popconfirm.md) | 气泡确认在操作点附近做一次轻量二次确认，适合删除、重置这类不可逆动作，确认后派发 mk:confirm。 |
| [Radio 单选框](components/radio.md) | 单选框在一组选项中选择一项，同组共用 name，同一时刻只有一个选中。 |
| [RangeSlider 范围滑块](components/range-slider.md) | RangeSlider 使用两个滑块分别设置最小值和最大值，适合价格区间或时间范围筛选。 |
| [RankList 排行列表](components/rank-list.md) | RankList 按名次展示名称和数值，名称左对齐，数值右对齐并以金色突出。 |
| [Search Palette 搜索面板](components/search-palette.md) | Search Palette 从页面顶部打开。 |
| [SegmentedButton 分段按钮](components/segmented-button.md) | 分段按钮把 2–5 个互斥或并列的选项并成一条控件，选中项用内凹表面与 aria-pressed 表示。 |
| [Select 下拉选择](components/select.md) | 下拉选择收起时显示当前值，展开后从选项列表中选择，适合选项较多的表单。 |
| [SiteShell 页面框架](components/site-shell.md) | SiteShell 用于组合顶栏、公告条、首屏介绍区、行动引导区、页脚和页内目录，形成完整的页面框架。 |
| [Skeleton 骨架屏](components/skeleton.md) | 骨架屏会在数据返回前预留内容空间，并用灰色块示意页面结构，减少加载完成后页面跳动。 |
| [Slider 滑块](components/slider.md) | 滑块在一个区间内选择一个数值，拖动或用方向键调整，适合音量、亮度、缩放这类连续取值。 |
| [Slots 槽位容器](components/slots.md) | 槽位容器把物品摆成格子，支持网格、横向、面板与流程四种排布，选中项用外描边，锁定格降低对比度。 |
| [Snackbar 消息条](components/snackbar.md) | Snackbar 用于显示简短的操作反馈，默认在指定容器内短暂出现后自动关闭，也可以设置为常驻、允许手动关闭或附带一个操作按钮。 |
| [SquareProgress 方形进度条](components/square-progress.md) | 方形进度条用逐格点亮的方式显示进度，适合资源加载、任务完成度这类需要画面感的等待。 |
| [Stat 统计块](components/stat.md) | 统计块用「标题 + 数值 + 单位 + 变化」展示一个关键指标，例如本月构建次数、当前在线人数。 |
| [Stepper 数值步进](components/stepper.md) | 数值步进把减号、输入框与加号并成一行，适合数量、份数这类小范围整数输入。 |
| [Steps 步骤](components/steps.md) | 步骤条按顺序展示流程进度，已完成、当前与待处理三种状态分别由 is-done 与 is-active 标记。 |
| [Switch 开关](components/switch.md) | 开关用于即时生效的开 / 关设置，拨动后立刻改变状态。 |
| [Table 表格](components/table.md) | 表格把多列数据排成可比较的行，表头可吸顶并支持排序，首列可放多选框做批量操作。 |
| [Tabs 标签页](components/tabs.md) | 标签页在同一区域切换几组同级内容，一次只显示一个面板。 |
| [TextField 文本框](components/text-field.md) | 文本框承担单行输入、多行文本、密码与日期时间等原生类型，并统一外观与错误提示。 |
| [Timeline 时间轴](components/timeline.md) | 时间轴按时间顺序记录事件，左侧竖线串联时间、标题与状态，节点用方块标记。 |
| [Tooltip 气泡提示](components/tooltip.md) | Tooltip 在鼠标悬停或键盘聚焦时显示简短说明，适合解释按钮或图标的用途。 |
| [Tree 树](components/tree.md) | 树形控件展示层级数据，例如目录、分类或组织架构。 |
<!-- mk:index:components:end -->

## 参考

脚本公开接口、声明式属性与事件清单。

<!-- mk:index:reference:start -->
| 页面 | 说明 |
| --- | --- |
| [JavaScript API](reference/js-api.md) | 所有 JavaScript 接口都通过全局对象 window.MKUI 调用。 |
<!-- mk:index:reference:end -->

## 版本

当前文档对应 `mkui.css` 与 `mkui.js` {{version}}。文档正文来自 `docs/` 下的 Markdown，构建时写入站点文档区；接口契约由源码抽取。两者不一致时以源码为准。

## 维护方式

文档区（侧栏与正文页）以 `docs/` 下的 Markdown 为唯一来源。构建脚本读取这些文件，重写 `site/index.html` 中 `mk:pages` 与 `mk:nav` 两处标记之间的内容，站点其余部分不动。文档修改直接落在 Markdown 上，不要手工编辑站点的文档区，否则下次构建会被覆盖；首页、概览、设计原则、Hero 与 404 属站点自有页面，仍在站点内维护。

```bash
npm run docs         # 生成文档区，随后运行审计
npm run docs:build   # 只生成，不写审计报告
npm run docs:audit   # 只审计：类名、接口、事件、标题与排序
npm run docs:check   # 重新生成并与站点比对，有差异即失败
```

本文件 `index.md` 是仓库索引入口，不生成站点页面，手工维护。`maintain/` 存放维护者文档（构建与维护），不进侧栏、不生成页面，面向改代码的人而不是接入方。

### 目录与分组

| 目录 | 侧栏分组 | 组内排序 |
| --- | --- | --- |
| `guide/` | 开发指南 | `order` 升序 |
| `styles/` | 样式 | `order` 升序 |
| `components/`、`layout/` | 组件 | 标题中英文名的首词字母序 |
| `reference/` | JavaScript API | `order` 升序 |
| `maintain/` | 不生成页面 | 维护者文档，随仓库阅读 |

一个文件对应一个页面。文件名只用于排序与查找，不出现在链接、标题或侧栏里。

### 新建页面

在对应目录新建 `.md`，写 frontmatter，运行 `npm run docs`，页面即出现在侧栏与文档区，无需改动站点或其他文件。

````md
---
title: "Button 按钮"
category: components
order: 18
source: "#docs/button"
---

# Button 按钮
````

| 字段 | 作用 |
| --- | --- |
| `title` | 侧栏文本与页面标题；组件页写「英文名 + 中文名」，指南与样式页可用中文短语 |
| `category` | `guide` / `styles` / `components` / `layout` / `reference`，决定归入哪个分组 |
| `order` | 组内序号，仅 `guide`、`styles`、`reference` 使用；组件组按字母序，可省略 |
| `source` | 页面 id，写作 `#docs/<id>`；生成时去掉前缀，成为正文 `section` 的 `id` 与站内链接目标 |

侧栏条目、`#docs/<id>` 路由、上一章 / 下一章都由构建按侧栏顺序推导：新增页只要 frontmatter 正确就会落在正确位置，翻页随顺序自动衔接，末尾页的「下一章」回落到项目主页。

### 正文写法

| Markdown | 生成结果 |
| --- | --- |
| 首行 `# 标题` | 与 `title` 保持一致：参与表格 `aria-label` 推导，不额外输出标题元素 |
| `## 小节` | 二级小节（`h3.mk-doc-sub`） |
| `### 细目` | 三级小节（`h4.mk-doc-sub2`） |
| 段落 | 正文；页面首段为导语，样式类名与后续段落略有区别，视觉一致 |
| 行内 `` `code` ``、`[文字](链接)`、`**加粗**` | `code`、`a`、`strong` |
| 表格 | 属性表（`table.mk-api-table`），表头自动加 `scope="col"` |
| `- ` 列表、`1. ` 有序列表、`> ` 引用 | `ul` / `ol` / `blockquote` |
| 代码围栏 | 独立代码块，围栏语言写入 `data-lang`，缺省按 `html` 高亮 |

行内 HTML 只放行 `a`、`code`、`span`、`div`、`br`、`strong`、`kbd` 等基础标签，其余尖括号会被转义成文本显示。段落之间用空行分隔，不要把多段合并成一行。

### 交互示例

示例分两部分：舞台是可运行的 DOM，源码是它的折叠摘要。舞台用注释标记包裹，构建时原样注入，不做改写。

````md
<!--mk-demo title="基础按钮" badge="新增" id="button-usage"-->
<!--mk-stage-->
<button class="mk-btn mk-btn--primary" type="button">Button</button>
<!--/mk-stage-->
```html
<button class="mk-btn mk-btn--primary" type="button">Button</button>
```
````

- `title` 显示在示例栏左侧；`badge` 追加角标，可省略；`id` 写入示例容器，作为页内锚点被其他页面引用。
- 一个示例可含多个 `<!--mk-stage-->` 舞台，按书写顺序逐个生成。舞台需要纵向排列时写 `<!--mk-stage column-->`，修饰类会转成 `mk-demo__stage--column`。
- 舞台后紧跟的第一段代码围栏生成「源码」折叠块。围栏不写语言时不输出 `data-lang`，由运行时按内容高亮；同一示例的额外代码写成普通围栏即可，仍按独立代码块渲染。
- 舞台只放结构，不放 `<script>`：交互由组件脚本读取 `data-mk-*` 属性驱动，构建不会为舞台补脚本。确需页面级脚本的结构，随 `html-raw` 一并写入。

### 表格与页面级结构

属性表的 `aria-label` 默认取「页面标题 · 最近小节标题 属性表」。需要固定文案时，在表格上一行写标记：

````md
<!--mk-table aria="Button 按钮 · 使用方法 属性表"-->
| 属性 | 说明 |
| --- | --- |
````

页面内常驻、需要脚本实例化的结构（对话框的常驻实例等）用 `html-raw` 围栏透传，内容不参与 Markdown 解析：

````md
```html-raw
<div class="mk-modal" id="doc-dialog-basic" hidden>…</div>
```
````

### 链接与锚点

站内跳转统一写 `#docs/<id>`，`id` 取目标页 `source` 字段去掉前缀的值；指向某个示例时用示例的 `id`。侧栏链接与页面 id 必须一一对应，修改页面 `id` 时同步更新引用。

### 构建

改完 Markdown 运行 `npm run docs`，构建会把正文与侧栏重新写入站点文档区，并刷新本页的五张索引表。需要确认站点是否已同步时执行 `node scripts/docs-build.mjs --check`：有差异即说明站点文档区不是最新产物。
