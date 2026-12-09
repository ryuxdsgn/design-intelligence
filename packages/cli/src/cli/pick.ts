import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";

export type PickResult =
  | { kind: "pick"; n: number; name?: string }
  | { kind: "regenerate" }
  | { kind: "fallback"; reason: string };

const CLIENT_SCRIPT = `<script>
(function () {
  var id = /^id\\b/i.test(document.documentElement.lang || "");
  var t = id
    ? { picked: "Kamu memilih", regen: "Kamu minta tiga arah baru.", sent: "Pilihan sudah diterima di terminal. Kembali ke CLI untuk melanjutkan; tab ini boleh ditutup.", fail: "Pilihan belum terkirim: terminal tidak lagi menunggu. Ketik pilihanmu di terminal:", sending: "Mengirim pilihan..." }
    : { picked: "You picked", regen: "You asked for three new directions.", sent: "Your choice reached the terminal. Go back to the CLI to continue; you can close this tab.", fail: "Your choice was not sent: the terminal is no longer waiting. Type it in the terminal instead:", sending: "Sending your choice..." };
  var busy = false;
  function nameOf(el) {
    var n = el.getAttribute("data-ryux-pick-name");
    if (!n) {
      var box = el.closest("[data-ryux-direction],article,section,li,figure");
      var h = box && box.querySelector("h1,h2,h3,h4");
      n = h ? h.textContent : "";
    }
    return (n || "").replace(/\\s+/g, " ").trim().slice(0, 80);
  }
  function show(title, body, ok) {
    var old = document.getElementById("ryux-pick-note");
    if (old) old.remove();
    var wrap = document.createElement("div");
    wrap.id = "ryux-pick-note";
    wrap.setAttribute("role", ok ? "status" : "alert");
    wrap.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:rgba(0,0,0,.55);padding:1rem;font:16px/1.5 system-ui,sans-serif";
    var card = document.createElement("div");
    card.tabIndex = -1;
    card.style.cssText = "max-width:28rem;background:#fff;color:#111;border-radius:12px;padding:1.5rem;box-shadow:0 10px 40px rgba(0,0,0,.3);border-top:6px solid " + (ok ? "#1a7f37" : "#b42318");
    var h = document.createElement("p");
    h.style.cssText = "margin:0 0 .5rem;font-weight:700;font-size:1.125rem";
    h.textContent = title;
    var p = document.createElement("p");
    p.style.margin = "0";
    p.textContent = body;
    card.appendChild(h);
    card.appendChild(p);
    wrap.appendChild(card);
    document.body.appendChild(wrap);
    card.focus();
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-ryux-pick]");
    if (!el) return;
    e.preventDefault();
    if (busy) return;
    busy = true;
    var choice = el.getAttribute("data-ryux-pick");
    var name = nameOf(el);
    var title = choice === "regenerate" ? t.regen : t.picked + " " + choice + (name ? ": " + name : "");
    show(title, t.sending, true);
    fetch("/pick", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ choice: choice, name: name }),
    })
      .then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        show(title, t.sent, true);
        setTimeout(function () { window.close(); }, 1500);
      })
      .catch(function () {
        busy = false;
        show(title, t.fail + " " + choice, false);
      });
  });
})();
</script>`;

const LOGO_SVG = "<svg viewBox=\"121 23 125 76\" aria-hidden=\"true\" fill=\"none\" stroke-width=\"6.74\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path stroke=\"currentColor\" d=\"M127.37 72.9744V43.4883C127.37 33.3788 134.11 29.1665 143.377 29.1665C149.274 29.1665 152.644 31.6939 155.171 35.0637C156.856 47.7006 162.753 62.8649 169.493 62.8649C176.232 62.8649 181.287 51.9129 182.972 30.8514V62.8649M182.972 62.8649V72.9744C182.972 88.1386 173.705 94.0358 164.438 92.3509M182.972 62.8649C184.657 68.7621 188.869 72.9744 195.609 72.9744C204.034 72.9744 209.931 67.0772 209.931 56.1252V30.8514C210.773 25.7967 216.67 26.6391 219.198 30.8514L239.417 72.9744\"/><path stroke=\"#d6ff4a\" d=\"M219.198 72.9745L239.417 30.8516\"/></svg>";

