// Unit and integration tests for the `ryux pick` command.
import { test } from "node:test";
import assert from "node:assert/strict";
import { injectHooks, serveAndWait } from "../dist/cli/pick.js";

test("injectHooks appends a script and leaves the data hooks intact", () => {
  const out = injectHooks('<button data-ryux-pick="2">Pick 2</button>');
  assert.match(out, /data-ryux-pick="2"/);
  assert.match(out, /<script>[\s\S]*fetch\([\s\S]*\/pick/);
});

test("serveAndWait binds loopback only and resolves a pick from a POST", async () => {
  let addr;
  const r = await new Promise((resolve, reject) => {
    serveAndWait({
      html: '<button data-ryux-pick="2">x</button>',
      timeoutMs: 5000,
      open: false,
      onListening: async (port, host) => {
        addr = host;
        const res = await fetch(`http://127.0.0.1:${port}/pick`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ choice: "2" }),
        });
        assert.equal(res.status, 200);
      },
    }).then(resolve, reject);
  });
  assert.deepEqual(r, { kind: "pick", n: 2 });
  assert.equal(addr, "127.0.0.1");
});

test("serveAndWait keeps the picked direction's name as one clean line", async () => {
  let port;
  const p = serveAndWait({ html: "<i>x</i>", timeoutMs: 5000, open: false, onListening: (x) => (port = x) });
  await new Promise((r) => setTimeout(r, 50));
  await fetch(`http://127.0.0.1:${port}/pick`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ choice: "1", name: "  Besek\n\u001b[31m (recommended)  " }),
  });
  assert.deepEqual(await p, { kind: "pick", n: 1, name: "Besek [31m (recommended)" });
});

test("injectHooks confirms the choice on the page in the page's language and points back to the CLI", () => {
  const out = injectHooks("<html lang='id'><body></body></html>");
  assert.match(out, /Kamu memilih/);
  assert.match(out, /Kembali ke CLI/);
  assert.match(out, /You picked/);
  assert.match(out, /window\.close\(\)/);
});

test("serveAndWait resolves regenerate", async () => {
  let port;
  const p = serveAndWait({
    html: "<a data-ryux-pick='regenerate'>x</a>",
    timeoutMs: 5000,
    open: false,
    onListening: (x) => (port = x),
  });
  await new Promise((r) => setTimeout(r, 50));
  await fetch(`http://127.0.0.1:${port}/pick`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ choice: "regenerate" }),
  });
  assert.deepEqual(await p, { kind: "regenerate" });
});

test("serveAndWait ignores a malformed POST and keeps waiting, then times out", async () => {
  let port;
  const p = serveAndWait({
    html: "<i>x</i>",
    timeoutMs: 400,
    open: false,
    onListening: (x) => (port = x),
  });
  await new Promise((r) => setTimeout(r, 50));
  const res = await fetch(`http://127.0.0.1:${port}/pick`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ choice: "banana" }),
  });
  assert.equal(res.status, 400);
  assert.deepEqual(await p, { kind: "fallback", reason: "timeout" });
});

import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const cli = join(dirname(fileURLToPath(import.meta.url)), "..", "dist", "cli", "index.js");
const noOpen = { ...process.env, NO_COLOR: "1", RYUX_PICK_NO_OPEN: "1" };

test("pick on a missing file falls back with exit 3", () => {
  const r = spawnSync("node", [cli, "pick", "does-not-exist.html", "--timeout", "1"], { encoding: "utf8", env: noOpen });
  assert.equal(r.status, 3);
  assert.match(r.stdout, /^fallback: /m);
});

test("pick times out to fallback with exit 3 and no browser", () => {
  const dir = mkdtempSync(join(tmpdir(), "ryux-pick-"));
  const f = join(dir, "d.html");
  writeFileSync(f, "<i data-ryux-pick='1'>x</i>");
  const r = spawnSync("node", [cli, "pick", f, "--timeout", "1"], { encoding: "utf8", env: noOpen });
  assert.equal(r.status, 3);
  assert.match(r.stdout, /^fallback: timeout$/m);
  rmSync(dir, { recursive: true, force: true });
});

import { parseTimeoutMs } from "../dist/cli/pick.js";

test("parseTimeoutMs: valid seconds, else the 240s default", () => {
  assert.equal(parseTimeoutMs(["d.html", "--timeout", "5"]), 5000);
  assert.equal(parseTimeoutMs(["d.html"]), 240000);
  assert.equal(parseTimeoutMs(["d.html", "--timeout", "abc"]), 240000);
  assert.equal(parseTimeoutMs(["d.html", "--timeout", "0"]), 240000);
  assert.equal(parseTimeoutMs(["d.html", "--timeout", "-3"]), 240000);
});

test("help documents the pick command and its --timeout flag", () => {
  const r = spawnSync("node", [cli, "help"], { encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } });
  assert.match(r.stdout, /\bpick\b/);
  assert.match(r.stdout, /--timeout/);
});

test("with a recommendation, no answer in time is a fallback: pick never chooses for the person (owner 2026-11-19)", async () => {
  const r = await serveAndWait({ html: '<button data-ryux-pick="2">x</button>', timeoutMs: 150, open: false, recommend: 2 });
  assert.deepEqual(r, { kind: "fallback", reason: "timeout" });
});

