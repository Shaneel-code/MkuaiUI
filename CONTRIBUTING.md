# 贡献指南

> 版本：1.0.0 · 适用范围：组件样式、原生脚本与组件文档  
> 本指南说明 MkuaiUI 的组件结构、状态约定、API 组织方式与文档编写规范，适用于组件的新增、修改和维护。  
> 项目采用硬边方块风格：描边宽度为 2px 

## 1. 组件页结构

文档站中的每个导航页面使用独立的 `<section class="mk-doc-section">`。组件页通常按以下顺序组织：

1. `#` 用作页面标题，生成 `h2.mk-doc-section__title`。标题采用「EnglishName 中文名」格式，例如 `Button 按钮`、`ButtonIcon 图标按钮`，并与侧栏标签保持一致。
2. 标题后的第一段使用 `p.mk-doc-section__text`，简要说明组件的用途、解决的问题，以及不适用的场景。
3. `## 使用方法` 是页面的第一个主要区块，生成 `h3.mk-doc-sub`。本节说明组件的引入方式（包括是否依赖 `mkui.js`）、最小可运行结构，并提供一个基础示例。键盘操作、默认选中状态等行为可作为本节下的 `###` 小节。
4. 后续 `##` 区块用于展示组件示例和 API。示例部分参照 MDUI 的组织方式，标题使用名词短语，例如「主按钮」「尺寸档位」「禁用状态」「按钮组」。每个示例先简要说明涉及的类名或属性，再提供 `mk-demo` 展示区域（包含 `.mk-demo__bar` 标签和 `.mk-demo__stage` 内容区），以及对应的 `pre.mk-code.mk-demo__code` 源码。
5. `## API` 区块使用三张分类表格，具体字段见 §2。表格前应有一句简短说明，交代本表收录的接口范围。

页面标题层级统一为三级：`#` 表示页面标题，`##` 表示主要区块，`###` 表示区块内的小节。`###` 生成 `h4.mk-doc-sub2`。不使用 `####` 及更深层级；`###` 也不应出现在首个 `##` 之前。`docs-build` 会检查标题层级，发现不符合约定的结构时会在构建阶段报错。

每个演示应聚焦一个修饰类、数据属性或状态，避免在同一展示区域中同时混入变体、尺寸、语义色和禁用状态。按钮组、表单行等组合结构应作为独立示例展示。

对于包含 `.mk-demo__code` 的演示，`initDemoCode()` 会在展示区域右侧添加默认收起的「源码」开关。源码节点使用 `pre.mk-code.mk-demo__code`，不添加内联样式。开关沿用 Button 的 `mk-btn mk-btn--ghost mk-btn--xs` 样式，不另设一套外观。`.mk-demo__toggle` 只负责补充 `margin-left:auto` 和图标翻转效果；相关样式与示例见 Button 页面。

每个导航页面对应独立的 `<section>`。多个导航页共用同一个章节容器时，父页面可能连带显示子页面内容，因此新增页面时应为其建立独立章节容器。

概述、快速接入、常见问题、深色模式、字体与排版、设计令牌及 JavaScript API 等非组件页面不采用上述组件页结构。介绍类页面以「内容说明」和「开始使用」为主要组织方式；常见问题以具体问题为标题，并在需要时提供正确与错误示例对照。

## 2. API 分区表

组件 API 按内容分为三张表格。各表格使用固定表头，属性、状态和事件分别归类，不在不同表格之间混排。

| 分区 | 表头 | 收录内容 |
| --- | --- | --- |
| 修饰类 | 类名 · 默认 · 说明 | 形态、尺寸、语义色和状态类。「默认」列说明未添加该类时采用的形态 |
| 数据属性与 ARIA | 属性 · 取值 · 默认 · 说明 | 原生属性、`data-mk-*` 声明式属性和 ARIA 属性 |
| 事件 | 事件 · 触发时机 · detail | 自定义事件名称、派发时机及 `detail` 字段 |

根据组件实际情况，还可增加以下补充表格：

- 子元素结构：子元素 · 位置 · 说明
- 方法：方法 · 参数 · 返回值 · 说明
- 令牌：令牌 · 默认 · 说明

各组件的 API 表格紧跟该组件的示例之后，标题采用「组件名 API」格式，例如 `TopAppBar API`、`Snackbar API`。同一页面包含多个组件时，每个组件分别维护自己的表格，不使用跨组件的汇总表。表格只收录当前组件相关的接口；父级章节不保留汇总表。