// The RYUX frame (owner 2026-12-10, as superpowers' visual companion does): the agent writes only the content, and
// every options page gets the same frame — the logo on ink, the connection status, option cards, light and dark.
const FRAME_CSS = `
:root{--ink:#1e232b;--lav:#b9a8ff;--lime:#c8f25a;--cream:#f6f1e7;--bg:#f6f1e7;--card:#fff;--text:#1e232b;--mut:#565d69;--line:#ddd6c8;--act:#6a4df5;--act-ink:#fff;--wire:#e6e1d6}
@media (prefers-color-scheme:dark){:root{--bg:#15181e;--card:#1e232b;--text:#f1eee7;--mut:#a9afba;--line:#343b47;--act:#b9a8ff;--act-ink:#1e232b;--wire:#2b313c}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
.ryux-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 20px;background:var(--ink);color:#fff;font:500 14px/1.4 system-ui,sans-serif}
.ryux-bar svg{display:block;height:28px;width:46px}
.ryux-bar .ttl{flex:1;min-width:0;color:#c9ccd3}
@media (max-width:600px){.ryux-bar .ttl{display:none}}
.ryux-status{display:inline-flex;align-items:center;gap:8px}
.ryux-status .dot{width:10px;height:10px;border-radius:50%;background:var(--lime);box-shadow:0 0 0 3px rgba(200,242,90,.25)}
.ryux-status.off .dot{background:#9aa0ab;box-shadow:none}
.ryux-main{max-width:1200px;margin:0 auto;padding:32px 20px 48px}
.ryux-main h1{font-size:clamp(24px,3vw,32px);line-height:1.2;margin:0 0 8px}
.ryux-problem{background:var(--card);border-left:4px solid var(--lav);border-radius:8px;padding:12px 16px;margin:16px 0 24px}
.ryux-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:16px}
.ryux-option{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px;display:flex;flex-direction:column;gap:12px}
.ryux-option h2{font-size:20px;line-height:1.3;margin:0}
.ryux-option ul{margin:0;padding-left:20px}
.ryux-wire{background:var(--wire);border-radius:6px;min-height:48px}
[data-ryux-pick]{font:600 15px/1.2 system-ui,sans-serif;min-height:44px;padding:12px 16px;border-radius:999px;border:0;background:var(--act);color:var(--act-ink);cursor:pointer;margin-top:auto}
[data-ryux-pick]:focus-visible{outline:3px solid var(--lime);outline-offset:2px}
[data-ryux-pick="regenerate"]{background:transparent;color:var(--text);border:1px solid var(--line);margin-top:24px}
.ryux-foot{max-width:1200px;margin:0 auto;padding:0 20px 32px;color:var(--mut);font-size:14px}
`;

/** True when the file is content only (no <!doctype> or <html>): pick wraps it in the RYUX frame. */
export function isFragment(html: string): boolean {
  return !/^\s*(?:<!--[\s\S]*?-->\s*)*<(?:!doctype|html)\b/i.test(html);
}

