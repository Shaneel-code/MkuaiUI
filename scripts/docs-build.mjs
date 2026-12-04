#!/usr/bin/env node
/**
 * 文档站生成器：以 docs/**\/*.md 为唯一来源，渲染 site/index.html 的文档区。
 *
 * 约定
 *   - 只有 docs/{guide,styles,components,layout,reference} 下的文件参与构建；
 *     站点自有页面（概览、设计原则、404 等）不在生成范围内。
 *   - 一个 MD = 一个文档页 = 一个 <section class="mk-doc-section">，id 取自 source。
 *   - 侧栏顺序来自本脚本的输出，site/scripts/docs.js 据此计算上一章 / 下一章。
 *   - 演示块：<!--mk-demo title="…" badge="…" id="…"--> + <!--mk-stage-->…<!--/mk-stage--> + 代码围栏。
 *   - 裸 HTML 围栏（```html-raw）原样注入，用于页面级弹层等 Markdown 表达不了的结构。
 *
 * 用法
 *   node scripts/docs-build.mjs           写入 site/index.html
 *   node scripts/docs-build.mjs --check   只校验，不写盘（有差异时退出码 1）
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { resolve, dirname, relative, join } from "node:path";
import { fileURLToPath } from "node:url";
import { VERSION } from "./lib/project.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = resolve(ROOT, process.env.MKUI_SITE || "site/index.html");
const DOCS = resolve(ROOT, "docs");
const CHECK = process.argv.includes("--check");

const GROUPS = [
  { dir: "guide", label: "开发指南", icon: "home", collapsed: false, sort: "order" },
  { dir: "styles", label: "样式", icon: "pencil", collapsed: true, sort: "order" },
  { dir: "components", label: "组件", icon: "star", collapsed: true, sort: "alpha", merge: ["layout"] },
  { dir: "reference", label: "JavaScript API", icon: "gear", collapsed: true, sort: "order" }
];

const PAGES_START = "<!-- mk:pages:start -->";
const PAGES_END = "<!-- mk:pages:end -->";
const NAV_START = "<!-- mk:nav:start -->";
const NAV_END = "<!-- mk:nav:end -->";
const NAV_OPEN = '<nav class="mk-sidenav" aria-label="全部文档">';

/* ---------------------------------------------------------------- 工具 */

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeAttr = (s) => escapeHtml(s).replace(/"/g, "&quot;");
const collapse = (s) => s.replace(/\s+/g, " ").trim();
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function parseFrontmatter(raw) {
  const text = raw.replace(/^\uFEFF/, "");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: text };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    data[kv[1]] = kv[2].replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1");
  }
  return { data, body: text.slice(match[0].length) };
}

/* ---------------------------------------------------------------- 行内渲染 */

const INLINE_TAGS = new Set(["a", "abbr", "b", "br", "code", "del", "div", "em", "i", "input", "kbd", "label", "mark", "s", "small", "span", "strong", "sub", "sup", "u"]);

