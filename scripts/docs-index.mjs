#!/usr/bin/env node
/**
 * 仓库索引导出：从 docs/ 的 frontmatter 与首段生成 docs/index.md 的分组表格。
 *
 * 约定
 *   - 只改标记之间的内容：<!-- mk:index:<分组>:start --> 与对应的 :end。
 *   - 行序与站点侧栏一致：guide / styles / reference 按 order，components 与 layout 按英文名首词。
 *   - 说明列取页面 H1 之后的第一段，去掉行内 Markdown 标记。
 *
 * 用法
 *   node scripts/docs-index.mjs           写入 docs/index.md
 *   node scripts/docs-index.mjs --check   只校验，不写盘（有差异时退出码 1）
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { ROOT } from "./lib/project.mjs";

const DOCS = path.join(ROOT, "docs");
const INDEX = path.join(DOCS, "index.md");
const CHECK = process.argv.includes("--check");

const SECTIONS = [
  { key: "guide", dir: "guide", sort: "order" },
  { key: "styles", dir: "styles", sort: "order" },
  { key: "layout", dir: "layout", sort: "alpha" },
  { key: "components", dir: "components", sort: "alpha" },
  { key: "reference", dir: "reference", sort: "order" }
];

function frontmatter(source) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
  if (!match) return {};
  const data = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const item = /^(\w+):\s*(.*)$/.exec(line);
    if (item) data[item[1]] = item[2].replace(/^["']|["']$/g, "");
  });
  return data;
}

/* 说明列：H1 之后的第一段，行内标记降级为纯文本 */
function summary(source) {
  const body = source.replace(/^---[\s\S]*?---\r?\n/, "");
  const lines = body.split(/\r?\n/);
  let seenHeading = false;
  for (const line of lines) {
    const text = line.trim();
    if (!seenHeading) {
      if (text.startsWith("# ")) seenHeading = true;
      continue;
    }
    if (!text || text.startsWith("#") || text.startsWith("<!--") || text.startsWith("|") || text.startsWith("```")) continue;
    const plain = text
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1");
    /* 索引只取首句，避免表格被整段说明撑长 */
    const stop = plain.indexOf("。");
    return stop > 0 ? plain.slice(0, stop + 1) : plain;
  }
  return "";
}

const englishName = (title) => title.replace(/^(.*?)\s*[\u4e00-\u9fa5].*$/, "$1").trim().toLowerCase();

const pages = new Map();
for (const section of SECTIONS) {
  const dir = path.join(DOCS, section.dir);
  const list = readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => {
      const source = readFileSync(path.join(dir, name), "utf8");
      const meta = frontmatter(source);
      return {
        file: `${section.dir}/${name}`,
        title: meta.title || name.replace(/\.md$/, ""),
        order: Number(meta.order) || 0,
        summary: summary(source)
      };
    });
  list.sort((a, b) =>
    section.sort === "alpha"
      ? englishName(a.title).localeCompare(englishName(b.title), "en")
      : a.order - b.order || a.title.localeCompare(b.title)
  );
  pages.set(section.key, list);
}

function table(list) {
  const rows = list.map((page) => `| [${page.title}](${page.file}) | ${page.summary} |`);
  return ["| 页面 | 说明 |", "| --- | --- |", ...rows].join("\n");
}

let index = readFileSync(INDEX, "utf8");
let changed = false;

for (const section of SECTIONS) {
  const start = `<!-- mk:index:${section.key}:start -->`;
  const end = `<!-- mk:index:${section.key}:end -->`;
  const from = index.indexOf(start);
  const to = index.indexOf(end);
  if (from === -1 || to === -1 || to < from) {
    console.error(`docs/index.md 缺少分组标记：${section.key}（${start} / ${end}）`);
    process.exit(1);
  }
  const next = `${start}\n${table(pages.get(section.key))}\n${end}`;
  const current = index.slice(from, to + end.length);
  if (current !== next) {
    index = index.slice(0, from) + next + index.slice(to + end.length);
    changed = true;
  }
}

const total = [...pages.values()].reduce((sum, list) => sum + list.length, 0);

if (CHECK) {
  console.log(changed ? "docs/index.md 的索引表与 docs/ 不一致" : `索引表与 docs/ 一致：${total} 页`);
  process.exit(changed ? 1 : 0);
}

if (changed) writeFileSync(INDEX, index, "utf8");
console.log(`${changed ? "已更新" : "无需改动"}：${total} 页（${SECTIONS.map((s) => `${s.key} ${pages.get(s.key).length}`).join("，")}）`);