/** Wrap content in the RYUX frame. The page's language comes from the first lang="..." in the content (default en). */
export function frame(content: string): string {
  const lang = /\blang=["']([a-z-]+)["']/i.exec(content)?.[1] ?? "en";
  const id = /^id\b/i.test(lang);
  const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(content)?.[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const title = h1 || (id ? "Pilih arah" : "Choose a direction");
  const esc = (t: string) => t.replace(/&(?!\w+;|#\d+;)/g, "&amp;").replace(/</g, "&lt;");
  const waiting = id ? "Ketik nomor pilihanmu di terminal" : "Type the number of your choice in the terminal";
  const foot = id
    ? "Klik satu opsi untuk memilih: pilihanmu langsung dikirim ke terminal. Dibuka tanpa terminal? Ketik nomornya di sana."
    : "Click an option to choose it: your choice goes straight to the terminal. Opened without it? Type the number there.";
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · RYUX</title><style>${FRAME_CSS}</style></head>
<body data-ryux-frame>
<header class="ryux-bar"><span role="img" aria-label="RYUX">${LOGO_SVG}</span><span class="ttl">${esc(title)}</span>
<span class="ryux-status off" role="status"><span class="dot" aria-hidden="true"></span><span class="tx">${waiting}</span></span></header>
<main class="ryux-main">
${content}
</main>
<p class="ryux-foot">${foot}</p>
</body></html>
`;
}

// The RYUX header every pick page carries: the wordmark on the left, and on the right whether the terminal that
// opened the page is still waiting (polled at /status). Built in a shadow root so the page's own CSS cannot reach it,
// and placed in the flow at the top of the body, so it never covers the directions.
const HEADER_SCRIPT = `<script>
(function () {
  var LOGO = ${JSON.stringify(LOGO_SVG)};
  var id = /^id\\b/i.test(document.documentElement.lang || "");
  var on = id ? "Terhubung ke terminal" : "Connected to the terminal";
  var off = id ? "Terputus: ketik pilihanmu di terminal" : "Disconnected: type your choice in the terminal";
  var framed = document.querySelector("[data-ryux-frame] .ryux-status");
  if (framed) {
    var ftx = framed.querySelector(".tx");
    var fset = function (ok) { framed.classList.toggle("off", !ok); ftx.textContent = ok ? on : off; };
    fset(true);
    var ft = setInterval(function () {
      fetch("/status", { cache: "no-store" }).then(function (r) { fset(r.ok); }, function () { fset(false); clearInterval(ft); });
    }, 3000);
    return;
  }
  var host = document.createElement("div");
  host.id = "ryux-pick-header";
  var root = host.attachShadow({ mode: "open" });
  root.innerHTML =
    '<style>' +
    ':host{all:initial;display:block}' +
    'header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 20px;background:#1e232b;color:#fff;font:500 14px/1.4 system-ui,sans-serif}' +
    'svg{display:block;height:28px;width:46px}' +
    '.st{display:inline-flex;align-items:center;gap:8px}' +
    '.dot{width:10px;height:10px;border-radius:50%;background:#d6ff4a;box-shadow:0 0 0 3px rgba(214,255,74,.25)}' +
    '.off .dot{background:#9aa0ab;box-shadow:none}' +
    '</style>' +
    '<header><span role="img" aria-label="RYUX">' +
    LOGO + '</span>' +
    '<span class="st" role="status"><span class="dot" aria-hidden="true"></span><span class="tx"></span></span></header>';
  var st = root.querySelector(".st");
  var tx = root.querySelector(".tx");
  function set(ok) {
    st.className = ok ? "st" : "st off";
    if (tx.textContent !== (ok ? on : off)) tx.textContent = ok ? on : off;
  }
  set(true);
  document.body.insertBefore(host, document.body.firstChild);
  var timer = setInterval(function () {
    fetch("/status", { cache: "no-store" }).then(
      function (r) { set(r.ok); },
      function () { set(false); clearInterval(timer); }
    );
  }, 3000);
})();
</script>`;

// With a recommendation the page marks that option. It never counts down or chooses for the person: an agent
// that picks on the person's behalf reads as bypassing their oversight (owner 2026-11-19, after Claude Code's
// permission check refused the timed pick in two of four runs).
const MARK_SCRIPT = `<script>
(function () {
  var cfg = JSON.parse(document.getElementById("ryux-pick-recommend").textContent);
  var label = /^id\\b/i.test(document.documentElement.lang || "") ? "Rekomendasi" : "Recommended";
  document.querySelectorAll('[data-ryux-pick="' + cfg.recommend + '"]').forEach(function (el) {
    var tag = document.createElement("span");
    tag.textContent = label;
    tag.style.cssText = "display:inline-block;margin-left:.5rem;padding:.1rem .5rem;border-radius:999px;background:#1a7f37;color:#fff;font:600 12px/1.6 system-ui,sans-serif;vertical-align:middle";
    el.appendChild(tag);
  });
})();
</script>`;

export interface MarkOptions {
  recommend: number;
}

/** Append the RYUX header, the choice-return script, and with a recommendation a mark on that option. The data-ryux-pick hooks are left untouched. */
export function injectHooks(html: string, mark?: MarkOptions): string {
  const base = html + "\n" + HEADER_SCRIPT + "\n" + CLIENT_SCRIPT;
  if (!mark) return base;
  const cfg = `<script type="application/json" id="ryux-pick-recommend">${JSON.stringify({ recommend: mark.recommend })}</script>`;
  return base + "\n" + cfg + "\n" + MARK_SCRIPT;
}

function parseChoice(raw: string, rawName = ""): PickResult | null {
  if (raw === "regenerate") return { kind: "regenerate" };
  if (!/^\d+$/.test(raw)) return null;
  // The name is display text from the page, shown to the person in the terminal; one line, no control characters.
  const name = rawName.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
  return name ? { kind: "pick", n: Number(raw), name } : { kind: "pick", n: Number(raw) };
}

export interface ServeOptions {
  html: string;
  timeoutMs: number;
  /** The option the agent recommends: marked on the page; never chosen for the person. */
  recommend?: number;
  open?: boolean;
  onListening?: (port: number, host: string) => void;
}

/** Serve the injected page on 127.0.0.1 and resolve when a valid choice is POSTed, or on timeout. */
export function serveAndWait(opts: ServeOptions): Promise<PickResult> {
  const host = "127.0.0.1";
  const page = injectHooks(opts.html, opts.recommend !== undefined ? { recommend: opts.recommend } : undefined);
  return new Promise<PickResult>((resolve) => {
    let done = false;
    const server = createServer((req, res) => {
      if (req.method === "POST" && req.url === "/pick") {
        let body = "";
        req.on("data", (c) => (body += c));
        req.on("end", () => {
          let choice = "";
          let name = "";
          try {
            const parsed = JSON.parse(body);
            choice = String(parsed.choice ?? "");
            name = typeof parsed.name === "string" ? parsed.name : "";
          } catch {
            choice = "";
          }
          const result = parseChoice(choice, name);
          if (!result) {
            res.writeHead(400).end("bad choice");
            return;
          }
          res.writeHead(200).end("ok");
          finish(result);
        });
        return;
      }
      if (req.url === "/status") {
        res.writeHead(204, { "cache-control": "no-store" }).end();
        return;
      }
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(page);
    });

    const timer = setTimeout(() => finish({ kind: "fallback", reason: "timeout" }), opts.timeoutMs);

    function finish(result: PickResult): void {
      if (done) return;
      done = true;
      clearTimeout(timer);
      server.close(() => resolve(result));
    }

    server.listen(0, host, () => {
      const port = (server.address() as { port: number }).port;
      opts.onListening?.(port, host);
      if (opts.open !== false) openBrowser(`http://${host}:${port}/`);
    });
  });
}

