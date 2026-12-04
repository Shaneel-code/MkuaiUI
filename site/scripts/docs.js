/*!
 * MkuaiUI 文档站运行时
 * 版本 1.0.0 · 原生 JavaScript · 零依赖
 * 文档分页、侧栏滚动监听、示例源码折叠与视图切换；
 * 组件库（mkui.js）不再包含站点分支，消费方无需加载本文件。
 */
(function (global) {
  "use strict";

  /* ------------------------------------------------------------------ 本地工具 */
  function qs(selector, root) {
    try {
      return (root || document).querySelector(selector);
    } catch (error) {
      return null;
    }
  }

  function qsa(selector, root) {
    try {
      return Array.prototype.slice.call((root || document).querySelectorAll(selector));
    } catch (error) {
      return [];
    }
  }

  function closest(el, selector) {
    try {
      return el && el.closest ? el.closest(selector) : null;
    } catch (error) {
      return null;
    }
  }

  var states = new WeakMap();

  function stateOf(el) {
    var state = states.get(el);
    if (!state) {
      state = {};
      states.set(el, state);
    }
    return state;
  }

  function once(el, key) {
    var state = stateOf(el);
    if (state.once && state.once[key]) return false;
    if (!state.once) state.once = {};
    state.once[key] = true;
    return true;
  }

  function on(target, type, fn, options) {
    if (!target) return function () {};
    target.addEventListener(type, fn, options || false);
    return function () {
      target.removeEventListener(type, fn, options || false);
    };
  }

  function emit(el, name, detail) {
    if (!el) return;
    el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail }));
  }

  function initScrollSpy(root) {
    var scope = qs("#view-docs", root) || root;
    if (!once(document, "scrollspy")) return;
    var links = qsa('.mk-toc a[href^="#"], .mk-sidenav a[href^="#"]', scope).filter(function (link) {
      /* 演示舞台里的目录只展示样式，不参与页面滚动高亮 */
      return !link.closest(".mk-demo__stage");
    });
    if (!links.length) return;
    var map = {};
    var targets = [];
    links.forEach(function (link) {
      var id = link.getAttribute("href").slice(1).replace(/^docs\//, "");
      var section = document.getElementById(id);
      if (!section) return;
      (map[id] || (map[id] = [])).push(link);
      if (targets.indexOf(section) === -1) targets.push(section);
    });
    if (!targets.length) return;

    var headerH = 72;
    var raw = getComputedStyle(document.documentElement).getPropertyValue("--mk-header-h");
    if (raw) {
      var parsed = parseInt(raw, 10);
      if (parsed) headerH = parsed;
    }

    var current = null;

    function mark(section) {
      if (!section) return;
      if (section.closest) section = section.closest(".mk-doc-section") || section;
      if (section === current) return;
      current = section;
      links.forEach(function (link) {
        link.classList.remove("is-active");
      });
      (map[section.getAttribute("data-mk-page-id") || section.id] || []).forEach(function (link) {
        link.classList.add("is-active");
      });
    }

    function pick() {
      var docsView = document.getElementById("view-docs");
      if (docsView && docsView.hidden) return;
      var line = headerH + 48;
      var best = null;
      var bestTop = -Infinity;
      targets.forEach(function (target) {
        if (target.closest("[hidden]")) return;
        var top = target.getBoundingClientRect().top;
        if (top <= line && top > bestTop) {
          bestTop = top;
          best = target;
        }
      });
      if (!best) {
        targets.some(function (target) {
          if (target.closest("[hidden]")) return false;
          best = target;
          return true;
        });
      }
      if (best) mark(best);
    }

    on(document, "mk:docpage", function () {
      current = null;
      pick();
    });

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        pick();
      });
    }

    on(window, "scroll", onScroll, { passive: true });
    on(window, "resize", onScroll);
    pick();
  }


  /* ------------------------------------------------------------------ 文档分页 */
  function headingBefore(node) {
    var prev = node.previousElementSibling;
    while (prev && !prev.classList.contains("mk-doc-sub")) prev = prev.previousElementSibling;
    return prev;
  }

  var docPager = null;

  /* 文档页与视图切换的入场：旧内容先卸载，新内容淡入并轻微上移，
     避免整块内容硬切造成闪烁。快速连续切换时取消上一段动画。 */
  function revealPage(el, enabled) {
    if (!el || !el.animate || enabled === false) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (stateOf(el).revealAnim) stateOf(el).revealAnim.cancel();
    stateOf(el).revealAnim = el.animate(
      [
        { opacity: 0, transform: "translateY(6px)" },
        { opacity: 1, transform: "translateY(0)" }
      ],
      { duration: 180, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }

  /* 整个视图容器只淡入、不做位移：容器内含固定定位的导航与滚动条 */
  function revealView(el) {
    if (!el || !el.animate) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (stateOf(el).viewAnim) stateOf(el).viewAnim.cancel();
    stateOf(el).viewAnim = el.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 200,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)"
    });
  }

  function initDocPages(root) {
    var docs = qs('[data-mk-view="docs"]', root);
    if (!docs) return;
    var allPages = qsa(".mk-doc-section", docs);
    if (!allPages.length) return;
    /* 取文档链接最多的侧边导航，避免误选演示用或多份拷贝的示例侧边栏 */
    var nav = null;
    var navCount = 0;
    qsa(".mk-sidenav", docs).forEach(function (item) {
      var count = qsa('a[href^="#docs/"]', item).length;
      if (count > navCount) {
        nav = item;
        navCount = count;
      }
    });
    var pages = [];
    var parentSections = [];
    if (nav) {
      qsa('a[href^="#docs/"]', nav).forEach(function (link) {
        var id = link.getAttribute("href").slice(1).replace(/^docs\//, "");
        var el = document.getElementById(id);
        var section = el && el.closest ? el.closest(".mk-doc-section") : null;
        if (!section) return;
        if (pages.some(function (page) { return page.id === id; })) return;
        var label = link.textContent.trim().replace(/\s+/g, " ");
        var target = el;
        if (el === section) {
          var match = null;
          qsa("h3[id]", section).forEach(function (heading) {
            if (match) return;
            if (heading.textContent.trim().replace(/\s+/g, " ") === label) match = heading;
          });
          if (match) target = match;
        }
        pages.push({ id: id, label: label, section: section, target: target });
        if (section !== target && parentSections.indexOf(section) === -1) parentSections.push(section);
      });
    }
    allPages.forEach(function (section) {
      if (pages.some(function (page) { return page.section === section; })) return;
      if (parentSections.indexOf(section) !== -1) return;
      pages.push({ id: section.id, label: titleOf({ section: section, target: section }), section: section, target: section });
    });
    var head = qs("#doc-head", docs);
    var pager = qs("#doc-pager", docs);
    var prevCard = pager ? qs(".mk-card:not([data-mk-next])", pager) : null;
    var nextCard = pager ? qs("[data-mk-next]", pager) : null;
    /* 只有作为导航页目标的标题才截断页内内容；无 id 的示例小标题归属当前页 */
    var pageIds = {};
    pages.forEach(function (page) {
      if (page.target && page.target.id) pageIds[page.target.id] = true;
    });

    function titleOf(page) {
      if (page.target && page.target !== page.section) {
        var heading = page.target.classList && page.target.classList.contains("mk-doc-sub")
          ? page.target
          : headingBefore(page.target);
        if (heading && heading.classList && heading.classList.contains("mk-doc-sub")) {
          return heading.textContent.trim().replace(/\s+/g, " ");
        }
        return page.label;
      }
      if (page.label) return page.label;
      var h2 = qs(".mk-doc-section__title", page.section);
      return h2 ? h2.textContent.trim().replace(/\s+/g, " ") : page.section.id;
    }

    function setCard(card, title, href, label) {
      if (!card) return;
      var titleEl = qs(".mk-card__title", card);
      var labelEl = qs(".mk-card__eyebrow", card);
      if (titleEl) titleEl.textContent = title;
      if (labelEl) labelEl.textContent = label;
      card.setAttribute("href", href);
    }

    function indexOfPage(page) {
      for (var i = 0; i < pages.length; i += 1) {
        if (pages[i].id === page.id) return i;
      }
      return -1;
    }

    function paintPager(page) {
      var index = indexOfPage(page);
      if (index < 0) return;
      if (index > 0) {
        setCard(prevCard, titleOf(pages[index - 1]), "#docs/" + pages[index - 1].id, "上一章");
      } else {
        setCard(prevCard, "项目主页", "#overview", "上一章");
      }
      if (index < pages.length - 1) {
        setCard(nextCard, titleOf(pages[index + 1]), "#docs/" + pages[index + 1].id, "下一章");
      } else {
        setCard(nextCard, "项目主页", "#overview", "下一章");
      }
      if (pager) pager.setAttribute("data-mk-page", page.id);
    }

    function restore(section) {
      section.removeAttribute("data-mk-subpage");
      section.removeAttribute("data-mk-page-id");
      qsa(".mk-doc-page-title", section).forEach(function (title) {
        title.classList.remove("mk-doc-page-title");
      });
      Array.prototype.forEach.call(section.children, function (child) {
        if (child.hasAttribute("data-mk-pagehide")) {
          child.hidden = false;
          child.removeAttribute("data-mk-pagehide");
        }
      });
    }

    function isolate(section, target) {
      var isHeading = target.classList && target.classList.contains("mk-doc-sub");
      var top = target;
      while (top.parentElement && top.parentElement !== section) top = top.parentElement;
      var title = isHeading ? top : headingBefore(top);
      var pageTitle = isHeading ? target : title;
      if (pageTitle && pageTitle.classList) pageTitle.classList.add("mk-doc-page-title");
      var introPageTexts = [];
      if (!isHeading && title) {
        var walker = title.nextElementSibling;
        while (walker && walker !== top) {
          if (walker.classList.contains("mk-doc-page-text")) introPageTexts.push(walker);
          walker = walker.nextElementSibling;
        }
      }
      var apiTail = [];
      if (!isHeading && top) {
        var after = top.nextElementSibling;
        while (after) {
          if (after.classList && after.classList.contains("mk-doc-sub")) {
            if (!/API$/i.test((after.textContent || "").trim())) break;
            apiTail.push(after);
            after = after.nextElementSibling;
            while (after && !(after.classList && after.classList.contains("mk-doc-sub"))) {
              apiTail.push(after);
              after = after.nextElementSibling;
            }
            break;
          }
          apiTail.push(after);
          after = after.nextElementSibling;
        }
      }
      var showFromHeading = false;
      Array.prototype.forEach.call(section.children, function (child) {
        if (isHeading) {
          if (child === title) showFromHeading = true;
          else if (showFromHeading && child.classList && child.classList.contains("mk-doc-sub") && !/API$/i.test((child.textContent || "").trim()) && pageIds[child.id]) showFromHeading = false;
        }
        var visible = isHeading ? showFromHeading : child === top || child === title || introPageTexts.indexOf(child) !== -1 || apiTail.indexOf(child) !== -1;
        if (visible) {
          child.hidden = false;
          child.removeAttribute("data-mk-pagehide");
        } else {
          child.hidden = true;
          child.setAttribute("data-mk-pagehide", "1");
        }
      });
      section.setAttribute("data-mk-subpage", target.id);
    }

    function show(hash, options) {
      var raw = (hash || "").replace(/^#/, "").replace(/^docs\/?/, "").trim();
      var page = null;
      if (raw) {
        for (var i = 0; i < pages.length; i += 1) {
          if (pages[i].id === raw) {
            page = pages[i];
            break;
          }
        }
        if (!page) {
          var anchor = document.getElementById(raw);
          var anchorSection = anchor && anchor.closest ? anchor.closest(".mk-doc-section") : null;
          if (anchorSection) {
            for (var j = 0; j < pages.length; j += 1) {
              if (pages[j].section === anchorSection) {
                page = pages[j];
                break;
              }
            }
          }
        }
      }
      if (!page) page = pages[0];
      allPages.forEach(function (section) {
        restore(section);
        section.hidden = section !== page.section;
      });
      page.section.setAttribute("data-mk-page-id", page.id);
      if (page.target && page.target !== page.section) {
        isolate(page.section, page.target);
      }
      var h2 = qs(".mk-doc-section__title", page.section);
      if (h2) h2.classList.add("mk-doc-page-title");
      if (head) head.hidden = page !== pages[0];
      revealPage(page.section, !options || options.animate !== false);
      jumpScroll(0);
      paintPager(page);
      document.dispatchEvent(new CustomEvent("mk:docpage", { detail: { id: page.id } }));
    }

    docPager = { show: show, pages: pages };
  }

  /* ------------------------------------------------------------ 演示源码折叠 */
  function initDemoCode(root) {
    qsa(".mk-demo", root).forEach(function (demo) {
      var code = qs(".mk-demo__code", demo);
      if (!code) return;
      if (qs("[data-mk-code-toggle]", demo)) return;
      var bar = qs(".mk-demo__bar", demo);
      if (!bar) return;
      var toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "mk-btn mk-btn--ghost mk-btn--xs mk-demo__toggle";
      toggle.setAttribute("data-mk-code-toggle", "");
      toggle.setAttribute("aria-expanded", "false");
      toggle.innerHTML = "<span>源码</span><span class=\"mk-ico mk-ico--caret-down\" aria-hidden=\"true\"></span>";
      bar.appendChild(toggle);
      code.hidden = true;

      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      /* 高度、上下内距与透明度一起补间：仅补高度会残留内距形成灰带 */
      function animateCode(open) {
        var prev = stateOf(code).codeAnim;
        if (prev) {
          prev.cancel();
          stateOf(code).codeAnim = null;
        }

        if (reduced || !code.animate) {
          code.hidden = !open;
          code.style.height = "";
          code.style.overflow = "";
          code.style.opacity = "";
          code.style.paddingTop = "";
          code.style.paddingBottom = "";
          return;
        }

        var cs = window.getComputedStyle(code);
        var padTop = parseFloat(cs.paddingTop) || 0;
        var padBottom = parseFloat(cs.paddingBottom) || 0;
        var fromHeight = code.offsetHeight;
        var anim;

        if (open) {
          code.hidden = false;
          code.style.overflow = "hidden";
          code.style.height = "auto";
          code.style.paddingTop = "";
          code.style.paddingBottom = "";
          code.style.opacity = "";
          var fullHeight = code.offsetHeight;
          var toPadTop = parseFloat(window.getComputedStyle(code).paddingTop) || 0;
          var toPadBottom = parseFloat(window.getComputedStyle(code).paddingBottom) || 0;

          code.style.height = "0px";
          code.style.paddingTop = "0px";
          code.style.paddingBottom = "0px";
          code.style.opacity = "0";

          anim = code.animate(
            [
              { height: "0px", paddingTop: "0px", paddingBottom: "0px", opacity: 0 },
              { height: fullHeight + "px", paddingTop: toPadTop + "px", paddingBottom: toPadBottom + "px", opacity: 1 }
            ],
            { duration: 180, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
        } else {
          code.style.overflow = "hidden";
          anim = code.animate(
            [
              { height: fromHeight + "px", paddingTop: padTop + "px", paddingBottom: padBottom + "px", opacity: 1 },
              { height: "0px", paddingTop: "0px", paddingBottom: "0px", opacity: 0 }
            ],
            { duration: 140, easing: "cubic-bezier(0.65, 0, 0.35, 1)" }
          );
        }

        stateOf(code).codeAnim = anim;
        anim.onfinish = function () {
          code.hidden = !open;
          code.style.height = "";
          code.style.overflow = "";
          code.style.opacity = "";
          code.style.paddingTop = "";
          code.style.paddingBottom = "";
          stateOf(code).codeAnim = null;
        };
      }

      on(toggle, "click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", open ? "false" : "true");
        animateCode(!open);
      });
    });
  }


  /* ------------------------------------------------------------------ 视图切换 */
  function initViews(root) {
    var home = qs('[data-mk-view="home"]', root);
    var docs = qs('[data-mk-view="docs"]', root);
    if (!home || !docs) return;
    if (!once(root, "views")) return;
    var currentView = null;

    var menu = qs(".mk-appbar__menu", document);
    var navLinks = qsa(".mk-appbar__nav a", document);

    function scrollToId(id, anchor) {
      if (!id) {
        window.scrollTo(0, 0);
        return;
      }
      var el = anchor ? document.getElementById(anchor) : document.getElementById(id);
      if (!el) {
        window.scrollTo(0, 0);
        return;
      }
      var docHead = qs("#doc-head");
      if (!anchor && el.id === "quickstart" && docHead && !docHead.hidden) el = docHead;
      var pageSection = el.closest ? el.closest(".mk-doc-section") : null;
      if (!anchor && pageSection && pageSection.getAttribute("data-mk-page-id")) {
        var pageTitle = null;
        qsa(".mk-doc-page-title", pageSection).some(function (title) {
          if (!title.hidden) {
            pageTitle = title;
            return true;
          }
          return false;
        });
        if (pageTitle) el = pageTitle;
      }
      var header = qs(".mk-appbar");
      var gap = (header ? header.offsetHeight : 72) + 24;
      window.requestAnimationFrame(function () {
        var top = el.getBoundingClientRect().top + window.pageYOffset - gap;
        jumpScroll(Math.max(0, top));
      });
    }

    function setView(isDocs, id, anchor) {
      var firstPaint = currentView === null;
      var viewChanged = currentView !== isDocs;
      docs.hidden = !isDocs;
      home.hidden = isDocs;
      /* 首屏不做容器淡入；仅在首页与文档之间真正切换时淡入整块视图 */
      if (viewChanged && !firstPaint) revealView(isDocs ? docs : home);
      currentView = isDocs;
      document.body.setAttribute("data-mk-view", isDocs ? "docs" : "home");
      /* 进入文档视图时整页不再滚动，残留的页面滚动量归零 */
      if (isDocs) window.scrollTo(0, 0);
      /* 视图切换改变文档高度，重绘脚本绘制的根滚动条与页内高亮 */
      window.dispatchEvent(new Event("resize"));
      window.dispatchEvent(new Event("mk:view"));
      if (menu) {
        menu.setAttribute("data-mk-target", isDocs ? "#doc-nav" : "#site-nav");
        menu.setAttribute("aria-controls", isDocs ? "doc-nav" : "site-nav");
        menu.setAttribute("aria-label", isDocs ? "打开章节导航" : "打开导航");
      }
      navLinks.forEach(function (link) {
        link.removeAttribute("aria-current");
        var href = link.getAttribute("href") || "";
        if (isDocs && href.indexOf("#docs") === 0) link.setAttribute("aria-current", "page");
        if (!isDocs && href === "#" + (id || "overview")) link.setAttribute("aria-current", "page");
        if (!isDocs && !id && href === "#overview") link.setAttribute("aria-current", "page");
      });
      if (isDocs && docPager) docPager.show("#docs/" + id, { animate: !firstPaint && !viewChanged });
      scrollToId(id, anchor);
      if (isDocs) {
        window.requestAnimationFrame(function () {
          window.dispatchEvent(new Event("scroll"));
        });
      }
    }

    function apply() {
      var hash = location.hash || "";
      var isDocs = hash.indexOf("#docs") === 0;
      var rest = hash.replace(/^#docs\/?/, "").replace(/^#/, "");
      var parts = rest.split("/");
      var id = parts[0] || "";
      var anchor = parts[1] || "";
      if (!isDocs && id) {
        var el = document.getElementById(id);
        if (el && docs.contains(el) && !home.contains(el)) isDocs = true;
      }
      setView(isDocs, id, anchor);
    }

    qsa('a[href^="#"]', docs).forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href || href.indexOf("#docs") === 0) return;
      var id = href.slice(1);
      var el = document.getElementById(id);
      if (el && docs.contains(el)) link.setAttribute("href", "#docs/" + id);
    });

    on(window, "hashchange", apply);
    on(document, "click", function (event) {
      var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      var href = link.getAttribute("href") || "";
      /* 文档路由含页面与可选锚点：统一交给 apply 处理，避免浏览器先跳到裸锚点再无偏移 */
      if (href.indexOf("#docs") === 0) {
        event.preventDefault();
        if (href === location.hash) apply();
        else location.hash = href;
        return;
      }
      if (["#overview", "#design", "#start"].indexOf(href) === -1) return;
      if (href === location.hash) {
        event.preventDefault();
        apply();
      }
    });

    apply();
  }


  function jumpScroll(top) {
    var root = document.documentElement;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, top);
    root.style.scrollBehavior = prev;
  }


  /* ---------------------------------------------------------------- 初始化 */
  function initDocs() {
    initDemoCode(document);
    initDocPages(document);
    initViews(document);
    initScrollSpy(document);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDocs);
  } else {
    initDocs();
  }

  global.MKUI_DOCS = {
    init: initDocs,
    pages: function () {
      return docPager ? docPager.pages : [];
    },
    show: function (hash, options) {
      if (docPager) docPager.show(hash, options);
    }
  };
})(window);
