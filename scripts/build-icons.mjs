#!/usr/bin/env node
/**
 * 图标字体构建：从 Pixelarticons（MIT）SVG 源生成 src/fonts/Mkuai-Icons.woff2。
 *
 * 流程：
 *   - 解析 M/H/V/Z（含相对 m/h/v/z）矩形子路径，按点在多边形内判定栅格化为 24×24 实心格掩码；
 *   - 收集实心/空心交界有向边，链式闭合为外环与孔洞环，去除共线点；
 *   - 24 网格映射到 960 UPM，外环 CW、孔洞 CCW，写入既有私有码位的字形。
 *
 * 用法：node scripts/build-icons.mjs [源字体路径] [输出字体路径]
 * SVG 源位于 assets/icons/，许可文本见 src/fonts/LICENSE-pixelarticons.txt。
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Font } from "fonteditor-core";
import * as wawoff2 from "wawoff2";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SVG_DIR = path.join(ROOT, "assets", "icons");
const FONT_PATH = path.resolve(ROOT, process.argv[2] ?? "src/fonts/Mkuai-Icons.woff2");
const OUT_PATH = path.resolve(ROOT, process.argv[3] ?? process.argv[2] ?? "src/fonts/Mkuai-Icons.woff2");

const GRID = 24;
const UPM = 960;
const S = UPM / GRID;
const ADVANCE = 960;

/* SVG 文件名 → 既有私有码位（CSS 类名与码位保持不变） */
const MAP = {
  "chevron-down": 0xe5cf,
  "chevron-up": 0xe5ce,
  "chevron-right": 0xe5cc,
  "chevron-left": 0xe5cb,
  close: 0xe5cd,
  check: 0xe668,
  plus: 0xe145,
  minus: 0xe15b,
  menu: 0xe5d2,
  search: 0xef7a,
  copy: 0xe14d,
  star: 0xf09a,
  play: 0xe037,
  "more-horizontal": 0xe5d3,
  /* 扩充批次：统一从 E700 起顺序分配 */
  home: 0xe700,
  gear: 0xe701,
  download: 0xe702,
  upload: 0xe703,
  "external-link": 0xe704,
  pencil: 0xe705,
  delete: 0xe706,
  "square-alert": 0xe707,
  "circle-info": 0xe708,
  "arrow-up": 0xe709,
  "arrow-down": 0xe70a,
  "arrow-left": 0xe70b,
  "arrow-right": 0xe70c,
  refresh: 0xe70d
};

/* ---------- 路径解析 ---------- */
function tokenize(d) {
  return d.match(/[MLHVZmlhvz]|-?\d+(?:\.\d+)?/g) || [];
}

function parseSubpaths(d) {
  const toks = tokenize(d);
  const subs = [];
  let i = 0;
  let cmd = null;
  let x = 0;
  let y = 0;
  let sx = 0;
  let sy = 0;
  let cur = [];
  const num = () => Number(toks[i++]);

  while (i < toks.length) {
    if (/[MLHVZmlhvz]/.test(toks[i])) cmd = toks[i++];
    if (cmd === "M" || cmd === "m") {
      if (cur.length) subs.push(cur);
      let nx = num();
      let ny = num();
      if (cmd === "m") {
        nx += sx;
        ny += sy;
      }
      sx = nx;
      sy = ny;
      x = nx;
      y = ny;
      cur = [[x, y]];
      cmd = cmd === "M" ? "L" : "l";
    } else if (cmd === "L" || cmd === "l") {
      let nx = num();
      let ny = num();
      if (cmd === "l") {
        nx += x;
        ny += y;
      }
      x = nx;
      y = ny;
      cur.push([x, y]);
    } else if (cmd === "H" || cmd === "h") {
      const nx = num();
      x = cmd === "H" ? nx : x + nx;
      cur.push([x, y]);
    } else if (cmd === "V" || cmd === "v") {
      const ny = num();
      y = cmd === "V" ? ny : y + ny;
      cur.push([x, y]);
    } else if (cmd === "Z" || cmd === "z") {
      subs.push(cur);
      cur = [];
      x = sx;
      y = sy;
    } else {
      i += 1;
    }
  }
  if (cur.length) subs.push(cur);
  return subs;
}

