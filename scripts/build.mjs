/* 构建：发行物与文档站分开产出。
   node scripts/build.mjs [lib|site]   默认两者依次执行
     lib  → dist/        mkui.css、mkui.js、fonts/
     site → build/site/  文档站部署目录（页面、docs.js、图片与发行物副本）
*/
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync
} from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";
import { ROOT, VERSION, BUDGET, kb, FONT_SEGMENTS } from "./lib/project.mjs";

const SRC = path.join(ROOT, "src");
const SITE = path.join(ROOT, "site");
const DIST = path.join(ROOT, "dist");
const SITE_OUT = path.join(ROOT, "build", "site");
const CSS_SRC = path.join(SRC, "styles", "mkui.css");
const JS_SRC = path.join(SRC, "scripts", "mkui.js");
const DOCS_JS_SRC = path.join(SITE, "scripts", "docs.js");

function sha256(file) {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

function facesFor(family, base) {
  return FONT_SEGMENTS
    .map(
      (seg) => `@font-face {
  font-family: "${family}";
  src: url("fonts/${base}-${seg.suffix}.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range: ${seg.range};
}`
    )
    .join("\n");
}

function buildCss() {
  let css = readFileSync(CSS_SRC, "utf8");
  css = css.replace(
    /@font-face\s*{[^}]*FusionPixel-12px-Proportional-SC\.woff2[^}]*}/,
    facesFor("Fusion Pixel 12", "FusionPixel-12px-Proportional-SC")
  );
  css = css.replace(
    /@font-face\s*{[^}]*FusionPixel-12px-Monospaced-SC\.woff2[^}]*}/,
    facesFor("Fusion Pixel 12 Mono", "FusionPixel-12px-Monospaced-SC")
  );
  css = css.replace(/url\("\.\.\/fonts\//g, 'url("fonts/');

  const minified = esbuild.transformSync(css, {
    loader: "css",
    minify: true,
    charset: "utf8",
    legalComments: "none"
  }).code;

  const banner = `/*! MkuaiUI ${VERSION} — 像素风 Web 组件库 · 零依赖 */\n`;
  writeFileSync(path.join(DIST, "mkui.css"), banner + minified);
  return banner.length + minified.length;
}

async function buildJs() {
  const source = readFileSync(JS_SRC, "utf8");
  const banner = `/*! MkuaiUI ${VERSION} — 零依赖 · 像素风 Web 组件库 */\n`;
  const common = { loader: "js", minify: true, target: "es2017", charset: "utf8", legalComments: "none" };
  const out = esbuild.transformSync(source, common).code;
  writeFileSync(path.join(DIST, "mkui.js"), banner + out);
  return banner.length + out.length;
}

function buildFonts() {
  mkdirSync(path.join(DIST, "fonts"), { recursive: true });
  execFileSync(
    process.execPath,
    [path.join(ROOT, "scripts", "subset-fonts.mjs"), path.join(SRC, "fonts"), path.join(DIST, "fonts")],
    { stdio: "inherit" }
  );
  for (const name of ["NotoSans-Regular.woff2", "Mkuai-Icons.woff2"]) {
    copyFileSync(path.join(SRC, "fonts", name), path.join(DIST, "fonts", name));
  }
  for (const name of readdirSync(path.join(SRC, "fonts"))) {
    if (!name.startsWith("LICENSE")) continue;
    copyFileSync(path.join(SRC, "fonts", name), path.join(DIST, "fonts", name));
  }
}

function rewriteAssets(html) {
  /* 站点页引用源码，构建时改写为部署目录内的平铺资源；正文示例不含版本串，不会被改写 */
  return html
    .replace(/href="\.\.\/src\/styles\/mkui\.css(?:\?v=[^"]*)?"/g, 'href="mkui.css"')
    .replace(/src="\.\.\/src\/scripts\/mkui\.js(?:\?v=[^"]*)?"/g, 'src="mkui.js"')
    .replace(/src="scripts\/docs\.js(?:\?v=[^"]*)?"/g, 'src="docs.js"')
    .replace(/\?v=\{\{version\}\}/g, `?v=${VERSION}`)
    .replace(/\{\{version\}\}/g, VERSION);
}

function buildDocsScript() {
  const minified = esbuild.transformSync(readFileSync(DOCS_JS_SRC, "utf8"), {
    loader: "js",
    minify: true,
    target: "es2017",
    charset: "utf8",
    legalComments: "none"
  }).code;
  writeFileSync(path.join(SITE_OUT, "docs.js"), minified);
}

function buildPages() {
  const index = rewriteAssets(readFileSync(path.join(SITE, "index.html"), "utf8"));
  writeFileSync(path.join(SITE_OUT, "index.html"), index);

  if (index.indexOf('<script src="mkui.js"') === -1 || index.indexOf('href="mkui.css"') === -1) {
    throw new Error("部署页未重写为站点资源路径");
  }

  const notFound = rewriteAssets(readFileSync(path.join(SITE, "404.html"), "utf8"));
  if (notFound.indexOf("../src/") !== -1) throw new Error("404 页残留源码路径");
  writeFileSync(path.join(SITE_OUT, "404.html"), notFound);
  copyFileSync(path.join(SITE, "favicon.svg"), path.join(SITE_OUT, "favicon.svg"));

  cpSync(path.join(SITE, "images"), path.join(SITE_OUT, "images"), { recursive: true });
}

function copyDistToSite() {
  for (const name of ["mkui.css", "mkui.js"]) {
    copyFileSync(path.join(DIST, name), path.join(SITE_OUT, name));
  }
  cpSync(path.join(DIST, "fonts"), path.join(SITE_OUT, "fonts"), { recursive: true });
}