## 3. 状态词表

### 3.1 原生属性优先

选中状态和可访问性语义优先使用原生 ARIA 属性或 HTML 布尔属性。运行时 `is-*` 类用于补充视觉表现，不替代语义属性。

- 选中：`aria-selected="true"`、`aria-pressed="true"`、`aria-current="page"`
- 展开：`aria-expanded="true|false"`
- 禁用：`aria-disabled="true"` 或原生 `disabled`
- 显隐：`hidden`
- 焦点关系：通过 `aria-controls`、`aria-labelledby` 和标签的 `for` 属性建立对应关系

### 3.2 运行时状态类

以下 `is-*` 类用于表示由脚本切换的视觉状态：

`is-active`、`is-done`、`is-on`、`is-selected`、`is-closing`、`is-expanding`、`is-open`、`is-loading`、`is-disabled`、`is-readonly`、`is-clearable`、`is-align-end`、`is-multiple`、`is-invalid` 等。

新增状态类时，需要同时在样式表中定义，并在对应组件文档中说明。

### 3.3 变体与方位词表

- 变体命名：`--success`、`--info`、`--caution`、`--danger`、`--dark`、`--light`、`--flat`、`--raised`、`--sunken`、`--accent`、`--green`、`--outline`、`--ghost` 等。具体名称以 CSS 中的实际定义为准。
- 方位取值：`top`、`bottom`、`left`、`right`、`prev`、`next`、`up`。文档只收录已经实现的方位。
- 尺寸档位：沿用现有的 `--sm`、默认和 `--lg` 等尺寸，不另行创建命名体系。

## 4. 事件登记

脚本派发的 `mk:*` 事件应登记在对应组件的事件表中，并注明触发时机和 `detail` 字段。新增事件时，组件文档与 `docs/reference/contract.json` 需要同步更新。

公开事件分为三类：

| 事件族 | 事件 | detail |
| --- | --- | --- |
| 浮层生命周期 | `mk:modal` / `mk:drawer` / `mk:search-palette` × `open` / `opened` / `close` / `closed`，共 12 个 | `{ instance }` |
| 取值与状态变更 | `mk:change`、`mk:input`、`mk:progress`、`mk:slide`、`mk:sort`、`mk:tab`、`mk:accordion`、`mk:tree`、`mk:dropdown`、`mk:sidenav-group`、`mk:select-clear`、`mk:square-loop`、`mk:theme` | 以组件事件表为准，例如 `value` / `values` / `index` / `open` / `theme` |
| 动作与反馈 | `mk:confirm`、`mk:copy`、`mk:validate`、`mk:invalid`、`mk:toast`、`mk:toast-action`、`mk:toast-close`、`mk:achieve`、`mk:dismiss`、`mk:search`、`mk:chat-send` | 以组件事件表为准，例如 `text` / `message` / `form` |

`mk:docpage` 和 `mk:view` 由 `site/scripts/docs.js` 派发，仅用于文档站分页，不属于组件运行时 API。

事件名称以 `docs/reference/contract.json` 中的 `events` 字段为准。该字段只登记事件名称，目前共 38 项，其中包含文档站事件 `mk:docpage` 和 `mk:view`。各事件的 `detail` 结构以对应组件的事件表为准。

## 5. 组件分组与章节顺序

文档侧栏和正文页面分为五组。各组的页面顺序保持一致：

| 分组 | 内容 |
| --- | --- |
| 开发指南 | 概述（含组件取舍说明与初始化行为）、快速接入、常见问题（含排查顺序、命名对照、可访问性和兼容性） |
| 样式 | 深色模式、字体与排版（含代码块）、设计令牌、工具类、纹理、凹凸边框、滚动条 |
| 布局 | Layout、TopAppBar、Banner、CTA、Hero、Footer、TOC |
| 组件 | 按英文名称字母顺序排列，每项单独成页；其中包含 Feedback 反馈组件选择指南。完整清单见 `docs/index.md` 的「组件」分组 |
| JavaScript API | 方法、声明式属性和事件 |

面向维护者的内容（构建与维护）存放在 `docs/maintain/`，不进入侧栏，也不生成公开文档页面。

分类与命名遵循以下约定：

