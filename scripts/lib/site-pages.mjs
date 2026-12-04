/* 站点文档解析：把 site/index.html 切分为文档页，并读出侧栏分组。
   docs-audit.mjs 与 docs-build.mjs 共用这一份解析，生成器不再依赖 archive 中间文件。 */

const SECTION_RE = /<section class="mk-doc-section" id="([^"]+)">([\s\S]*?)<\/section>/g;
const HEADING_RE = /<h([234])\b([^>]*)>([\s\S]*?)<\/h\1>/g;

export const stripTags = (s) =>
  s
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const decode = (s) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

export function parseSite(html) {
  const sections = [];
  for (const m of html.matchAll(SECTION_RE)) {
    sections.push({ id: m[1], html: m[2], start: m.index });
  }
  if (!sections.length) throw new Error("site/index.html 未找到 mk-doc-section");

  const navStart = html.indexOf('<nav class="mk-sidenav"');
  if (navStart === -1) throw new Error("site/index.html 未找到 mk-sidenav 侧栏");
  const navEnd = html.indexOf("</nav>", navStart);
  if (navEnd === -1) throw new Error("mk-sidenav 侧栏未闭合");
  const navBlock = html.slice(navStart, navEnd);

  const navGroups = [];
  const groupRe = /<button[^>]*class="mk-sidenav__head"[\s\S]*?<span class="mk-sidenav__head-label">([^<]+)<\/span>[\s\S]*?<div class="mk-sidenav__links">([\s\S]*?)<\/div>/g;
  for (const m of navBlock.matchAll(groupRe)) {
    const links = [...m[2].matchAll(/href="#docs\/([^"]+)"><span class="mk-sidenav__label">([^<]+)<\/span>/g)].map(
      (x) => ({ id: x[1], label: x[2] })
    );
    navGroups.push({ group: m[1], links });
  }
  if (!navGroups.length) throw new Error("mk-sidenav 未解析出任何分组");

  const navLinks = navGroups.flatMap((g) => g.links.map((l) => ({ ...l, group: g.group })));
  const navIds = new Set(navLinks.map((l) => l.id));

  /* 以侧栏为权威页面清单：每个导航锚点对应一个文档页，切到下一个导航锚点为止 */
  const pages = [];
  const anchorExtra = [];
  const found = new Set();
  for (const sec of sections) {
    const heads = [];
    for (const m of sec.html.matchAll(HEADING_RE)) {
      const idMatch = /\bid="([^"]+)"/.exec(m[2]);
      heads.push({
        level: Number(m[1]),
        id: idMatch ? idMatch[1] : null,
        text: stripTags(m[3]),
        index: m.index,
        end: m.index + m[0].length
      });
    }

    const cuts = [];
    if (navIds.has(sec.id)) {
      const h2 = heads.find((h) => h.level === 2);
      cuts.push({ id: sec.id, index: 0, title: h2 ? h2.text : sec.id });
      found.add(sec.id);
    }
    for (const h of heads) {
      if (h.id && navIds.has(h.id)) {
        cuts.push({ id: h.id, index: h.index, title: h.text });
        found.add(h.id);
      } else if (h.id && h.level <= 3) {
        anchorExtra.push({ id: h.id, section: sec.id, title: h.text });
      }
    }
    cuts.sort((a, b) => a.index - b.index);

    for (let i = 0; i < cuts.length; i++) {
      const cut = cuts[i];
      const stop = i + 1 < cuts.length ? cuts[i + 1].index : sec.html.length;
      pages.push({
        id: cut.id,
        section: sec.id,
        title: cut.title,
        html: sec.html.slice(cut.index, stop),
        heads: heads.filter((h) => h.index >= cut.index && h.index < stop)
      });
    }
  }

  return { sections, navGroups, navLinks, navIds, pages, anchorExtra, found, navBlock };
}