function renderInline(src) {
  let out = "";
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === "`") {
      const end = src.indexOf("`", i + 1);
      if (end === -1) { out += "`"; i += 1; continue; }
      out += "<code>" + escapeHtml(src.slice(i + 1, end)) + "</code>";
      i = end + 1;
      continue;
    }
    if (ch === "<") {
      const tag = src.slice(i + 1).match(/^([a-zA-Z0-9-]+)([^>]*)>/);
      if (tag && INLINE_TAGS.has(tag[1].toLowerCase())) {
        const name = tag[1];
        if (name.toLowerCase() === "br") { out += "<br>"; i += tag[0].length; continue; }
        const closeAt = src.indexOf("</" + name, i);
        if (closeAt === -1) { out += escapeHtml(tag[0]); i += tag[0].length; continue; }
        const gt = src.indexOf(">", closeAt);
        out += src.slice(i, gt + 1);
        i = gt + 1;
        continue;
      }
      out += "&lt;";
      i += 1;
      continue;
    }
    if (ch === "[") {
      const link = src.slice(i + 1).match(/^([^\]]+)\]\(([^)]+)\)/);
      if (link) {
        out += `<a href="${escapeAttr(link[2])}">${renderInline(link[1])}</a>`;
        i += link[0].length + 1;
        continue;
      }
    }
    if (ch === "*" && src[i + 1] === "*") {
      const end = src.indexOf("**", i + 2);
      if (end !== -1) {
        out += "<strong>" + renderInline(src.slice(i + 2, end)) + "</strong>";
        i = end + 2;
        continue;
      }
    }
    const nextAt = src.slice(i + 1).search(/[`<[*]/);
    const chunk = nextAt === -1 ? src.slice(i) : src.slice(i, i + 1 + nextAt);
    out += escapeHtml(chunk);
    i += chunk.length;
  }
  return out;
}

/* ---------------------------------------------------------------- 块解析 */

function parseBlocks(body) {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }

    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const buf = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i += 1;
      blocks.push({ type: "fence", lang, code: buf.join("\n") });
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2].trim() });
      i += 1;
      continue;
    }

    if (/^\|.*\|\s*$/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) {
        if (!/^\|[\s:|-]+\|\s*$/.test(lines[i])) {
          rows.push(lines[i].slice(0, -1).replace(/^\|/, "").split(/(?<!\\)\|/).map((c) => c.replace(/\\\|/g, "|").trim()));
        }
        i += 1;
      }
      const prev = blocks[blocks.length - 1];
      const aria = prev && prev.type === "meta-table" ? prev.aria : "";
      if (prev && prev.type === "meta-table") blocks.pop();
      blocks.push({ type: "table", rows, aria });
      continue;
    }

    if (line.startsWith("<!--")) {
      const end = line.indexOf("-->");
      if (line.startsWith("<!--mk-demo")) {
        const spec = line.slice(9, end);
        const attrOf = (name) => {
          const m = spec.match(new RegExp(`${name}="([^"]*)"`));
          return m ? m[1].replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&") : "";
        };
        const demo = { type: "demo", title: attrOf("title"), badge: attrOf("badge"), id: attrOf("id"), stages: [], code: "", lang: "html" };
        i += 1;
        while (i < lines.length) {
          if (lines[i].startsWith("<!--mk-stage")) {
            const mods = lines[i].slice(12, lines[i].indexOf("-->")).trim();
            const buf = [];
            i += 1;
            while (i < lines.length && lines[i].trim() !== "<!--/mk-stage-->") buf.push(lines[i++]);
            i += 1;
            demo.stages.push({ mods, html: buf.join("\n") });
            continue;
          }
          if (lines[i].startsWith("<!--/mk-stage-->")) { i += 1; continue; }
          if (lines[i].startsWith("```") && !demo.code) {
            demo.lang = lines[i].slice(3).trim();
            const buf = [];
            i += 1;
            while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
            i += 1;
            demo.code = buf.join("\n");
            continue;
          }
          if (!lines[i].trim()) { i += 1; continue; }
          break;
        }
        blocks.push(demo);
        continue;
      }
      if (line.startsWith("<!--mk-table")) {
        const m = line.match(/aria="([^"]*)"/);
        blocks.push({ type: "meta-table", aria: m ? m[1] : "" });
        i += 1;
        continue;
      }
      i += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push({ type: "quote", text: buf.join(" ") });
      continue;
    }

    if (/^([-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\d+\./.test(line);
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^([-*]|\d+\.)\s+(.*)$/);
        if (!m) break;
        items.push(m[2]);
        i += 1;
      }
      blocks.push({ type: "list", ordered, items });
      continue;
    }

    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|```|>|\||[-*]\s|\d+\.\s|<!--)/.test(lines[i])) buf.push(lines[i++]);
    blocks.push({ type: "p", text: buf.join(" ") });
  }
  return blocks;
}

/* ---------------------------------------------------------------- 渲染 */

function renderTable(block, fallbackLabel) {
  const rows = block.rows;
  if (!rows.length) return "";
  const label = block.aria || fallbackLabel;
  const out = [`      <table class="mk-api-table" aria-label="${escapeAttr(label)}">`];
  out.push("        <thead><tr>" + rows[0].map((c) => `<th scope="col">${renderInline(c)}</th>`).join("") + "</tr></thead>");
  out.push("        <tbody>");
  rows.slice(1).forEach((row) => {
    out.push("          <tr>" + row.map((c) => `<td>${renderInline(c)}</td>`).join("") + "</tr>");
  });
  out.push("        </tbody>");
  out.push("      </table>");
  return out.join("\n");
}

function indentBlock(text, pad) {
  return text
    .split("\n")
    .map((line) => (line.trim() === "" ? "" : pad + line))
    .join("\n");
}

function renderDemo(block) {
  const out = [block.id ? `      <div class="mk-demo" id="${escapeAttr(block.id)}">` : `      <div class="mk-demo">`];
  const bar = [`<span>${escapeHtml(block.title)}</span>`];
  if (block.badge) bar.push(`<span class="mk-badge">${escapeHtml(block.badge)}</span>`);
  out.push(`        <div class="mk-demo__bar">${bar.join("")}</div>`);
  for (const stage of block.stages) {
    const mods = (stage.mods || "").split(/\s+/).filter(Boolean).map((m) => (m.startsWith("mk-demo__stage--") ? m : "mk-demo__stage--" + m));
    out.push(`        <div class="mk-demo__stage${mods.length ? " " + mods.join(" ") : ""}">`);
    out.push(indentBlock(stage.html.replace(/\s+$/, ""), "          "));
    out.push("        </div>");
  }
  if (block.code) {
    const langAttr = block.lang ? ` data-lang="${escapeAttr(block.lang)}"` : "";
    out.push(`        <pre class="mk-code mk-demo__code"${langAttr}>${escapeHtml(block.code)}</pre>`);
  }
  out.push("      </div>");
  return out.join("\n");
}

/* 页内锚点：正文里指向本页元素的 #id 统一改写成 #docs/<page>/<id>，
   与站点路由一致；代码围栏内的示例不动。 */
function rewriteAnchors(html, pageId) {
  const parts = html.split(/(<pre[\s\S]*?<\/pre>)/);
  const ids = new Set();
  parts.forEach((chunk, index) => {
    if (index % 2 === 1) return;
    for (const m of chunk.matchAll(/\sid="([^"]+)"/g)) ids.add(m[1]);
  });
  return parts
    .map((chunk, index) => {
      if (index % 2 === 1) return chunk;
      return chunk.replace(/href="#([^"]+)"/g, (whole, id) => {
        if (id.startsWith("docs/") || !ids.has(id)) return whole;
        return `href="#docs/${pageId}/${id}"`;
      });
    })
    .join("");
}

const headingIssues = [];

function renderPage(page) {
  const out = ["", `      <!-- ${page.title} -->`, `      <section class="mk-doc-section" id="${escapeAttr(page.id)}">`];
  let sectionTitle = page.title;
  out.push(`        <h2 class="mk-doc-section__title">${escapeHtml(page.title)}</h2>`);
  let lastHeading = "";
  let leadDone = false;
  let sawBlock = false;

  for (const block of parseBlocks(page.body)) {
    if (block.type === "heading") {
      const text = renderInline(block.text);
      lastHeading = collapse(block.text);
      if (block.level >= 4) headingIssues.push(`${page.id}：「${block.text}」用了 ${"#".repeat(block.level)}，文档只允许三级标题`);
      if (block.level === 1) sectionTitle = collapse(block.text);
      else if (block.level === 2) {
        sawBlock = true;
        out.push(`        <h3 class="mk-doc-sub">${text}</h3>`);
      } else {
        if (!sawBlock) headingIssues.push(`${page.id}：「${block.text}」出现在任何 ## 区块之前，标题跳级`);
        out.push(`        <h4 class="mk-doc-sub2">${text}</h4>`);
      }
      continue;
    }
    if (block.type === "p") {
      out.push(`        <p class="${leadDone ? "mk-doc-section__text mk-doc-page-text" : "mk-doc-section__text"}">${renderInline(block.text)}</p>`);
      leadDone = true;
      continue;
    }
    if (block.type === "table") {
      out.push(renderTable(block, `${sectionTitle} · ${lastHeading || sectionTitle} 属性表`));
      continue;
    }
    if (block.type === "demo") {
      out.push(renderDemo(block));
      leadDone = true;
      continue;
    }
    if (block.type === "fence") {
      if (block.lang === "html-raw") out.push(indentBlock(block.code, "        "));
      else out.push(`        <pre class="mk-code" data-lang="${escapeAttr(block.lang || "html")}">${escapeHtml(block.code)}</pre>`);
      leadDone = true;
      continue;
    }
    if (block.type === "quote") {
      out.push(`        <blockquote class="mk-blockquote">${renderInline(block.text)}</blockquote>`);
      leadDone = true;
      continue;
    }
    if (block.type === "list") {
      const tag = block.ordered ? "ol" : "ul";
      out.push(`        <${tag}>`);
      block.items.forEach((item) => out.push(`          <li>${renderInline(item)}</li>`));
      out.push(`        </${tag}>`);
      leadDone = true;
    }
  }

  out.push("      </section>");
  return { html: rewriteAnchors(out.join("\n"), page.id), title: sectionTitle };
}