/* ---------- 栅格化与轮廓追踪 ---------- */
function inside(pt, poly) {
  const [px, py] = pt;
  const n = poly.length;
  let ins = false;
  let j = n - 1;
  for (let i = 0; i < n; i += 1) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) ins = !ins;
    j = i;
  }
  return ins;
}

function raster(subs) {
  const cells = new Set();
  for (const sub of subs) {
    if (sub.length < 3) continue;
    for (let y = 0; y < GRID; y += 1) {
      for (let x = 0; x < GRID; x += 1) {
        if (inside([x + 0.5, y + 0.5], sub)) cells.add(`${x},${y}`);
      }
    }
  }
  return cells;
}

function boundaryEdges(cells) {
  const edges = [];
  for (const key of cells) {
    const [x, y] = key.split(",").map(Number);
    if (!cells.has(`${x},${y - 1}`)) edges.push([[x, y], [x + 1, y]]);
    if (!cells.has(`${x},${y + 1}`)) edges.push([[x + 1, y + 1], [x, y + 1]]);
    if (!cells.has(`${x - 1},${y}`)) edges.push([[x, y + 1], [x, y]]);
    if (!cells.has(`${x + 1},${y}`)) edges.push([[x + 1, y], [x + 1, y + 1]]);
  }
  return edges;
}

const key = (p) => `${p[0]},${p[1]}`;

function chainLoops(edges) {
  const out = new Map();
  for (const [a, b] of edges) {
    const k = key(a);
    if (!out.has(k)) out.set(k, []);
    out.get(k).push(b);
  }
  const loops = [];
  const used = new Set();
  for (const [a, b] of edges) {
    const ek = `${key(a)}>${key(b)}`;
    if (used.has(ek)) continue;
    const loop = [a, b];
    used.add(ek);
    let cur = b;
    while (key(cur) !== key(a)) {
      const nexts = (out.get(key(cur)) || []).filter((n) => !used.has(`${key(cur)}>${key(n)}`));
      if (!nexts.length) break;
      const nxt = nexts[0];
      used.add(`${key(cur)}>${key(nxt)}`);
      loop.push(nxt);
      cur = nxt;
    }
    if (loop.length > 2) loops.push(loop.slice(0, -1));
  }
  return loops;
}

function simplifyLoop(loop) {
  const n = loop.length;
  if (n <= 2) return loop;
  const outPts = [];
  for (let i = 0; i < n; i += 1) {
    const prev = loop[(i - 1 + n) % n];
    const p = loop[i];
    const nxt = loop[(i + 1) % n];
    const v1 = [p[0] - prev[0], p[1] - prev[1]];
    const v2 = [nxt[0] - p[0], nxt[1] - p[1]];
    if (v1[0] * v2[1] - v1[1] * v2[0] !== 0) outPts.push(p);
  }
  return outPts;
}

const bbox = (lp) => [
  Math.min(...lp.map((p) => p[0])),
  Math.min(...lp.map((p) => p[1])),
  Math.max(...lp.map((p) => p[0])),
  Math.max(...lp.map((p) => p[1]))
];

function area(lp) {
  let a = 0;
  for (let i = 0; i < lp.length; i += 1) {
    const [x1, y1] = lp[i];
    const [x2, y2] = lp[(i + 1) % lp.length];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a);
}

function loopContains(a, b) {
  const [ax0, ay0, ax1, ay1] = bbox(a);
  const [bx0, by0, bx1, by1] = bbox(b);
  return bx0 >= ax0 && bx1 <= ax1 && by0 >= ay0 && by1 <= ay1 && area(a) > area(b);
}

function classifyLoops(loops, cells) {
  const hasSolid = (lp) => {
    for (let y = 0; y < GRID; y += 1) {
      for (let x = 0; x < GRID; x += 1) {
        if (inside([x + 0.5, y + 0.5], lp) && cells.has(`${x},${y}`)) return true;
      }
    }
    return false;
  };
  const result = [];
  loops.forEach((lp, i) => {
    if (hasSolid(lp)) {
      result.push([lp, false]);
      return;
    }
    const enclosed = loops.some((other, j) => j !== i && loopContains(other, lp));
    result.push([lp, enclosed]);
  });
  return result;
}