- 页面标题通常采用「英文名称 + 中文名称」格式。英文名称参考通用组件库中的对应名称；组件组必须带英文名，以便构建脚本按首词排序。指南页和样式页可以只使用中文标题。
- 游戏主题组件不单独设组。Actionbar、HUD、Slots、SquareProgress 等按名称并入组件组，与通用组件使用相同的排序规则。
- 页面骨架和站点外壳归入「布局」；纹理、凹凸边框、滚动条和工具类归入「样式」，与组件分类区分。
- 同一章节包含多个组件时，每个组件使用唯一的 h3 锚点，侧栏条目分别指向对应锚点。父级章节不加入侧栏和分页序列。
- 组件页正文依次介绍组件用途、使用方法、示例和 API。API 部分再按属性、方法、事件、子元素和 CSS 自定义属性分类。

## 6. 浮雕层级

组件表面的浮雕分为三类，分别用于可按压控件、内容槽位和结构容器。每个表面只采用一种浮雕方向。

| 令牌 | 形态 | 用途 |
| --- | --- | --- |
| `--mk-bevel-raise` | 左上 2px 高光，右下 2px 暗边 | 可按压的控件 |
| `--mk-bevel-recess` | 左上 2px 暗边，右下 2px 高光 | 内容槽位和输入表面 |
| `--mk-bevel-panel` | 顶部 2px 高光，底部 6px 暗沿 | 结构容器 |
| 仅 `2px` 描边 | 不添加浮雕 | 装饰点、连接线和分隔线 |

组件归属如下：

- **凸起：** Button 各形态、FAB、Tab、Switch、Slider 手柄、Chip、Pagination 按钮和 Carousel 箭头。Badge、Avatar、Card 眉标等尺寸较小的标记也保持凸起；由于高度有限，这些元素不使用 6px 底沿。
- **内凹：** Input、Textarea、Select、File 上传区、Code 和进度槽。
- **面板：** Panel、Card、List、Desc、Table、ApiTable、Demo、Stat、Tree、Menu、Accordion、Carousel、NavCard、NotifyCard、Alert、Toast、BottomBar、Navbar、Rail、Modal、Drawer、Dropdown、SearchPalette、Popconfirm、Tip、ItemTip、HeroCard 和 CTA。游戏组件中的 Inventory、Crafting、RecipeBook、Scoreboard 同样采用面板层；内部槽位（Slot、SlotGrid、Hotbar、CraftingGrid）采用内凹层。

归属规则：

- 容器使用内凹或面板样式，不叠加凸起效果。凸起用于表达可按压状态；容器若使用凸起，容易被误认为大型交互控件。
- 同一容器内不混用内凹和凸起，以免视觉层级产生冲突。例如，列表内部不再嵌套凸起卡片。
- 高光和暗沿的强度由 `--mk-hi` / `--mk-lo` 控制。浅色主题下，顶部高光应明显亮于页面底色，使面板浮雕与普通 2px 描边保持区别。

## 7. 代码与样式约束

- `mk-` 前缀的类名应先在样式表中定义。文档引用的类名必须能在 CSS 中找到，并通过静态校验。
- 不使用内联 `style="..."`。演示代码与生产代码保持相同的样式组织方式。
- 声明区不使用中文（注释除外）；`--mk-*` 自定义属性的定义与引用应保持对应。
- 标记引用应完整有效：`data-mk-target`、`aria-controls`、`aria-labelledby` 和 `for` 所指向的 id 均需存在。
- 脚本读取的 `data-mk-*` 属性应在 JS 中有对应处理；没有脚本处理逻辑的属性不应写入文档。
- 不使用 `<img>` 标签。位图需求通过图标字体、内联 SVG 或令牌背景实现。
- 资源引用应限定在白名单内；字体、样式和脚本路径沿用项目现有的接入方式。
- 字体仅使用 `src/fonts/` 中的开源字族（Fusion Pixel 12 比例版与 Mono 版，SIL OFL 1.1），不引入专有字体。新增或替换字体时，需要同步更新 `@font-face`、`--mk-font-*` 令牌、字体目录树和 README 授权说明，并检查字宽变化是否影响标题换行或控件溢出。
- 交互产生的显隐变化应提供过渡效果，不直接通过 `hidden` 突然切换。面板类组件（如折叠区、源码区域和抽屉）通过高度、内距与透明度协同过渡；浮层类组件使用 `mk-fade`、`mk-pop` 处理进入和退出，并在退出动画结束后再设置 `hidden`。同时需要提供 `prefers-reduced-motion: reduce` 对应的即时切换方式。标签页的面板切换属于例外，采用直接切换，不添加过渡。