function renderNav(pages, indent) {
  const out = [];
  pages.forEach((page, index) => {
    if (page.groupStart) {
      out.push(`${indent}<div class="mk-sidenav__group" data-expanded="${page.groupStart.collapsed ? "false" : "true"}">`);
      out.push(
        `${indent}<button type="button" class="mk-sidenav__head" aria-expanded="${page.groupStart.collapsed ? "false" : "true"}">` +
          `<span class="mk-ico mk-ico--${page.groupStart.icon}" aria-hidden="true"></span>` +
          `<span class="mk-sidenav__head-label">${escapeHtml(page.groupStart.label)}</span>` +
          `<span class="mk-ico mk-ico--caret-down" aria-hidden="true"></span></button>`
      );
      out.push(`${indent}<div class="mk-sidenav__links">`);
    }
    out.push(`${indent}<a href="#docs/${escapeAttr(page.id)}"><span class="mk-sidenav__label">${escapeHtml(page.navLabel)}</span></a>`);
    const next = pages[index + 1];
    if (!next || next.groupStart) out.push(`${indent}</div>`, `${indent}</div>`);
  });
  return out.join("\n");
}

/* ---------------------------------------------------------------- 收集 */

const CATEGORY_GROUP = new Map();
for (const group of GROUPS) {
  CATEGORY_GROUP.set(group.dir, group);
  for (const merged of group.merge || []) CATEGORY_GROUP.set(merged, group);
}