/* 网格角点 → UPM 坐标并翻转 Y；外环 CW（负面积），孔洞 CCW（正面积） */
function contourToUpm(loop, hole) {
  const pts = loop.map(([x, y]) => [Math.round(x * S), Math.round((GRID - y) * S)]);
  let a = 0;
  for (let i = 0; i < pts.length; i += 1) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    a += x1 * y2 - x2 * y1;
  }
  if (hole) {
    if (a < 0) pts.reverse();
  } else if (a > 0) {
    pts.reverse();
  }
  return pts;
}

/* ---------- 构建 ---------- */
async function main() {
  if (!existsSync(FONT_PATH)) {
    console.error(`缺少字体文件：${FONT_PATH}`);
    process.exitCode = 1;
    return;
  }
  const font = Font.create(Buffer.from(await wawoff2.decompress(readFileSync(FONT_PATH))), {
    type: "ttf",
    hinting: false
  });
  const data = font.get();
  const glyf = data.glyf;
  const cmap = data.cmap || (data.cmap = {});

  for (const [svgName, cp] of Object.entries(MAP)) {
    const svgPath = path.join(SVG_DIR, `${svgName}.svg`);
    if (!existsSync(svgPath)) {
      console.error(`缺少图标源：${svgPath}`);
      process.exitCode = 1;
      return;
    }
    const d = /d="([^"]+)"/.exec(readFileSync(svgPath, "utf8"));
    if (!d) {
      console.error(`图标缺少路径定义：${svgName}`);
      process.exitCode = 1;
      return;
    }
    const cells = raster(parseSubpaths(d[1]));
    let loops = chainLoops(boundaryEdges(cells));
    loops = loops.map(simplifyLoop).filter((lp) => lp.length >= 3);
    if (!loops.length) {
      console.error(`轮廓追踪失败：${svgName}`);
      process.exitCode = 1;
      return;
    }
    const classified = classifyLoops(loops, cells);

    let index = cmap[cp];
    if (index === undefined) {
      /* 新私有码位：追加字形并登记 cmap */
      index = Object.keys(glyf).reduce((max, k) => Math.max(max, Number(k)), -1) + 1;
      glyf[index] = { contours: [], advanceWidth: ADVANCE, leftSideBearing: 0 };
      cmap[cp] = index;
    }
    const glyph = glyf[index];

    const contours = [];
    let total = 0;
    let holes = 0;
    for (const [loop, hole] of classified) {
      const pts = contourToUpm(loop, hole);
      if (hole) holes += 1;
      total += pts.length;
      contours.push(pts.map(([x, y]) => ({ x, y, onCurve: true })));
    }

    const allPts = contours.flat();
    glyph.contours = contours;
    glyph.xMin = Math.min(...allPts.map((p) => p.x));
    glyph.yMin = Math.min(...allPts.map((p) => p.y));
    glyph.xMax = Math.max(...allPts.map((p) => p.x));
    glyph.yMax = Math.max(...allPts.map((p) => p.y));
    glyph.advanceWidth = ADVANCE;
    glyph.leftSideBearing = glyph.xMin;

    console.log(
      `${svgName.padEnd(16)} U+${cp.toString(16).toUpperCase().padStart(4, "0")} ` +
        `contours=${contours.length} holes=${holes} pts=${total} ` +
        `bbox=(${glyph.xMin},${glyph.yMin},${glyph.xMax},${glyph.yMax})`
    );
  }

  const ttf = font.write({ type: "ttf", hinting: false, toBuffer: true });
  const woff2 = await wawoff2.compress(Buffer.from(ttf));
  writeFileSync(OUT_PATH, Buffer.from(woff2));
  console.log(`saved: ${path.relative(ROOT, OUT_PATH)} (${(woff2.length / 1024).toFixed(1)} KB)`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
