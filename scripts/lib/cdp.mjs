/* 无头 Edge + CDP 最小客户端：探针与行为断言共用 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

/* 浏览器解析：优先 MKUI_BROWSER，其次按平台探测常见安装路径，本地与 CI 共用同一入口 */
const CANDIDATES = {
  win32: [
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"
  ],
  darwin: [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Chromium.app/Contents/MacOS/Chromium"
  ],
  linux: ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium"]
};

function resolveBrowser() {
  if (process.env.MKUI_BROWSER) return process.env.MKUI_BROWSER;
  const hit = (CANDIDATES[process.platform] || []).find((file) => existsSync(file));
  if (!hit) throw new Error("未找到可用浏览器，请用 MKUI_BROWSER 指定 Chrome 或 Edge 的可执行文件");
  return hit;
}

const BROWSER = resolveBrowser();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitFor(fn, { tries = 120, gap = 100, label = "条件" } = {}) {
  for (let i = 0; i < tries; i += 1) {
    const value = await fn();
    if (value) return value;
    await sleep(gap);
  }
  throw new Error("等待超时：" + label);
}

async function openSocket(wsUrl) {
  const ws = new WebSocket(wsUrl);
  const pending = new Map();
  const handlers = new Map();
  let seq = 0;

  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", (event) => {
      try { ws.close(); } catch (error) { /* 已关闭 */ }
      reject(event);
    }, { once: true });
  });

  ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id != null && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
      return;
    }
    if (msg.method && handlers.has(msg.method)) {
      handlers.get(msg.method).forEach((fn) => fn(msg.params));
    }
  });

  function send(method, params = {}) {
    seq += 1;
    const id = seq;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  function on(method, fn) {
    if (!handlers.has(method)) handlers.set(method, []);
    handlers.get(method).push(fn);
  }

  function close() {
    try {
      ws.close();
    } catch (error) {
      /* 已关闭 */
    }
  }

  return { send, on, close };
}

/* 握手偶发被拒或目标尚未就绪时，按有限次退避重连，避免单次竞态直接失败 */
async function connect(wsUrl) {
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await openSocket(wsUrl);
    } catch (error) {
      lastError = error;
      await sleep(100 * (attempt + 1));
    }
  }
  throw lastError;
}

export async function withPage(url, fn, options = {}) {
  const { width = 1440, height = 900, settle = 500 } = options;
  const profile = mkdtempSync(path.join(tmpdir(), "mkui-cdp-"));
  const proc = spawn(
    BROWSER,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--mute-audio",
      "--user-data-dir=" + profile,
      "--remote-debugging-port=0",
      url
    ],
    { stdio: "ignore" }
  );

  let client = null;
  const errors = [];
  const spawnErrors = [];
  proc.on("error", (error) => spawnErrors.push(error));

  const exited = () => proc.exitCode !== null || proc.killed;

  try {
    const port = await waitFor(
      () => {
        if (exited()) {
          throw new Error("浏览器进程提前退出：" + (spawnErrors[0] ? spawnErrors[0].message : "未输出调试端口"));
        }
        const file = path.join(profile, "DevToolsActivePort");
        if (!existsSync(file)) return null;
        /* 浏览器写入该文件时可能短暂占用，读失败按未就绪重试 */
        let raw = "";
        try {
          raw = readFileSync(file, "utf8");
        } catch {
          return null;
        }
        const value = raw.split(/\r?\n/)[0].trim();
        const portNumber = Number(value);
        return value && Number.isFinite(portNumber) ? portNumber : null;
      },
      { label: "浏览器调试端口" }
    );

    const target = await waitFor(
      async () => {
        try {
          const res = await fetch(`http://127.0.0.1:${port}/json/list`);
          if (!res.ok) return null;
          const list = await res.json();
          return list.find((t) => t.type === "page" && t.url.startsWith("file:")) || null;
        } catch {
          /* 调试 HTTP 尚未就绪，下一轮重试 */
          return null;
        }
      },
      { label: "页面目标" }
    );

    client = await connect(target.webSocketDebuggerUrl);
    await client.send("Runtime.enable");
    await client.send("Page.enable");
    await client.send("Log.enable");
    await client.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false
    });

    client.on("Runtime.exceptionThrown", (p) => {
      const d = (p.exceptionDetails && p.exceptionDetails.exception) || {};
      errors.push("exception: " + (d.description || p.exceptionDetails.text || "unknown"));
    });
    client.on("Runtime.consoleAPICalled", (p) => {
      if (p.type !== "error" && p.type !== "warning") return;
      const text = p.args.map((a) => a.value || a.description || "").join(" ");
      errors.push(p.type + ": " + text);
    });
    client.on("Log.entryAdded", (p) => {
      if (p.entry.level !== "error") return;
      errors.push("log: " + p.entry.text + (p.entry.url ? " [" + p.entry.url + "]" : ""));
    });

    await waitFor(
      async () => (await evalJS("document.readyState")) === "complete",
      { label: "页面加载完成" }
    );
    await sleep(settle);

    async function evalJS(expression, { awaitPromise = false } = {}) {
      const res = await client.send("Runtime.evaluate", {
        expression,
        returnByValue: true,
        awaitPromise,
        userGesture: true
      });
      if (res.exceptionDetails) {
        const desc =
          (res.exceptionDetails.exception && res.exceptionDetails.exception.description) ||
          res.exceptionDetails.text;
        throw new Error("页面执行失败：" + desc);
      }
      return res.result.value;
    }

    const result = await fn({ send: client.send, evalJS, errors, sleep, close: client.close });
    return { result, errors };
  } finally {
    if (client) client.close();
    proc.kill();
    await sleep(120);
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch (error) {
      /* 事件循环已结束，残留目录不影响结果 */
    }
  }
}

export { sleep };
