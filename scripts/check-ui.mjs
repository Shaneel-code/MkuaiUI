#!/usr/bin/env node
/**
 * 静态校验：样式表、脚本与站点页面的交叉闭环。
 *
 * 检查项：
 *   1. CSS 大括号平衡；
 *   2. 声明区不出中文（注释除外）；
 *   3. --mk-* 变量定义与引用闭环；
 *   4. 脚本写入的 mk-* 类名在样式表存在；
 *   5. 页面使用的 mk-* 类名已定义，锚点、data-mk-target、aria-controls、label for 指向存在；
 *   6. 页面资源引用走白名单，不含内联样式；
 *   7. 页面使用的 data-mk-* 由脚本或样式表消费。
 *
 * 用法：node scripts/check-ui.mjs
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const SITE = path.join(ROOT, "site");
const CSS_PATH = path.join(SRC, "styles", "mkui.css");
const JS_PATH = path.join(SRC, "scripts", "mkui.js");
const PAGES = [path.join(SITE, "index.html")];

const report = [];
const add = (section, message) => report.push([section, message]);

const css = readFileSync(CSS_PATH, "utf8");

/* 1. 大括号平衡 */
let depth = 0;
for (const ch of css) {
  if (ch === "{") depth += 1;
  else if (ch === "}") {
    depth -= 1;
    if (depth < 0) {
      add("CSS", "出现多余的右花括号");
      break;
    }
  }
}
if (depth !== 0) add("CSS", `大括号不平衡，差值 ${depth}`);

/* 2. 声明块内不应出现中文（注释除外） */
const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
const badLines = [];
stripped.split(/\r?\n/).forEach((line, i) => {
  if (/[\u4e00-\u9fff]/.test(line)) badLines.push([i + 1, line.trim()]);
});
for (const [i, line] of badLines.slice(0, 20)) add("CSS", `声明区含中文 第${i}行: ${line}`);

/* 3. 变量闭环 */
const defined = new Set();
for (const m of css.matchAll(/(--mk-[a-zA-Z0-9-]+)\s*:/g)) defined.add(m[1]);
const used = new Set();
for (const m of css.matchAll(/var\((--mk-[a-zA-Z0-9-]+)/g)) used.add(m[1]);
for (const name of [...used].filter((n) => !defined.has(n)).sort()) add("CSS", `未定义的变量: ${name}`);

/* 4. 选择器类名 */
const cssClasses = new Set();
for (const m of css.matchAll(/\.(mk-[a-zA-Z0-9_-]+)/g)) cssClasses.add(m[1]);

/* 5. 脚本中写入的类名 */
const jsSource = readFileSync(JS_PATH, "utf8");
const DOCS_JS_PATH = path.join(SITE, "scripts", "docs.js");
const docsJsSource = existsSync(DOCS_JS_PATH) ? readFileSync(DOCS_JS_PATH, "utf8") : "";
const JS_CLASS_PATTERNS = [
  /className\s*=\s*"([^"]*)"/g,
  /classList\.(?:add|toggle|remove)\(\s*"([^"]*)"/g,
  /className\s*=\s*"[^"]*"/g,
  /in class="([^"]*)"/g
];
const jsClasses = new Set();
for (const pattern of JS_CLASS_PATTERNS) {
  for (const m of jsSource.matchAll(pattern)) {
    for (const token of (m[1] ?? m[0]).replace(/[{}]/g, " ").split(/\s+/)) {
      if (token.startsWith("mk-")) jsClasses.add(token);
    }
  }
}