function checkCoverage() {
  const out = execFileSync(
    process.execPath,
    [
      path.join(ROOT, "scripts", "check-fonts.mjs"),
      path.join(DIST, "fonts"),
      path.join(SITE, "index.html"),
      path.join(SITE, "404.html")
    ],
    { encoding: "utf8" }
  ).trim();
  console.log(out);
  const match = /missing=(\d+)/.exec(out);
  if (!match || Number(match[1]) !== 0) throw new Error("字体子集缺字：" + out);
}

function tableOf(dir, names, rel) {
  if (!existsSync(dir)) return { total: 0, rows: [] };
  let total = 0;
  const rows = [];
  for (const name of names) {
    const file = path.join(dir, name);
    if (!existsSync(file)) continue;
    const size = statSync(file).size;
    total += size;
    rows.push(`| ${rel}${name} | ${kb(size)} KB | \`${sha256(file).slice(0, 12)}\` |`);
  }
  return { total, rows };
}

function report(cssBytes, jsBytes) {
  const lib = tableOf(DIST, ["mkui.css", "mkui.js"], "");
  const siteFiles = tableOf(SITE_OUT, ["index.html", "404.html", "docs.js", "mkui.css", "mkui.js"], "");
  const fontFiles = existsSync(path.join(DIST, "fonts"))
    ? readdirSync(path.join(DIST, "fonts")).filter((n) => n.endsWith(".woff2")).sort()
    : [];
  let fontTotal = 0;
  const fontRows = [];
  for (const name of fontFiles) {
    const size = statSync(path.join(DIST, "fonts", name)).size;
    fontTotal += size;
    fontRows.push(`| fonts/${name} | ${kb(size)} KB |`);
  }

  const over = [];
  if (cssBytes > BUDGET.css) over.push(`mkui.css ${kb(cssBytes)} KB > ${kb(BUDGET.css)} KB`);
  if (jsBytes > BUDGET.js) over.push(`mkui.js ${kb(jsBytes)} KB > ${kb(BUDGET.js)} KB`);
  if (fontTotal > BUDGET.fonts) over.push(`字族合计 ${kb(fontTotal)} KB > ${kb(BUDGET.fonts)} KB`);

  const siteBlock = siteFiles.rows.length
    ? `## 文档站 build/site/

| 文件 | 体积 | sha256 前 12 位 |
| --- | --- | --- |
${siteFiles.rows.join("\n")}

站点页面合计 ${kb(siteFiles.total)} KB，另有 \`fonts/\` 与 \`images/\` 目录随部署上传。`
    : "## 文档站 build/site/\n\n本次未构建站点产物。";

  const markdown = `# 构建报告

生成时间：${new Date().toISOString()}
版本：${VERSION}
入口：\`src/\` → \`dist/\`（发行物）；\`site/\` + \`dist/\` → \`build/site/\`（文档站）

## 发行物 dist/

| 文件 | 体积 | sha256 前 12 位 |
| --- | --- | --- |
${lib.rows.join("\n")}

发行物合计 ${kb(lib.total)} KB（不含字体）。

${siteBlock}

## 字体子集 dist/fonts/

| 文件 | 体积 |
| --- | --- |
${fontRows.join("\n")}

字体合计 ${kb(fontTotal)} KB。

## 预算

| 项 | 上限 | 实测 | 结果 |
| --- | --- | --- | --- |
| mkui.css | ${kb(BUDGET.css)} KB | ${kb(cssBytes)} KB | ${cssBytes > BUDGET.css ? "超限" : "通过"} |
| mkui.js | ${kb(BUDGET.js)} KB | ${kb(jsBytes)} KB | ${jsBytes > BUDGET.js ? "超限" : "通过"} |
| 字体 | ${kb(BUDGET.fonts)} KB | ${kb(fontTotal)} KB | ${fontTotal > BUDGET.fonts ? "超限" : "通过"} |

${over.length ? "预算失败：\n\n- " + over.join("\n- ") : "全部产物在预算内。"}
`;
  const target = path.join(ROOT, "archive/reports/build-report.md");
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, markdown);
  return over;
}

function buildLibCss() {
  buildFonts();
  checkCoverage();
  return buildCss();
}

function buildSiteFiles() {
  for (const name of ["mkui.css", "mkui.js"]) {
    if (!existsSync(path.join(DIST, name))) throw new Error(`缺少发行物 dist/${name}，请先运行 npm run build:lib`);
  }
  buildPages();
  buildDocsScript();
  copyDistToSite();
}

async function main() {
  const target = process.argv[2] ?? "all";
  if (!["lib", "site", "all"].includes(target)) {
    throw new Error(`未知构建目标：${target}（可选 lib / site / all）`);
  }

  let cssBytes = 0;
  let jsBytes = 0;

  if (target === "lib" || target === "all") {
    rmSync(DIST, { recursive: true, force: true });
    mkdirSync(DIST, { recursive: true });
    cssBytes = buildLibCss();
    jsBytes = await buildJs();
    console.log(`dist 构建完成：css ${kb(cssBytes)} KB，js ${kb(jsBytes)} KB`);
  }

  if (target === "site" || target === "all") {
    rmSync(SITE_OUT, { recursive: true, force: true });
    mkdirSync(SITE_OUT, { recursive: true });
    buildSiteFiles();
    console.log(`build/site 构建完成：页面与发行物副本就绪`);
  }

  if (target === "site" && (!cssBytes || !jsBytes)) {
    cssBytes = statSync(path.join(DIST, "mkui.css")).size;
    jsBytes = statSync(path.join(DIST, "mkui.js")).size;
  }

  const over = report(cssBytes, jsBytes);
  if (over.length) {
    console.error("构建失败：\n" + over.join("\n"));
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

