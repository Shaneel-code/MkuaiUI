/* 工程公共常量：根目录、版本号、体积预算。
   构建、验证与文档生成共用同一来源，避免版本串与预算常量多处硬编码。 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const PKG = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8"));
export const VERSION = PKG.version;

/* 体积上限，单位字节；构建报告与验证报告的判定口径以此为准 */
export const BUDGET = {
  css: 170 * 1024,
  js: 200 * 1024,
  fonts: 1330 * 1024
};

/* 像素字体子集分段：样式表 @font-face 的 unicode-range 与子集切分共用同一来源 */
export const FONT_SEGMENTS = [
  {
    suffix: 1,
    range:
      "U+0000-02FF,U+0370-03FF,U+2000-206F,U+20A0-20CF,U+2100-21FF," +
      "U+2200-22FF,U+2460-24FF,U+2500-26FF,U+2E80-2FFF,U+3000-303F"
  },
  { suffix: 2, range: "U+3400-4DBF,U+4E00-5FFF" },
  { suffix: 3, range: "U+6000-7FFF" },
  { suffix: 4, range: "U+8000-9FFF,U+F900-FAFF,U+FE10-FE1F,U+FF00-FFEF" }
];

export const kb = (bytes) => (bytes / 1024).toFixed(1);