## 8. 文档与 README 同步

- 文档正文以 `docs/**/*.md` 为内容源。`site/index.html` 中的文档区（包括侧栏和正文）由 `node scripts/docs-build.mjs` 生成，不直接编辑生成区域。新增或修改组件、变体、方法和事件时，先更新 Markdown，再运行 `npm run docs` 更新站点。
- 新增文档页时，在以下五个目录之一创建 MD 文件：`guide/`、`styles/`、`layout/`、`components/` 或 `reference/`。文件需填写 `title`、`category`、`order` 和 `source: "#docs/<id>"`。构建后，页面会自动加入侧栏和路由，并获得上一章 / 下一章导航，无需另外修改站点导航配置。
- 演示块使用 `<!--mk-demo title="标题" badge="可选角标" id="可选锚点"-->` 开始，后接 `<!--mk-stage-->` 交互展示区和 `<!--/mk-stage-->`，再提供一段代码围栏作为源码。展示区布局可通过标记行中的修饰项指定，例如 `<!--mk-stage column-->`。表格使用标准 Markdown 表格；`aria-label` 默认根据最近的标题生成。如需固定名称，可在表格前添加 `<!--mk-table aria="…"-->`。
- 对话框实例等无法用 Markdown 表达的页面级结构，使用 ` ```html-raw ` 代码围栏原样保留。
- 概览、设计原则、Hero 和 404 等站点自有页面不在文档生成范围内，仍由 `site/index.html` 维护。
- `docs/` 目录以根目录下的 `index.md` 作为入口索引。`guide/`、`styles/`、`layout/`、`components/` 和 `reference/` 分别存放对应分类的 Markdown 页面，不另设分类索引页。维护者说明存放于 `docs/maintain/`。
- README 主要介绍项目概况、视觉特点、快速使用方式和文档入口。组件清单、脚本接口和事件说明以 `docs/` 为准，README 不重复展开。
- 文档采用面向开发者的说明文体。术语应准确，句子以清楚、直接为主；避免把维护要求写成对读者的指令，也避免口语化或与功能无关的游戏化修辞。
- 标题层级通过墨色深浅区分，不使用伪粗体。

## 9. 仓库分层

- **纳入版本库的目录：** `src/`（组件库源码）、`site/`（文档站源码）、`assets/icons/`（图标字体 SVG 源文件）、`scripts/`（构建与静态校验脚本）、`dist/`（发行物）、`docs/`（Markdown 文档）、`.github/`（CI 与 Pages 配置），以及根目录配置文件、`README.md` 和 `CONTRIBUTING.md`。
- **不纳入版本库的目录：** `node_modules/`、`archive/`、`build/`。
- **构建产物分工：** `dist/` 只存放压缩后的样式、运行时脚本和字体子集。`build/site/` 由 `npm run build:site` 生成，包含文档站页面、站点脚本和发行物副本，作为 Pages 的部署目录，不提交到版本库。
- **发行物同步：** `dist/` 与 `src/` 在同一次提交中更新，并保证构建结果可复现。`.gitattributes` 将 `dist/` 标记为生成文件；CI 会重新构建并与版本库中的发行物比对。
- `archive/` 用于保存开发日志、历史页面和本地报告，不纳入版本库。
- **许可说明：** 代码与文档采用 MIT 许可（根目录 `LICENSE`）；字体采用 SIL OFL 1.1；图标 SVG 源文件采用 Pixelarticons MIT 许可。引入第三方资源时，应同时保留其许可文本，并在 README 的「许可」一节登记。

## 10. 改动复测

组件、样式或文档发生修改后，可按以下顺序完成检查：

1. **静态校验：** 运行 `npm run check`，确认类名、变量、锚点和令牌引用均有效。
2. **脚本语法：** 运行 `node --check src/scripts/mkui.js`，命令退出码应为 0。
3. **文档同步：** 修改过 `docs/**/*.md` 时，运行 `npm run docs`，再执行 `node scripts/docs-build.mjs --check`，确认站点文档区与 Markdown 内容一致。
4. **构建：** 运行 `npm run build`，确认 `dist/` 和 `build/site/` 均正常生成。
5. **页面抽查：** 检查组件页是否包含「使用方法」和「API」两个区块、代码块语言标注是否正确，以及侧栏链接是否与页面 id 对应。