/** Open a URL in the user's browser, best-effort. A launch failure is swallowed so serving continues. Honours RYUX_PICK_NO_OPEN. */
export function openBrowser(url: string): void {
  if (process.env.RYUX_PICK_NO_OPEN) return;
  const cmd = process.platform === "darwin" ? "open" : process.platform === "win32" ? "start" : "xdg-open";
  try {
    const child = spawn(cmd, [url], { detached: true, stdio: "ignore", shell: process.platform === "win32" });
    child.on("error", () => {});
    child.unref();
  } catch {
    // launcher unavailable; the URL is already printed by the caller
  }
}

const DEFAULT_TIMEOUT_S = 240;

/** Read `--timeout <seconds>` from argv; a missing, non-numeric, zero, or negative value uses the default. */
export function parseTimeoutMs(argv: string[]): number {
  const i = argv.indexOf("--timeout");
  const n = i >= 0 ? Number(argv[i + 1]) : NaN;
  return (Number.isFinite(n) && n > 0 ? n : DEFAULT_TIMEOUT_S) * 1000;
}

/** Read the path, `--recommend <n>`, and `--timeout <seconds>`. */
export function parsePickArgs(argv: string[]): { path?: string; recommend?: number; timeoutMs: number } {
  const ri = argv.indexOf("--recommend");
  const rn = ri >= 0 ? Number(argv[ri + 1]) : NaN;
  const recommend = Number.isInteger(rn) && rn > 0 ? rn : undefined;
  const flagValues = new Set([ri, argv.indexOf("--timeout")].filter((i) => i >= 0).map((i) => i + 1));
  const path = argv.find((a, i) => !a.startsWith("--") && !flagValues.has(i));
  const timeoutMs = parseTimeoutMs(argv);
  return { path, recommend, timeoutMs };
}

export function resultLine(r: PickResult): string {
  if (r.kind === "pick") return `pick: ${r.n}`;
  return r.kind === "regenerate" ? "regenerate" : `fallback: ${r.reason}`;
}

/** CLI entry for `ryux pick <path> [--recommend <n>] [--timeout <seconds>]`. */
export async function runPick(argv: string[]): Promise<void> {
  const { path, recommend, timeoutMs } = parsePickArgs(argv);
  if (!path) {
    console.log("fallback: no html path given");
    process.exitCode = 3;
    return;
  }
  let html: string;
  try {
    html = await readFile(path, "utf8");
  } catch {
    console.log(`fallback: cannot read ${path}`);
    process.exitCode = 3;
    return;
  }
  if (isFragment(html)) {
    html = frame(html);
    // the framed page is saved too, so opening the file without pick still shows the frame
    await writeFile(path, html).catch(() => {});
  }
  const result = await serveAndWait({
    html,
    timeoutMs,
    recommend,
    open: true,
    onListening: (port, host) => console.error(`ryux pick: waiting at http://${host}:${port}/`),
  });
  // stdout stays one machine line for the agent; the person watching the terminal gets a plain confirmation.
  if (result.kind === "pick") console.error(`ryux pick: choice received: ${result.n}${result.name ? ` · ${result.name}` : ""}`);
  else if (result.kind === "regenerate") console.error("ryux pick: choice received: three new directions");
  console.log(resultLine(result));
  if (result.kind === "fallback") process.exitCode = 3;
}