function collect(dir, category) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) { out.push(...collect(full, category || entry.name)); continue; }
    if (!entry.name.endsWith(".md")) continue;
    if (full === join(DOCS, "index.md")) continue;
    const text = readFileSync(full, "utf8");
    const { data, body } = parseFrontmatter(text);
    const categoryDir = category || relative(DOCS, dirname(full)).split(/[\\/]/)[0];
    const group = CATEGORY_GROUP.get(categoryDir);
    if (!group) continue;
    const id = (data.source || "").replace(/^#docs\//, "") || entry.name.replace(/\.md$/, "");
    out.push({ id, file: full, body, title: data.title || id, navLabel: data.title || id, order: Number(data.order || 0), group });
  }
  return out;
}

const pages = collect(DOCS, "");
if (!pages.length) { console.error("docs/ 下没有可构建的页面"); process.exit(1); }

const grouped = new Map();
for (const page of pages) {
  if (!grouped.has(page.group)) grouped.set(page.group, []);
  grouped.get(page.group).push(page);
}
const englishName = (page) => page.title.replace(/^(.*?)\s*[\u4e00-\u9fa5].*$/, "$1").trim().toLowerCase();
for (const [group, list] of grouped) {
  list.sort((a, b) => (group.sort === "alpha" ? englishName(a).localeCompare(englishName(b), "en") : a.order - b.order || a.title.localeCompare(b.title)));
}

const ordered = [];
GROUPS.forEach((group) => {
  (grouped.get(group) || []).forEach((page, index) => ordered.push(index === 0 ? { ...page, groupStart: group } : page));
});

const rendered = ordered.map((page) => ({ ...page, ...renderPage(page) }));
if (headingIssues.length) {
  console.error("标题层级不合规（只允许 # 页面 / ## 区块 / ### 小节）：");
  headingIssues.forEach((issue) => console.error(`  - ${issue}`));
  process.exit(1);
}
const pagesHtml = rendered.map((page) => page.html).join("\n");
const navHtml = renderNav(rendered, "  ");

/* ---------------------------------------------------------------- 注入 */

let html = readFileSync(SITE, "utf8");

