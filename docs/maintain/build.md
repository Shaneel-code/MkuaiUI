---
title: "构建与维护（维护者）"
category: maintain
order: 4
source: "#docs/toolchain"
---
# 构建与维护

组件库对外无运行时依赖，接入不需要构建。仓库内的脚本负责产出 `dist/` 发行物与文档站，并提供静态校验，均为 Node 单文件脚本，不依赖其他语言运行时。

### 环境与依赖

需要 Node 22 及以上版本。开发依赖共四项：`esbuild` 压缩样式与脚本；`subset-font` 以 harfbuzz 的 wasm 构建字体子集；`fonteditor-core` 读写字形；`wawoff2` 负责 woff2 编解码。

```bash
node --version    # 需 v22 及以上
npm install
```

### 命令一览

所有命令在仓库根目录执行。

| 命令 | 作用 | 产物 |
| --- | --- | --- |
| `npm run build` | 依次构建发行物与文档站 | `dist/`、`build/site/` |
| `npm run build:lib` | 只构建发行物：压缩样式与脚本、切分字体子集 | `dist/` |
| `npm run build:site` | 只构建文档站：改写资源路径、复制发行物到部署目录 | `build/site/` |
| `npm run check` | 校验类名、变量、锚点、资源引用与声明式属性闭环，并比对浅色与深色令牌 | 控制台统计 |
| `npm run docs` | 由 Markdown 生成站点文档区，并刷新文档索引表 | `site/index.html`、`docs/index.md` |
| `npm run icons` | 从 `assets/icons/` 的 SVG 源重建图标字体 | `src/fonts/Mkuai-Icons.woff2` |
| `npm run fonts` | 按 unicode-range 将两款像素字族各切为 4 段 woff2 | `dist/fonts/*-1…4.woff2` |

### 字体流水线

图标字体在 24×24 网格上栅格化 SVG 的直线与折线子路径，按实心格边界闭环成外环与孔洞，再映射到 960 UPM 写回既有码位的字形；码位固定，新增图标需先登记码位再重建。文本字体按 unicode-range 切分立盘，与样式表 `@font-face` 一一对应，按需加载并分段缓存。

```bash
npm run icons    # assets/icons/*.svg → src/fonts/Mkuai-Icons.woff2
npm run fonts    # src/fonts/*.woff2 → dist/fonts/*-1…4.woff2
```

### 文档生成

内容源是 `docs/**/*.md`。新增或修改页面时改 Markdown，再运行 `npm run docs`，由构建把正文与侧栏写入站点文档区；站点内的文档区不手工编辑，下次构建会覆盖。首页、概览、设计原则、Hero 与 404 属站点自有页面，仍在站点内维护。

```bash
npm run docs      # docs/ → site/index.html 文档区，并刷新 docs/index.md 索引表
npm run build:site
```

侧栏条目、`#docs/<id>` 路由与上一章 / 下一章都由构建按目录分组与 `frontmatter` 顺序推导：新增页面只需新建一个 MD，不需要改动站点、侧栏或导航配置。`frontmatter` 字段、标题层级映射、交互示例与表格的写法见 `docs/index.md` 的「维护方式」一节。

部署目录由 `npm run build:site` 生成：站点页面与发行物副本落在 `build/site/`，与 `dist/` 互不混装。CI 先比对站点文档区与 Markdown 是否一致，再构建并上传该目录。
