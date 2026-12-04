#!/usr/bin/env node
/**
 * 令牌同构核验：浅色与深色令牌集合一致。
 *
 * 深色主题未覆盖的令牌只允许固定色 --mk-palette-*（不随主题切换的调色板）。
 *
 * 用法：node scripts/check-tokens.mjs [样式表路径]
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = path.resolve(ROOT, process.argv[2] ?? "src/styles/mkui.css");
const lines = readFileSync(target, "utf8").split(/\r?\n/);

function block(selector) {
  const start = lines.findIndex((line) => line.startsWith(selector));
  if (start < 0) {
    console.error(`未找到 ${selector}`);
    process.exit(1);
  }
  let depth = 0;
  for (let i = start; i < lines.length; i += 1) {
    depth += (lines[i].match(/{/g) || []).length - (lines[i].match(/}/g) || []).length;
    if (i > start && depth === 0) return [start, i];
  }
  console.error(`未闭合 ${selector}`);
  process.exit(1);
}

function collect(range) {
  const out = new Map();
  for (let i = range[0]; i < range[1]; i += 1) {
    const m = /^\s*(--mk-[\w-]+)\s*:\s*([^;]+);/.exec(lines[i]);
    if (m) out.set(m[1], m[2].trim());
  }
  return out;
}

const root = collect(block(":root {"));
const dark = collect(block(".mk-theme-dark {"));

const missing = [...root.keys()].filter((name) => !dark.has(name)).sort();
const fixed = missing.filter((name) => name.startsWith("--mk-palette-"));
const other = missing.filter((name) => !name.startsWith("--mk-palette-"));

console.log(`浅色令牌 ${root.size} / 深色令牌 ${dark.size}`);
console.log(`深色未覆盖：固定色 ${fixed.length}，其他 ${other.length}`);
for (const name of other) console.log(`  ${name} = ${root.get(name)}`);
for (const name of fixed) console.log(`  ${name} = ${root.get(name)}（固定色，允许）`);
