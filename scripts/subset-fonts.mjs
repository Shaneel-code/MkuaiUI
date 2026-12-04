#!/usr/bin/env node
/**
 * 字体子集：按 unicode-range 将两款像素字族各切为 4 段 woff2。
 *
 * 子集由 harfbuzz 的 wasm 构建（hb-subset）完成，输出 woff2 直接落盘，
 * 与样式表中的 @font-face unicode-range 一一对应，按需加载并分段缓存。
 *
 * 用法：node scripts/subset-fonts.mjs [源目录] [输出目录]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import subsetFont from "subset-font";
import { ROOT, FONT_SEGMENTS } from "./lib/project.mjs";

const FAMILIES = [
  ["FusionPixel-12px-Proportional-SC.woff2", "FusionPixel-12px-Proportional-SC"],
  ["FusionPixel-12px-Monospaced-SC.woff2", "FusionPixel-12px-Monospaced-SC"]
];

/* unicode-range 字面量 → 字符集合（跳过代理区） */
function rangeToText(range) {
  const chars = [];
  for (const token of range.split(",")) {
    const m = /U\+([0-9A-Fa-f]{1,6})(?:-([0-9A-Fa-f]{1,6}))?/.exec(token.trim());
    if (!m) continue;
    const from = parseInt(m[1], 16);
    const to = m[2] ? parseInt(m[2], 16) : from;
    for (let code = from; code <= to; code += 1) {
      if (code >= 0xd800 && code <= 0xdfff) continue;
      chars.push(String.fromCodePoint(code));
    }
  }
  return chars.join("");
}

async function main() {
  const srcDir = path.resolve(ROOT, process.argv[2] ?? "src/fonts");
  const outDir = path.resolve(ROOT, process.argv[3] ?? "dist/fonts");
  mkdirSync(outDir, { recursive: true });

  for (const [filename, base] of FAMILIES) {
    const src = path.join(srcDir, filename);
    if (!existsSync(src)) {
      console.error(`缺少字体源文件：${src}`);
      process.exitCode = 1;
      return;
    }
    const buffer = readFileSync(src);
    for (const segment of FONT_SEGMENTS) {
      const subset = await subsetFont(buffer, rangeToText(segment.range), { targetFormat: "woff2" });
      const target = path.join(outDir, `${base}-${segment.suffix}.woff2`);
      writeFileSync(target, subset);
      console.log(`subset ${filename} -> ${path.basename(target)} ${(subset.length / 1024).toFixed(1)} KB`);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