/* 6. HTML 类名与引用闭环 */
const pageReports = {};
for (const page of PAGES) {
  if (!existsSync(page)) {
    add("HTML", `缺失页面: ${page}`);
    continue;
  }
  const html = readFileSync(page, "utf8");
  const name = path.basename(page);
  /* 排除示例代码块与代码片段，只检查真实标记 */
  let checked = html.replace(/<pre[\s\S]*?<\/pre>/g, "").replace(/<code[\s\S]*?<\/code>/g, "");
  /* 页面自身的 <style> 也可声明站点专属类，与组件库类名一并视为已定义 */
  const styleSource = [...checked.matchAll(/<style(?:\s[^>]*)?>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  const pageClassSet = new Set(cssClasses);
  for (const m of styleSource.matchAll(/\.(mk-[a-zA-Z0-9_-]+)/g)) pageClassSet.add(m[1]);

  const missingClasses = new Set();
  for (const m of checked.matchAll(/class="([^"]*)"/g)) {
    for (const token of m[1].split(/\s+/)) {
      if (token.startsWith("mk-") && !pageClassSet.has(token)) missingClasses.add(token);
    }
  }
  for (const token of [...missingClasses].sort()) add(name, `使用了未定义的类名: ${token}`);

  const ids = new Set([...checked.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
  for (const m of checked.matchAll(/href="#([^"]+)"/g)) {
    const ref = m[1];
    if (ref === "top") continue;
    if (ref.startsWith("docs/")) {
      /* 两段式路由 #docs/<page>[/<anchor>]：有 anchor 时校验 id，只有 page 视为合法路由 */
      const parts = ref.slice(5).split("/").filter(Boolean);
      if (parts.length >= 2 && !ids.has(parts.slice(1).join("/"))) add(name, `锚点目标不存在: #${ref}`);
      continue;
    }
    if (!ids.has(ref)) add(name, `锚点目标不存在: #${ref}`);
  }
  for (const m of checked.matchAll(/data-mk-target="#([^"]+)"/g)) {
    if (!ids.has(m[1])) add(name, `data-mk-target 目标不存在: #${m[1]}`);
  }
  for (const m of checked.matchAll(/aria-controls="([^"]+)"/g)) {
    if (!ids.has(m[1])) add(name, `aria-controls 目标不存在: ${m[1]}`);
  }
  for (const m of checked.matchAll(/data-mk-tab="#([^"]+)"/g)) {
    if (!ids.has(m[1])) add(name, `data-mk-tab 目标不存在: #${m[1]}`);
  }
  for (const m of checked.matchAll(/for="([^"]+)"/g)) {
    if (!ids.has(m[1])) add(name, `label for 目标不存在: ${m[1]}`);
  }

  /* 仅允许引入 mkui.css / mkui.js / 本地字体、站点图标与站点自用 SVG 图像 */
  for (const m of checked.matchAll(/<link[^>]+>/g)) {
    const href = /href="([^"]+)"/.exec(m[0]);
    if (!href) continue;
    const src = href[1];
    const rel = /rel="([^"]+)"/.exec(m[0]);
    const isIcon = rel && rel[1].includes("icon");
    if (!src.startsWith("../src/styles/mkui.css") && !(isIcon && src.startsWith("favicon.svg"))) {
      add(name, `引入了非预期样式资源: ${src}`);
    }
  }
  for (const m of checked.matchAll(/<script[^>]+src="([^"]+)"/g)) {
    if (!(m[1].startsWith("../src/scripts/mkui.js") || m[1].startsWith("scripts/docs.js"))) {
      add(name, `引入了非预期脚本资源: ${m[1]}`);
    }
  }
  for (const m of checked.matchAll(/<img[\s\S]*?>/g)) {
    const tag = m[0];
    const src = /src="([^"]+)"/.exec(tag);
    if (!src || !/^images\/[a-z0-9-]+\.svg$/.test(src[1]) || !/alt="/.test(tag)) {
      add(name, `页面包含非预期图片标签: ${tag.slice(0, 60)}`);
    }
  }
  if (/style="/.test(checked)) add(name, "页面包含内联样式");

  pageReports[name] = {
    classes: [...html.matchAll(/class="/g)].length,
    ids: ids.size,
    size: Buffer.byteLength(html, "utf8")
  };
}

/* 7. 声明式属性闭环 */
const dataAttrs = new Set();
for (const page of PAGES) {
  if (!existsSync(page)) continue;
  for (const m of readFileSync(page, "utf8").matchAll(/data-([a-z0-9-]+)=/g)) {
    if (m[1].startsWith("mk-")) dataAttrs.add(m[1]);
  }
}
for (const attr of [...dataAttrs].sort()) {
  /* CSS 声明式属性只由样式表消费；data-mk-view 由文档站运行时与样式表共同消费 */
  if (attr === "mk-bevel") continue;
  if (!jsSource.includes(attr) && !docsJsSource.includes(attr)) add("契约", `页面使用了脚本未处理的属性: data-${attr}`);
}

/* 8. 脚本类名须在样式表存在（排除动态拼装的语义类前缀） */
const dynamicPrefixes = ["mk-toast--", "mk-notify--", "mk-notify-card--", "mk-modal--", "mk-btn--"];
const missingJs = [];
for (const token of jsClasses) {
  if (cssClasses.has(token)) continue;
  if (token.endsWith('"') || token.endsWith("'")) continue;
  if (token.endsWith("--") && dynamicPrefixes.some((p) => token.startsWith(p))) continue;
  missingJs.push(token);
}
for (const token of missingJs.sort()) add("JS", `脚本引用了未定义的类名: ${token}`);

/* 9. 文件体积 */
const sizes = { css: statSync(CSS_PATH).size, js: statSync(JS_PATH).size };
for (const [name, info] of Object.entries(pageReports)) sizes[name] = info.size;

console.log("== 检查结果 ==");
if (!report.length) console.log("无问题");
for (const [section, message] of report) console.log(`[${section}] ${message}`);
console.log("== 统计 ==");
console.log(
  JSON.stringify({ css_classes: cssClasses.size, vars: defined.size, sizes, pages: pageReports }, null, 2)
);

process.exitCode = report.length ? 1 : 0;
