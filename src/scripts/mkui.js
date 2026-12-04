/*!
 * MkuaiUI 交互运行时
 * 版本 1.0.0 · 原生 JavaScript · 零依赖
 * 全部组件通过声明式属性自动初始化，也可调用 MKUI.init(root) 接管动态节点。
 */
(function (global) {
  "use strict";

  var VERSION = "1.0.0";

  /* ------------------------------------------------------------------ 工具 */
  /* 历史查询快捷方式：保留以兼容旧调用，新代码直接使用原生 querySelector */
  function qsa(selector, root) {
    if (!selector) return [];
    try {
      return Array.prototype.slice.call(
        (root || document).querySelectorAll(selector)
      );
    } catch (error) {
      return [];
    }
  }

  /* 同上，按弃用接口处理 */
  function qs(selector, root) {
    if (!selector) return null;
    try {
      return (root || document).querySelector(selector);
    } catch (error) {
      return null;
    }
  }

  function closest(el, selector) {
    if (!el || !selector) return null;
    try {
      return el.closest ? el.closest(selector) : null;
    } catch (error) {
      return null;
    }
  }

  function resolveRoot(root, fallback) {
    if (root == null) return fallback || document;
    if (typeof root === "string") {
      var el = qs(root);
      if (!el) throw new TypeError("MKUI: root not found: " + root);
      return el;
    }
    if (
      root.nodeType !== 1 &&
      root.nodeType !== 9 &&
      root.nodeType !== 11
    ) {
      throw new TypeError("MKUI: root must be a selector, element or document");
    }
    return root;
  }

  function scopeQuery(selector, root) {
    var list = qsa(selector, root);
    if (root && root.nodeType === 1 && root.matches && root.matches(selector)) {
      list.unshift(root);
    }
    return list;
  }

  function emit(el, name, detail) {
    if (!el) return;
    el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail }));
  }

  function markGenerated(el) {
    if (el) el.setAttribute("data-mk-generated", "");
    return el;
  }

  /* --------------------------------------------------------- 注册表与实例层 */
  /* 组件以「选择器 + 工厂」登记；batch 条目承接尚未实例化的存量组件，
     工厂接收扫描根节点，行为与旧的 initX(root) 一致。 */
  var REGISTRY = [];
  var instances = new WeakMap();

  function register(selector, factory, options) {
    if (!selector || typeof factory !== "function") {
      throw new TypeError("MKUI.register: 需要选择器与工厂函数");
    }
    REGISTRY.push({ selector: selector, factory: factory, options: options || {} });
    return api;
  }

  function registerBatch(label, factory) {
    REGISTRY.push({ label: label, batch: true, factory: factory });
  }

  function getInstance(target) {
    var el = typeof target === "string" ? qs(target) : target;
    return el ? instances.get(el) || null : null;
  }


  /* 内部状态与监听回收：
     全部挂在 WeakMap / Symbol 上，避免向 DOM 元素写入 __mk* 公共属性。 */
  var LISTENERS = typeof Symbol === "function" ? Symbol("mkListeners") : "__mkListeners";
  var internalStates = new WeakMap();
  var initScope = null;

  function stateOf(el) {
    var state = internalStates.get(el);
    if (!state) {
      state = {};
      internalStates.set(el, state);
    }
    return state;
  }

  function rememberListener(target, off) {
    if (!target || typeof off !== "function") return;
    var bucket = target[LISTENERS];
    if (!bucket) {
      bucket = [];
      target[LISTENERS] = bucket;
    }
    bucket.push(off);
    if (
      initScope &&
      target !== initScope &&
      (target === global || target === document)
    ) {
      rememberListener(initScope, off);
    }
  }

  function on(el, type, fn, opts) {
    if (!el) return function () {};
    var options = opts || false;
    el.addEventListener(type, fn, options);
    var off = function () {
      el.removeEventListener(type, fn, options);
    };
    rememberListener(el, off);
    return off;
  }

  var motionQuery = global.matchMedia
    ? global.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  function reducedMotion() {
    return !!(motionQuery && motionQuery.matches);
  }

  var uidSeq = 0;
  function uid(prefix) {
    uidSeq += 1;
    return (prefix || "mk") + "-" + uidSeq;
  }

  var mkSelectSeq = 0;
  var openSelectPicker = null;

  /* 幂等标记：存于元素内部状态，销毁后可重新初始化。 */
  function once(el, key) {
    if (!el) return false;
    var state = stateOf(el);
    if (state.once && state.once[key]) return false;
    if (!state.once) state.once = {};
    state.once[key] = true;
    return true;
  }

  function focusable(root) {
    return qsa(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      root
    ).filter(function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
  }

  function debounce(fn, wait) {
    var timer;
    return function () {
      var args = arguments;
      var self = this;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(self, args);
      }, wait);
    };
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  /* 瞬时滚动到目标位置：临时关闭平滑行为，避免拖拽与回顶被全局 smooth 过渡拖住 */
  function jumpScroll(top) {
    var root = document.documentElement;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, top);
    root.style.scrollBehavior = prev;
  }

  /* 滑块刻度：按等距生成细线，数量限制在 2–21，避免密集到不可读 */
  function fillTicks(container, count) {
    if (!container) return;
    container.innerHTML = "";
    var total = clamp(Number(count) || 5, 2, 21);
    for (var i = 0; i < total; i += 1) {
      var tick = document.createElement("i");
      tick.style.left = ((i / (total - 1)) * 100).toFixed(3) + "%";
      container.appendChild(tick);
    }
  }

  /* 数值气泡定位：把百分比换算成像素，两端留出半个气泡的余量 */
  function placeBubble(bubble, pct, width, thumbWidth) {
    if (!bubble || !width) return;
    var pad = Math.max(Number(thumbWidth) / 2 || 0, 18);
    var left = clamp((pct / 100) * width, pad, Math.max(pad, width - pad));
    bubble.style.left = left + "px";
  }

  /* --------------------------------------------------------- 滚动锁定与层级 */
  var overlayStack = [];
  var scrollLocks = 0;

  function lockScroll() {
    if (scrollLocks === 0) {
      var width = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.overflow = "hidden";
      document.documentElement.classList.add("mk-scroll-locked");
      if (width > 0) document.body.style.paddingRight = width + "px";
    }
    scrollLocks += 1;
  }

  function unlockScroll() {
    scrollLocks = Math.max(0, scrollLocks - 1);
    if (scrollLocks === 0) {
      document.documentElement.style.overflow = "";
      document.documentElement.classList.remove("mk-scroll-locked");
      document.body.style.paddingRight = "";
    }
  }

  /* ------------------------------------------------------------- 浮层内核 */
  function closeAllOverlays(except) {
    overlayStack.slice().forEach(function (instance) {
      if (instance === except) return;
      instance.close();
    });
  }

  var OVERLAY_SELECTOR = ".mk-modal, .mk-drawer, .mk-search-palette";

  function overlayName(el) {
    if (el.classList.contains("mk-modal")) return "modal";
    if (el.classList.contains("mk-drawer")) return "drawer";
    if (el.classList.contains("mk-search-palette")) return "search-palette";
    return "overlay";
  }

  /* 浮层基类：状态机 closed → opening → opened → closing → closed */
  function Overlay(el, options) {
    this.el = el;
    this.options = options || {};
    this.name = this.options.component || overlayName(el);
    this.state = "closed";
    this.lastFocus = null;
    this.panel = qs(
      ".mk-modal__panel, .mk-drawer__panel, .mk-search-palette__panel",
      el
    ) || el;
    if (!this.panel.hasAttribute("tabindex")) {
      this.panel.setAttribute("tabindex", "-1");
    }
    this.onKey = this.onKey.bind(this);
    this.openTimer = 0;
    this.hideTimer = 0;
    this.offKey = null;
    if (el && el.nodeType === 1) instances.set(el, this);
  }

  Overlay.prototype.getState = function () {
    return this.state;
  };

  Overlay.prototype.emitState = function (phase) {
    emit(this.el, "mk:" + this.name + ":" + phase, {
      instance: publicOverlay(this)
    });
  };

  Overlay.prototype.isOpen = function () {
    return this.el.classList.contains("is-open");
  };

  /* 同步声明式触发器的展开状态，脚本直接开关时也可保持一致 */
  Overlay.prototype.syncTriggers = function (open) {
    if (!this.el.id) return;
    var id = "#" + this.el.id;
    qsa("[data-mk-toggle]").forEach(function (btn) {
      if (btn.getAttribute("data-mk-target") !== id) return;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  };

  Overlay.prototype.open = function () {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = 0;
      this.el.classList.remove("is-closing", "is-open");
      this.el.hidden = true;
      this.state = "closed";
    }
    if (this.state === "opening" || this.state === "opened") return this;
    closeAllOverlays(this);
    this.lastFocus = document.activeElement;
    this.el.hidden = false;
    this.el.classList.add("is-open");
    this.el.setAttribute("aria-hidden", "false");
    lockScroll();
    overlayStack.push(this);
    this.offKey = on(document, "keydown", this.onKey, true);
    var first = focusable(this.panel).filter(function (item) {
      return item.getAttribute("tabindex") !== "-1";
    })[0];
    if (!first) this.panel.setAttribute("tabindex", "-1");
    (first || this.panel).focus({ preventScroll: true });
    this.syncTriggers(true);
    this.state = "opening";
    this.emitState("open");
    var self = this;
    if (this.openTimer) clearTimeout(this.openTimer);
    this.openTimer = setTimeout(function () {
      self.openTimer = 0;
      if (self.state !== "opening") return;
      self.state = "opened";
      self.emitState("opened");
    }, 220);
    return this;
  };

  Overlay.prototype.close = function () {
    if (this.state === "closing" || this.state === "closed" || this.hideTimer) {
      return this;
    }
    if (!this.isOpen()) return this;
    this.state = "closing";
    this.el.classList.add("is-closing");
    this.el.setAttribute("aria-hidden", "true");
    var self = this;
    this.hideTimer = setTimeout(function () {
      self.hideTimer = 0;
      self.el.classList.remove("is-open", "is-closing");
      self.el.hidden = true;
      self.state = "closed";
      self.emitState("closed");
    }, 220);
    var index = overlayStack.indexOf(this);
    if (index > -1) overlayStack.splice(index, 1);
    unlockScroll();
    if (this.offKey) {
      this.offKey();
      this.offKey = null;
    }
    if (this.lastFocus && this.lastFocus.focus) {
      this.lastFocus.focus({ preventScroll: true });
    }
    this.syncTriggers(false);
    this.emitState("close");
    return this;
  };

  Overlay.prototype.toggle = function () {
    return this.isOpen() ? this.close() : this.open();
  };

  Overlay.prototype.destroy = function () {
    if (this.openTimer) {
      clearTimeout(this.openTimer);
      this.openTimer = 0;
    }
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = 0;
    }
    var index = overlayStack.indexOf(this);
    if (index > -1) {
      overlayStack.splice(index, 1);
      unlockScroll();
    }
    if (this.offKey) {
      this.offKey();
      this.offKey = null;
    }
    this.el.classList.remove("is-open", "is-closing");
    this.el.hidden = true;
    this.el.setAttribute("aria-hidden", "true");
    this.state = "closed";
    if (overlays.get(this.el) === this) overlays.delete(this.el);
    if (instances.get(this.el) === this) instances.delete(this.el);
    if (overlayFacades.has(this)) overlayFacades.delete(this);
    return this;
  };

  Overlay.prototype.onKey = function (event) {
    if (!this.isOpen()) return;
    if (event.key === "Escape") {
      if (this.options.static) return;
      var innerOpen = this.el.querySelector(
        ".mk-select-wrap.is-open, .mk-dropdown.is-open, .mk-popconfirm.is-open"
      );
      if (innerOpen) return;
      event.stopPropagation();
      this.close();
      return;
    }
    if (event.key !== "Tab") return;
    var items = focusable(this.panel);
    if (!items.length) {
      event.preventDefault();
      return;
    }
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };


  var overlays = new WeakMap();
  var overlayFacades = new WeakMap();
  var squareProgresses = new WeakMap();

  function publicOverlay(instance) {
    if (!instance) return null;
    var facade = overlayFacades.get(instance);
    if (facade) return facade;
    facade = {
      open: function () {
        instance.open();
        return facade;
      },
      close: function () {
        instance.close();
        return facade;
      },
      toggle: function () {
        instance.toggle();
        return facade;
      },
      isOpen: function () {
        return instance.isOpen();
      },
      getState: function () {
        return instance.getState();
      },
      destroy: function () {
        instance.destroy();
        return facade;
      }
    };
    overlayFacades.set(instance, facade);
    return facade;
  }

  function overlayOf(el, options) {
    var instance = instances.get(el);
    if (!instance) {
      instance = new Overlay(el, options);
      overlays.set(el, instance);
      initOverlayChrome(instance);
    } else if (options) {
      for (var key in options) {
        if (Object.prototype.hasOwnProperty.call(options, key)) {
          instance.options[key] = options[key];
        }
      }
      if (options.component) instance.name = options.component;
    }
    return instance;
  }

  function initOverlayChrome(instance) {
    var el = instance.el;
    qsa("[data-mk-close]", el).forEach(function (btn) {
      on(btn, "click", function (event) {
        event.preventDefault();
        var target = btn.getAttribute("data-mk-close");
        if (target && target !== "self") {
          var scope = closest(btn, target);
          if (scope) {
            var inst = overlays.get(scope);
            if (inst) return inst.close();
          }
        }
        var owner = closest(
          btn,
          ".mk-modal, .mk-drawer, .mk-search-palette"
        );
        var ownerInstance = owner ? overlays.get(owner) : null;
        if (ownerInstance) ownerInstance.close();
        else instance.close();
      });
    });
    if (!instance.options.static) {
      var cover = qs(".mk-modal__cover, .mk-drawer__cover, .mk-search-palette__cover", el);
      if (cover) {
        on(cover, "click", function () {
          instance.close();
        });
      }
    }
  }

  /* ------------------------------------------------------------------ 主题 */
  function theme() {
    var root = document.documentElement;
    var stored = null;
    try {
      stored = localStorage.getItem("mk-theme");
    } catch (error) {
      stored = null;
    }
    if (!stored) {
      stored = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    setTheme(stored);
  }

  function setTheme(name, persist) {
    var dark = name === "dark";
    document.documentElement.classList.toggle("mk-theme-dark", dark);
    if (persist) {
      try {
        localStorage.setItem("mk-theme", dark ? "dark" : "light");
      } catch (error) {
        /* 存储不可用时仅切换当前会话 */
      }
    }
    qsa("[data-mk-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      var label = btn.getAttribute("data-mk-theme-label");
      if (label) btn.setAttribute("aria-label", label);
    });
    emit(document.documentElement, "mk:theme", { theme: dark ? "dark" : "light" });
  }

  function currentTheme() {
    return document.documentElement.classList.contains("mk-theme-dark") ? "dark" : "light";
  }

  function toggleTheme() {
    setTheme(currentTheme() === "dark" ? "light" : "dark", true);
  }

  /* ------------------------------------------------------------- 轻提示层 */
  var TOAST_POSITION_RE = /^(top|bottom)-(left|center|right)$/;
  var TOAST_DEFAULT_POSITION = "bottom-center";

  function toastHost(position) {
    var host = qs('.mk-toast-host[data-mk-toast-position="' + position + '"]');
    if (!host && position === TOAST_DEFAULT_POSITION) {
      host = qs(".mk-toast-host:not([data-mk-toast-position])");
      if (host) host.setAttribute("data-mk-toast-position", position);
    }
    if (!host) {
      host = document.createElement("div");
      host.className = "mk-toast-host";
      host.setAttribute("data-mk-toast-position", position);
      markGenerated(host);
      document.body.appendChild(host);
    }
    return host;
  }

  function toast(message, options) {
    options = options || {};
    var type = options.type || "success";
    if (!/^(success|info|warning|error)$/.test(type)) type = "success";
    var position = String(options.position || TOAST_DEFAULT_POSITION).toLowerCase();
    if (!TOAST_POSITION_RE.test(position)) position = TOAST_DEFAULT_POSITION;
    var host = toastHost(position);
    var lines = options.lines == null ? 0 : Number(options.lines);
    lines = isFinite(lines) && lines > 0 ? clamp(Math.round(lines), 1, 4) : 0;
    var action = options.action;
    if (typeof action === "string") action = { label: action };
    if (!action || !action.label) action = null;
    var duration = options.duration == null ? 2600 : Number(options.duration);
    if (!isFinite(duration) || duration < 0) duration = 2600;

    var box = document.createElement("div");
    box.className = "mk-toast mk-toast--" + type + (lines ? " mk-toast--clamp" : "");
    markGenerated(box);
    if (lines) box.style.setProperty("--mk-toast-lines", lines);
    box.setAttribute("role", type === "warning" || type === "error" ? "alert" : "status");
    box.setAttribute("aria-atomic", "true");

    var body = document.createElement("div");
    body.className = "mk-toast__body";
    var text = document.createElement("span");
    text.className = "mk-toast__text";
    text.textContent = message == null ? "" : String(message);
    body.appendChild(text);
    box.appendChild(body);

    var timer = null;
    var closing = false;
    var onOutside = null;

    function closeToast(reason) {
      if (closing) return;
      closing = true;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (onOutside) document.removeEventListener("pointerdown", onOutside, true);
      box.classList.add("is-closing");
      emit(box, "mk:toast-close", { message: message, type: type, reason: reason || "auto" });
      setTimeout(function () {
        if (box.parentNode) box.parentNode.removeChild(box);
        if (host.parentNode && !host.children.length) host.parentNode.removeChild(host);
      }, 220);
    }

    if (action) {
      var actionBtn = document.createElement("button");
      actionBtn.type = "button";
      actionBtn.className = "mk-toast__action mk-btn mk-btn--ghost mk-btn--xs";
      actionBtn.textContent = action.label;
      on(actionBtn, "click", function (event) {
        event.stopPropagation();
        if (typeof action.onClick === "function") action.onClick(event, box);
        emit(box, "mk:toast-action", { message: message, type: type, action: action.label });
        closeToast("action");
      });
      box.appendChild(actionBtn);
    }

    if (options.closable === true) {
      var closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "mk-toast__close";
      closeBtn.setAttribute("aria-label", "关闭消息条");
      closeBtn.innerHTML = '<span class="mk-ico mk-ico--close" aria-hidden="true"></span>';
      on(closeBtn, "click", function (event) {
        event.stopPropagation();
        closeToast("close");
      });
      box.appendChild(closeBtn);
    }

    host.appendChild(box);

    if (duration > 0) {
      timer = setTimeout(function () {
        closeToast("timeout");
      }, duration);
    }

    if (options.closeOnOutside === true) {
      onOutside = function (event) {
        if (!box.contains(event.target)) closeToast("outside");
      };
      setTimeout(function () {
        if (!closing) on(document, "pointerdown", onOutside, true);
      }, 0);
    }

    emit(box, "mk:toast", { message: message, type: type, position: position });
    return box;
  }

  /* 右上角提示：滑入，默认 4 秒自动收回 */
  function achieve(options) {
    options = options || {};
    var type = options.type || "success";
    if (type === "warning") type = "caution";
    if (type === "error") type = "danger";
    if (!/^(success|info|caution|danger)$/.test(type)) type = "success";

    var host = qs(".mk-achieve-host");
    if (!host) {
      host = document.createElement("div");
      host.className = "mk-achieve-host";
      markGenerated(host);
      document.body.appendChild(host);
    }

    var box = document.createElement("div");
    var variant = {
      success: "mk-achieve--success",
      info: "mk-achieve--info",
      caution: "mk-achieve--caution",
      danger: "mk-achieve--danger"
    }[type];
    box.className = "mk-achieve " + variant;
    markGenerated(box);
    box.setAttribute("role", type === "danger" ? "alert" : "status");

    if (options.icon !== false) {
      var icon = document.createElement("span");
      icon.className = "mk-achieve__icon";
      var glyph = document.createElement("span");
      var glyphName = {
        success: "mk-ico--star",
        info: "mk-ico--info",
        caution: "mk-ico--alert",
        danger: "mk-ico--alert"
      }[type];
      glyph.className = "mk-ico " + glyphName + " mk-ico--lg";
      glyph.setAttribute("aria-hidden", "true");
      icon.appendChild(glyph);
      box.appendChild(icon);
    } else {
      box.classList.add("mk-achieve--no-icon");
    }

    var body = document.createElement("div");
    body.className = "mk-achieve__body";

    if (options.eyebrow !== false) {
      var eyebrow = document.createElement("span");
      eyebrow.className = "mk-achieve__eyebrow";
      eyebrow.textContent = options.eyebrow || "提示";
      body.appendChild(eyebrow);
    }

    var title = document.createElement("strong");
    title.className = "mk-achieve__title";
    title.textContent = options.title || "完成";
    body.appendChild(title);

    var message = options.message || "";
    if (message) {
      var desc = document.createElement("span");
      desc.className = "mk-achieve__desc";
      desc.textContent = message;
      body.appendChild(desc);
    }
    box.appendChild(body);

    function closeAchieve() {
      if (box.classList.contains("is-closing")) return;
      /* 若此前被回流动画锁过动画，先恢复，保证退场动画正常 */
      box.style.animation = "";
      box.classList.add("is-closing");
      setTimeout(function () {
        if (!box.parentNode) return;
        /* 先记录其余提示的位置，移除后再用旧位置偏移归位，形成上移过渡 */
        var others = Array.prototype.slice.call(
          host.querySelectorAll(".mk-achieve:not(.is-closing)")
        );
        var before = others.map(function (el) {
          return el.getBoundingClientRect().top;
        });
        box.parentNode.removeChild(box);
        var after = others.map(function (el) {
          return el.getBoundingClientRect().top;
        });
        others.forEach(function (el, i) {
          var delta = before[i] - after[i];
          if (delta <= 0.5) return;
          el.style.animation = "none";
          el.style.transition = "none";
          el.style.transform = "translateY(" + delta + "px)";
          el.style.willChange = "transform";
          /* 强制回流，让起始偏移先生效 */
          void el.offsetHeight;
          el.style.transition = "transform var(--mk-dur-slow) var(--mk-ease-out)";
          el.style.transform = "";
          setTimeout(function () {
            el.style.transition = "";
            el.style.transform = "";
            el.style.willChange = "";
          }, 360);
        });
      }, 240);
    }

    if (options.closable) {
      var close = document.createElement("button");
      close.className = "mk-achieve__close";
      close.type = "button";
      close.setAttribute("aria-label", "关闭提示");
      close.innerHTML = '<span class="mk-ico mk-ico--close" aria-hidden="true"></span>';
      on(close, "click", closeAchieve);
      box.appendChild(close);
    }

    host.appendChild(box);
    var duration = options.duration == null ? 4000 : Number(options.duration);
    if (isNaN(duration)) duration = 4000;
    if (duration > 0) {
      setTimeout(closeAchieve, duration);
    }
    emit(box, "mk:achieve", { type: type, title: title.textContent, message: message });
    return box;
  }

  function notify(options) {
    options = options || {};
    var host = qs(".mk-notify-host");
    if (!host) {
      host = document.createElement("div");
      host.className = "mk-notify-host";
      markGenerated(host);
      document.body.appendChild(host);
    }
    var type = options.type || "success";
    if (!/^(success|info|warning|error)$/.test(type)) type = "success";
    var box = document.createElement("div");
    box.className = "mk-notify-card mk-notify-card--" + type;
    markGenerated(box);
    box.setAttribute("role", "alert");
    var icon = document.createElement("span");
    icon.className = "mk-notify-card__icon mk-icon-tile";
    icon.innerHTML =
      '<span class="mk-ico mk-ico--' +
      ({ success: "check", info: "info", warning: "alert", error: "close" }[type]) +
      '" aria-hidden="true"></span>';
    var body = document.createElement("div");
    body.className = "mk-notify-card__body";
    var title = document.createElement("span");
    title.className = "mk-notify-card__title";
    title.textContent = options.title || "通知";
    body.appendChild(title);
    if (options.message) {
      var text = document.createElement("p");
      text.className = "mk-notify-card__desc";
      text.textContent = options.message;
      body.appendChild(text);
    }
    var close = document.createElement("button");
    close.className = "mk-notify-card__close mk-modal__close";
    close.type = "button";
    close.setAttribute("aria-label", "关闭通知");
    close.innerHTML = '<span class="mk-ico mk-ico--close" aria-hidden="true"></span>';
    function closeNotify() {
      if (box.classList.contains("is-closing")) return;
      box.classList.add("is-closing");
      setTimeout(function () {
        if (box.parentNode) box.parentNode.removeChild(box);
      }, 220);
    }
    on(close, "click", closeNotify);
    box.appendChild(icon);
    box.appendChild(body);
    box.appendChild(close);
    host.appendChild(box);
    var duration = options.duration == null ? 5000 : options.duration;
    if (duration > 0) {
      setTimeout(closeNotify, duration);
    }
    return box;
  }

  function loading(text) {
    var layer = qs(".mk-loading");
    if (!layer) {
      layer = document.createElement("div");
      layer.className = "mk-loading";
      layer.innerHTML =
        '<span class="mk-spinner" aria-hidden="true"></span><span class="mk-loading__text"></span>';
      markGenerated(layer);
      document.body.appendChild(layer);
    }
    var label = qs(".mk-loading__text", layer);
    if (label) label.textContent = text || "加载中";
    layer.classList.remove("is-closing");
    layer.classList.add("is-open");
    layer.setAttribute("role", "status");
    return layer;
  }

  function stopLoading() {
    var layer = qs(".mk-loading");
    if (!layer) return;
    if (!layer.classList.contains("is-open")) return;
    layer.classList.remove("is-open");
    layer.classList.add("is-closing");
    window.setTimeout(function () {
      layer.classList.remove("is-closing");
    }, 180);
  }

  /* ------------------------------------------------------------ 内建对话框 */
  function dialog(options) {
    options = options || {};
    var root = document.createElement("div");
    var titleId = uid("mk-dialog-title");
    var bodyId = uid("mk-dialog-body");
    markGenerated(root);
    root.className = "mk-modal" + (options.dark ? " mk-modal--dark" : "");
    root.setAttribute("aria-hidden", "false");
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", titleId);
    root.setAttribute("aria-describedby", bodyId);
    root.innerHTML =
      '<div class="mk-modal__cover" data-mk-close></div>' +
      '<div class="mk-modal__panel" tabindex="-1">' +
      '<div class="mk-modal__head"><h3 class="mk-modal__title" id="' +
      titleId +
      '"></h3>' +
      '<button class="mk-modal__close" type="button" data-mk-close aria-label="关闭">' +
      '<span class="mk-ico mk-ico--close" aria-hidden="true"></span></button></div>' +
      '<div class="mk-modal__body"></div>' +
      '<div class="mk-modal__foot"></div></div>';
    qs(".mk-modal__title", root).textContent = options.title || "提示";
    var bodyBox = qs(".mk-modal__body", root);
    bodyBox.id = bodyId;
    var bodyText = document.createElement("p");
    bodyText.textContent = options.message || "";
    bodyBox.appendChild(bodyText);
    document.body.appendChild(root);

    var foot = qs(".mk-modal__foot", root);
    var instance = overlayOf(root, {});
    var resolveFn = null;
    var finished = false;
    var promise = new Promise(function (resolve) {
      resolveFn = resolve;
    });

    function finish(value) {
      if (finished) return;
      finished = true;
      instance.close();
      setTimeout(function () {
        if (root.parentNode) root.parentNode.removeChild(root);
      }, 240);
      resolveFn(value);
    }

    if (options.showCancel !== false) {
      var cancel = document.createElement("button");
      cancel.type = "button";
      cancel.className = "mk-btn mk-btn--outline mk-btn--sm";
      cancel.textContent = options.cancelText || "取消";
      on(cancel, "click", function () {
        finish(false);
      });
      foot.appendChild(cancel);
    }

    var ok = document.createElement("button");
    ok.type = "button";
    ok.className = "mk-btn mk-btn--sm " + (options.danger ? "mk-btn--danger" : "mk-btn--primary");
    ok.textContent = options.okText || "确定";
    on(ok, "click", function () {
      finish(true);
    });
    foot.appendChild(ok);

    on(root, "mk:modal:close", function () {
      finish(options.showCancel === false ? true : false);
    });

    instance.open();
    setTimeout(function () {
      ok.focus({ preventScroll: true });
    }, 60);
    return promise;
  }

  function confirm(options) {
    options = options || {};
    return dialog({
      title: options.title || "确认操作",
      message: options.message || "该操作需要确认后继续。",
      okText: options.okText || "确定",
      cancelText: options.cancelText || "取消",
      danger: options.danger,
      dark: options.dark,
      showCancel: true
    });
  }

  function alert(options) {
    options = options || {};
    return dialog({
      title: options.title || "提示",
      message: options.message || "",
      okText: options.okText || "知道了",
      dark: options.dark,
      showCancel: false
    });
  }

  /* 输入型对话框：resolve 为字符串；取消或遮罩关闭时 resolve null */
  function prompt(options) {
    options = options || {};
    var root = document.createElement("div");
    var titleId = uid("mk-prompt-title");
    var descId = uid("mk-prompt-desc");
    markGenerated(root);
    root.className = "mk-modal" + (options.dark ? " mk-modal--dark" : "");
    root.setAttribute("aria-hidden", "false");
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", titleId);
    root.innerHTML =
      '<div class="mk-modal__cover" data-mk-close></div>' +
      '<div class="mk-modal__panel" tabindex="-1">' +
      '<div class="mk-modal__head"><h3 class="mk-modal__title" id="' +
      titleId +
      '"></h3>' +
      '<button class="mk-modal__close" type="button" data-mk-close aria-label="关闭">' +
      '<span class="mk-ico mk-ico--close" aria-hidden="true"></span></button></div>' +
      '<div class="mk-modal__body"><p class="mk-modal__desc" id="' +
      descId +
      '"></p>' +
      '<input class="mk-input" type="text" autocomplete="off" aria-label="输入内容"></div>' +
      '<div class="mk-modal__foot"></div></div>';
    qs(".mk-modal__title", root).textContent = options.title || "请输入";
    var desc = qs(".mk-modal__desc", root);
    desc.textContent = options.message || "";
    if (!options.message) desc.hidden = true;
    var field = qs(".mk-input", root);
    if (options.message) field.setAttribute("aria-describedby", descId);
    field.value = options.value || "";
    field.placeholder = options.placeholder || "";
    if (options.type) field.type = options.type;
    document.body.appendChild(root);

    var foot = qs(".mk-modal__foot", root);
    var instance = overlayOf(root, {});
    var resolveFn = null;
    var promise = new Promise(function (resolve) {
      resolveFn = resolve;
    });
    var settled = false;

    function finish(value) {
      if (settled) return;
      settled = true;
      instance.close();
      setTimeout(function () {
        if (root.parentNode) root.parentNode.removeChild(root);
      }, 240);
      resolveFn(value);
    }

    var cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "mk-btn mk-btn--outline mk-btn--sm";
    cancel.textContent = options.cancelText || "取消";
    on(cancel, "click", function () {
      finish(null);
    });
    foot.appendChild(cancel);

    var ok = document.createElement("button");
    ok.type = "button";
    ok.className = "mk-btn mk-btn--sm mk-btn--primary";
    ok.textContent = options.okText || "确定";
    on(ok, "click", function () {
      finish(field.value);
    });
    foot.appendChild(ok);

    on(root, "mk:modal:close", function () {
      finish(null);
    });
    on(field, "keydown", function (event) {
      if (event.key === "Enter" && !event.isComposing) finish(field.value);
    });

    instance.open();
    setTimeout(function () {
      field.focus({ preventScroll: true });
      field.select();
    }, 60);
    return promise;
  }

  /* --------------------------------------------------------------- 进度写入 */
  function progress(target, value, silent) {
    var el = typeof target === "string" ? qs(target) : target;
    if (!el) return;
    var v = clamp(Number(value) || 0, 0, 100);
    el.style.setProperty("--mk-value", v);
    el.setAttribute("aria-valuenow", String(Math.round(v)));
    var graph = squareProgresses.get(el);
    if (graph) graphRender(graph, v / 100);
    var label = qs(".mk-progress__value", el);
    if (label) label.textContent = Math.round(v) + "%";
    if (!silent) emit(el, "mk:progress", { value: v });
    return v;
  }

  /* ---------------------------------------------------------- 动作栏与聊天框 */
  function actionbar(target, text, options) {
    options = options || {};
    var host = target
      ? typeof target === "string"
        ? qs(target)
        : target
      : document.body;
    if (!host) return null;
    qsa(".mk-actionbar--overlay, .mk-actionbar--fixed", host).forEach(function (old) {
      old.remove();
    });
    var tone = options.tone || "plain";
    var el = document.createElement("div");
    markGenerated(el);
    el.className =
      "mk-actionbar" +
      (host === document.body ? " mk-actionbar--fixed" : " mk-actionbar--overlay");
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    var line = document.createElement("p");
    line.className =
      "mk-actionbar__line" +
      (tone === "gold"
        ? " mk-actionbar__line--gold"
        : tone === "dim"
          ? " mk-actionbar__line--dim"
          : "");
    line.textContent = text == null ? "" : String(text);
    el.appendChild(line);
    host.appendChild(el);
    window.requestAnimationFrame(function () {
      el.classList.add("is-visible");
    });
    setTimeout(function () {
      el.classList.remove("is-visible");
      setTimeout(function () {
        el.remove();
      }, 240);
    }, options.duration == null ? 1800 : options.duration);
    return el;
  }

  function initActionbar(root) {
    qsa("[data-mk-actionbar]", root).forEach(function (btn) {
      if (stateOf(btn).actionbar) return;
      stateOf(btn).actionbar = true;
      on(btn, "click", function () {
        var host = btn.closest("[data-mk-actionbar-host]") || document.body;
        actionbar(host, btn.getAttribute("data-mk-actionbar"), {
          tone: btn.getAttribute("data-mk-actionbar-tone") || "plain"
        });
      });
    });
  }

  function appendChatLine(log, author, text) {
    var line = document.createElement("p");
    line.className = "mk-chat__line";
    var who = document.createElement("span");
    who.className = "mk-chat__author";
    who.textContent = author;
    var body = document.createElement("span");
    body.className = "mk-chat__text";
    body.textContent = text;
    line.appendChild(who);
    line.appendChild(body);
    log.appendChild(line);
    while (log.children.length > 60) log.removeChild(log.firstElementChild);
    log.scrollTop = log.scrollHeight;
    return line;
  }

  function appendChat(target, payload, text) {
    var box = typeof target === "string" ? qs(target) : target;
    if (!box) return null;
    if (typeof payload === "string" || text !== undefined) {
      return appendChatLine(box, payload == null ? "" : String(payload), text == null ? "" : String(text));
    }
    var log = box.classList.contains("mk-chat") ? qs(".mk-chat__log", box) : box;
    if (!log) return null;
    var data = payload || {};
    return appendChatLine(
      log,
      data.author == null ? "" : String(data.author),
      data.text == null ? "" : String(data.text)
    );
  }

  function initChat(root) {
    qsa("[data-mk-chat]", root).forEach(function (box) {
      if (stateOf(box).chat) return;
      stateOf(box).chat = true;
      var form = qs(".mk-chat__form", box);
      var field = qs(".mk-chat__field", box);
      var log = qs(".mk-chat__log", box);
      var key = (box.getAttribute("data-mk-chat-key") || "t").toLowerCase();
      var shortcut = (box.getAttribute("data-mk-chat-shortcut") || "alt").toLowerCase();
      var lastFocus = null;

      function open() {
        if (box.classList.contains("is-open")) return;
        qsa(".mk-chat.is-open").forEach(function (other) {
          if (other !== box && stateOf(other).chatClose) stateOf(other).chatClose(false);
        });
        lastFocus = document.activeElement;
        box.classList.add("is-open");
        box.setAttribute("aria-expanded", "true");
        if (field) field.focus({ preventScroll: true });
      }

      function close(restoreFocus) {
        if (!box.classList.contains("is-open")) return;
        box.classList.remove("is-open");
        box.setAttribute("aria-expanded", "false");
        if (
          restoreFocus !== false &&
          lastFocus &&
          lastFocus !== document.body &&
          lastFocus.focus
        ) {
          lastFocus.focus({ preventScroll: true });
        }
        lastFocus = null;
      }

      stateOf(box).chatClose = close;
      box.setAttribute("aria-expanded", "false");

      on(box, "click", function (event) {
        if (box.classList.contains("is-open")) return;
        if (event.target.closest && event.target.closest(".mk-chat__send")) return;
        open();
      });

      on(document, "keydown", function (event) {
        var tag = (event.target.tagName || "").toLowerCase();
        if (
          tag === "input" ||
          tag === "textarea" ||
          tag === "select" ||
          event.target.isContentEditable
        ) {
          if (event.key === "Escape") close(true);
          return;
        }
        if (event.key === "Escape") {
          close(true);
          return;
        }
        if (shortcut === "off" || shortcut === "false" || !key || event.repeat) return;
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (shortcut === "plain") {
          if (event.altKey) return;
        } else if (!event.altKey) {
          return;
        }
        if ((event.key || "").toLowerCase() === key) {
          event.preventDefault();
          if (!box.classList.contains("is-open") && qsa(".mk-chat.is-open").length) return;
          open();
        }
      });

      if (form && field && log) {
        on(form, "submit", function (event) {
          event.preventDefault();
          var value = (field.value || "").trim();
          if (!value) return;
          appendChatLine(log, "你", value);
          emit(box, "mk:chat-send", { value: value });
          field.value = "";
          close(true);
        });
      }
    });
  }

  function btnLoading(target, state) {
    var el = typeof target === "string" ? qs(target) : target;
    if (!el) return;
    var loading = state !== false;
    el.classList.toggle("is-loading", loading);
    el.setAttribute("aria-busy", loading ? "true" : "false");
    if (loading) {
      if (stateOf(el).loadingState) return;
      stateOf(el).loadingState = {
        disabled: el.disabled,
        ariaDisabled: el.getAttribute("aria-disabled")
      };
      if (el.tagName === "BUTTON" || el.tagName === "INPUT") el.disabled = true;
      else el.setAttribute("aria-disabled", "true");
      stateOf(el).loadingGuard = function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();
      };
      on(el, "click", stateOf(el).loadingGuard, true);
      return;
    }
    if (!stateOf(el).loadingState) return;
    if (stateOf(el).loadingGuard) {
      el.removeEventListener("click", stateOf(el).loadingGuard, true);
      stateOf(el).loadingGuard = null;
    }
    if (el.tagName === "BUTTON" || el.tagName === "INPUT") {
      el.disabled = !!stateOf(el).loadingState.disabled;
    }
    if (stateOf(el).loadingState.ariaDisabled == null) {
      el.removeAttribute("aria-disabled");
    } else {
      el.setAttribute("aria-disabled", stateOf(el).loadingState.ariaDisabled);
    }
    stateOf(el).loadingState = null;
  }

  function btnPressed(target, state) {
    var el = typeof target === "string" ? qs(target) : target;
    if (!el) return;
    el.setAttribute("aria-pressed", state === false ? "false" : "true");
  }

  function addToken(el, name, token) {
    if (!el || !token) return;
    var tokens = (el.getAttribute(name) || "").split(/\s+/).filter(Boolean);
    if (tokens.indexOf(token) === -1) tokens.push(token);
    el.setAttribute(name, tokens.join(" "));
  }

  function removeToken(el, name, token) {
    if (!el || !token) return;
    var tokens = (el.getAttribute(name) || "").split(/\s+/).filter(Boolean);
    var next = tokens.filter(function (value) {
      return value !== token;
    });
    if (next.length) el.setAttribute(name, next.join(" "));
    else el.removeAttribute(name);
  }

  function validate(form) {
    var el = typeof form === "string" ? qs(form) : form;
    if (!el) return false;
    var ok = true;
    var firstInvalid = null;
    qsa("input, textarea, select", el).forEach(function (field) {
      if (field.type === "hidden") return;
      var holder = closest(field, ".mk-field") || field.parentNode;
      var error = holder ? qs(".mk-error", holder) : null;
      if (!field.checkValidity()) {
        ok = false;
        if (!firstInvalid) firstInvalid = field;
        field.setAttribute("aria-invalid", "true");
        if (holder && !error) {
          error = document.createElement("span");
          error.className = "mk-error";
          error.setAttribute("data-mk-auto-error", "");
          holder.appendChild(error);
        }
        if (error) {
          if (!error.id) error.id = uid("mk-error");
          stateOf(field).errId = error.id;
          addToken(field, "aria-describedby", error.id);
          error.hidden = false;
          if (holder) holder.classList.remove("is-valid");
          if (field.validationMessage) error.textContent = field.validationMessage;
        }
      } else {
        field.removeAttribute("aria-invalid");
        if (stateOf(field).errId) {
          removeToken(field, "aria-describedby", stateOf(field).errId);
          stateOf(field).errId = null;
        }
        if (error) error.hidden = true;
        if (holder) holder.classList.add("is-valid");
      }
    });
    if (firstInvalid) firstInvalid.focus({ preventScroll: false });
    emit(el, ok ? "mk:validate" : "mk:invalid", { form: el });
    return ok;
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      try {
        area.value = text;
        area.setAttribute("readonly", "");
        area.setAttribute("aria-hidden", "true");
        area.style.position = "fixed";
        area.style.top = "-9999px";
        area.style.left = "-9999px";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        var copied = document.execCommand("copy");
        document.body.removeChild(area);
        if (copied) resolve();
        else reject(new Error("execCommand copy failed"));
      } catch (error) {
        if (area.parentNode) area.parentNode.removeChild(area);
        reject(error);
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  /* --------------------------------------------------------- 搜索面板 */
  function searchPalette(options) {
    options = options || {};
    var items = options.items || [];
    var root = document.createElement("div");
    var listId = uid("mk-search-list");
    var disposed = false;
    markGenerated(root);
    root.className = "mk-search-palette";
    root.innerHTML =
      '<div class="mk-search-palette__cover" data-mk-close></div>' +
      '<div class="mk-search-palette__panel" role="dialog" aria-modal="true" aria-label="搜索面板">' +
      '<input class="mk-search-palette__input" type="text" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="' +
      listId +
      '" aria-label="搜索组件或文档" autocomplete="off" spellcheck="false">' +
      '<ul class="mk-search-palette__list" id="' +
      listId +
      '" role="listbox" aria-label="搜索结果"></ul></div>';
    document.body.appendChild(root);
    var input = qs(".mk-search-palette__input", root);
    var list = qs(".mk-search-palette__list", root);
    var active = 0;
    var current = items.slice();

    input.placeholder = options.placeholder || "搜索组件或文档";
    var instance = overlayOf(root, {});

    function itemId(index) {
      return listId + "-opt-" + index;
    }

    function render() {
      list.innerHTML = "";
      current.forEach(function (item, index) {
        var li = document.createElement("li");
        li.className =
          "mk-search-palette__item" + (index === active ? " is-active" : "");
        li.id = itemId(index);
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", index === active ? "true" : "false");
        li.innerHTML =
          '<span class="mk-ico mk-ico--caret-right" aria-hidden="true"></span>' +
          '<span class="mk-search-palette__label"></span>';
        qs(".mk-search-palette__label", li).textContent = String(
          item.label == null ? "" : item.label
        );
        if (item.tag) {
          var badge = document.createElement("span");
          badge.className = "mk-badge";
          badge.textContent = item.tag;
          li.appendChild(badge);
        }
        on(li, "click", function () {
          choose(item);
        });
        list.appendChild(li);
      });
      if (!current.length) {
        var empty = document.createElement("li");
        empty.className = "mk-search-palette__item";
        empty.textContent = "无匹配结果";
        list.appendChild(empty);
        input.removeAttribute("aria-activedescendant");
      } else {
        input.setAttribute("aria-activedescendant", itemId(active));
        var activeItem = qs('[id="' + itemId(active) + '"]', list);
        if (activeItem) activeItem.scrollIntoView({ block: "nearest" });
      }
    }

    function dispose() {
      if (disposed) return;
      disposed = true;
      setTimeout(function () {
        if (root.parentNode) root.parentNode.removeChild(root);
      }, 230);
    }

    function choose(item) {
      if (!item) return;
      instance.close();
      if (typeof item.run === "function") item.run(item);
      emit(document, "mk:search", { item: item });
    }

    function filter() {
      var keyword = input.value.trim().toLowerCase();
      current = items.filter(function (item) {
        var label = String(item.label == null ? "" : item.label).toLowerCase();
        return !keyword || label.indexOf(keyword) > -1;
      });
      active = 0;
      render();
    }

    on(input, "input", filter);
    on(input, "keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (!current.length) return;
        active = Math.min(current.length - 1, active + 1);
        render();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (!current.length) return;
        active = Math.max(0, active - 1);
        render();
      } else if (event.key === "Home") {
        event.preventDefault();
        active = 0;
        render();
      } else if (event.key === "End") {
        event.preventDefault();
        active = Math.max(0, current.length - 1);
        render();
      } else if (event.key === "Enter") {
        event.preventDefault();
        if (current[active]) choose(current[active]);
      }
    });

    on(root, "mk:search-palette:close", dispose);
    render();
    instance.open();
    setTimeout(function () {
      if (instance.isOpen()) input.focus();
    }, 40);
    return publicOverlay(instance);
  }

  /* ------------------------------------------------------------- 组件初始化 */
  var dropdownTimers = new WeakMap();
  var dropdownIntents = new WeakMap();

  function dropdownHostOf(btn) {
    var target = btn.getAttribute("data-mk-target");
    var el = target ? qs(target) : null;
    if (el) return closest(el, ".mk-dropdown") || el;
    return closest(btn, ".mk-dropdown");
  }

  function dropdownAttr(host, name) {
    return host ? host.getAttribute(name) : null;
  }

  function dropdownDelay(host, name) {
    var value = parseInt(dropdownAttr(host, name), 10);
    if (!isFinite(value)) return 0;
    return Math.min(2000, Math.max(0, value));
  }

  function dropdownDisabled(host, btn) {
    if (!host) return true;
    if (
      host.classList.contains("is-disabled") ||
      host.hasAttribute("data-mk-disabled") ||
      host.getAttribute("aria-disabled") === "true"
    ) {
      return true;
    }
    return !!(btn && (btn.disabled || btn.getAttribute("aria-disabled") === "true"));
  }

  function dropdownModes(host) {
    var tokens = (dropdownAttr(host, "data-mk-trigger") || "click")
      .toLowerCase()
      .split(/[\s,]+/)
      .filter(function (token) { return token; });
    if (tokens.indexOf("hover") >= 0) return ["hover"];
    var modes = [];
    if (tokens.indexOf("click") >= 0) modes.push("click");
    if (tokens.indexOf("contextmenu") >= 0) modes.push("contextmenu");
    return modes.length ? modes : ["click"];
  }

  function dropdownAnchor(btn, event, atCursor) {
    if (atCursor && event && (event.clientX || event.clientY)) {
      return { x: event.clientX, y: event.clientY };
    }
    var rect = btn.getBoundingClientRect();
    return { x: rect.left, y: rect.bottom + 8 };
  }

  function setDropdownExpanded(host, open) {
    qsa("[data-mk-toggle='dropdown']").forEach(function (btn) {
      if (dropdownHostOf(btn) === host) btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function clearDropdownIntent(host) {
    var intent = dropdownIntents.get(host);
    if (!intent) return null;
    clearTimeout(intent.timer);
    dropdownIntents.delete(host);
    return intent.kind;
  }

  function clearDropdownCursor(host) {
    if (!host) return;
    host.classList.remove("is-at-cursor");
    host.style.removeProperty("--mk-dropdown-x");
    host.style.removeProperty("--mk-dropdown-y");
  }

  function placeDropdown(host, point) {
    if (!point) {
      clearDropdownCursor(host);
      return;
    }
    host.classList.add("is-at-cursor");
    host.style.setProperty("--mk-dropdown-x", point.x + "px");
    host.style.setProperty("--mk-dropdown-y", point.y + "px");
  }

  function fitDropdown(host) {
    if (!host.classList.contains("is-at-cursor")) return;
    var panel = qs(".mk-dropdown__panel", host);
    if (!panel) return;
    var margin = 8;
    var width = panel.offsetWidth;
    var height = panel.offsetHeight;
    var x = parseFloat(host.style.getPropertyValue("--mk-dropdown-x")) || 0;
    var y = parseFloat(host.style.getPropertyValue("--mk-dropdown-y")) || 0;
    if (x + width > window.innerWidth - margin) x = window.innerWidth - margin - width;
    if (y + height > window.innerHeight - margin) y = window.innerHeight - margin - height;
    x = Math.max(margin, x);
    y = Math.max(margin, y);
    host.style.setProperty("--mk-dropdown-x", x + "px");
    host.style.setProperty("--mk-dropdown-y", y + "px");
  }

  function openDropdown(host, point, notify) {
    if (!host || dropdownDisabled(host)) return false;
    clearDropdownIntent(host);
    var timer = dropdownTimers.get(host);
    if (timer) {
      clearTimeout(timer);
      dropdownTimers.delete(host);
    }
    qsa(".mk-dropdown").forEach(function (other) {
      if (other === host) return;
      clearDropdownIntent(other);
      if (other.classList.contains("is-open")) closeDropdown(other);
    });
    placeDropdown(host, point);
    host.classList.remove("is-closing");
    host.classList.add("is-open");
    setDropdownExpanded(host, true);
    if (point) {
      if (window.requestAnimationFrame) window.requestAnimationFrame(function () { fitDropdown(host); });
      else setTimeout(function () { fitDropdown(host); }, 0);
    }
    if (notify) emit(host, "mk:dropdown", { open: true });
    return true;
  }

  function closeDropdown(host, notify) {
    if (!host || dropdownTimers.has(host)) return;
    if (!host.classList.contains("is-open")) return;
    clearDropdownIntent(host);
    host.classList.add("is-closing");
    setDropdownExpanded(host, false);
    var timer = setTimeout(function () {
      host.classList.remove("is-open", "is-closing");
      clearDropdownCursor(host);
      dropdownTimers.delete(host);
    }, 160);
    dropdownTimers.set(host, timer);
    if (notify) emit(host, "mk:dropdown", { open: false });
  }

  function requestDropdownOpen(host, point, notify) {
    if (dropdownDisabled(host)) return false;
    clearDropdownIntent(host);
    if (dropdownTimers.has(host)) return openDropdown(host, point, notify);
    if (host.classList.contains("is-open")) {
      placeDropdown(host, point);
      return true;
    }
    var delay = dropdownDelay(host, "data-mk-open-delay");
    if (!delay) return openDropdown(host, point, notify);
    var timer = setTimeout(function () {
      dropdownIntents.delete(host);
      if (!dropdownDisabled(host)) openDropdown(host, point, notify);
    }, delay);
    dropdownIntents.set(host, { kind: "open", timer: timer });
    return true;
  }

  function requestDropdownClose(host, notify) {
    if (!host) return false;
    var pending = dropdownIntents.get(host);
    if (pending && pending.kind === "close") return true;
    clearDropdownIntent(host);
    if (!host.classList.contains("is-open") || dropdownTimers.has(host)) return false;
    var delay = dropdownDelay(host, "data-mk-close-delay");
    if (!delay) {
      closeDropdown(host, notify);
      return true;
    }
    var timer = setTimeout(function () {
      dropdownIntents.delete(host);
      closeDropdown(host, notify);
    }, delay);
    dropdownIntents.set(host, { kind: "close", timer: timer });
    return true;
  }

  function toggleDropdown(host, point, notify) {
    var pending = dropdownIntents.get(host);
    if (pending) {
      var kind = clearDropdownIntent(host);
      if (kind === "open") return false;
      return requestDropdownOpen(host, point, notify);
    }
    if (dropdownTimers.has(host)) return openDropdown(host, point, notify);
    if (host.classList.contains("is-open")) return requestDropdownClose(host, notify);
    return requestDropdownOpen(host, point, notify);
  }

  function initDropdownTrigger(btn) {
    var host = dropdownHostOf(btn);
    if (!host) return;
    var modes = dropdownModes(host);
    var clickMode = modes.indexOf("click") >= 0;
    var hoverMode = modes.indexOf("hover") >= 0;
    var contextMode = modes.indexOf("contextmenu") >= 0;
    var menu = qs(".mk-menu", host);
    var menuItems = menu ? qsa(".mk-menu__item", menu) : [];

    function enabledMenuItems() {
      return menuItems.filter(function (item) {
        return item.getAttribute("aria-disabled") !== "true";
      });
    }

    function focusMenuItem(index) {
      var items = enabledMenuItems();
      if (!items.length) return;
      if (index < 0) index = items.length - 1;
      if (index >= items.length) index = 0;
      menuItems.forEach(function (item) {
        item.tabIndex = -1;
      });
      items[index].tabIndex = 0;
      items[index].focus();
    }

    if (menu && once(menu, "mkMenuA11y")) {
      if (!menu.hasAttribute("role")) menu.setAttribute("role", "menu");
      if (!menu.hasAttribute("aria-label") && !menu.hasAttribute("aria-labelledby")) {
        var menuLabel = btn.textContent.trim();
        if (menuLabel) menu.setAttribute("aria-label", menuLabel);
      }
      if (!menu.hasAttribute("aria-orientation")) menu.setAttribute("aria-orientation", "vertical");
      menuItems.forEach(function (item) {
        if (!item.hasAttribute("role")) item.setAttribute("role", "menuitem");
        if (!item.hasAttribute("tabindex")) item.tabIndex = -1;
      });
      var panel = menu.parentElement;
      if (panel && panel.id) btn.setAttribute("aria-controls", panel.id);
      btn.setAttribute("aria-haspopup", "menu");
      on(menu, "keydown", function (event) {
        var item = closest(event.target, ".mk-menu__item");
        if (!item) return;
        var items = enabledMenuItems();
        var index = items.indexOf(item);
        var target = -1;
        if (event.key === "ArrowDown") target = index + 1;
        else if (event.key === "ArrowUp") target = index - 1;
        else if (event.key === "Home") target = 0;
        else if (event.key === "End") target = items.length - 1;
        else if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
          event.preventDefault();
          if (item.getAttribute("aria-disabled") === "true") return;
          item.click();
          return;
        } else if (event.key === "Tab") {
          requestDropdownClose(host, true);
          return;
        } else {
          return;
        }
        event.preventDefault();
        focusMenuItem(target);
      });
    }

    function keyToggle(event) {
      if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar" && event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      if (dropdownDisabled(host, btn)) return;
      event.preventDefault();
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        openDropdown(host, null, true);
        focusMenuItem(event.key === "ArrowDown" ? 0 : -1);
        return;
      }
      var wasOpen = host.classList.contains("is-open");
      if (wasOpen) {
        requestDropdownClose(host, true);
        return;
      }
      openDropdown(host, null, true);
      if (menu) focusMenuItem(0);
    }

    if (hoverMode) {
      var area = host.contains(btn) ? host : btn;
      on(area, "pointerenter", function (event) {
        if (dropdownDisabled(host, btn)) return;
        var point = host.hasAttribute("data-mk-at-cursor")
          ? dropdownAnchor(btn, event, true)
          : null;
        requestDropdownOpen(host, point, true);
      });
      on(area, "pointerleave", function (event) {
        if (event.relatedTarget && area.contains(event.relatedTarget)) return;
        if (host.hasAttribute("data-mk-keep-open")) {
          clearDropdownIntent(host);
          return;
        }
        requestDropdownClose(host, true);
      });
    }

    if (contextMode) {
      on(btn, "contextmenu", function (event) {
        if (dropdownDisabled(host, btn)) return;
        event.preventDefault();
        event.stopPropagation();
        toggleDropdown(host, dropdownAnchor(btn, event, true), true);
      });
    }

    if (clickMode) {
      on(btn, "click", function (event) {
        if (dropdownDisabled(host, btn)) return;
        event.stopPropagation();
        var point = host.hasAttribute("data-mk-at-cursor")
          ? dropdownAnchor(btn, event, true)
          : null;
        toggleDropdown(host, point, true);
      });
    }

    if (!clickMode || btn.tagName !== "BUTTON") on(btn, "keydown", keyToggle);

    if (once(host, "mkDropdownFocus")) {
      on(host, "focusout", function (event) {
        if (host.contains(event.relatedTarget)) return;
        requestDropdownClose(host, true);
      });
    }

    if (once(host, "mkDropdownItems")) {
      on(host, "click", function (event) {
        var item = closest(event.target, ".mk-menu__item");
        if (!item || !host.contains(item) || item.getAttribute("aria-disabled") === "true") return;
        if (host.hasAttribute("data-mk-keep-open")) return;
        var restoreFocus = document.activeElement === item;
        requestDropdownClose(host, true);
        if (restoreFocus) btn.focus();
      });
    }
  }

  function initToggles(root) {
    qsa("[data-mk-toggle]", root).forEach(function (btn) {
      var kind = btn.getAttribute("data-mk-toggle");
      if (kind !== "dropdown" && kind !== "modal" && kind !== "drawer" && kind !== "search-palette") {
        return;
      }
      if (!once(btn, "mkToggle")) return;
      if (kind === "dropdown") {
        initDropdownTrigger(btn);
        return;
      }
      on(btn, "click", function () {
        var target = btn.getAttribute("data-mk-target");
        if (!target) return;
        var targetEl = qs(target);
        if (!targetEl) return;
        var instance = overlayOf(targetEl, {
          static: targetEl.hasAttribute("data-mk-static"),
          type: kind
        });
        var expanded = instance.toggle().isOpen();
        btn.setAttribute("aria-expanded", expanded ? "true" : "false");
      });
    });
  }

  function initStaticSearchPalette(el, instance) {
    var input = qs(".mk-search-palette__input", el);
    var list = qs(".mk-search-palette__list", el);
    if (!input || !list || !once(el, "mkSearchDemo")) return;
    if (!list.id) list.id = uid("mk-search-list");
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-controls", list.id);
    var items = qsa(".mk-search-palette__item", list);
    var active = 0;
    items.forEach(function (item, index) {
      if (!item.id) item.id = list.id + "-opt-" + index;
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", "false");
    });

    function visibleItems() {
      return items.filter(function (item) {
        return !item.hidden;
      });
    }

    function paint() {
      var visible = visibleItems();
      items.forEach(function (item) {
        item.classList.remove("is-active");
        if (item.getAttribute("aria-selected") === "true") item.setAttribute("aria-selected", "false");
      });
      if (!visible.length) {
        input.removeAttribute("aria-activedescendant");
        return;
      }
      if (active >= visible.length) active = visible.length - 1;
      if (active < 0) active = 0;
      visible[active].classList.add("is-active");
      visible[active].setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", visible[active].id);
      try {
        visible[active].scrollIntoView({ block: "nearest" });
      } catch (error) {}
    }

    function filter() {
      var keyword = input.value.trim().toLowerCase();
      items.forEach(function (item) {
        item.hidden = !!keyword && item.textContent.toLowerCase().indexOf(keyword) === -1;
      });
      active = 0;
      paint();
    }

    function choose() {
      var visible = visibleItems();
      var item = visible[active];
      if (!item) return;
      var label = qs(".mk-search-palette__label", item);
      emit(el, "mk:search", {
        item: { label: label ? label.textContent.trim() : item.textContent.trim() }
      });
      instance.close();
    }

    on(input, "input", filter);
    on(input, "keydown", function (event) {
      var visible = visibleItems();
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (!visible.length) return;
        active = Math.min(visible.length - 1, active + 1);
        paint();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (!visible.length) return;
        active = Math.max(0, active - 1);
        paint();
      } else if (event.key === "Home") {
        event.preventDefault();
        active = 0;
        paint();
      } else if (event.key === "End") {
        event.preventDefault();
        active = Math.max(0, visible.length - 1);
        paint();
      } else if (event.key === "Enter") {
        event.preventDefault();
        choose();
      }
    });
    items.forEach(function (item) {
      on(item, "click", function () {
        var visible = visibleItems();
        active = visible.indexOf(item);
        if (active > -1) choose();
      });
    });
    on(el, "mk:search-palette:open", function () {
      input.value = "";
      filter();
      setTimeout(function () {
        if (instance.isOpen()) input.focus({ preventScroll: true });
      }, 40);
    });
    on(el, "mk:search-palette:close", function () {
      input.value = "";
      filter();
    });
    filter();
  }

  function initOverlayInstance(el) {
    if (!el.id) return null;
    var instance = overlayOf(el, { static: el.hasAttribute("data-mk-static") });
    if (el.classList.contains("mk-search-palette")) {
      initStaticSearchPalette(el, instance);
    }
    /* 抽屉内的链接在跳转后立即收起抽屉，避免遮罩残留 */
    if (el.classList.contains("mk-drawer")) {
      qsa("a[href]", el).forEach(function (link) {
        if (!once(link, "drawer-close")) return;
        on(link, "click", function () {
          instance.close();
        });
      });
    }
    if (el.classList.contains("is-open")) {
      el.classList.remove("is-open");
      instance.open();
    }
    return instance;
  }

  function initTabs(root) {
    function panelOf(tab) {
      var ref = tab.getAttribute("aria-controls") || tab.getAttribute("data-mk-tab") || "";
      var id = ref.replace(/^#/, "");
      if (!id) return null;
      return document.getElementById(id) || qs(ref);
    }

    qsa("[data-mk-tab]", root).forEach(function (btn) {
      if (!btn.id) btn.id = uid("mk-tab");
      var groupRef = btn.getAttribute("data-mk-tabs");
      var list = groupRef ? null : closest(btn, '[role="tablist"]');
      var scope = groupRef ? qs(groupRef) : list || closest(btn, ".mk-tabs");
      if (!scope) return;
      var panel = panelOf(btn);
      if (panel && !panel.hasAttribute("aria-labelledby")) {
        panel.setAttribute("aria-labelledby", btn.id);
      }
      if (!btn.getAttribute("aria-controls") && panel && panel.id) {
        btn.setAttribute("aria-controls", panel.id);
      }
      if (!once(btn, "mkTab")) return;

      function groupTabs() {
        return qsa('[role="tab"]', scope).filter(function (tab) {
          if (list) return closest(tab, '[role="tablist"]') === list;
          return closest(tab, ".mk-tabs") === scope;
        });
      }

      function activate(tab, shouldFocus) {
        if (!tab) return;
        var targetPanel = panelOf(tab);
        if (!targetPanel) return;
        var tabs = groupTabs();
        tabs.forEach(function (item) {
          var selected = item === tab;
          item.setAttribute("aria-selected", selected ? "true" : "false");
          item.setAttribute("tabindex", selected ? "0" : "-1");
          var related = panelOf(item);
          if (related) related.hidden = !selected;
        });
        targetPanel.hidden = false;
        if (shouldFocus) tab.focus({ preventScroll: true });
        var tabIndex = tabs.indexOf(tab);
        if (tabIndex === -1) tabIndex = qsa("[data-mk-tab]", scope).indexOf(tab);
        emit(scope, "mk:tab", {
          panel: tab.getAttribute("data-mk-tab") || targetPanel.id || "",
          index: tabIndex
        });
      }

      on(btn, "click", function () {
        activate(btn, false);
      });

      on(btn, "keydown", function (event) {
        var keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
        if (keys.indexOf(event.key) === -1) return;
        var tabs = groupTabs();
        var index = tabs.indexOf(btn);
        if (index === -1) return;
        event.preventDefault();
        var next = index;
        if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = tabs.length - 1;
        activate(tabs[next], true);
      });
    });

    qsa('[role="tablist"]', root).forEach(function (list) {
      var tabs = qsa('[role="tab"]', list).filter(function (tab) {
        return closest(tab, '[role="tablist"]') === list;
      });
      if (!tabs.length) return;
      var hasSelected = tabs.some(function (tab) {
        return tab.getAttribute("aria-selected") === "true";
      });
      if (!hasSelected) {
        var first = tabs[0];
        first.setAttribute("aria-selected", "true");
        first.setAttribute("tabindex", "0");
        var firstPanel = panelOf(first);
        if (firstPanel) firstPanel.hidden = false;
      }
    });
  }

  /* 逐帧插值：反向动画从当前高度续接，避免与 CSS 过渡、收尾定时器竞争 */
  function animateCollapse(el, open, collapseBox) {
    if (!el) return;
    if (open ? (!el.hidden && !el._mkCollapseRaf && !el.style.maxHeight) : el.hidden) {
      return;
    }

    var token = (el._mkCollapseToken || 0) + 1;
    el._mkCollapseToken = token;
    if (el._mkCollapseRaf) {
      window.cancelAnimationFrame(el._mkCollapseRaf);
      el._mkCollapseRaf = 0;
    }

    if (reducedMotion()) {
      el.style.maxHeight = "";
      el.style.opacity = "";
      el.style.overflow = "";
      if (collapseBox) {
        el.style.paddingTop = "";
        el.style.paddingBottom = "";
        el.style.borderTopWidth = "";
      }
      el.hidden = !open;
      return;
    }

    var computed = window.getComputedStyle(el);
    var rawDuration = String(computed.transitionDuration || "").split(",")[0].trim();
    var duration = parseFloat(rawDuration);
    if (!duration) {
      duration = el._mkCollapseDuration || 320;
    } else {
      if (rawDuration.indexOf("ms") < 0) duration *= 1000;
      el._mkCollapseDuration = duration;
    }

    var fromHidden = open && el.hidden;
    var fromHeight = fromHidden ? 0 : el.getBoundingClientRect().height;
    var fromPaddingTop = fromHidden ? 0 : parseFloat(computed.paddingTop) || 0;
    var fromPaddingBottom = fromHidden ? 0 : parseFloat(computed.paddingBottom) || 0;
    var fromBorder = fromHidden ? 0 : parseFloat(computed.borderTopWidth) || 0;
    var fromOpacity = fromHidden ? 0 : parseFloat(computed.opacity);
    if (isNaN(fromOpacity)) fromOpacity = 1;

    var toHeight = 0;
    var toPaddingTop = collapseBox ? 0 : fromPaddingTop;
    var toPaddingBottom = collapseBox ? 0 : fromPaddingBottom;
    var toBorder = collapseBox ? 0 : fromBorder;
    var toOpacity = open ? 1 : 0;

    el.style.transition = "none";

    if (open) {
      el.hidden = false;
      el.style.maxHeight = "none";
      if (collapseBox) {
        el.style.paddingTop = "";
        el.style.paddingBottom = "";
        el.style.borderTopWidth = "";
      }
      el.style.opacity = "";
      toHeight = el.getBoundingClientRect().height;
      var target = window.getComputedStyle(el);
      if (collapseBox) {
        toPaddingTop = parseFloat(target.paddingTop) || 0;
        toPaddingBottom = parseFloat(target.paddingBottom) || 0;
        toBorder = parseFloat(target.borderTopWidth) || 0;
      }
    }

    el.style.overflow = "hidden";
    el.style.maxHeight = fromHeight + "px";
    if (collapseBox) {
      el.style.paddingTop = fromPaddingTop + "px";
      el.style.paddingBottom = fromPaddingBottom + "px";
      el.style.borderTopWidth = fromBorder + "px";
    }
    el.style.opacity = String(fromOpacity);
    void el.offsetHeight;

    var startTime = 0;
    var ease = function (t) {
      var rest = 1 - t;
      return 1 - rest * rest * rest;
    };
    var frame = function (now) {
      if (el._mkCollapseToken !== token) return;
      if (!startTime) startTime = now;
      var progress = Math.min(1, (now - startTime) / duration);
      var eased = ease(progress);
      el.style.maxHeight = (fromHeight + (toHeight - fromHeight) * eased) + "px";
      el.style.opacity = String(
        fromOpacity + (toOpacity - fromOpacity) * eased
      );
      if (collapseBox) {
        el.style.paddingTop =
          (fromPaddingTop + (toPaddingTop - fromPaddingTop) * eased) + "px";
        el.style.paddingBottom =
          (fromPaddingBottom + (toPaddingBottom - fromPaddingBottom) * eased) + "px";
        el.style.borderTopWidth =
          (fromBorder + (toBorder - fromBorder) * eased) + "px";
      }
      if (progress < 1) {
        el._mkCollapseRaf = window.requestAnimationFrame(frame);
        return;
      }
      el._mkCollapseRaf = 0;
      el.style.maxHeight = "";
      el.style.opacity = "";
      el.style.overflow = "";
      if (collapseBox) {
        el.style.paddingTop = "";
        el.style.paddingBottom = "";
        el.style.borderTopWidth = "";
      }
      if (!open) el.hidden = true;
      el.style.transition = "";
    };
    el._mkCollapseRaf = window.requestAnimationFrame(frame);
  }

  function initAccordion(root) {
    qsa(".mk-accordion", root).forEach(function (group) {
      var triggers = qsa(".mk-accordion__trigger", group).filter(function (trigger) {
        return closest(trigger, ".mk-accordion") === group;
      });
      if (once(group, "mkAccInit")) {
        var openItems = qsa(".mk-accordion__item[data-mk-open]", group).filter(function (item) {
          return closest(item, ".mk-accordion") === group &&
            qs(".mk-accordion__trigger", item);
        });
        if (group.hasAttribute("data-mk-single") && openItems.length > 1) {
          openItems = openItems.slice(0, 1);
        }
        var firstTrigger = openItems.length
          ? qs(".mk-accordion__trigger", openItems[0])
          : null;
        if (group.hasAttribute("data-mk-single") && firstTrigger) {
          triggers.forEach(function (other) {
            if (other === firstTrigger) return;
            other.setAttribute("aria-expanded", "false");
            var otherPanel = document.getElementById(
              other.getAttribute("aria-controls")
            );
            if (otherPanel) otherPanel.hidden = true;
          });
        }
        openItems.forEach(function (item) {
          var trigger = qs(".mk-accordion__trigger", item);
          if (!trigger) return;
          trigger.setAttribute("aria-expanded", "true");
          var panel = document.getElementById(trigger.getAttribute("aria-controls"));
          if (panel) panel.hidden = false;
        });
      }
      triggers.forEach(function (trigger) {
        if (!once(trigger, "mkAcc")) return;
        on(trigger, "click", function () {
          var expanded = trigger.getAttribute("aria-expanded") === "true";
          if (group.hasAttribute("data-mk-single") && !expanded) {
            triggers.forEach(function (other) {
              if (other !== trigger) {
                other.setAttribute("aria-expanded", "false");
                var otherPanel = document.getElementById(
                  other.getAttribute("aria-controls")
                );
                if (otherPanel) animateCollapse(otherPanel, false, true);
              }
            });
          }
          trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
          var panel = document.getElementById(trigger.getAttribute("aria-controls"));
          if (panel) animateCollapse(panel, !expanded, true);
          emit(group, "mk:accordion", { open: !expanded });
        });
      });
    });
  }

  function initCarousel(root) {
    qsa(".mk-carousel", root).forEach(function (carousel) {
      if (!once(carousel, "mkCar")) return;
      var track = qs(".mk-carousel__track", carousel);
      var slides = qsa(".mk-carousel__slide", carousel);
      if (!track || !slides.length) return;
      var dots = qsa(".mk-carousel__dot", carousel);
      var index = 0;
      var timer = null;
      var delay = Number(carousel.getAttribute("data-mk-autoplay")) || 0;
      if (!isFinite(delay) || delay <= 0) delay = 0;
      else delay = Math.max(1000, delay);
      var paused = !!delay && reducedMotion();
      var pauseBtn = null;

      function setSlideFocusable(slide, enabled) {
        if (!slide) return;
        if (enabled) {
          slide.removeAttribute("inert");
          qsa("a[href], button, input, select, textarea, [tabindex]", slide).forEach(function (item) {
            var original = item.getAttribute("data-mk-carousel-tabindex");
            if (original == null) return;
            if (original === "") item.removeAttribute("tabindex");
            else item.setAttribute("tabindex", original);
            item.removeAttribute("data-mk-carousel-tabindex");
          });
          return;
        }
        slide.setAttribute("inert", "");
        qsa("a[href], button, input, select, textarea, [tabindex]", slide).forEach(function (item) {
          if (item.hasAttribute("data-mk-carousel-tabindex")) return;
          item.setAttribute(
            "data-mk-carousel-tabindex",
            item.getAttribute("tabindex") || ""
          );
          item.setAttribute("tabindex", "-1");
        });
      }

      function syncPause() {
        if (!pauseBtn) return;
        pauseBtn.textContent = paused ? "播放" : "暂停";
        pauseBtn.setAttribute("aria-label", paused ? "播放自动轮播" : "暂停自动轮播");
      }

      function go(next) {
        index = (next + slides.length) % slides.length;
        track.style.transform = "translateX(" + -index * 100 + "%)";
        dots.forEach(function (dot, i) {
          if (i === index) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });
        slides.forEach(function (slide, i) {
          var active = i === index;
          slide.setAttribute("aria-hidden", active ? "false" : "true");
          setSlideFocusable(slide, active);
        });
        emit(carousel, "mk:slide", { index: index });
      }

      function play() {
        if (!delay || paused) return;
        stop();
        timer = setInterval(function () {
          go(index + 1);
        }, delay);
      }

      function stop() {
        if (timer) clearInterval(timer);
        timer = null;
      }

      if (delay) {
        pauseBtn = document.createElement("button");
        pauseBtn.type = "button";
        pauseBtn.className = "mk-carousel__pause";
        markGenerated(pauseBtn);
        on(pauseBtn, "click", function () {
          paused = !paused;
          if (paused) stop();
          else play();
          syncPause();
        });
        carousel.appendChild(pauseBtn);
        syncPause();
      }

      dots.forEach(function (dot, i) {
        on(dot, "click", function () {
          go(i);
          if (!paused) play();
        });
      });
      var prev = qs(".mk-carousel__arrow--prev", carousel);
      var next = qs(".mk-carousel__arrow--next", carousel);
      if (prev) on(prev, "click", function () {
        go(index - 1);
        if (!paused) play();
      });
      if (next) on(next, "click", function () {
        go(index + 1);
        if (!paused) play();
      });
      on(carousel, "mouseenter", stop);
      on(carousel, "mouseleave", function () {
        if (!paused) play();
      });
      on(carousel, "focusin", stop);
      on(carousel, "focusout", function (event) {
        if (!paused && !carousel.contains(event.relatedTarget)) play();
      });
      go(0);
      play();
      stateOf(carousel).carousel = {
        go: go,
        stop: function () {
          paused = true;
          stop();
          syncPause();
        }
      };
    });
  }

  function initCopy(root) {
    qsa("[data-mk-copy]", root).forEach(function (btn) {
      if (!once(btn, "mkCopy")) return;
      on(btn, "click", function () {
        var value = btn.getAttribute("data-mk-copy");
        var text = "";
        if (value === "self") {
          text = btn.textContent;
        } else if (value && value.charAt(0) === "#") {
          var source = qs(value);
          text = source ? source.textContent : "";
        } else if (value) {
          text = value;
        } else {
          var block = closest(btn, ".mk-code, .mk-demo");
          var pre = block ? qs("pre", block) : null;
          text = pre ? pre.textContent : "";
        }
        copyText(text).then(
          function () {
            toast("已复制到剪贴板", { type: "success", duration: 1800 });
            emit(btn, "mk:copy", { text: text });
          },
          function () {
            toast("复制失败，请手动选择文本", { type: "error" });
          }
        );
      });
    });
  }

  /* ------------------------------------------------------------ 代码高亮 */
  function escCode(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function tok(name, text) {
    return '<span class="tok-' + name + '">' + escCode(text) + "</span>";
  }

  function highlightTag(tag) {
    var head = tag.match(/^<(\/)?\s*([A-Za-z][\w:.-]*)/);
    if (!head) return escCode(tag);
    var out = tok("punc", "<");
    var rest = tag.slice(head[0].length);
    if (head[1]) out += tok("punc", "/");
    out += tok("tag", head[2]);
    while (rest.length) {
      var ws = rest.match(/^\s+/);
      if (ws) {
        out += escCode(ws[0]);
        rest = rest.slice(ws[0].length);
        continue;
      }
      if (rest === "/>" || rest === ">") {
        out += tok("punc", rest);
        break;
      }
      var attr = rest.match(
        /^([A-Za-z_:][\w:.-]*)(\s*=\s*)?("[^"]*"|'[^']*'|[^\s>]+)?/
      );
      if (!attr || !attr[0]) {
        out += escCode(rest);
        break;
      }
      out += tok("attr", attr[1]);
      if (attr[2]) out += tok("punc", attr[2]);
      if (attr[3]) out += tok("str", attr[3]);
      rest = rest.slice(attr[0].length);
    }
    return out;
  }

  function tagEnd(src, start) {
    var quote = null;
    for (var j = start + 1; j < src.length; j += 1) {
      var c = src.charAt(j);
      if (quote) {
        if (c === quote && src.charAt(j - 1) !== "\\") quote = null;
      } else if (c === '"' || c === "'") {
        quote = c;
      } else if (c === ">") {
        return j;
      }
    }
    return -1;
  }

  function highlightHTML(src) {
    var out = "";
    var i = 0;
    while (i < src.length) {
      if (src.slice(i, i + 4) === "<!--") {
        var end = src.indexOf("-->", i + 4);
        end = end === -1 ? src.length : end + 3;
        out += tok("com", src.slice(i, end));
        i = end;
        continue;
      }
      if (src.charAt(i) === "<") {
        var gt = tagEnd(src, i);
        if (gt === -1) {
          out += escCode(src.slice(i));
          break;
        }
        out += highlightTag(src.slice(i, gt + 1));
        i = gt + 1;
        continue;
      }
      var next = src.indexOf("<", i);
      if (next === -1) next = src.length;
      out += escCode(src.slice(i, next));
      i = next;
    }
    return out;
  }

  function highlightValue(value) {
    var out = "";
    var re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|%|s|ms|deg|vh|vw|fr)?)/g;
    var last = 0;
    var m;
    while ((m = re.exec(value))) {
      out += escCode(value.slice(last, m.index));
      out += tok(m[2] ? "num" : "str", m[0]);
      last = m.index + m[0].length;
    }
    out += escCode(value.slice(last));
    return out;
  }

  function highlightCSS(src) {
    var out = "";
    var i = 0;
    var depth = 0;
    while (i < src.length) {
      if (src.slice(i, i + 2) === "/*") {
        var endCom = src.indexOf("*/", i + 2);
        endCom = endCom === -1 ? src.length : endCom + 2;
        out += tok("com", src.slice(i, endCom));
        i = endCom;
        continue;
      }
      var ch = src.charAt(i);
      if (ch === "}" || ch === "{") {
        out += tok("punc", ch);
        depth += ch === "{" ? 1 : -1;
        i += 1;
        continue;
      }
      var stop = depth === 0 ? /[{}]/ : /[;{}]/;
      var j = i;
      var quote = null;
      while (j < src.length) {
        var c = src.charAt(j);
        if (quote) {
          if (c === quote && src.charAt(j - 1) !== "\\") quote = null;
        } else if (c === '"' || c === "'") {
          quote = c;
        } else if (stop.test(c)) {
          break;
        }
        j += 1;
      }
      var chunk = src.slice(i, j);
      if (depth === 0) {
        out += chunk ? tok("sel", chunk) : "";
      } else {
        var colon = chunk.indexOf(":");
        if (colon > -1) {
          out += tok("prop", chunk.slice(0, colon));
          out += tok("punc", ":");
          out += highlightValue(chunk.slice(colon + 1));
        } else {
          out += escCode(chunk);
        }
        if (src.charAt(j) === ";") out += tok("punc", ";");
      }
      i = j + (src.charAt(j) === ";" ? 1 : 0);
    }
    return out;
  }

  function highlightJS(src) {
    var keywords = /^(var|let|const|function|return|if|else|for|while|do|switch|case|default|break|continue|new|class|extends|super|this|typeof|instanceof|null|undefined|true|false|try|catch|finally|throw|async|await|of|in|delete|void|yield)$/;
    var out = "";
    var i = 0;
    while (i < src.length) {
      var ch = src.charAt(i);
      if (src.slice(i, i + 2) === "//") {
        var lineEnd = src.indexOf("\n", i);
        lineEnd = lineEnd === -1 ? src.length : lineEnd;
        out += tok("com", src.slice(i, lineEnd));
        i = lineEnd;
        continue;
      }
      if (src.slice(i, i + 2) === "/*") {
        var blockEnd = src.indexOf("*/", i + 2);
        blockEnd = blockEnd === -1 ? src.length : blockEnd + 2;
        out += tok("com", src.slice(i, blockEnd));
        i = blockEnd;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "`") {
        var q = ch;
        var k = i + 1;
        while (k < src.length) {
          if (src.charAt(k) === q && src.charAt(k - 1) !== "\\") break;
          k += 1;
        }
        k = Math.min(k + 1, src.length);
        out += tok("str", src.slice(i, k));
        i = k;
        continue;
      }
      var num = src.slice(i).match(/^(?:0x[0-9a-fA-F]+|\d*\.?\d+)/);
      if (num) {
        out += tok("num", num[0]);
        i += num[0].length;
        continue;
      }
      var word = src.slice(i).match(/^[A-Za-z_$][\w$]*/);
      if (word) {
        out += keywords.test(word[0]) ? tok("kw", word[0]) : escCode(word[0]);
        i += word[0].length;
        continue;
      }
      out += /[{}\(\)\[\];,.]/.test(ch) ? tok("punc", ch) : escCode(ch);
      i += 1;
    }
    return out;
  }

  function detectLang(text) {
    if (/<\/?[A-Za-z][\w:-]*[\s/>]/.test(text)) return "html";
    if (/@media|@keyframes|:root\s*\{|[.#][\w-]+\s*[\{,]/.test(text)) return "css";
    if (/\b(function|const|let|var|return|document|window|MKUI)\b/.test(text)) return "js";
    return "text";
  }

  function highlight(code, lang) {
    if (lang === "html" || lang === "xml") return highlightHTML(code);
    if (lang === "css") return highlightCSS(code);
    if (lang === "js" || lang === "javascript") return highlightJS(code);
    return escCode(code);
  }

  function initCode(root) {
    qsa(".mk-code", root).forEach(function (el) {
      if (!once(el, "mkCode")) return;
      var declared = (el.getAttribute("data-lang") || "").toLowerCase();
      var lang = declared || detectLang(el.textContent);
      if (!lang || lang === "text" || lang === "plain") return;
      el.innerHTML = highlight(el.textContent, lang);
      el.setAttribute("data-lang", lang);
      el.setAttribute("data-highlighted", "true");
    });
  }

  function initDismiss(root) {
    qsa("[data-mk-dismiss]", root).forEach(function (btn) {
      if (!once(btn, "mkDismiss")) return;
      on(btn, "click", function () {
        var selector = btn.getAttribute("data-mk-dismiss");
        var target = closest(btn, selector || ".mk-achieve, .mk-chip, .mk-banner");
        if (target && target.parentNode) {
          if (target.classList.contains("is-closing")) return;
          target.classList.add("is-closing");
          emit(target, "mk:dismiss", { element: target });
          setTimeout(function () {
            if (target.parentNode) target.parentNode.removeChild(target);
          }, 180);
        }
      });
    });
  }

  function initTips(root) {
    function bindTip(el) {
      el.classList.add("mk-tip");
      var pos = el.getAttribute("data-mk-tip-pos");
      if (pos === "bottom") el.classList.add("mk-tip--bottom");
      if (!once(el, "mkTipA11y")) return;
      var text = el.getAttribute("data-mk-tip") || "";
      if (!text) return;
      var tip = document.createElement("span");
      tip.id = uid("mk-tip");
      tip.className = "mk-sr-only";
      tip.setAttribute("role", "tooltip");
      tip.textContent = text;
      el.appendChild(tip);
      addToken(el, "aria-describedby", tip.id);
    }

    qsa("[data-mk-tip]", root).forEach(bindTip);
    qsa("[data-mk-tip-item]", root).forEach(function (el) {
      bindTip(el);
      el.classList.add("mk-tip--item");
    });
  }

  /* 瞬时跳转：临时关掉 CSS 的平滑滚动，避免与 scroll-behavior: smooth 冲突 */
  function initTable(root) {
    qsa("table.mk-table", root).forEach(function (table) {
      if (!once(table, "mkTable")) return;
      qsa("th[data-mk-sort]", table).forEach(function (th) {
        th.tabIndex = 0;
        function sortColumn() {
          var body = qs("tbody", table);
          if (!body) return;
          var nextDesc =
            th.getAttribute("aria-sort") === "ascending" ||
            th.classList.contains("is-sorted-asc");
          var column = th.cellIndex > -1
            ? th.cellIndex
            : Array.prototype.indexOf.call(th.parentNode.children, th);
          qsa("th[data-mk-sort]", table).forEach(function (other) {
            other.classList.remove("is-sorted-asc", "is-sorted-desc");
            other.removeAttribute("aria-sort");
          });
          th.classList.add(nextDesc ? "is-sorted-desc" : "is-sorted-asc");
          th.setAttribute("aria-sort", nextDesc ? "descending" : "ascending");
          var rows = Array.prototype.slice.call(body.children).filter(function (row) {
            return row.tagName === "TR";
          });
          rows.sort(function (a, b) {
            var cellA = a.children[column];
            var cellB = b.children[column];
            var explicitA = cellA ? cellA.getAttribute("data-sort-value") : null;
            var explicitB = cellB ? cellB.getAttribute("data-sort-value") : null;
            var valueA = explicitA != null ? explicitA : cellA ? cellA.textContent.trim() : "";
            var valueB = explicitB != null ? explicitB : cellB ? cellB.textContent.trim() : "";
            var numberA = /^-?\d+(\.\d+)?$/.test(valueA);
            var numberB = /^-?\d+(\.\d+)?$/.test(valueB);
            if (numberA && numberB) {
              var diff = Number(valueA) - Number(valueB);
              return nextDesc ? -diff : diff;
            }
            return nextDesc
              ? valueB.localeCompare(valueA, "zh-Hans-CN")
              : valueA.localeCompare(valueB, "zh-Hans-CN");
          });
          rows.forEach(function (row) {
            body.appendChild(row);
          });
          emit(table, "mk:sort", { column: column, desc: nextDesc });
        }
        on(th, "click", sortColumn);
        on(th, "keydown", function (event) {
          if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") return;
          event.preventDefault();
          sortColumn();
        });
      });

      var all = qs("[data-mk-select-all]", table);
      var rowsBoxes = qsa("[data-mk-select-row]", table);
      if (all) {
        on(all, "change", function () {
          rowsBoxes.forEach(function (box) {
            box.checked = all.checked;
            var row = closest(box, "tr");
            if (row) row.classList.toggle("is-selected", all.checked);
          });
        });
      }
      rowsBoxes.forEach(function (box) {
        on(box, "change", function () {
          var row = closest(box, "tr");
          if (row) row.classList.toggle("is-selected", box.checked);
          if (all) {
            all.checked = rowsBoxes.every(function (item) { return item.checked; });
            all.indeterminate =
              rowsBoxes.some(function (item) { return item.checked; }) && !all.checked;
          }
        });
      });
    });
  }

  function initStepper(root) {
    qsa(".mk-stepper", root).forEach(function (stepper) {
      if (!once(stepper, "mkStep")) return;
      var input = qs(".mk-stepper__input", stepper);
      if (!input) return;
      function apply(delta) {
        var min = input.min !== "" ? Number(input.min) : -Infinity;
        var max = input.max !== "" ? Number(input.max) : Infinity;
        var step = Number(input.step) || 1;
        var value = clamp((Number(input.value) || 0) + delta * step, min, max);
        input.value = value;
        emit(stepper, "mk:change", { value: value });
      }
      qsa("[data-step]", stepper).forEach(function (btn) {
        on(btn, "click", function () {
          apply(Number(btn.getAttribute("data-step")) || 0);
        });
      });
      on(input, "change", function () {
        var min = input.min !== "" ? Number(input.min) : -Infinity;
        var max = input.max !== "" ? Number(input.max) : Infinity;
        input.value = clamp(Number(input.value) || 0, min, max);
        emit(stepper, "mk:change", { value: Number(input.value) });
      });
    });
  }

  function initSegmented(root) {
    qsa(".mk-segmented", root).forEach(function (group) {
      if (!once(group, "mkSeg")) return;

      var items = Array.prototype.slice
        .call(group.children)
        .filter(function (node) {
          return node.tagName === "BUTTON" || node.tagName === "A";
        });
      if (!items.length) return;

      var buttons = items.filter(function (item) {
        return item.tagName === "BUTTON";
      });
      var mode = (group.getAttribute("data-mk-mode") || "single").toLowerCase();
      var isMultiple = mode === "multiple";
      var groupDisabled =
        group.hasAttribute("data-mk-disabled") ||
        group.getAttribute("aria-disabled") === "true";

      if (
        !group.hasAttribute("role") ||
        group.getAttribute("role") === "tablist"
      ) {
        group.setAttribute("role", "group");
      }
      if (groupDisabled) {
        group.classList.add("is-disabled");
        group.setAttribute("aria-disabled", "true");
      }

      items.forEach(function (item) {
        if (item.tagName === "BUTTON" && !item.hasAttribute("type")) {
          item.type = "button";
        }
        if (
          item.hasAttribute("data-mk-loading") ||
          item.classList.contains("is-loading")
        ) {
          item.classList.add("is-loading");
          item.setAttribute("aria-busy", "true");
        }
      });

      function isDisabled(item) {
        return (
          groupDisabled ||
          item.disabled ||
          item.getAttribute("aria-disabled") === "true" ||
          item.classList.contains("is-loading")
        );
      }

      function valueOf(item) {
        var value = item.getAttribute("data-value");
        if (value != null) return value;
        var label = qs(".mk-segmented__label", item);
        if (label) return label.textContent.trim();
        var copy = item.cloneNode(true);
        qsa(".mk-ico", copy).forEach(function (icon) {
          if (icon.parentNode) icon.parentNode.removeChild(icon);
        });
        return copy.textContent.trim();
      }

      function pressedItems() {
        return buttons.filter(function (item) {
          return item.getAttribute("aria-pressed") === "true";
        });
      }

      function setPressed(item, pressed) {
        if (item.tagName !== "BUTTON") return;
        item.setAttribute("aria-pressed", pressed ? "true" : "false");
        item.classList.toggle("is-active", pressed);
      }

      function updateTabindex() {
        var enabledButtons = buttons.filter(function (item) {
          return !isDisabled(item);
        });
        var selected = pressedItems();
        var focusTarget =
          selected.length && !isDisabled(selected[0])
            ? selected[0]
            : enabledButtons[0];

        items.forEach(function (item) {
          if (isDisabled(item)) {
            item.tabIndex = -1;
            return;
          }
          if (item.tagName === "A") {
            item.tabIndex = 0;
            return;
          }
          if (isMultiple) {
            item.tabIndex = 0;
            return;
          }
          item.tabIndex = item === focusTarget ? 0 : -1;
        });
      }

      function notify() {
        var values = pressedItems().map(valueOf);
        if (isMultiple) {
          emit(group, "mk:change", {
            value: values.join(","),
            values: values
          });
        } else {
          emit(group, "mk:change", { value: values.length ? values[0] : "" });
        }
      }

      function selectButton(item, notifyEvent) {
        if (isMultiple || item.tagName !== "BUTTON" || isDisabled(item)) return;
        if (item.getAttribute("aria-pressed") === "true") {
          updateTabindex();
          return;
        }
        buttons.forEach(function (button) {
          setPressed(button, button === item);
        });
        updateTabindex();
        if (notifyEvent) notify();
      }

      function toggleButton(item, notifyEvent) {
        if (!isMultiple || item.tagName !== "BUTTON" || isDisabled(item)) return;
        setPressed(item, item.getAttribute("aria-pressed") !== "true");
        updateTabindex();
        if (notifyEvent) notify();
      }

      buttons.forEach(function (item) {
        var pressed =
          item.getAttribute("aria-pressed") === "true" ||
          item.getAttribute("aria-selected") === "true" ||
          item.classList.contains("is-active");
        setPressed(item, pressed);
        item.removeAttribute("aria-selected");
      });

      if (!isMultiple) {
        var selected = pressedItems();
        var chosen = selected.length ? selected[selected.length - 1] : null;
        buttons.forEach(function (item) {
          setPressed(item, item === chosen);
        });
      }

      updateTabindex();

      items.forEach(function (item) {
        on(item, "click", function (event) {
          if (isDisabled(item)) {
            event.preventDefault();
            event.stopImmediatePropagation();
            return;
          }
          if (item.tagName === "A") return;
          event.preventDefault();
          if (isMultiple) toggleButton(item, true);
          else selectButton(item, true);
          item.focus();
        });
      });

      buttons.forEach(function (item) {
        on(item, "keydown", function (event) {
          if (isDisabled(item)) return;
          var enabled = buttons.filter(function (button) {
            return !isDisabled(button);
          });
          var index = enabled.indexOf(item);
          if (index < 0) return;
          var next = null;
          if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            next = enabled[(index + 1) % enabled.length];
          } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            next = enabled[(index - 1 + enabled.length) % enabled.length];
          } else if (event.key === "Home") {
            next = enabled[0];
          } else if (event.key === "End") {
            next = enabled[enabled.length - 1];
          }
          if (!next) return;
          event.preventDefault();
          next.focus();
          if (!isMultiple) selectButton(next, true);
        });
      });
    });
  }

  function initRange(root) {
    qsa("[data-mk-range]", root).forEach(function (wrap) {
      if (!once(wrap, "mkRange")) return;
      var track = qs(".mk-range__track", wrap);
      var fill = qs(".mk-range__fill", wrap);
      var thumbs = qsa(".mk-range__thumb", wrap);
      if (!track || thumbs.length < 2) return;
      var minAttr = wrap.getAttribute("data-min");
      var maxAttr = wrap.getAttribute("data-max");
      var stepAttr = wrap.getAttribute("data-step");
      var min = minAttr === null ? 0 : Number(minAttr);
      var max = maxAttr === null ? 100 : Number(maxAttr);
      var step = stepAttr === null ? 1 : Number(stepAttr);
      if (!isFinite(min)) min = 0;
      if (!isFinite(max)) max = 100;
      if (max <= min) max = min + 1;
      if (!isFinite(step) || step <= 0) step = 1;
      function quantize(value) {
        if (!isFinite(value)) value = min;
        var snapped = min + Math.round((value - min) / step) * step;
        return Number(clamp(snapped, min, max).toFixed(step < 1 ? 4 : 0));
      }
      var startAttr = wrap.getAttribute("data-start");
      var endAttr = wrap.getAttribute("data-end");
      var values = [
        quantize(startAttr === null ? min : Number(startAttr)),
        quantize(endAttr === null ? max : Number(endAttr))
      ];
      if (values[0] > values[1]) values.reverse();
      var suffix = wrap.getAttribute("data-suffix") || "";
      var output = qs(".mk-range__value", wrap);
      var disabled = wrap.hasAttribute("data-disabled") || wrap.getAttribute("aria-disabled") === "true";
      var indicatorOn = wrap.hasAttribute("data-indicator");
      var ticksOn = wrap.hasAttribute("data-ticks");
      var indicators = [];
      var ticks = null;

      wrap.classList.toggle("mk-range--indicator", indicatorOn);
      wrap.classList.toggle("mk-range--ticks", ticksOn);
      wrap.classList.toggle("mk-range--disabled", disabled);
      if (disabled) wrap.setAttribute("aria-disabled", "true");

      if (indicatorOn) {
        for (var i = 0; i < 2; i += 1) {
          var bubble = document.createElement("span");
          bubble.className = "mk-range__indicator";
          bubble.setAttribute("aria-hidden", "true");
          track.appendChild(bubble);
          indicators.push(bubble);
        }
      }
      if (ticksOn) {
        ticks = qs(".mk-range__ticks", track);
        if (!ticks) {
          ticks = document.createElement("span");
          ticks.className = "mk-range__ticks";
          ticks.setAttribute("aria-hidden", "true");
          track.appendChild(ticks);
        }
        fillTicks(ticks, wrap.getAttribute("data-ticks"));
      }

      function place() {
        var pctA = ((values[0] - min) / (max - min)) * 100;
        var pctB = ((values[1] - min) / (max - min)) * 100;
        thumbs[0].style.left = pctA + "%";
        thumbs[1].style.left = pctB + "%";
        if (fill) {
          fill.style.left = pctA + "%";
          fill.style.width = Math.max(0, pctB - pctA) + "%";
        }
        thumbs[0].setAttribute("aria-valuenow", values[0]);
        thumbs[0].setAttribute("aria-valuemin", Math.min(min, values[0]));
        thumbs[0].setAttribute("aria-valuemax", Math.max(values[0], values[1]));
        thumbs[1].setAttribute("aria-valuenow", values[1]);
        thumbs[1].setAttribute("aria-valuemin", Math.min(values[0], values[1]));
        thumbs[1].setAttribute("aria-valuemax", Math.max(max, values[1]));
        thumbs[0].setAttribute("aria-valuetext", values[0] + suffix);
        thumbs[1].setAttribute("aria-valuetext", values[1] + suffix);
        if (output) output.textContent = values[0] + suffix + " – " + values[1] + suffix;
        if (indicators[0]) {
          indicators[0].textContent = values[0] + suffix;
          placeBubble(indicators[0], pctA, track.clientWidth, 0);
        }
        if (indicators[1]) {
          indicators[1].textContent = values[1] + suffix;
          placeBubble(indicators[1], pctB, track.clientWidth, 0);
        }
      }

      function showIndicators(open) {
        indicators.forEach(function (bubble) {
          bubble.classList.toggle("is-visible", open);
        });
      }

      function move(index, clientX) {
        if (disabled) return;
        var rect = track.getBoundingClientRect();
        var ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
        var raw = min + ratio * (max - min);
        var value = quantize(raw);
        value = clamp(value, index === 0 ? min : values[0], index === 0 ? values[1] : max);
        values[index] = value;
        place();
        showIndicators(true);
        emit(wrap, "mk:input", { values: values.slice() });
      }

      var dragging = false;

      thumbs.forEach(function (thumb, index) {
        thumb.setAttribute("tabindex", disabled ? "-1" : "0");
        thumb.setAttribute("role", "slider");
        thumb.setAttribute("aria-orientation", "horizontal");
        thumb.setAttribute("aria-disabled", disabled ? "true" : "false");
        on(thumb, "pointerdown", function (event) {
          if (disabled) return;
          event.preventDefault();
          var pointerId = event.pointerId;
          dragging = true;
          thumb.setPointerCapture(pointerId);
          showIndicators(true);
          function onMove(moveEvent) {
            move(index, moveEvent.clientX);
          }
          function finish(commit) {
            dragging = false;
            thumb.removeEventListener("pointermove", onMove);
            thumb.removeEventListener("pointerup", onUp);
            thumb.removeEventListener("pointercancel", onCancel);
            showIndicators(false);
            if (commit) emit(wrap, "mk:change", { values: values.slice() });
            if (thumb.hasPointerCapture && thumb.hasPointerCapture(pointerId)) {
              thumb.releasePointerCapture(pointerId);
            }
          }
          function onUp() {
            finish(true);
          }
          function onCancel() {
            finish(false);
          }
          on(thumb, "pointermove", onMove);
          on(thumb, "pointerup", onUp);
          on(thumb, "pointercancel", onCancel);
        });
        on(thumb, "blur", function () {
          showIndicators(false);
        });
        on(thumb, "keydown", function (event) {
          if (disabled) return;
          var target = null;
          if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            target = values[index] + step;
          } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            target = values[index] - step;
          } else if (event.key === "Home") {
            target = index === 0 ? min : values[0];
          } else if (event.key === "End") {
            target = index === 0 ? values[1] : max;
          }
          if (target === null) return;
          event.preventDefault();
          values[index] = clamp(
            quantize(target),
            index === 0 ? min : values[0],
            index === 0 ? values[1] : max
          );
          place();
          showIndicators(true);
          emit(wrap, "mk:change", { values: values.slice() });
        });
        on(thumb, "keyup", function () {
          showIndicators(false);
        });
      });

      on(wrap, "pointerleave", function () {
        if (!dragging) showIndicators(false);
      });

      place();
      if (indicatorOn && window.ResizeObserver) {
        stateOf(wrap).rangeRO = new ResizeObserver(place);
        stateOf(wrap).rangeRO.observe(track);
      } else if (indicatorOn) {
        on(window, "resize", place);
      }
    });
  }

  function initSlider(root) {
    qsa(".mk-slider", root).forEach(function (wrap) {
      if (!once(wrap, "mkSlider")) return;
      var input = qs(".mk-slider__input", wrap);
      if (!input) return;
      var output = qs(".mk-slider__value", wrap);
      var suffix = wrap.getAttribute("data-suffix") || "";
      var control = qs(".mk-slider__control", wrap);
      if (!control) {
        control = document.createElement("div");
        control.className = "mk-slider__control";
        input.parentNode.insertBefore(control, input);
        control.appendChild(input);
      }
      var indicator = qs(".mk-slider__indicator", control);
      var ticks = qs(".mk-slider__ticks", control);
      var indicatorOn = wrap.hasAttribute("data-indicator") || !!indicator;
      var ticksOn = wrap.hasAttribute("data-ticks") || !!ticks;

      wrap.classList.toggle("mk-slider--indicator", indicatorOn);
      wrap.classList.toggle("mk-slider--ticks", ticksOn);
      if (indicatorOn) {
        if (!indicator) {
          indicator = document.createElement("span");
          indicator.className = "mk-slider__indicator";
          indicator.setAttribute("aria-hidden", "true");
        }
        control.appendChild(indicator);
      }
      if (ticksOn) {
        if (!ticks) {
          ticks = document.createElement("span");
          ticks.className = "mk-slider__ticks";
          ticks.setAttribute("aria-hidden", "true");
        }
        control.appendChild(ticks);
        fillTicks(ticks, wrap.getAttribute("data-ticks"));
      }

      function showIndicator(open) {
        if (indicator) indicator.classList.toggle("is-visible", open);
      }

      function syncDisabled() {
        var off = !!input.disabled;
        wrap.classList.toggle("mk-slider--disabled", off);
        input.setAttribute("aria-disabled", off ? "true" : "false");
        if (off) showIndicator(false);
      }

      function sync() {
        var min = Number(input.min || 0);
        var max = Number(input.max || 100);
        var pct = max > min ? ((Number(input.value) - min) / (max - min)) * 100 : 0;
        pct = clamp(pct, 0, 100);
        wrap.style.setProperty("--mk-fill", pct.toFixed(2) + "%");
        if (output) output.textContent = input.value + suffix;
        if (indicator) {
          indicator.textContent = input.value + suffix;
          placeBubble(indicator, pct, control.clientWidth || input.clientWidth, 20);
        }
        input.setAttribute("aria-valuetext", input.value + suffix);
      }

      on(input, "input", function () {
        sync();
        if (!input.disabled) showIndicator(true);
        emit(wrap, "mk:input", { value: Number(input.value) });
      });
      on(input, "change", function () {
        sync();
        emit(wrap, "mk:change", { value: Number(input.value) });
      });
      on(input, "pointerup", function () {
        showIndicator(false);
      });
      on(input, "keyup", function () {
        showIndicator(false);
      });
      on(input, "blur", function () {
        showIndicator(false);
      });
      on(wrap, "pointerleave", function () {
        showIndicator(false);
      });
      if (window.MutationObserver) {
        new MutationObserver(syncDisabled).observe(input, {
          attributes: true,
          attributeFilter: ["disabled"]
        });
      }
      if (window.ResizeObserver) {
        stateOf(wrap).sliderRO = new ResizeObserver(sync);
        stateOf(wrap).sliderRO.observe(control);
      } else {
        on(window, "resize", sync);
      }
      syncDisabled();
      sync();
    });
  }

  /* 半选态：indeterminate 只能以 property 写入，用 data-mk-indeterminate 声明，用户操作后自动清除 */
  function initIndeterminate(root) {
    qsa("[data-mk-indeterminate]", root).forEach(function (box) {
      if (!once(box, "mkIndeterminate")) return;
      box.indeterminate = true;
      on(box, "change", function () {
        box.indeterminate = false;
      });
    });
  }

  function initPassword(root) {
    qsa("[data-mk-password-toggle]", root).forEach(function (btn) {
      if (!once(btn, "mkPwd")) return;
      on(btn, "click", function () {
        var field = closest(btn, ".mk-input-group") || btn.parentNode;
        var input = qs("input", field);
        if (!input) return;
        var visible = input.type === "password";
        input.type = visible ? "text" : "password";
        btn.setAttribute("aria-pressed", visible ? "true" : "false");
        btn.setAttribute("aria-label", visible ? "隐藏密码" : "显示密码");
      });
    });
  }

  function initSelect(root) {
    qsa(".mk-select-wrap .mk-select", root).forEach(function (select) {
      if (!once(select, "mkSelect")) return;
      var wrap = closest(select, ".mk-select-wrap");
      if (!wrap) return;

      function attr(name) {
        var value = select.getAttribute(name);
        return value != null ? value : wrap.getAttribute(name);
      }

      var isMultiple = select.multiple;
      if (!isMultiple && select.hasAttribute("size")) return;

      var prefix = qs(".mk-select__prefix", wrap);
      var suffix = qs(".mk-select__suffix", wrap);
      var placeholderText = attr("data-mk-placeholder") || (isMultiple ? "请选择" : "");
      var clearableRequested =
        select.hasAttribute("data-mk-clearable") ||
        wrap.hasAttribute("data-mk-clearable");
      var maxTags = clamp(Number(attr("data-mk-max-tags")) || 3, 1, 6);

      if (
        select.hasAttribute("data-mk-readonly") ||
        wrap.hasAttribute("data-mk-readonly") ||
        wrap.getAttribute("aria-readonly") === "true"
      ) {
        select.setAttribute("aria-readonly", "true");
      }

      var listId = (select.id || "mk-select-" + (++mkSelectSeq)) + "-listbox";
      var list = document.createElement("ul");
      list.className = "mk-select__list";
      list.id = listId;
      list.hidden = true;
      list.setAttribute("aria-hidden", "true");

      var label = select.labels && select.labels.length ? select.labels[0] : null;
      document.body.appendChild(list);

      var display = null;
      var tagsBox = null;
      var placeholderEl = null;
      var singleValue = null;
      var clearBtn = null;

      if (isMultiple) {
        wrap.classList.add("is-multiple");
        display = document.createElement("div");
        display.className = "mk-select__display";
        display.setAttribute("aria-hidden", "true");
        tagsBox = document.createElement("span");
        tagsBox.className = "mk-select__tags";
        placeholderEl = document.createElement("span");
        placeholderEl.className = "mk-select__placeholder";
        display.appendChild(tagsBox);
        display.appendChild(placeholderEl);
        wrap.insertBefore(display, select);
      } else {
        if (placeholderText) {
          placeholderEl = document.createElement("span");
          placeholderEl.className = "mk-select__placeholder";
          placeholderEl.setAttribute("aria-hidden", "true");
          placeholderEl.textContent = placeholderText;
          placeholderEl.hidden = true;
          wrap.insertBefore(placeholderEl, select);
        }
        singleValue = document.createElement("span");
        singleValue.className = "mk-select__value";
        singleValue.setAttribute("aria-hidden", "true");
        singleValue.hidden = true;
        wrap.insertBefore(singleValue, select);
      }

      if (clearableRequested) {
        clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "mk-select__clear";
        clearBtn.setAttribute("aria-label", "清空选择");
        clearBtn.hidden = true;
        var clearIcon = document.createElement("span");
        clearIcon.className = "mk-ico mk-ico--close";
        clearIcon.setAttribute("aria-hidden", "true");
        clearBtn.appendChild(clearIcon);
        wrap.insertBefore(clearBtn, select);
      }

      select.removeAttribute("aria-haspopup");
      select.removeAttribute("aria-controls");
      select.removeAttribute("aria-expanded");
      select.removeAttribute("aria-activedescendant");

      var optionRows = [];
      var activeIndex = -1;
      var isOpen = false;
      var hideTimer = 0;
      var openTimer = 0;
      var panelAnchorTop = 0;
      var panelUp = false;
      var panelMinHeight = 0;
      var typeBuffer = "";
      var typeTimer = 0;
      var cleanups = [];

      function listen(el, type, fn, opts) {
        cleanups.push(on(el, type, fn, opts));
      }

      function isReadonly() {
        return (
          select.getAttribute("aria-readonly") === "true" ||
          select.hasAttribute("data-mk-readonly") ||
          wrap.hasAttribute("data-mk-readonly") ||
          wrap.getAttribute("aria-readonly") === "true"
        );
      }

      function isAlignEnd() {
        var value = attr("data-mk-align");
        return value === "end" || value === "right";
      }

      function getPlacement() {
        var value = attr("data-mk-placement");
        return value === "top" || value === "bottom" ? value : "auto";
      }

      function hasValue() {
        if (isMultiple) {
          for (var i = 0; i < select.options.length; i += 1) {
            if (select.options[i].selected) return true;
          }
          return false;
        }
        if (select.selectedIndex < 0) return false;
        var option = select.options[select.selectedIndex];
        return !!(option && option.value !== "");
      }

      function syncDisplay() {
        if (!display) return;
        var selected = Array.prototype.slice.call(select.selectedOptions || []);
        tagsBox.innerHTML = "";
        tagsBox.hidden = selected.length === 0;
        placeholderEl.hidden = selected.length > 0;
        placeholderEl.textContent = placeholderText || "请选择";
        display.title = selected
          .map(function (option) {
            return option.label || option.text || "";
          })
          .join("、");

        selected.slice(0, maxTags).forEach(function (option) {
          var tag = document.createElement("span");
          tag.className = "mk-select__tag";
          tag.textContent = option.label || option.text;
          tagsBox.appendChild(tag);
        });
        if (selected.length > maxTags) {
          var more = document.createElement("span");
          more.className = "mk-select__tag mk-select__tag--more";
          more.textContent = "+" + (selected.length - maxTags);
          tagsBox.appendChild(more);
        }
      }

      function syncSinglePlaceholder() {
        if (isMultiple) return;
        var hasSelection = select.selectedIndex >= 0;
        if (placeholderEl) placeholderEl.hidden = hasSelection;
        if (singleValue) {
          var option = hasSelection ? select.options[select.selectedIndex] : null;
          singleValue.textContent = option
            ? option.label || option.text || ""
            : "";
          singleValue.hidden = !isAlignEnd() || !hasSelection;
        }
      }

      function syncClear() {
        if (!clearBtn) return;
        var visible = hasValue() && !select.disabled && !isReadonly();
        clearBtn.hidden = !visible;
        wrap.classList.toggle("is-clearable", visible);
      }

      function syncAdornments() {
        var padStart = 12;
        var padEnd = 40;
        var prefixVisible = prefix && prefix.getClientRects().length;
        var suffixVisible = suffix && suffix.getClientRects().length;
        var clearVisible = clearBtn && !clearBtn.hidden;

        wrap.classList.toggle("has-prefix", !!prefixVisible);
        wrap.classList.toggle("has-suffix", !!suffixVisible);
        if (prefixVisible) padStart = 12 + prefix.offsetWidth + 8;
        if (clearVisible) padEnd = 68;
        if (suffixVisible) padEnd += suffix.offsetWidth + 8;
        wrap.style.setProperty("--mk-select-pad-start", Math.round(padStart) + "px");
        wrap.style.setProperty("--mk-select-pad-end", Math.round(padEnd) + "px");
      }

      function syncState() {
        wrap.classList.toggle("is-multiple", isMultiple);
        wrap.classList.toggle("is-disabled", select.disabled);
        wrap.classList.toggle("is-readonly", isReadonly());
        wrap.classList.toggle("is-invalid", isInvalid());
        wrap.classList.toggle("is-align-end", isAlignEnd());
        if (isOpen && (select.disabled || isReadonly())) closePicker(true);
      }

      function syncValueUi() {
        syncState();
        syncDisplay();
        syncSinglePlaceholder();
        syncClear();
        syncAdornments();
      }

      function buildList() {
        optionRows = [];
        list.innerHTML = "";
        var options = Array.prototype.slice.call(select.options);
        if (!options.length) {
          var empty = document.createElement("li");
          empty.className = "mk-select__empty";
          empty.setAttribute("role", "presentation");
          empty.textContent = "暂无可选项";
          list.appendChild(empty);
          return;
        }

        var currentGroup = null;
        options.forEach(function (option) {
          var group =
            option.parentNode && option.parentNode.tagName === "OPTGROUP"
              ? option.parentNode
              : null;
          if (group !== currentGroup) {
            currentGroup = group;
            if (group && group.label) {
              var head = document.createElement("li");
              head.className = "mk-select__group";
              head.setAttribute("role", "presentation");
              head.textContent = group.label;
              list.appendChild(head);
            }
          }

          var index = optionRows.length;
          var disabled = !!(option.disabled || (group && group.disabled));
          var row = document.createElement("li");
          row.className = "mk-select__option";
          row.id = listId + "-opt-" + index;
          row.setAttribute("data-index", String(index));
          row.setAttribute("aria-selected", option.selected ? "true" : "false");
          if (disabled) {
            row.classList.add("is-disabled");
            row.setAttribute("aria-disabled", "true");
          }
          if (option.selected) row.classList.add("is-selected");

          var text = document.createElement("span");
          text.className = "mk-select__option__label";
          text.textContent = option.label || option.text;
          row.appendChild(text);
          list.appendChild(row);
          optionRows.push({ el: row, option: option, disabled: disabled });
        });
      }

      function clearActive() {
        activeIndex = -1;
        optionRows.forEach(function (row) {
          row.el.classList.remove("is-active");
        });
        select.removeAttribute("aria-activedescendant");
      }

      function setActive(index, scroll) {
        if (!optionRows.length || index < 0) {
          clearActive();
          return;
        }
        index = clamp(index, 0, optionRows.length - 1);
        activeIndex = index;
        optionRows.forEach(function (row, i) {
          row.el.classList.toggle("is-active", i === index);
        });
        var row = optionRows[index];
        if (!scroll) return;
        var top = row.el.offsetTop;
        var bottom = top + row.el.offsetHeight;
        if (top < list.scrollTop) list.scrollTop = top;
        else if (bottom > list.scrollTop + list.clientHeight) {
          list.scrollTop = bottom - list.clientHeight;
        }
      }

      function firstEnabled() {
        for (var i = 0; i < optionRows.length; i += 1) {
          if (!optionRows[i].disabled) return i;
        }
        return -1;
      }

      function lastEnabled() {
        for (var i = optionRows.length - 1; i >= 0; i -= 1) {
          if (!optionRows[i].disabled) return i;
        }
        return -1;
      }

      function moveActive(delta) {
        var count = optionRows.length;
        if (!count) return;
        if (activeIndex < 0) {
          setActive(delta > 0 ? firstEnabled() : lastEnabled(), true);
          return;
        }
        var index = activeIndex;
        for (var i = 0; i < count; i += 1) {
          index = (index + delta + count) % count;
          if (!optionRows[index].disabled) {
            setActive(index, true);
            return;
          }
        }
      }

      function selectedEnabledIndex() {
        var index = select.selectedIndex;
        if (index >= 0 && optionRows[index] && !optionRows[index].disabled) {
          return index;
        }
        return firstEnabled();
      }

      function typeahead(char) {
        window.clearTimeout(typeTimer);
        typeBuffer += char.toLowerCase();
        typeTimer = window.setTimeout(function () {
          typeBuffer = "";
        }, 600);
        var count = optionRows.length;
        if (!count) return;
        var start = activeIndex;
        for (var i = 0; i < count; i += 1) {
          var index = start < 0 ? i : (start + i + 1) % count;
          var row = optionRows[index];
          if (row.disabled) continue;
          var text = (row.option.label || row.option.text || "").toLowerCase();
          if (text.indexOf(typeBuffer) === 0) {
            setActive(index, true);
            return;
          }
        }
      }

      function isInvalid() {
        var field = closest(wrap, ".mk-field");
        return (
          select.getAttribute("aria-invalid") === "true" ||
          !!(field && field.getAttribute("aria-invalid") === "true")
        );
      }

      function computePlacement() {
        var rect = select.getBoundingClientRect();
        if (rect.width <= 0 || rect.bottom < -8 || rect.top > window.innerHeight + 8) {
          return null;
        }
        list.style.height = "";
        var edge = 8;
        var gap = 6;
        var maxWidth = Math.max(120, window.innerWidth - edge * 2);
        var width = clamp(rect.width, 140, maxWidth);
        var left = clamp(rect.left, edge, Math.max(edge, window.innerWidth - width - edge));
        var natural = list.scrollHeight + 4;
        var spaceBelow = window.innerHeight - rect.bottom - gap - edge;
        var spaceAbove = rect.top - gap - edge;
        var placement = getPlacement();
        var openUp =
          placement === "top"
            ? true
            : placement === "bottom"
              ? false
              : natural > spaceBelow && spaceAbove > spaceBelow;
        var maxHeight = Math.min(320, Math.max(80, openUp ? spaceAbove : spaceBelow));
        var height = Math.min(natural, maxHeight);
        var top = openUp ? rect.top - gap - height : rect.bottom + gap;
        top = clamp(top, edge, Math.max(edge, window.innerHeight - height - edge));
        return {
          width: width,
          left: left,
          maxHeight: maxHeight,
          height: height,
          top: top,
          openUp: openUp,
          anchorTop: openUp ? rect.top - gap : top
        };
      }

      function applyBox(p) {
        list.style.width = Math.round(p.width) + "px";
        list.style.maxHeight = Math.round(p.maxHeight) + "px";
        list.style.left = Math.round(p.left) + "px";
        panelAnchorTop = p.anchorTop;
        panelUp = p.openUp;
      }

      function finishExpand() {
        window.clearTimeout(openTimer);
        openTimer = 0;
        list.classList.remove("is-expanding");
        list.style.overflowY = "";
        if (isOpen && activeIndex >= 0) setActive(activeIndex, true);
      }

      function place() {
        if (list.classList.contains("is-expanding")) finishExpand();
        var p = computePlacement();
        if (!p) return false;
        applyBox(p);
        list.style.top = Math.round(p.top) + "px";
        list.style.height = Math.round(p.height) + "px";
        return true;
      }

      function hideList() {
        window.clearTimeout(openTimer);
        window.clearTimeout(hideTimer);
        list.hidden = true;
        list.classList.remove("is-closing", "is-expanding");
        list.style.visibility = "";
        list.style.height = "";
        list.style.overflowY = "";
        if (openSelectPicker === api) openSelectPicker = null;
      }

      function closePicker(immediate) {
        if (!isOpen) {
          if (immediate && !list.hidden) hideList();
          return;
        }
        isOpen = false;
        wrap.classList.remove("is-open");
        clearActive();
        typeBuffer = "";
        window.clearTimeout(typeTimer);
        window.clearTimeout(hideTimer);
        window.clearTimeout(openTimer);

        if (immediate) {
          hideList();
          return;
        }

        var currentHeight = list.offsetHeight;
        var currentTop = list.getBoundingClientRect().top;
        list.classList.remove("is-expanding");
        list.style.overflowY = "hidden";
        list.style.height = Math.round(currentHeight) + "px";
        if (panelUp) list.style.top = Math.round(currentTop) + "px";
        void list.offsetHeight;
        list.classList.add("is-closing");
        list.style.height = Math.round(panelMinHeight) + "px";
        if (panelUp) {
          list.style.top = Math.round(panelAnchorTop - panelMinHeight) + "px";
        }
        hideTimer = window.setTimeout(hideList, 180);
      }

      function commit(index) {
        var row = optionRows[index];
        if (!row || row.disabled || select.disabled || isReadonly()) return;

        if (isMultiple) {
          row.option.selected = !row.option.selected;
          row.el.classList.toggle("is-selected", row.option.selected);
          row.el.setAttribute(
            "aria-selected",
            row.option.selected ? "true" : "false"
          );
          setActive(index, false);
          syncValueUi();
          select.dispatchEvent(new Event("input", { bubbles: true }));
          select.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }

        var changed =
          select.selectedIndex !== index || select.value !== row.option.value;
        select.selectedIndex = index;
        optionRows.forEach(function (item, i) {
          item.el.classList.toggle("is-selected", i === index);
          item.el.setAttribute("aria-selected", i === index ? "true" : "false");
        });
        syncValueUi();
        if (changed) {
          select.dispatchEvent(new Event("input", { bubbles: true }));
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
        closePicker(false);
        select.focus();
      }

      function clearValue() {
        if (select.disabled || isReadonly()) return;
        var changed = false;

        if (isMultiple) {
          for (var i = 0; i < select.options.length; i += 1) {
            if (select.options[i].selected) changed = true;
            select.options[i].selected = false;
          }
        } else {
          var emptyIndex = -1;
          for (var j = 0; j < select.options.length; j += 1) {
            if (!select.options[j].disabled && select.options[j].value === "") {
              emptyIndex = j;
              break;
            }
          }
          changed = select.selectedIndex !== emptyIndex;
          select.selectedIndex = emptyIndex;
        }

        syncValueUi();
        closePicker(true);
        if (changed) {
          select.dispatchEvent(new Event("input", { bubbles: true }));
          select.dispatchEvent(new Event("change", { bubbles: true }));
          emit(select, "mk:select-clear");
        }
        select.focus();
      }

      function openPicker() {
        if (select.disabled || isReadonly() || isOpen) return;
        if (openSelectPicker && openSelectPicker !== api) openSelectPicker.close(true);
        window.clearTimeout(hideTimer);
        window.clearTimeout(openTimer);
        syncValueUi();
        buildList();
        list.hidden = false;
        list.classList.remove("is-closing", "is-expanding");
        list.classList.toggle("mk-select__list--invalid", isInvalid());
        list.classList.toggle("mk-select__list--align-end", isAlignEnd());
        list.style.visibility = "hidden";
        list.scrollTop = 0;
        var p = computePlacement();
        if (!p) {
          clearActive();
          hideList();
          return;
        }
        applyBox(p);
        list.style.height = "0px";
        list.style.overflowY = "hidden";
        panelMinHeight = list.offsetHeight;
        list.style.height = Math.round(panelMinHeight) + "px";
        list.style.top = Math.round(
          p.openUp ? p.anchorTop - panelMinHeight : p.top
        ) + "px";
        list.style.visibility = "";
        void list.offsetHeight;
        list.classList.add("is-expanding");
        list.style.top = Math.round(p.top) + "px";
        list.style.height = Math.round(p.height) + "px";
        isOpen = true;
        openSelectPicker = api;
        wrap.classList.add("is-open");
        setActive(selectedEnabledIndex(), false);
        openTimer = window.setTimeout(finishExpand, 180);
      }

      var api = { open: openPicker, close: closePicker };

      function onKeydown(event) {
        if (select.disabled) return;
        var key = event.key;
        if (isReadonly()) {
          if (isOpen) closePicker(true);
          var blocked =
            key === "ArrowUp" ||
            key === "ArrowDown" ||
            key === "ArrowLeft" ||
            key === "ArrowRight" ||
            key === "Home" ||
            key === "End" ||
            key === "PageUp" ||
            key === "PageDown" ||
            key === "Enter" ||
            key === " " ||
            key === "Spacebar" ||
            key === "F4" ||
            ((key === "a" || key === "A") &&
              (event.ctrlKey || event.metaKey)) ||
            (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey);
          if (blocked) event.preventDefault();
          return;
        }
        if (!isOpen) {
          if (
            key === "ArrowDown" ||
            key === "ArrowUp" ||
            key === "Enter" ||
            key === "F4" ||
            key === " " ||
            key === "Spacebar"
          ) {
            event.preventDefault();
            openPicker();
          }
          return;
        }

        if (key === "ArrowDown") {
          event.preventDefault();
          moveActive(1);
        } else if (key === "ArrowUp") {
          if (event.altKey) {
            event.preventDefault();
            closePicker(false);
          } else {
            event.preventDefault();
            moveActive(-1);
          }
        } else if (key === "PageDown") {
          event.preventDefault();
          moveActive(5);
        } else if (key === "PageUp") {
          event.preventDefault();
          moveActive(-5);
        } else if (key === "Home") {
          event.preventDefault();
          setActive(firstEnabled(), true);
        } else if (key === "End") {
          event.preventDefault();
          setActive(lastEnabled(), true);
        } else if (key === "ArrowLeft" || key === "ArrowRight") {
          event.preventDefault();
        } else if (key === "Enter" || key === " " || key === "Spacebar") {
          event.preventDefault();
          if (activeIndex >= 0) commit(activeIndex);
        } else if (key === "Escape") {
          event.preventDefault();
          closePicker(false);
        } else if (key === "F4") {
          event.preventDefault();
          closePicker(false);
        } else if (key === "Tab") {
          closePicker(true);
        } else if (
          key.length === 1 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          event.preventDefault();
          typeahead(key);
        }
      }

      listen(wrap, "mousedown", function (event) {
        if (event.button !== 0) return;
        if (
          closest(event.target, ".mk-select__list") ||
          closest(event.target, ".mk-select__clear")
        ) {
          return;
        }
        if (select.disabled) return;
        event.preventDefault();
        select.focus();
        if (isReadonly()) return;
        if (isOpen) closePicker(false);
        else openPicker();
      });

      listen(select, "click", function (event) {
        event.preventDefault();
      });

      listen(select, "keydown", onKeydown);
      listen(select, "change", syncValueUi);
      listen(select, "focus", function () {
        syncAdornments();
        syncState();
      });
      listen(select, "invalid", syncState);
      listen(
        select,
        "wheel",
        function (event) {
          if (isReadonly() && !event.ctrlKey) event.preventDefault();
        },
        { passive: false }
      );

      if (clearBtn) {
        listen(clearBtn, "mousedown", function (event) {
          event.preventDefault();
          event.stopPropagation();
        });
        listen(clearBtn, "click", function (event) {
          event.preventDefault();
          event.stopPropagation();
          clearValue();
        });
      }

      listen(list, "mousedown", function (event) {
        if (event.target !== list) event.preventDefault();
      });

      listen(list, "click", function (event) {
        var row = closest(event.target, ".mk-select__option");
        if (!row || !list.contains(row)) return;
        event.preventDefault();
        commit(Number(row.getAttribute("data-index")));
      });

      listen(
        document,
        "pointerdown",
        function (event) {
          if (!isOpen || wrap.contains(event.target) || list.contains(event.target)) {
            return;
          }
          closePicker(false);
        },
        true
      );

      listen(
        document,
        "scroll",
        function (event) {
          if (!isOpen || event.target === list) return;
          if (!place()) closePicker(true);
        },
        true
      );

      listen(window, "resize", function () {
        syncAdornments();
        if (isOpen && !place()) closePicker(true);
      });

      listen(window, "blur", function () {
        closePicker(true);
      });

      if (label) {
        listen(label, "click", function (event) {
          if (label.contains(select)) return;
          event.preventDefault();
          select.focus();
          if (!select.disabled && !isReadonly() && !isOpen) openPicker();
        });
      }

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(syncAdornments);
      }

      stateOf(wrap).selectDestroy = function () {
        if (!stateOf(wrap).selectDestroy) return;
        cleanups.forEach(function (off) {
          if (typeof off === "function") off();
        });
        cleanups.length = 0;
        if (isOpen) closePicker(true);
        [list, display, singleValue, clearBtn].forEach(function (node) {
          if (node && node.parentNode) node.parentNode.removeChild(node);
        });
        wrap.classList.remove(
          "is-open",
          "is-multiple",
          "has-prefix",
          "has-suffix",
          "is-clearable"
        );
        delete stateOf(wrap).selectDestroy;
      };

      syncValueUi();
    });
  }

  function initSelectableButtons(root) {
    qsa(".mk-btn--icon.mk-btn--selectable", root).forEach(function (btn) {
      if (!once(btn, "mkSelectable")) return;
      if (!btn.hasAttribute("aria-pressed")) btn.setAttribute("aria-pressed", "false");
      on(btn, "click", function () {
        if (btn.disabled || btn.getAttribute("aria-disabled") === "true") return;
        btnPressed(btn, btn.getAttribute("aria-pressed") !== "true");
      });
    });
  }

  function initTree(root) {
    qsa("[data-mk-tree-node]", root).forEach(function (node) {
      if (!once(node, "mkTree")) return;
      if (node.tagName !== "BUTTON") {
        node.setAttribute("role", "button");
        if (!node.hasAttribute("tabindex")) node.tabIndex = 0;
      }
      function toggle() {
        var item = closest(node, "li");
        var list = item ? qs("ul", item) : null;
        if (!list) return;
        var open = node.getAttribute("aria-expanded") === "true";
        node.setAttribute("aria-expanded", open ? "false" : "true");
        animateCollapse(list, !open, false);
        emit(node, "mk:tree", { open: !open });
      }
      on(node, "click", toggle);
      on(node, "keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") return;
        event.preventDefault();
        toggle();
      });
    });
  }

  function initTriggers(root) {
    qsa("[data-mk-achieve]", root).forEach(function (btn) {
      if (!once(btn, "mkAchieveBtn")) return;
      on(btn, "click", function () {
        var duration = btn.getAttribute("data-mk-duration");
        achieve({
          eyebrow: btn.getAttribute("data-mk-eyebrow") || undefined,
          title: btn.getAttribute("data-mk-title") || undefined,
          message: btn.getAttribute("data-mk-message") || undefined,
          type: btn.getAttribute("data-mk-type") || undefined,
          duration: duration == null || duration === "" ? undefined : Number(duration),
          icon: btn.getAttribute("data-mk-icon") !== "false",
          closable: btn.getAttribute("data-mk-closable") === "true"
        });
      });
    });
    qsa("[data-mk-toast]", root).forEach(function (btn) {
      if (!once(btn, "mkToastBtn")) return;
      on(btn, "click", function () {
        var duration = btn.getAttribute("data-mk-toast-duration");
        var lines = btn.getAttribute("data-mk-toast-lines");
        var closable = btn.getAttribute("data-mk-toast-closable");
        var outside = btn.getAttribute("data-mk-toast-outside");
        toast(btn.getAttribute("data-mk-toast"), {
          type: btn.getAttribute("data-mk-type") || "success",
          position: btn.getAttribute("data-mk-toast-position") || TOAST_DEFAULT_POSITION,
          action: btn.getAttribute("data-mk-toast-action") || null,
          closable: closable !== null && closable !== "false",
          lines: lines == null || lines === "" ? null : Number(lines),
          duration: duration == null || duration === "" ? null : Number(duration),
          closeOnOutside: outside !== null && outside !== "false"
        });
      });
    });
    qsa("[data-mk-notify]", root).forEach(function (btn) {
      if (!once(btn, "mkNotifyBtn")) return;
      on(btn, "click", function () {
        var duration = btn.getAttribute("data-mk-notify-duration");
        notify({
          title: btn.getAttribute("data-mk-notify-title") || "通知",
          message: btn.getAttribute("data-mk-notify"),
          type: btn.getAttribute("data-mk-type") || "success",
          duration: duration == null ? undefined : Number(duration)
        });
      });
    });
    qsa("[data-mk-theme-toggle]", root).forEach(function (btn) {
      if (!once(btn, "mkThemeBtn")) return;
      on(btn, "click", toggleTheme);
    });
    qsa("[data-mk-theme-set]", root).forEach(function (btn) {
      if (!once(btn, "mkThemeSet")) return;
      on(btn, "click", function () {
        setTheme(btn.getAttribute("data-mk-theme-set") === "dark" ? "dark" : "light", true);
      });
    });
    qsa("[data-mk-progress]", root).forEach(function (btn) {
      if (!once(btn, "mkProgressBtn")) return;
      on(btn, "click", function () {
        var el = qs(btn.getAttribute("data-mk-progress"));
        if (!el) return;
        progress(el, btn.getAttribute("data-value"));
      });
    });
    qsa("[data-mk-scroll-top]", root).forEach(function (btn) {
      if (!once(btn, "mkScrollTop")) return;
      var threshold = Number(btn.getAttribute("data-mk-scroll-top")) || 0;
      var isFixed = window.getComputedStyle(btn).position === "fixed";
      var thresholded = threshold > 0 && isFixed;
      var reduced =
        !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      /* 回顶过程中不按滚动阈值收起，等真正到顶后再淡出 */
      var returning = false;

      function setShown(shown) {
        if (!thresholded) return;
        var isHidden = btn.classList.contains("is-out");
        if (shown !== isHidden) return;
        btn.classList.toggle("is-out", !shown);
        btn.tabIndex = shown ? 0 : -1;
      }

      function settle() {
        returning = false;
        window.setTimeout(function () {
          if ((window.scrollY || 0) <= 2) setShown(false);
        }, 140);
      }

      function sync() {
        if (!thresholded) return;
        var y = window.scrollY || 0;
        if (returning) {
          if (y <= 2) settle();
          return;
        }
        setShown(y >= threshold);
      }

      if (thresholded) {
        /* 首帧先落成隐藏态，并临时关闭过渡，避免按钮闪一下再淡出 */
        var previousTransition = btn.style.transition;
        btn.style.transition = "none";
        btn.classList.add("is-out");
        btn.tabIndex = -1;
        sync();
        window.requestAnimationFrame(function () {
          btn.style.transition = previousTransition;
        });
        on(window, "scroll", debounce(sync, 40));
      }
      on(btn, "click", function (event) {
        /* 拦截锚点默认跳转，避免文档路由把回顶地址当作章节 */
        event.preventDefault();
        returning = thresholded;
        if (reduced) {
          jumpScroll(0);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        if (thresholded) {
          /* 兜底：滚动被中断或已经在顶部时也要收尾 */
          window.setTimeout(settle, reduced ? 0 : 1200);
        }
      });
    });
  }

  function initPopconfirm(root) {
    qsa(".mk-dropdown__panel", root).forEach(function (panel) {
      if (qs(".mk-popconfirm", panel)) panel.classList.add("mk-dropdown__panel--bare");
    });
    qsa("[data-mk-popconfirm-toggle]", root).forEach(function (btn) {
      if (!once(btn, "mkPop")) return;
      on(btn, "click", function (event) {
        event.stopPropagation();
        var dropdown = closest(btn, ".mk-dropdown");
        if (!dropdown) return;
        var panel = qs(".mk-dropdown__panel", dropdown);
        if (panel) panel.classList.add("mk-dropdown__panel--bare");
        qsa(".mk-dropdown.is-open").forEach(function (other) {
          if (other !== dropdown) closeDropdown(other);
        });
        if (dropdownTimers.has(dropdown)) {
          openDropdown(dropdown);
        } else if (dropdown.classList.contains("is-open")) {
          closeDropdown(dropdown);
        } else {
          openDropdown(dropdown);
        }
      });
    });
    qsa("[data-mk-popconfirm-ok]", root).forEach(function (btn) {
      if (!once(btn, "mkPopOk")) return;
      on(btn, "click", function () {
        var dropdown = closest(btn, ".mk-dropdown");
        if (dropdown) closeDropdown(dropdown);
        emit(btn, "mk:confirm", {});
      });
    });
    qsa("[data-mk-popconfirm-cancel]", root).forEach(function (btn) {
      if (!once(btn, "mkPopCancel")) return;
      on(btn, "click", function () {
        var dropdown = closest(btn, ".mk-dropdown");
        if (dropdown) closeDropdown(dropdown);
      });
    });
  }

  /* 全局：点击空白收起下拉 */
  on(document, "click", function (event) {
    qsa(".mk-dropdown").forEach(function (dropdown) {
      if (dropdown.contains(event.target)) return;
      clearDropdownIntent(dropdown);
      if (dropdown.classList.contains("is-open")) requestDropdownClose(dropdown, true);
    });
  });

  on(document, "keydown", function (event) {
    if (event.key !== "Escape") return;
    qsa(".mk-dropdown").forEach(function (dropdown) {
      clearDropdownIntent(dropdown);
      if (dropdown.classList.contains("is-open")) closeDropdown(dropdown, true);
    });
  });

  on(window, "resize", function () {
    qsa(".mk-dropdown.is-open.is-at-cursor").forEach(fitDropdown);
  });

  /* ------------------------------------------------------------------ 根滚动条 */
  function initScrollbar() {
    if (document.querySelector(".mk-scrollbar")) return;
    var bar = document.createElement("div");
    var thumb = document.createElement("div");
    markGenerated(bar);
    bar.className = "mk-scrollbar";
    bar.setAttribute("role", "scrollbar");
    bar.setAttribute("aria-orientation", "vertical");
    bar.setAttribute("aria-valuemin", "0");
    bar.setAttribute("aria-valuemax", "100");
    bar.tabIndex = 0;
    thumb.className = "mk-scrollbar__thumb";
    thumb.setAttribute("aria-hidden", "true");
    bar.appendChild(thumb);
    document.body.appendChild(bar);

    var dragging = false;
    var dragStartY = 0;
    var dragStartScroll = 0;

    /* 根滚动条只服务整页：嵌套容器（侧栏、正文列、局部演示）各自用原生条 */
    function metrics() {
      var doc = document.scrollingElement || document.documentElement;
      var viewport =
        (window.visualViewport && window.visualViewport.height) ||
        document.documentElement.clientHeight ||
        window.innerHeight;
      var total = Math.max(doc.scrollHeight, viewport);
      var maxScroll = Math.max(0, total - viewport);
      var track = bar.clientHeight;
      var thumbH = Math.max(36, Math.round(track * viewport / total));
      var maxTop = Math.max(0, track - thumbH);
      return {
        maxScroll: maxScroll,
        thumbH: thumbH,
        maxTop: maxTop,
        scroll: window.scrollY || window.pageYOffset || 0,
      };
    }

    function setScroll(top) {
      jumpScroll(top);
    }

    function paint() {
      var m = metrics();
      bar.hidden = m.maxScroll < 2;
      if (bar.hidden) {
        dragging = false;
        return;
      }
      thumb.style.height = m.thumbH + "px";
      var top = m.maxScroll ? (m.scroll / m.maxScroll) * m.maxTop : 0;
      thumb.style.transform = "translateY(" + Math.round(top) + "px)";
      var percent = m.maxScroll ? Math.round((m.scroll / m.maxScroll) * 100) : 0;
      bar.setAttribute("aria-valuenow", String(percent));
      bar.setAttribute("aria-valuetext", percent + "%");
    }

    function scrollToPoint(clientY) {
      var rect = bar.getBoundingClientRect();
      var m = metrics();
      if (!m.maxTop) return;
      var ratio = (clientY - rect.top - m.thumbH / 2) / m.maxTop;
      ratio = Math.max(0, Math.min(1, ratio));
      setScroll(ratio * m.maxScroll);
    }

    on(bar, "keydown", function (event) {
      var m = metrics();
      if (bar.hidden || !m.maxScroll) return;
      var viewport = document.documentElement.clientHeight || window.innerHeight;
      var target = null;
      if (event.key === "ArrowDown") target = m.scroll + 40;
      else if (event.key === "ArrowUp") target = m.scroll - 40;
      else if (event.key === "PageDown") target = m.scroll + viewport * 0.9;
      else if (event.key === "PageUp") target = m.scroll - viewport * 0.9;
      else if (event.key === "Home") target = 0;
      else if (event.key === "End") target = m.maxScroll;
      if (target == null) return;
      event.preventDefault();
      setScroll(clamp(target, 0, m.maxScroll));
      paint();
    });

    on(bar, "pointerdown", function (event) {
      if (event.target === thumb) return;
      event.preventDefault();
      scrollToPoint(event.clientY);
      paint();
    });

    on(thumb, "pointerdown", function (event) {
      if (event.button !== 0) return;
      var m = metrics();
      if (!m.maxScroll || !m.maxTop) return;
      dragging = true;
      dragStartY = event.clientY;
      dragStartScroll = m.scroll;
      thumb.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    on(thumb, "pointermove", function (event) {
      if (!dragging) return;
      var m = metrics();
      if (!m.maxTop) return;
      var next = dragStartScroll + ((event.clientY - dragStartY) / m.maxTop) * m.maxScroll;
      setScroll(Math.max(0, Math.min(m.maxScroll, next)));
      paint();
    });

    function endDrag(event) {
      if (!dragging) return;
      dragging = false;
      if (thumb.hasPointerCapture && thumb.hasPointerCapture(event.pointerId)) {
        thumb.releasePointerCapture(event.pointerId);
      }
    }

    on(thumb, "pointerup", endDrag);
    on(thumb, "pointercancel", endDrag);
    on(window, "scroll", paint, { passive: true });
    on(window, "resize", paint);
    on(window, "mk:view", paint);
    on(document, "mk:docpage", paint);
    paint();
  }

  /* ------------------------------------------------------------------ 文档侧栏折叠 */
  function initSidenav(root) {
    var groups = qsa(".mk-sidenav__group", root);
    if (!groups.length) return;

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function setExpanded(group, expanded) {
      group.setAttribute("data-expanded", expanded ? "true" : "false");
      var head = qs(".mk-sidenav__head", group);
      if (head) head.setAttribute("aria-expanded", expanded ? "true" : "false");
    }

    /* 高度用 Web Animations 直接补间：起点取切换 aria 之前渲染出的高度，
       动画中途反向时以当时高度为新起点，不再跳变 */
    function animate(links, group, expanded, startHeight) {
      if (reduced) {
        links.style.display = expanded ? "flex" : "none";
        links.style.height = "";
        links.style.paddingTop = "";
        links.style.opacity = "";
        return;
      }

      var prev = stateOf(links).sidenavAnim;
      if (prev) prev.cancel();
      stateOf(links).sidenavAnim = null;

      /* 不支持 Web Animations 时退化为瞬时显隐 */
      if (!links.animate) {
        links.style.display = expanded ? "flex" : "none";
        links.style.height = "";
        links.style.paddingTop = "";
        links.style.opacity = "";
        return;
      }

      var padTop = parseFloat(getComputedStyle(links).paddingTop) || 0;
      var duration = 320;
      var easing = "cubic-bezier(0.65, 0, 0.35, 1)";
      var from = Math.max(0, startHeight);

      links.style.display = "flex";

      if (expanded) {
        links.style.height = "auto";
        links.style.paddingTop = "";
        var natural = links.getBoundingClientRect().height;
        links.style.height = from + "px";
        links.style.paddingTop = "0px";
        links.style.opacity = "0";
        void links.offsetHeight;
        links.style.opacity = "";
        var up = links.animate(
          [
            { height: from + "px", paddingTop: "0px" },
            { height: natural + "px", paddingTop: padTop + "px" }
          ],
          { duration: duration, easing: easing }
        );
        stateOf(links).sidenavAnim = up;
        up.onfinish = function () {
          if (stateOf(links).sidenavAnim !== up) return;
          links.style.height = "auto";
          links.style.paddingTop = "";
          stateOf(links).sidenavAnim = null;
        };
        return;
      }

      links.style.height = from + "px";
      links.style.paddingTop = padTop + "px";
      void links.offsetHeight;
      var down = links.animate(
        [
          { height: from + "px", paddingTop: padTop + "px" },
          { height: "0px", paddingTop: "0px" }
        ],
        { duration: duration, easing: easing }
      );
      stateOf(links).sidenavAnim = down;
      down.onfinish = function () {
        if (stateOf(links).sidenavAnim !== down) return;
        links.style.display = "none";
        links.style.height = "";
        links.style.paddingTop = "";
        stateOf(links).sidenavAnim = null;
      };
    }

    groups.forEach(function (group) {
      var head = qs(".mk-sidenav__head", group);
      if (!head || !once(head, "sidenav-head")) return;
      if (!group.hasAttribute("data-expanded")) {
        group.setAttribute(
          "data-expanded",
          group.getAttribute("aria-expanded") === "false" ? "false" : "true"
        );
        group.removeAttribute("aria-expanded");
      }
      if (!head.hasAttribute("aria-expanded")) {
        head.setAttribute(
          "aria-expanded",
          group.getAttribute("data-expanded") === "false" ? "false" : "true"
        );
      }
      on(head, "click", function () {
        var links = qs(".mk-sidenav__links", group);
        var expanded = group.getAttribute("data-expanded") !== "true";
        /* 先量高度再切状态：折叠态会让容器立刻 display:none，之后量不到高度 */
        var startHeight = links ? links.getBoundingClientRect().height : 0;
        setExpanded(group, expanded);
        if (links) animate(links, group, expanded, startHeight);
        emit(group, "mk:sidenav-group", { expanded: expanded });
      });
    });

    /* 当前章节所在分组保持展开 */
    var active = qs(".mk-sidenav a.is-active", root);
    if (active) {
      var activeGroup = closest(active, ".mk-sidenav__group");
      if (activeGroup) setExpanded(activeGroup, true);
    }
  }

  /* ------------------------------------------------------------------ 初始化 */
  /* HUD 心形：统一 9×8 像素 SVG，由状态类切换满格 / 半格 / 空槽 */
  var MK_HUD_HEART_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 8" shape-rendering="crispEdges" aria-hidden="true">' +
    '<rect x="1" y="0" width="3" height="1" class="mk-hud-heart__empty"/><rect x="5" y="0" width="3" height="1" class="mk-hud-heart__empty"/><rect x="0" y="1" width="9" height="3" class="mk-hud-heart__empty"/><rect x="1" y="4" width="7" height="2" class="mk-hud-heart__empty"/><rect x="3" y="6" width="3" height="1" class="mk-hud-heart__empty"/><rect x="4" y="7" width="1" height="1" class="mk-hud-heart__empty"/>' +
    '<rect x="1" y="0" width="3" height="1" class="mk-hud-heart__full"/><rect x="5" y="0" width="3" height="1" class="mk-hud-heart__full"/><rect x="0" y="1" width="9" height="3" class="mk-hud-heart__full"/><rect x="1" y="4" width="7" height="2" class="mk-hud-heart__full"/><rect x="3" y="6" width="3" height="1" class="mk-hud-heart__full"/><rect x="4" y="7" width="1" height="1" class="mk-hud-heart__full"/>' +
    '<rect x="1" y="0" width="3" height="1" class="mk-hud-heart__half"/><rect x="0" y="1" width="5" height="3" class="mk-hud-heart__half"/><rect x="1" y="4" width="4" height="2" class="mk-hud-heart__half"/><rect x="3" y="6" width="2" height="1" class="mk-hud-heart__half"/><rect x="4" y="7" width="1" height="1" class="mk-hud-heart__half"/>' +
    '<rect x="1" y="0" width="2" height="1" class="mk-hud-heart__hi"/><rect x="5" y="0" width="2" height="1" class="mk-hud-heart__hi"/><rect x="0" y="1" width="1" height="1" class="mk-hud-heart__hi"/>' +
    '<rect x="7" y="0" width="1" height="1" class="mk-hud-heart__lo"/><rect x="6" y="1" width="1" height="1" class="mk-hud-heart__lo"/><rect x="6" y="2" width="1" height="1" class="mk-hud-heart__lo"/><rect x="6" y="4" width="1" height="2" class="mk-hud-heart__lo"/><rect x="4" y="6" width="1" height="1" class="mk-hud-heart__lo"/>' +
    '<rect x="1" y="0" width="2" height="1" class="mk-hud-heart__hi-half"/><rect x="0" y="1" width="1" height="1" class="mk-hud-heart__hi-half"/>' +
    '<rect x="4" y="3" width="1" height="1" class="mk-hud-heart__lo-half"/><rect x="4" y="4" width="1" height="2" class="mk-hud-heart__lo-half"/><rect x="3" y="6" width="1" height="1" class="mk-hud-heart__lo-half"/>' +
    '</svg>';

  function initHud(root) {
    qsa(".mk-hud__icon--heart", root).forEach(function (el) {
      if (el.querySelector("svg")) return;
      el.innerHTML = MK_HUD_HEART_SVG;
    });
  }

  /* ---------------------------------------------------- 方形进度条 */
  var GRAPH_SIZE = 128;
  var GRAPH_MAP = { x: 12, y: 12, size: 104, cellSize: 2, width: 52, height: 52 };

  /* 内部种子：初始化与循环换轮各自生成，不作为外部接口 */
  function graphSeed() {
    var seed;
    if (window.crypto && window.crypto.getRandomValues) {
      seed = window.crypto.getRandomValues(new Uint32Array(1))[0];
    } else {
      seed = Math.floor(Math.random() * 4294967295);
    }
    return (seed % 999999999) + 1;
  }

  function graphHash(x, y, seed) {
    var n =
      Math.imul(x, 374761393) +
      Math.imul(y, 668265263) +
      Math.imul(seed, 1274126177);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  function graphSmooth(t) {
    return t * t * (3 - 2 * t);
  }

  function graphNoise(x, y, scale, seed) {
    var fx = x / scale;
    var fy = y / scale;
    var x0 = Math.floor(fx);
    var y0 = Math.floor(fy);
    var tx = graphSmooth(fx - x0);
    var ty = graphSmooth(fy - y0);
    var a = graphHash(x0, y0, seed);
    var b = graphHash(x0 + 1, y0, seed);
    var c = graphHash(x0, y0 + 1, seed);
    var d = graphHash(x0 + 1, y0 + 1, seed);
    var top = a + (b - a) * tx;
    var bottom = c + (d - c) * tx;
    return top + (bottom - top) * ty;
  }

  function graphGenerateChunks(graph) {
    graph.chunks = [];
    var centerX = (GRAPH_MAP.width - 1) / 2;
    var centerY = (GRAPH_MAP.height - 1) / 2;

    for (var y = 0; y < GRAPH_MAP.height; y++) {
      for (var x = 0; x < GRAPH_MAP.width; x++) {
        var dx = Math.abs(x - centerX) / centerX;
        var dy = Math.abs(y - centerY) / centerY;
        var distance = Math.max(dx, dy);
        var largeNoise = graphNoise(x, y, 13, graph.seed);
        var smallNoise = graphNoise(x + 31, y + 17, 5, graph.seed);
        var irregularity =
          (largeNoise - 0.5) * 0.15 + (smallNoise - 0.5) * 0.06;
        var randomDelay = graphHash(x, y, graph.seed) * 0.055;
        var arrival = Math.max(
          0,
          Math.min(0.76, distance * 0.68 + irregularity + randomDelay)
        );
        var terrain = graphNoise(x + 100, y + 100, 9, graph.seed);
        var kind =
          terrain < 0.25
            ? "water"
            : terrain < 0.43
              ? "stone"
              : terrain < 0.8
                ? "grass"
                : "snow";

        graph.chunks.push({
          x: x,
          y: y,
          arrival: arrival,
          duration: 0.22 + graphHash(x + 200, y + 200, graph.seed) * 0.06,
          terrain: kind,
          stage: 0,
          color: graph.colors.gray
        });
      }
    }
  }

  function graphHexToRgb(hex) {
    return {
      r: parseInt(hex.slice(1, 3), 16),
      g: parseInt(hex.slice(3, 5), 16),
      b: parseInt(hex.slice(5, 7), 16)
    };
  }

  function graphMixColor(a, b, t) {
    var ca = graphHexToRgb(a);
    var cb = graphHexToRgb(b);
    var r = Math.round(ca.r + (cb.r - ca.r) * t);
    var g = Math.round(ca.g + (cb.g - ca.g) * t);
    var b2 = Math.round(ca.b + (cb.b - ca.b) * t);
    return "rgb(" + r + "," + g + "," + b2 + ")";
  }

  function graphTerrainColor(graph, terrain) {
    if (terrain === "water") return graph.colors.blue;
    if (terrain === "grass") return graph.colors.green;
    if (terrain === "stone") return graph.colors.lightGray;
    if (terrain === "snow") return graph.colors.pale;
    return graph.colors.gray;
  }

  function graphUpdateChunk(graph, chunk, mapProgress) {
    var localTime = (mapProgress - chunk.arrival) / chunk.duration;
    var t = Math.max(0, Math.min(1, localTime));
    var target = graphTerrainColor(graph, chunk.terrain);

    if (localTime <= 0) {
      chunk.stage = 0;
      chunk.color = graph.colors.gray;
      return;
    }

    if (t < 0.16) {
      chunk.stage = 1;
      chunk.color = graph.colors.lightGray;
    } else if (t < 0.42) {
      chunk.stage = 2;
      chunk.color = graphMixColor(
        graph.colors.lightGray,
        target,
        graphSmooth((t - 0.16) / 0.26)
      );
    } else if (t < 0.76) {
      chunk.stage = 3;
      chunk.color = graphMixColor(
        target,
        graph.colors.pale,
        graphSmooth((t - 0.42) / 0.34) * 0.22
      );
    } else {
      chunk.stage = 4;
      chunk.color = target;
    }
  }

  function graphDrawChunkMap(graph, mapProgress) {
    var ctx = graph.ctx;

    for (var i = 0; i < graph.chunks.length; i++) {
      var chunk = graph.chunks[i];
      graphUpdateChunk(graph, chunk, mapProgress);
      if (chunk.stage === 0) continue;
      ctx.fillStyle = chunk.color;
      ctx.fillRect(
        GRAPH_MAP.x + chunk.x * GRAPH_MAP.cellSize,
        GRAPH_MAP.y + chunk.y * GRAPH_MAP.cellSize,
        GRAPH_MAP.cellSize,
        GRAPH_MAP.cellSize
      );
    }
  }

  function graphEase(value) {
    value = Math.max(0, Math.min(1, value));
    return value * value * (3 - 2 * value);
  }

  function graphDrawSquare(ctx, cx, cy, half, color) {
    var step = 2;
    ctx.fillStyle = color;
    for (var y = -half; y < half; y += step) {
      for (var x = -half; x < half; x += step) {
        var edge = Math.min(half - Math.abs(x), half - Math.abs(y));
        if (edge >= 0) {
          ctx.fillRect(Math.round(cx + x), Math.round(cy + y), step, step);
        }
      }
    }
  }

  function graphDrawCenter(graph, green, blue, pale, white) {
    var ctx = graph.ctx;
    if (green > 0) {
      graphDrawSquare(ctx, 64, 64, 2 + green * 23, graph.colors.green);
    }
    if (blue > 0) {
      graphDrawSquare(ctx, 64, 64, 1 + blue * 17, graph.colors.blue);
    }
    if (pale > 0) {
      graphDrawSquare(ctx, 64, 64, 1 + pale * 12, graph.colors.pale);
    }
    if (white > 0) {
      graphDrawSquare(ctx, 64, 64, 1 + white * 8, graph.colors.white);
    }
  }

  function graphStatus(p, mapProgress) {
    if (p < 0.12) return "准备加载";
    if (p < 0.39) return "初始化";
    if (p < 0.68) return "处理中";
    if (p >= 1) return "加载完成";
    if (mapProgress < 1) return "载入内容";
    return "加载完成";
  }

  function graphReadColors(el) {
    var style = getComputedStyle(el);
    function read(name, fallback) {
      var value = style.getPropertyValue(name);
      return value && value.trim() ? value.trim() : fallback;
    }
    return {
      gray: read("--mk-square-empty", "#535353"),
      lightGray: read("--mk-square-init", "#989898"),
      green: read("--mk-square-main", "#80b252"),
      blue: read("--mk-square-alt", "#303572"),
      pale: read("--mk-square-soft", "#cccccc"),
      white: read("--mk-square-complete", "#ffffff")
    };
  }

  function graphRender(graph, p) {
    p = clamp(p, 0, 1);
    if (!graph.colors || graph.colorsDirty) {
      graph.colors = graphReadColors(graph.el);
      graph.colorsDirty = false;
    }
    var ctx = graph.ctx;
    var colors = graph.colors;

    ctx.clearRect(0, 0, GRAPH_SIZE, GRAPH_SIZE);

    var reveal = graphEase(p / 0.16);
    var plateMix = Math.max(0, Math.min(1, (p - 0.66) / 0.14));
    var mapMix = graphEase(plateMix);

    if (p < 0.66) {
      ctx.fillStyle = colors.gray;
      ctx.fillRect(22, 22, 84, 84);
      ctx.fillStyle = colors.lightGray;
      ctx.fillRect(22, 22, Math.round(84 * reveal), 84);
    } else {
      var plateSize = Math.round((84 + 20 * plateMix) / 2) * 2;
      var plateOffset = (GRAPH_SIZE - plateSize) / 2;
      ctx.fillStyle = graphMixColor(colors.lightGray, colors.gray, mapMix);
      ctx.fillRect(plateOffset, plateOffset, plateSize, plateSize);
    }

    var green = graphEase((p - 0.12) / 0.52);
    var blue = graphEase((p - 0.23) / 0.57);
    var pale = graphEase((p - 0.31) / 0.57);
    var white = graphEase((p - 0.39) / 0.58);
    var mapProgress = Math.max(0, Math.min(1, (p - 0.68) / 0.32));

    if (p >= 0.68) graphDrawChunkMap(graph, mapProgress);
    graphDrawCenter(graph, green, blue, pale, white);

    var status = graphStatus(p, mapProgress);
    var pct = Math.round(p * 100) + "%";
    var text = status + "，" + pct;
    if (graph.lastText !== text) {
      graph.el.setAttribute("aria-valuetext", text);
      graph.lastText = text;
    }
    graph.value = p * 100;
  }

  /* 地图重排：仅供循环切换轮次时内部调用 */
  function graphRegenerate(el) {
    var graph = squareProgresses.get(el);
    if (!graph) return;
    graph.seed = graphSeed();
    graphGenerateChunks(graph);
    graphRender(graph, clamp(graph.value / 100, 0, 1));
  }

  /* 循环播放：完成后退场、重排数据格、从 0 进入下一轮 */
  function squareLoop(target, options) {
    var el = typeof target === "string" ? qs(target) : target;
    if (!el) return null;
    var graph = squareProgresses.get(el);
    if (!graph) return null;
    if (graph.loop) return graph.loop;

    options = options || {};
    var attrDuration = Number(el.getAttribute("data-mk-square-loop"));
    var attrHold = Number(el.getAttribute("data-mk-square-hold"));
    var attrExit = Number(el.getAttribute("data-mk-square-exit"));
    var duration =
      Number(options.duration) ||
      (isFinite(attrDuration) && attrDuration > 0 ? attrDuration : 6000);
    var hold =
      Number(options.hold) ||
      (isFinite(attrHold) && attrHold >= 0 ? attrHold : 900);
    var exit =
      Number(options.exit) ||
      (isFinite(attrExit) && attrExit > 0 ? attrExit : 420);

    var state = {
      running: false,
      destroyed: false,
      phase: "play",
      cycle: 0,
      elapsed: 0,
      startedAt: 0,
      raf: 0,
      observer: null
    };

    el.classList.add("mk-square-progress--loop");
    el.style.setProperty("--mk-square-exit", exit + "ms");

    function now() {
      return window.performance && performance.now ? performance.now() : Date.now();
    }

    function announce(phase) {
      emit(el, "mk:square-loop", {
        phase: phase,
        cycle: state.cycle
      });
    }

    function cancel() {
      if (!state.raf) return;
      window.cancelAnimationFrame(state.raf);
      state.raf = 0;
    }

    function schedule() {
      cancel();
      if (state.running && !state.destroyed) {
        state.raf = window.requestAnimationFrame(frame);
      }
    }

    function frame(ts) {
      if (!state.running || state.destroyed) return;
      var t = state.elapsed + (ts - state.startedAt);

      if (state.phase === "play") {
        var p = Math.min(1, t / duration);
        progress(el, p * 100, true);
        if (p >= 1) {
          state.phase = "hold";
          state.elapsed = 0;
          state.startedAt = ts;
          announce("hold");
        }
      } else if (state.phase === "hold") {
        if (t >= hold) {
          state.phase = "exit";
          state.elapsed = 0;
          state.startedAt = ts;
          el.classList.add("is-loop-out");
          announce("exit");
        }
      } else if (state.phase === "exit") {
        if (t >= exit) {
          graphRegenerate(el);
          progress(el, 0, true);
          state.cycle += 1;
          state.phase = "enter";
          state.elapsed = 0;
          state.startedAt = ts;
          announce("next");
          window.requestAnimationFrame(function () {
            if (!state.destroyed) el.classList.remove("is-loop-out");
          });
        }
      } else if (state.phase === "enter") {
        if (t >= exit) {
          state.phase = "play";
          state.elapsed = 0;
          state.startedAt = ts;
          announce("play");
        }
      }

      schedule();
    }

    function play() {
      if (state.destroyed || state.running) return loop;
      if (reducedMotion()) {
        progress(el, 100, true);
        announce("play");
        return loop;
      }
      state.running = true;
      state.startedAt = now();
      announce(state.elapsed > 0 ? "resume" : "play");
      schedule();
      return loop;
    }

    function pause() {
      if (!state.running) return loop;
      state.elapsed += now() - state.startedAt;
      state.running = false;
      cancel();
      announce("pause");
      return loop;
    }

    function restart() {
      if (state.destroyed) return loop;
      cancel();
      state.running = false;
      state.phase = "play";
      state.cycle = 0;
      state.elapsed = 0;
      graphRegenerate(el);
      progress(el, 0, true);
      el.classList.remove("is-loop-out");
      return play();
    }

    function destroy() {
      state.destroyed = true;
      state.running = false;
      cancel();
      if (state.observer) state.observer.disconnect();
      el.classList.remove("is-loop-out", "mk-square-progress--loop");
      graph.loop = null;
      announce("stop");
      return loop;
    }

    var loop = {
      play: play,
      pause: pause,
      toggle: function () {
        return state.running ? pause() : play();
      },
      restart: restart,
      destroy: destroy,
      isRunning: function () {
        return state.running;
      },
      state: function () {
        return {
          running: state.running,
          phase: state.phase,
          cycle: state.cycle,
          duration: duration
        };
      }
    };

    graph.loop = loop;

    if (options.autoObserve && window.IntersectionObserver) {
      state.observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) play();
            else pause();
          });
        },
        { threshold: 0.25 }
      );
      state.observer.observe(el);
    } else if (options.autoplay) {
      play();
    }

    return loop;
  }

  function initSquareProgress(root) {
    qsa(".mk-square-progress", root).forEach(function (el) {
      if (!once(el, "square-progress")) return;
      var canvas = qs(".mk-square-progress__canvas", el);
      if (!canvas) return;
      canvas.width = GRAPH_SIZE;
      canvas.height = GRAPH_SIZE;
      var ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (!el.hasAttribute("role")) el.setAttribute("role", "progressbar");
      if (!el.hasAttribute("aria-valuemin")) el.setAttribute("aria-valuemin", "0");
      if (!el.hasAttribute("aria-valuemax")) el.setAttribute("aria-valuemax", "100");
      canvas.setAttribute("aria-hidden", "true");

      var graph = {
        el: el,
        ctx: ctx,
        seed: graphSeed(),
        chunks: [],
        colors: graphReadColors(el),
        colorsDirty: false,
        lastText: "",
        value: 0
      };
      squareProgresses.set(el, graph);
      graphGenerateChunks(graph);
      on(document.documentElement, "mk:theme", function () {
        graph.colorsDirty = true;
      });

      var initial = Number(el.getAttribute("data-value"));
      if (!isFinite(initial)) initial = 0;
      var loopMode =
        el.hasAttribute("data-mk-square-loop") ||
        el.classList.contains("mk-square-progress--loop");
      progress(el, loopMode ? 0 : clamp(initial, 0, 100));
      if (loopMode) squareLoop(el, { autoplay: true, autoObserve: true });
    });
  }

  function initSquareControls(root) {
    qsa("[data-mk-square-progress]", root).forEach(function (input) {
      if (!once(input, "mkSquareProgress")) return;
      on(input, "input", function () {
        var target = qs(input.getAttribute("data-mk-square-progress"));
        if (target) progress(target, input.value);
      });
    });

    qsa("[data-mk-square-loop-toggle]", root).forEach(function (btn) {
      if (!once(btn, "mkSquareLoopToggle")) return;
      var target = qs(btn.getAttribute("data-mk-square-loop-toggle"));
      var graph = target ? squareProgresses.get(target) : null;
      if (!graph || !graph.loop) return;

      function syncLabel() {
        btn.textContent = graph.loop.isRunning()
          ? btn.getAttribute("data-label-pause") || "暂停"
          : btn.getAttribute("data-label-play") || "继续";
      }

      syncLabel();
      on(target, "mk:square-loop", syncLabel);
      on(btn, "click", function () {
        graph.loop.toggle();
        syncLabel();
      });
    });
  }

  /* ------------------------------------------------------------ 底部应用栏滚动收起 */
  function initBottomBarAutoHide(root) {
    qsa(".mk-bottom-bar--auto-hide", root).forEach(function (bar) {
      if (!once(bar, "bottom-bar-auto-hide")) return;

      /* 优先跟随最近的可滚动父容器；没有则跟随页面滚动 */
      var scroller = (function (el) {
        var p = el.parentElement;
        while (p && p !== document.body && p !== document.documentElement) {
          var overflow = getComputedStyle(p).overflowY;
          if (overflow === "auto" || overflow === "scroll" || overflow === "overlay") return p;
          p = p.parentElement;
        }
        return window;
      })(bar);

      function readY() {
        return scroller === window
          ? window.scrollY || window.pageYOffset || 0
          : scroller.scrollTop;
      }

      function setHidden(hide) {
        if (hide && bar.contains(document.activeElement)) return;
        bar.classList.toggle("is-hidden", hide);
      }

      var lastY = readY();

      function update() {
        var y = readY();
        var delta = y - lastY;
        /* 小位移不响应，避免触摸惯性或抖动反复切换 */
        if (Math.abs(delta) < 6) return;
        lastY = y;
        if (y <= 8 || delta < 0) setHidden(false);
        else setHidden(true);
      }

      on(scroller, "scroll", update, { passive: true });

      on(document, "mk:docpage", function () {
        lastY = readY();
        setHidden(false);
      });

      setHidden(false);
    });
  }

  function init(root) {
    root = resolveRoot(root, document);
    var previousScope = initScope;
    initScope = root;
    try {
      REGISTRY.forEach(function (entry) {
        if (entry.batch) {
          entry.factory(root);
          return;
        }
        qsa(entry.selector, root).forEach(function (el) {
          if (instances.has(el)) return;
          var instance = entry.factory(el);
          if (instance) instances.set(el, instance);
        });
      });
    } finally {
      initScope = previousScope;
    }
    return api;
  }

  function releaseListeners(el) {
    if (!el) return;
    var listeners = el[LISTENERS];
    if (!listeners || !listeners.length) {
      el[LISTENERS] = null;
      return;
    }
    while (listeners.length) {
      try {
        listeners.pop()();
      } catch (error) {
        /* 单个监听回收失败不影响其余清理 */
      }
    }
    el[LISTENERS] = null;
  }

  function releaseElement(el) {
    if (!el) return;
    var state = internalStates.get(el);
    if (state) {
      if (typeof state.chatClose === "function") state.chatClose(false);
      if (state.rangeRO) state.rangeRO.disconnect();
      if (state.sliderRO) state.sliderRO.disconnect();
      if (state.sidenavAnim) state.sidenavAnim.cancel();
      if (state.loadingState) btnLoading(el, false);
    }
    releaseListeners(el);
    internalStates.delete(el);
    instances.delete(el);
  }

  function releaseTree(root) {
    if (!root) return;
    if (root.nodeType === 1 || root.nodeType === 9) releaseElement(root);
    if (root.querySelectorAll) {
      Array.prototype.slice.call(root.querySelectorAll("*")).forEach(releaseElement);
    }
  }

  function destroy(root) {
    root = resolveRoot(root, document);
    var full = root === document;

    scopeQuery(".mk-select-wrap", root).forEach(function (wrap) {
      var destroySelect = stateOf(wrap).selectDestroy;
      if (destroySelect) destroySelect();
    });
    scopeQuery(".mk-carousel", root).forEach(function (carousel) {
      var controller = stateOf(carousel).carousel;
      if (controller) controller.stop();
    });
    scopeQuery(".mk-square-progress", root).forEach(function (el) {
      var graph = squareProgresses.get(el);
      if (graph && graph.loop) graph.loop.destroy();
      squareProgresses.delete(el);
    });

    scopeQuery(OVERLAY_SELECTOR, root).forEach(function (el) {
      var inst = overlays.get(el) || instances.get(el);
      if (inst && typeof inst.destroy === "function") inst.destroy();
      overlays.delete(el);
      instances.delete(el);
    });

    overlayStack.slice().forEach(function (instance) {
      if (full || (root.contains && root.contains(instance.el))) instance.close();
    });
    scopeQuery(".mk-chat.is-open", root).forEach(function (box) {
      var closeChat = stateOf(box).chatClose;
      if (typeof closeChat === "function") closeChat(false);
    });
    scopeQuery(".mk-dropdown.is-open", root).forEach(function (host) {
      closeDropdown(host, false);
    });

    releaseTree(root);

    scopeQuery("[data-mk-generated]", root).forEach(function (node) {
      if (node.parentNode) node.parentNode.removeChild(node);
    });

    scopeQuery(".mk-modal, .mk-drawer, .mk-search-palette", root).forEach(function (el) {
      overlays.delete(el);
      internalStates.delete(el);
    });

    if (full) {
      overlays = new WeakMap();
      overlayFacades = new WeakMap();
      instances = new WeakMap();
      squareProgresses = new WeakMap();
      dropdownTimers = new WeakMap();
      dropdownIntents = new WeakMap();
      overlayStack = [];
      scrollLocks = 0;
      openSelectPicker = null;
      document.documentElement.style.overflow = "";
      document.documentElement.classList.remove("mk-scroll-locked");
      document.body.style.paddingRight = "";
    }
    return api;
  }

  /* ------------------------------------------------------------ 组件登记 */
  /* 顺序即初始化顺序，与旧 init() 清单保持一致 */
  registerBatch("toggles", initToggles);
  register(OVERLAY_SELECTOR, initOverlayInstance);
  registerBatch("tabs", initTabs);
  registerBatch("accordion", initAccordion);
  registerBatch("carousel", initCarousel);
  registerBatch("copy", initCopy);
  registerBatch("code", initCode);
  registerBatch("dismiss", initDismiss);
  registerBatch("hud", initHud);
  registerBatch("square-progress", initSquareProgress);
  registerBatch("square-controls", initSquareControls);
  registerBatch("actionbar", initActionbar);
  registerBatch("chat", initChat);
  registerBatch("tips", initTips);
  registerBatch("table", initTable);
  registerBatch("stepper", initStepper);
  registerBatch("segmented", initSegmented);
  registerBatch("range", initRange);
  registerBatch("slider", initSlider);
  registerBatch("select", initSelect);
  registerBatch("indeterminate", initIndeterminate);
  registerBatch("password", initPassword);
  registerBatch("selectable-buttons", initSelectableButtons);
  registerBatch("tree", initTree);
  registerBatch("triggers", initTriggers);
  registerBatch("popconfirm", initPopconfirm);
  registerBatch("bottom-bar-auto-hide", initBottomBarAutoHide);
  registerBatch("sidenav", initSidenav);
  registerBatch("scrollbar", function (root) {
    if (root === document) initScrollbar();
  });
  registerBatch("progress-fill", function (root) {
    qsa(".mk-progress", root).forEach(function (el) {
      if (el.style.getPropertyValue("--mk-value")) return;
      var value = el.getAttribute("data-value");
      if (value != null) progress(el, value);
    });
  });

  function overlayCtor(component) {
    return function (target, options) {
      var el = typeof target === "string" ? qs(target) : target;
      if (!el || el.nodeType !== 1) return null;
      var merged = { component: component };
      if (options) {
        for (var key in options) {
          if (Object.prototype.hasOwnProperty.call(options, key)) merged[key] = options[key];
        }
      }
      return overlayOf(el, merged);
    };
  }

  var api = {
    version: VERSION,
    init: init,
    destroy: destroy,
    register: register,
    get: getInstance,
    Modal: overlayCtor("modal"),
    Drawer: overlayCtor("drawer"),
    SearchPalette: overlayCtor("search-palette"),
    modal: function (target, options) {
      var el = typeof target === "string" ? qs(target) : target;
      return el ? publicOverlay(overlayOf(el, options)) : null;
    },
    drawer: function (target, options) {
      var el = typeof target === "string" ? qs(target) : target;
      return el ? publicOverlay(overlayOf(el, options)) : null;
    },
    toast: toast,
    achieve: achieve,
    notify: notify,
    actionbar: actionbar,
    chat: { append: appendChat },
    confirm: confirm,
    alert: alert,
    prompt: prompt,
    loading: { show: loading, hide: stopLoading },
    progress: function (target, value) {
      return progress(target, value, false);
    },
    squareLoop: squareLoop,
    btnLoading: btnLoading,
    btnPressed: btnPressed,
    validate: validate,
    copy: copyText,
    highlight: highlight,
    searchPalette: searchPalette,
    theme: {
      set: function (name) {
        setTheme(name, true);
      },
      toggle: toggleTheme,
      current: currentTheme
    }
  };

  global.MKUI = api;

  if (document.readyState === "loading") {
    on(document, "DOMContentLoaded", function () {
      theme();
      init(document);
    });
  } else {
    theme();
    init(document);
  }
})(window);
