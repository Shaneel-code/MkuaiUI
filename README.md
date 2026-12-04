<p align="center">
  <img src="assets/brand/readme-banner.png" alt="MkuaiUI：像素硬边风格的网页组件库" width="1200">
</p>

<p align="center">
  <a href="https://shaneel-code.github.io/MkuaiUI/"><img alt="文档站" src="https://img.shields.io/badge/docs-online-3c8527?style=flat-square&labelColor=1e1e1e"></a>
  <img alt="版本 1.0.0" src="https://img.shields.io/badge/version-1.0.0-3c8527?style=flat-square&labelColor=1e1e1e">
  <img alt="MIT 许可" src="https://img.shields.io/badge/license-MIT-3c8527?style=flat-square&labelColor=1e1e1e">
  <img alt="零第三方依赖" src="https://img.shields.io/badge/dependencies-0-3c8527?style=flat-square&labelColor=1e1e1e">
</p>

MkuaiUI 是像素硬边风格的网页组件库，用纯 CSS 与原生 JavaScript 写成，可直接放进演示页、控制台与静态站点使用。

## 特性

- **60 个界面组件**：覆盖表单操作、数据展示、导航、反馈浮层与站点布局五类场景，页面结构一致。
- **零依赖、无构建**：样式表、脚本与本地字体随库提供，引入即用，不依赖框架或预处理器。
- **双主题**：内置浅色与深色主题，基于设计令牌；局部深色编组可在浅色页面安全嵌套。
- **本地像素字族**：比例与等宽两档开源像素字体承载标题、正文与等宽信息；图标由本地图标字体渲染，随 `currentColor` 着色。
- **声明式绑定**：脚本加载后自动扫描 `data-mk-*` 属性完成交互，静态页面无需编写内联脚本。
- **响应式**：内置多档断点与窄屏回退，适配桌面与移动视口，并支持 `prefers-reduced-motion`。

## 设计约定

- **边界**：外框 2px 实线，底部唇线 6px，投影固定 4px 偏移；三段写线表达层级差异。
- **形体**：除进度条胶囊轨道外圆角为 0，转角为直角，明暗层次由内外描边的明度差提供。
- **颜色**：绿色主色阶与六阶灰色承担主要状态；成功、注意、错误与链接各用一条语义色。
- **文字**：标题、正文与等宽信息分别对应比例版与 Mono 版像素字体，中文与拉丁同源，缺字回落 Noto Sans。

## 快速使用

样式表与脚本可从 jsDelivr 加载，根节点需要声明 `mk-root`：

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Shaneel-code/MkuaiUI@main/dist/mkui.css">
<script src="https://cdn.jsdelivr.net/gh/Shaneel-code/MkuaiUI@main/dist/mkui.js" defer></script>

<body class="mk-root">
  <button class="mk-btn mk-btn--primary">主要操作</button>
</body>
```

- 链接中的 `@main` 跟随主干分支；打标签后可替换为版本号（如 `@1.0.0`）以固定快照。字体由样式表按相对路径从 `dist/fonts/` 自动加载。
- 发行物中的 `dist/mkui.css`、`dist/mkui.js` 与 `dist/fonts/` 用于自托管；纯样式场景（排版、容器、栅格、静态组件）只引入样式表即可，脚本非必需。
- 源码位于 `src/styles/mkui.css` 与 `src/scripts/mkui.js`；本地预览入口为 `site/index.html`。

## 组件与文档

组件按五类组织：

- **表单操作**：按钮、图标按钮、输入框、下拉选择、复选、单选、开关、滑块、步进器、分段控件、文件字段与表单校验。
- **数据展示**：面板、卡片、列表、描述列表、表格、徽标、标签、头像、统计块、进度条、骨架屏、空状态、时间轴、树。
- **导航**：顶栏、侧边与底部导航、菜单、下拉、标签页、面包屑、分页、步骤、页内目录。
- **反馈浮层**：提示条、消息条、通知、对话框、抽屉、气泡确认、搜索面板、加载层、浮动按钮。
- **布局与内容**：栅格与容器、主视觉、横幅、行动区、页脚、折叠面板、轮播、代码块。

完整接口、属性与事件清单见 [文档站](https://shaneel-code.github.io/MkuaiUI/) 与 [Markdown 文档](docs/index.md)；组件演示写在同一页的示例块中，运行 `npm run docs` 由 Markdown 生成站点文档区。开发规范与工程约定见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 浏览器兼容

支持 Chromium 88+、Firefox 89+、Safari 15.4+。样式依赖 CSS 自定义属性、`:where()`、`conic-gradient` 与 `aspect-ratio`；脚本依赖 CustomEvent、WeakMap、IntersectionObserver 与指针事件。

## 许可

- 代码与文档：MIT，全文见 [LICENSE](LICENSE)。
- 文本字体：Fusion Pixel Font，SIL Open Font License 1.1，许可文本随字体置于 `src/fonts/`。
- 图标字形：Pixelarticons，MIT License，许可文本见 `src/fonts/LICENSE-pixelarticons.txt`。

第三方字体与图标仍受各自上游许可约束，不因本仓库的 MIT 声明而改变。

<p align="center">
  <img src="assets/brand/divider.png" alt="" width="1200">
</p>