function ensureMarkers(source) {
  let out = source;
  if (!out.includes(PAGES_START)) {
    const first = out.indexOf('<section class="mk-doc-section"');
    if (first === -1) { console.error("站点中找不到文档 section"); process.exit(1); }
    let lastEnd = -1;
    let scan = first;
    while (scan !== -1) {
      const end = out.indexOf("</section>", scan) + "</section>".length;
      lastEnd = end;
      scan = out.indexOf('<section class="mk-doc-section"', end);
    }
    out = out.slice(0, first) + PAGES_START + out.slice(first, lastEnd) + PAGES_END + out.slice(lastEnd);
  }
  if (!out.includes(NAV_START)) {
    out = out.replace(/<nav class="mk-sidenav" aria-label="全部文档">([\s\S]*?)<\/nav>/g, (match, inner) => NAV_OPEN + "\n" + NAV_START + inner + NAV_END + "\n</nav>");
  }
  return out;
}

function replaceRegion(source, startMark, endMark, content) {
  const re = new RegExp(escapeRe(startMark) + "[\\s\\S]*?" + escapeRe(endMark), "g");
  return source.replace(re, startMark + "\n" + content + "\n" + endMark);
}

const before = ensureMarkers(html);
const afterPages = replaceRegion(before, PAGES_START, PAGES_END, pagesHtml);
const afterNav = replaceRegion(afterPages, NAV_START, NAV_END, navHtml);
/* 版本号只在 package.json 改一处：模板与文档里写 {{version}}，构建时统一替换 */
const versioned = afterNav.replace(/\{\{version\}\}/g, VERSION);

/* 结构自检：页面区必须留在文档视图内，侧栏 div 必须配平，否则栅格与隔离会失效 */
function assertStructure(source, expectedPages) {
  const problems = [];
  const viewStart = source.indexOf('<div id="view-docs"');
  const pagesStart = source.indexOf(PAGES_START);
  const pagesEnd = source.indexOf(PAGES_END);
  if (viewStart === -1) problems.push("找不到 #view-docs");
  if (pagesStart === -1 || pagesEnd === -1) problems.push("找不到页面区标记");
  if (viewStart !== -1 && pagesStart !== -1 && pagesStart < viewStart) problems.push("页面区位于文档视图之前");

  if (viewStart !== -1) {
    const tagRe = /<(\/?)(div|aside|nav|section|main)\b[^>]*>/g;
    tagRe.lastIndex = viewStart;
    let depth = 0;
    let viewEnd = -1;
    let m;
    while ((m = tagRe.exec(source))) {
      if (m[1] !== "/") depth += 1;
      else {
        depth -= 1;
        if (depth === 0) { viewEnd = m.index; break; }
      }
    }
    if (viewEnd === -1) problems.push("#view-docs 未闭合");
    else if (pagesEnd > viewEnd) problems.push("页面区超出 #view-docs，正文会脱离栅格");
  }

  const sectionCount = (source.match(/<section class="mk-doc-section"/g) || []).length;
  if (sectionCount !== expectedPages) problems.push(`页面区 section 数 ${sectionCount} ≠ 期望 ${expectedPages}`);

  const navRegions = source.split('<nav class="mk-sidenav"').slice(1);
  navRegions.forEach((region, index) => {
    const body = region.slice(0, region.indexOf("</nav>"));
    const open = (body.match(/<div\b/g) || []).length;
    const close = (body.match(/<\/div>/g) || []).length;
    if (open !== close) problems.push(`第 ${index + 1} 份侧栏 div 不配平（开 ${open} / 闭 ${close}）`);
  });

  if (problems.length) {
    console.error("结构自检未通过：");
    problems.forEach((p) => console.error(" - " + p));
    process.exit(1);
  }
}

assertStructure(versioned, rendered.length);

console.log(
  "页面：" +
    rendered.length +
    "　分组：" +
    GROUPS.map((g) => `${g.label} ${(grouped.get(g) || []).length}`).join("　")
);

if (CHECK) {
  const changed = versioned !== html;
  console.log(changed ? "site/index.html 与 docs/ 不一致" : "site/index.html 与 docs/ 一致");
  process.exit(changed ? 1 : 0);
}

writeFileSync(SITE, versioned, "utf8");
console.log("已写入 site/index.html");