test("with a recommendation, a click still returns the person's choice", async () => {
  let port;
  const p = serveAndWait({ html: "<i>x</i>", timeoutMs: 5000, open: false, recommend: 2, onListening: (x) => (port = x) });
  await new Promise((r) => setTimeout(r, 50));
  await fetch(`http://127.0.0.1:${port}/pick`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ choice: "3" }) });
  assert.deepEqual(await p, { kind: "pick", n: 3 });
});

test("the page marks the recommended option in the page's language, with no countdown", () => {
  const out = injectHooks("<html lang='id'><body></body></html>", { recommend: 2 });
  assert.match(out, /"recommend":2/);
  assert.match(out, /Rekomendasi/);
  assert.match(out, /Recommended/);
  assert.doesNotMatch(out, /ryux-pick-timer|countdown|Pilih dalam|Pick within/i);
});

test("recommendation flags: --recommend only marks; the wait is the usual 240 s, --timeout overrides", async () => {
  const { parsePickArgs } = await import("../dist/cli/pick.js");
  assert.deepEqual(parsePickArgs(["p.html", "--recommend", "2"]), { path: "p.html", recommend: 2, timeoutMs: 240000 });
  assert.deepEqual(parsePickArgs(["p.html", "--recommend", "2", "--timeout", "30"]), { path: "p.html", recommend: 2, timeoutMs: 30000 });
  assert.deepEqual(parsePickArgs(["p.html"]), { path: "p.html", recommend: undefined, timeoutMs: 240000 });
});

test("injectHooks adds the RYUX header with the logo and a live connection status, in the page's language", () => {
  const out = injectHooks("<html lang='id'><body></body></html>");
  assert.match(out, /ryux-pick-header/);
  assert.match(out, /aria-label="RYUX"/);
  assert.match(out, /\/status/);
  assert.match(out, /Terhubung ke terminal/);
  assert.match(out, /Connected to the terminal/);
});

test("serveAndWait answers /status while waiting, and stops once a choice arrives", async () => {
  let port;
  const p = serveAndWait({ html: "<i>x</i>", timeoutMs: 5000, open: false, onListening: (x) => (port = x) });
  await new Promise((r) => setTimeout(r, 50));
  const s = await fetch(`http://127.0.0.1:${port}/status`);
  assert.equal(s.status, 204);
  await fetch(`http://127.0.0.1:${port}/pick`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ choice: "1" }),
  });
  await p;
  await assert.rejects(fetch(`http://127.0.0.1:${port}/status`));
});

import { frame, isFragment } from "../dist/cli/pick.js";

test("a content-only page is a fragment; a full document is not", () => {
  assert.equal(isFragment('<h1>Arah</h1><button data-ryux-pick="1">Pilih</button>'), true);
  assert.equal(isFragment("<!doctype html><html><body></body></html>"), false);
  assert.equal(isFragment("  <!-- note -->\n<html lang='id'></html>"), false);
});

test("frame wraps content in the RYUX frame: logo, title from the h1, language, status, and the content untouched (owner 2026-12-10)", () => {
  const out = frame('<div lang="id"><h1>Arah untuk <b>Kopi</b></h1><button data-ryux-pick="2">Pilih</button></div>');
  assert.match(out, /^<!doctype html>/);
  assert.match(out, /<html lang="id">/);
  assert.match(out, /data-ryux-frame/);
  assert.match(out, /aria-label="RYUX"><svg/);
  assert.match(out, /<title>Arah untuk Kopi · RYUX<\/title>/);
  assert.match(out, /class="ryux-status off"/);
  assert.match(out, /Ketik nomor pilihanmu di terminal/);
  assert.match(out, /<button data-ryux-pick="2">Pilih<\/button>/);
  assert.equal(isFragment(out), false);
});

test("a framed page served by pick keeps one header: the status script updates the frame's own", () => {
  const out = injectHooks(frame("<h1>x</h1>"));
  assert.match(out, /\[data-ryux-frame\] \.ryux-status/);
  assert.equal((out.match(/class="ryux-bar"/g) || []).length, 1);
});

test("pick saves a fragment framed, so opening the file without pick still shows the frame", () => {
  const dir = mkdtempSync(join(tmpdir(), "ryux-pick-"));
  const f = join(dir, "directions.html");
  writeFileSync(f, "<h1>Directions</h1><button data-ryux-pick='1'>Pick</button>");
  const r = spawnSync("node", [cli, "pick", f, "--timeout", "1"], { encoding: "utf8", env: noOpen });
  assert.equal(r.status, 3);
  const saved = readFileSync(f, "utf8");
  assert.match(saved, /data-ryux-frame/);
  assert.match(saved, /<button data-ryux-pick='1'>Pick<\/button>/);
  // a second run sees a full document and does not frame it twice
  spawnSync("node", [cli, "pick", f, "--timeout", "1"], { encoding: "utf8", env: noOpen });
  assert.equal((readFileSync(f, "utf8").match(/data-ryux-frame/g) || []).length, 1);
  rmSync(dir, { recursive: true, force: true });
});
