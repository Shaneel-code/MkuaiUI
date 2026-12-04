#!/usr/bin/env node
/**
 * 字体覆盖核验：页面用字是否被字体子集完整覆盖。
 *
 * 读取字体目录下全部 woff2 的 cmap 并集，与页面可见文本（剥离脚本、样式、标签后）比对。
 * cmap 按 sfnt 目录表直接解析（format 4 与 format 12），不区分 glyf / CFF 轮廓。
 *
 * 用法：node scripts/check-fonts.mjs [字体目录] [页面...]
 * 输出：chars=<页面字符数> missing=<缺字数> sample=<缺字示例>
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as wawoff2 from "wawoff2";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };
function unescape(text) {
  return text.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (m, body) => {
    if (body.startsWith("#x") || body.startsWith("#X")) return String.fromCodePoint(parseInt(body.slice(2), 16));
    if (body.startsWith("#")) return String.fromCodePoint(parseInt(body.slice(1), 10));
    return ENTITIES[body] ?? m;
  });
}

function pageChars(paths) {
  const chars = new Set();
  for (const page of paths) {
    let text = readFileSync(page, "utf8");
    text = text.replace(/<script[\s\S]*?<\/script>/g, " ");
    text = text.replace(/<style[\s\S]*?<\/style>/g, " ");
    text = text.replace(/<[^>]+>/g, " ");
    text = unescape(text);
    for (const ch of text) if (!/\s/u.test(ch)) chars.add(ch);
  }
  return chars;
}

/* ---------- sfnt cmap 解析 ---------- */
const u16 = (b, o) => b.readUInt16BE(o);
const u32 = (b, o) => b.readUInt32BE(o);

function tableOffset(sfnt, tag) {
  const numTables = u16(sfnt, 4);
  for (let i = 0; i < numTables; i += 1) {
    const rec = 12 + i * 16;
    if (sfnt.toString("latin1", rec, rec + 4) === tag) return u32(sfnt, rec + 8);
  }
  return -1;
}

function parseFormat4(sfnt, base) {
  const codes = [];
  const segCountX2 = u16(sfnt, base + 6);
  const segCount = segCountX2 / 2;
  const endBase = base + 14;
  const startBase = endBase + segCountX2 + 2;
  for (let i = 0; i < segCount; i += 1) {
    const end = u16(sfnt, endBase + i * 2);
    const start = u16(sfnt, startBase + i * 2);
    if (start === 0xffff) continue;
    for (let c = start; c <= end && c !== 0xffff; c += 1) codes.push(c);
  }
  return codes;
}

function parseFormat12(sfnt, base) {
  const codes = [];
  const groups = u32(sfnt, base + 12);
  for (let i = 0; i < groups; i += 1) {
    const g = base + 16 + i * 12;
    const start = u32(sfnt, g);
    const end = u32(sfnt, g + 4);
    for (let c = start; c <= end; c += 1) codes.push(c);
  }
  return codes;
}

function cmapOf(sfnt) {
  const codes = new Set();
  const cmapBase = tableOffset(sfnt, "cmap");
  if (cmapBase < 0) return codes;
  const numTables = u16(sfnt, cmapBase + 2);
  for (let i = 0; i < numTables; i += 1) {
    const rec = cmapBase + 4 + i * 8;
    const sub = cmapBase + u32(sfnt, rec + 4);
    const format = u16(sfnt, sub);
    const list = format === 4 ? parseFormat4(sfnt, sub) : format === 12 ? parseFormat12(sfnt, sub) : [];
    for (const c of list) codes.add(c);
  }
  return codes;
}

async function cmapUnion(dir) {
  const covered = new Set();
  for (const name of readdirSync(dir).sort()) {
    if (!name.endsWith(".woff2")) continue;
    const ttf = Buffer.from(await wawoff2.decompress(readFileSync(path.join(dir, name))));
    for (const c of cmapOf(ttf)) covered.add(c);
  }
  return covered;
}

const args = process.argv.slice(2);
const fontDir = path.resolve(ROOT, args[0] ?? "dist/fonts");
const pages = (args.slice(1).length ? args.slice(1) : ["site/index.html", "site/404.html"]).map((p) =>
  path.resolve(ROOT, p)
);
for (const page of pages) {
  if (!existsSync(page)) {
    console.error(`缺失页面：${page}`);
    process.exit(1);
  }
}

const chars = pageChars(pages);
const covered = await cmapUnion(fontDir);
const missing = [...chars].filter((ch) => !covered.has(ch.codePointAt(0)));
missing.sort((a, b) => a.codePointAt(0) - b.codePointAt(0));
const sample = missing.slice(0, 12).join("").replace(/\s/g, "");

console.log(`chars=${chars.size} missing=${missing.length} sample=${sample || "-"}`);
if (missing.length) {
  console.log(
    "missing-codes=" +
      missing
        .slice(0, 40)
        .map((ch) => "U+" + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, "0"))
        .join(",")
  );
}
