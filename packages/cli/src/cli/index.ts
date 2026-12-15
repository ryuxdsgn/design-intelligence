#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, relative, sep } from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import {
  AGENT_TARGETS,
  AGENTS_MD_INLINE,
  LEGACY_CURSOR_RULES_DIR,
  LEGACY_SKILL_DIRS,
  type AgentTarget,
  type PointerFile,
} from "../adapters.js";
import { ALL_INSTALLABLE_IDS } from "../intelligence/content.js";
import { CLI_CMD, CONTEXT_FILE, MARK_START, MCP_STATUS, VERSION } from "../product.js";
import { validateBundle } from "../validate.js";
import { drawDirections, type DirectionEntry } from "../engine.js";
import { renderAgentsBlock, renderBundle, renderPointerBlock, SKILL_NAME } from "../render.js";
import { hasBlock, readIfExists, rel, removeBlock, removePath, upsertBlock, writeFileEnsured } from "./fsutil.js";
import { HOOK_AGENTS, hookAgents, hookFile, installHook, removeHook, type HookAgent } from "./hook.js";
import { runScan } from "./scan.js";
import { runPick } from "./pick.js";
import { runAudit } from "./audit.js";
import { runReportCheck } from "./report-check.js";
import { runReadGate } from "./read-gate.js";
import { runSynthesize } from "./synthesize.js";
import {
  AGENT_DESIGN_HINT,
  ASKED_FIELDS,
  cancel,
  COMPONENT_CHOICES,
  CONTEXT_MARKS,
  contextBlock,
  contextBody,
  DESIGN_SECTIONS,
  designSections,
  filledCount,
  KEY_LEGEND,
  runSetup,
  setupInteractive,
  suggestionsText,
  writeComponents,
} from "./setup.js";
import { DEFAULT_CACHE, fetchLatestFromNpm, updateNotice } from "./update-notice.js";
import { cp, readFile, readdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

type Flags = Record<string, string | boolean>;

interface Scope {
  global: boolean;
  root: string;
}

const AGENT_IDS = [...AGENT_TARGETS.map((a) => a.id), AGENTS_MD_INLINE.id];
const targetDir = (a: AgentTarget, scope: Scope): string => join(scope.root, scope.global ? a.globalDir : a.dir);

/** Unique skill folders for the chosen agents (agents that share a folder are written once). */
function dirsFor(agentIds: string[], scope: Scope): string[] {
  const dirs = AGENT_TARGETS.filter((a) => agentIds.includes(a.id)).map((a) => targetDir(a, scope));
  return [...new Set(dirs)];
}

function pointersFor(agentIds: string[]): PointerFile[] {
  const files = AGENT_TARGETS.filter((a) => agentIds.includes(a.id)).map((a) => a.pointer);
  return [...new Set(files)];
}

async function removeLegacy(dir: string, root: string): Promise<string[]> {
  const done: string[] = [];
  for (const c of LEGACY_SKILL_DIRS) {
    const target = join(dir, `ryux-${c}`);
    if (await removePath(target)) done.push(`${rel(target)} (legacy)`);
  }
  const cursorRules = join(root, LEGACY_CURSOR_RULES_DIR);
  if (existsSync(cursorRules)) {
    for (const f of readdirSync(cursorRules)) {
      if (f.startsWith("ryux-") && f.endsWith(".mdc") && (await removePath(join(cursorRules, f)))) {
        done.push(`${rel(join(cursorRules, f))} (legacy)`);
      }
    }
  }
  return done;
}

/** Former per-skill folders (RYUX 1.x), removed when the single `ryux` skill is written. */
const OLD_SKILL_DIRS = ["core", ...ALL_INSTALLABLE_IDS].map((id) => `ryux-${id}`);

/** The CLI copy inside the skill folder (bin/), so an agent runs scan, audit, and pick with node: no download, no package.json. */
const BIN_DIR = "bin";
const inBin = (path: string): boolean => path === BIN_DIR || path.startsWith(`${BIN_DIR}/`);
const RUNTIME_DEPS: [string, string][] = [["picocolors", ""], ["@clack/prompts", ""], ["@clack/core", "@clack/prompts"], ["sisteransi", "@clack/prompts"]];

/** Copy this CLI (package.json, dist, wasm) and its runtime dependencies into <skill>/bin; git ignores the folder. */
async function copyRuntime(skillDir: string): Promise<string> {
  const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
  const bin = join(skillDir, BIN_DIR);
  try {
    // Type declarations are not needed to run, and a project's linter reads them (the skill folder is not ignored by default).
    for (const part of ["package.json", "dist", "wasm"]) await cp(join(pkgRoot, part), join(bin, part), { recursive: true, filter: (f) => !f.endsWith(".d.ts") });
    const from = (name: string, via: string): string => {
      const base = via ? dirname(createRequire(join(pkgRoot, "package.json")).resolve(`${via}/package.json`)) : pkgRoot;
      return dirname(createRequire(join(base, "package.json")).resolve(`${name}/package.json`));
    };
    for (const [name, via] of RUNTIME_DEPS) await cp(from(name, via), join(bin, "node_modules", name), { recursive: true, dereference: true });
    await writeFile(join(bin, ".gitignore"), "*\n");
    return `${rel(bin)}/ (the RYUX CLI: scan, audit, pick run with node, nothing downloaded)`;
  } catch (e) {
    await removePath(bin);
    return `${rel(bin)}/ skipped: ${(e as Error).message}`;
  }
}

/** Files in an installed skill folder that the bundle does not write; rewriting the folder removes them. */
function foreignFiles(skillDir: string, bundle: Record<string, string>): string[] {
  if (!existsSync(skillDir)) return [];
  const known = new Set(Object.keys(bundle));
  return readdirSync(skillDir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => join(e.parentPath, e.name))
    .filter((f) => { const r = relative(skillDir, f).split(sep).join("/"); return !known.has(r) && !inBin(r); })
    .sort();
}
const foreignLine = (verb: string, files: string[]): string =>
  `${verb} ${files.length} file${files.length === 1 ? "" : "s"} RYUX does not write: ${files.map(rel).join(", ")}`;

async function writeSkills(dir: string, root: string): Promise<string[]> {
  const done = await removeLegacy(dir, root);
  for (const name of OLD_SKILL_DIRS) if (await removePath(join(dir, name))) done.push(`${rel(join(dir, name))} (replaced)`);
  const skillDir = join(dir, SKILL_NAME);
  const files = renderBundle();
  const foreign = foreignFiles(skillDir, files);
  await removePath(skillDir);
  if (foreign.length) done.push(foreignLine("removed", foreign));
  for (const [path, content] of Object.entries(files)) await writeFileEnsured(join(skillDir, path), content);
  done.push(`${rel(skillDir)}/ (${Object.keys(files).length} files)`);
  done.push(await copyRuntime(skillDir));
  return done;
}

async function install(agentIds: string[], scope: Scope): Promise<string[]> {
  const done: string[] = [];
  for (const dir of dirsFor(agentIds, scope)) done.push(...(await writeSkills(dir, scope.root)));
  if (scope.global) return done;

  const inline = agentIds.includes(AGENTS_MD_INLINE.id);
  for (const file of pointersFor(agentIds)) {
    if (file === "AGENTS.md" && inline) continue;
    await upsertBlock(join(scope.root, file), renderPointerBlock());
    done.push(`${file} (block)`);
  }
  if (inline) {
    await upsertBlock(join(scope.root, "AGENTS.md"), renderAgentsBlock());
    done.push("AGENTS.md (rules inline)");
  }
  return done;
}

/** What install would do, without writing: each skill folder and pointer block, created or updated. */
async function planInstall(agentIds: string[], scope: Scope): Promise<string[]> {
  const plan: string[] = [];
  for (const dir of dirsFor(agentIds, scope)) {
    const skillDir = join(dir, SKILL_NAME);
    const old = OLD_SKILL_DIRS.filter((n) => existsSync(join(dir, n))).length;
    plan.push(`${existsSync(skillDir) ? "update" : "create"} ${rel(skillDir)}/ (${Object.keys(renderBundle()).length} files)`);
    const foreign = foreignFiles(skillDir, renderBundle());
    if (foreign.length) plan.push(foreignLine("remove", foreign));
    plan.push(`copy the RYUX CLI to ${rel(join(skillDir, BIN_DIR))}/ (scan, audit, pick run with node, nothing downloaded)`);
    if (old) plan.push(`replace ${old} RYUX 1.x folder${old === 1 ? "" : "s"} in ${rel(dir)}`);
  }
  if (scope.global) return plan;
  const inline = agentIds.includes(AGENTS_MD_INLINE.id);
  const files = pointersFor(agentIds).filter((f) => !(f === "AGENTS.md" && inline));
  for (const file of [...files, ...(inline ? (["AGENTS.md"] as PointerFile[]) : [])]) {
    const content = await readIfExists(join(scope.root, file));
    const what = file === "AGENTS.md" && inline ? "rules inline" : "pointer block";
    plan.push(content === null ? `create ${file} with the ${what}` : hasBlock(content) ? `update the ${what} in ${file}` : `add the ${what} to ${file} (the rest of the file is kept)`);
  }
  return plan;
}

const hasInstall = (dir: string): boolean =>
  existsSync(join(dir, SKILL_NAME, "SKILL.md")) || existsSync(join(dir, "ryux-core")) || existsSync(join(dir, "ryux-rules"));

/** Skill folders that already hold a RYUX install (the single skill, or the RYUX 1.x folders). */
function detectInstalled(scope: Scope): string[] {
  return [...new Set(AGENT_TARGETS.map((a) => targetDir(a, scope)))].filter(hasInstall);
}

/** Agent ids whose folders hold a RYUX install (or, for preselection, whose folders exist). */
function agentsAt(scope: Scope, requireInstall: boolean): string[] {
  return AGENT_TARGETS.filter((a) => {
    const dir = targetDir(a, scope);
    return requireInstall ? hasInstall(dir) : existsSync(join(dir, ".."));
  }).map((a) => a.id);
}

const PKG = "@ryuxdsgn/design-intelligence";

// The RYUX CLI as a devDependency, so an agent runs it with `npx --no-install` instead of a download its permission
// check can refuse. Uses the project's package manager, read from its lockfile; npm when there is none.
function saveDevPlan(root: string): { skip: string } | { cmd: string; args: string[] } {
  const pkgFile = join(root, "package.json");
  if (!existsSync(pkgFile)) return { skip: `--save-dev skipped: no package.json in ${root}` };
  try {
    const pkg = JSON.parse(readFileSync(pkgFile, "utf8")) as { dependencies?: object; devDependencies?: object };
    if (pkg.devDependencies && PKG in pkg.devDependencies) return { skip: `${PKG} is already in devDependencies` };
    if (pkg.dependencies && PKG in pkg.dependencies) return { skip: `${PKG} is already in dependencies` };
  } catch {
    return { skip: "--save-dev skipped: package.json does not parse" };
  }
  const spec = `${PKG}@${VERSION}`;
  const has = (f: string) => existsSync(join(root, f));
  if (has("pnpm-lock.yaml")) return { cmd: "pnpm", args: ["add", "-D", spec] };
  if (has("yarn.lock")) return { cmd: "yarn", args: ["add", "-D", spec] };
  if (has("bun.lock") || has("bun.lockb")) return { cmd: "bun", args: ["add", "-d", spec] };
  return { cmd: "npm", args: ["install", "-D", spec] };
}

function saveDev(root: string, quiet: boolean): string {
  const plan = saveDevPlan(root);
  if ("skip" in plan) return plan.skip;
  const r = spawnSync(plan.cmd, plan.args, { cwd: root, stdio: quiet ? "pipe" : "inherit", encoding: "utf8" });
  const line = `${plan.cmd} ${plan.args.join(" ")}`;
  if (r.status !== 0) {
    process.exitCode = 1;
    return pc.red(`${line} failed${r.error ? `: ${r.error.message}` : ""}; the skill still works, and agents fall back to asking you to run the scan`);
  }
  return `added ${PKG}@${VERSION} to devDependencies (${line})`;
}

function parseFlags(argv: string[]): Flags {
  const flags: Flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith("--")) {
      flags[key] = next;
      i++;
    } else {
      flags[key] = true;
    }
  }
  return flags;
}

const list = (v: string | boolean | undefined): string[] | null =>
  typeof v === "string" ? v.split(",").map((s) => s.trim()).filter(Boolean) : null;

const scopeOf = (flags: Flags): Scope => ({ global: Boolean(flags.global), root: flags.global ? homedir() : process.cwd() });


/** Returns false when nothing was installed (bad flags, no terminal, cancelled); a failed --save-dev still installed the skill. */
async function runInstall(flags: Flags): Promise<boolean> {
  const scope = scopeOf(flags);
  const flagAgents = list(flags.agent);
  const nonInteractive = Boolean(flagAgents);
  if (flags.for || flags.groups || flags.concerns) {
    console.log(pc.yellow("RYUX 2 installs one skill that picks the knowledge each task needs; --for, --groups, and --concerns are no longer needed."));
  }

  let agents: string[];
  let showMcp: boolean;

  if (flagAgents) {
    agents = flagAgents.includes("all") ? AGENT_TARGETS.map((a) => a.id) : flagAgents.filter((a) => AGENT_IDS.includes(a));
    showMcp = Boolean(flags.mcp);
    if (!agents.length) {
      console.error(`Invalid agent.\nAgents: ${AGENT_IDS.join(",")},all`);
      process.exitCode = 2;
      return false;
    }
  } else {
    if (!process.stdin.isTTY) {
      console.error(`Interactive mode needs a terminal. Use flags, e.g.: ${CLI_CMD} install --agent claude,cursor`);
      process.exitCode = 1;
      return false;
    }
    p.intro(pc.bgCyan(pc.black(" RYUX ")));
    p.log.message(KEY_LEGEND);
    const detected = agentsAt(scope, false);
    const a = await p.multiselect({
      message: "Which agents do you use? Pick any (a selects all).",
      options: [
        ...AGENT_TARGETS.map((x) => ({ value: x.id, label: x.label, hint: scope.global ? `~/${x.globalDir}` : x.dir })),
        { value: AGENTS_MD_INLINE.id, label: AGENTS_MD_INLINE.label, hint: "AGENTS.md" },
      ],
      initialValues: detected.length ? detected : ["claude"],
      required: true,
    });
    if (p.isCancel(a)) { cancel(); return false; }
    agents = a as string[];
    showMcp = false;
  }

  if (scope.global && agents.includes(AGENTS_MD_INLINE.id)) {
    console.log(pc.yellow("agents-md is project-only; skipped for --global."));
    agents = agents.filter((x) => x !== AGENTS_MD_INLINE.id);
  }

  const hookable = HOOK_AGENTS.filter((a) => agents.includes(a));
  let hook = Boolean(flags.hook);
  if (!nonInteractive && hookable.length) {
    const files = hookable.map((a) => hookFile(a, scope.global)).join(", ");
    const h = await p.confirm({ message: `Run ryux scan on each file the agent edits? (adds a hook to ${files})`, initialValue: false });
    if (p.isCancel(h)) { cancel(); return false; }
    hook = h;
  }
  if (hook && !hookable.length) {
    console.log(pc.yellow(`--hook works with ${HOOK_AGENTS.join(", ")}; skipped.`));
    hook = false;
  }
  const hooks: HookAgent[] = hook ? hookable : [];

  let dev = Boolean(flags["save-dev"]) && !scope.global;
  if (!nonInteractive && !scope.global && !("skip" in saveDevPlan(scope.root))) {
    const d = await p.confirm({ message: `Add the RYUX CLI to this project's devDependencies? Agents then run ryux scan from the project instead of downloading it, which their permission check can refuse.`, initialValue: false });
    if (p.isCancel(d)) { cancel(); return false; }
    dev = d;
  }

  if (flags["dry-run"]) {
    const plan = await planInstall(agents, scope);
    const present = await hookAgents(scope.root, scope.global);
    for (const a of hooks) plan.push(`${present.includes(a) ? "update" : "add"} the scan hook in ${hookFile(a, scope.global)} (runs ryux scan after each edit${a === "claude" ? ", and checks the report's gate line before the agent stops" : ""})`);
    if (dev) {
      const d = saveDevPlan(scope.root);
      plan.push("skip" in d ? d.skip : `add ${PKG}@${VERSION} to devDependencies (${d.cmd} ${d.args.join(" ")})`);
    }
    console.log(`Dry run: nothing was written. ${CLI_CMD} ${flags.init ? "init" : "install"} would:\n${plan.map((l) => `  ${l}`).join("\n")}`);
    return true;
  }
  const written = await install(agents, scope);
  for (const a of hooks) written.push(await installHook(scope.root, a, scope.global));
  if (dev) written.push(saveDev(scope.root, nonInteractive));
  const summary = written.map((w) => pc.green("✓ ") + w).join("\n");
  if (nonInteractive) console.log(summary);
  else p.note(summary, "Installed");
  if (hooks.includes("codex")) console.log(pc.dim("Codex runs the hook after you trust the project and approve the hook in /hooks."));

  if (showMcp) {
    if (nonInteractive) console.log(`\nMCP: ${MCP_STATUS}`);
    else p.note(MCP_STATUS, "ryux MCP");
  }
  if (nonInteractive) return true;
  let answers: Record<string, string> = {};
  if (!scope.global) {
    const s = await p.confirm({ message: "Set up project context now? Every question can be skipped.", initialValue: true });
    if (p.isCancel(s)) { cancel(); return true; } // the skill is installed by now
    if (s) {
      const a = await setupInteractive(scope.root);
      if (!a) { cancel(); return true; }
      answers = a;
    } else p.log.info(`Set it up later with: ${CLI_CMD} setup`);
  }
  p.note(suggestionsText(answers), "Try");
  p.log.info(AGENT_DESIGN_HINT);
  p.outro("RYUX is ready.");
  return true;
}

async function runUpdate(flags: Flags): Promise<void> {
  const scope = scopeOf(flags);
  const dirs = detectInstalled(scope);
  const agentsFile = scope.global ? null : await readIfExists(join(scope.root, "AGENTS.md"));
  const inline = Boolean(agentsFile?.includes(MARK_START) && (agentsFile.includes("# RYUX\n") || agentsFile.includes("# ryux-core")));
  if (!dirs.length && !inline) {
    console.log(`No RYUX install found. Run: ${CLI_CMD} install`);
    return;
  }
  const done: string[] = [];
  for (const dir of dirs) done.push(...(await writeSkills(dir, scope.root)));
  for (const a of await hookAgents(scope.root, scope.global)) done.push(await installHook(scope.root, a, scope.global));
  if (!scope.global) {
    for (const file of ["CLAUDE.md", "GEMINI.md", "AGENTS.md"] as PointerFile[]) {
      const path = join(scope.root, file);
      const content = await readIfExists(path);
      if (!content?.includes(MARK_START)) continue;
      await upsertBlock(path, file === "AGENTS.md" && inline ? renderAgentsBlock() : renderPointerBlock());
      done.push(`${file} (block)`);
    }
  }
  console.log(`${pc.green("✓ ")}Updated to v${VERSION}:\n${done.map((d) => `  ${d}`).join("\n")}`);
}

async function runRemove(flags: Flags): Promise<void> {
  const scope = scopeOf(flags);
  const dirs = [...new Set(AGENT_TARGETS.map((a) => targetDir(a, scope)))];
  const hasSkills = dirs.some(hasInstall);
  const pointerFiles = scope.global ? [] : (["CLAUDE.md", "GEMINI.md", "AGENTS.md"] as PointerFile[]);
  const hasBlocks = (
    await Promise.all(pointerFiles.map(async (f) => (await readIfExists(join(scope.root, f)))?.includes(MARK_START)))
  ).some(Boolean);
  const hasLegacyCursor = existsSync(join(scope.root, LEGACY_CURSOR_RULES_DIR));
  if (!hasSkills && !hasBlocks && !hasLegacyCursor && !(await hookAgents(scope.root, scope.global)).length) {
    console.log("No RYUX install found.");
    return;
  }
  if (!flags.yes) {
    const ok = await p.confirm({ message: `Remove RYUX from ${scope.global ? "your home directory" : "this project"}?` });
    if (p.isCancel(ok) || !ok) {
      console.log("Cancelled.");
      return;
    }
  }
  const removed: string[] = [];
  for (const dir of dirs) {
    for (const name of [SKILL_NAME, ...OLD_SKILL_DIRS]) {
      const target = join(dir, name);
      if (await removePath(target)) removed.push(rel(target));
    }
    removed.push(...(await removeLegacy(dir, scope.root)));
  }
  for (const f of pointerFiles) if (await removeBlock(join(scope.root, f))) removed.push(`${f} (block)`);
  for (const a of HOOK_AGENTS) if (await removeHook(scope.root, a, scope.global)) removed.push(`${hookFile(a, scope.global)} (scan hook)`);
  console.log(removed.length ? removed.map((r) => pc.red("− ") + r).join("\n") : "No files removed.");
}

/** `ryux directions --project <name> [--context "owner, city, audience"] [--tags a,b] [--lock layout=split-pane,type=grotesk] [--allow id] [--redraw n] [--catalog file] [--json]` */
function runDirections(args: string[]): void {
  const opt = (k: string): string | undefined => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : undefined; };
  const list = (k: string): string[] => (opt(k) || "").split(",").map((x) => x.trim()).filter(Boolean);
  const project = opt("project");
  if (!project) {
    console.error("Usage: ryux directions --project <name> --context \"<owner, city, audience>\" [--tags finance,umkm,glance] [--lock layout=split-pane,type=grotesk] [--allow <default id>] [--redraw <n>] [--catalog <own entries.json>] [--json]");
    process.exitCode = 2;
    return;
  }
  const lock = Object.fromEntries(list("lock").map((kv) => kv.split("=").map((x) => x.trim())).filter((kv) => kv.length === 2 && kv[0] && kv[1]));
  let extra: Record<string, unknown[]> | undefined;
  const file = opt("catalog");
  if (file) {
    try {
      extra = JSON.parse(readFileSync(file, "utf8"));
    } catch (e) {
      console.error(`ryux directions: --catalog ${file}: ${(e as Error).message}`);
      process.exitCode = 2;
      return;
    }
  }
  const r = drawDirections({ project, context: opt("context") || "", tags: list("tags"), lock, allow: list("allow"), redraw: Number(opt("redraw") || 0), extra });
  if (args.includes("--json")) { console.log(JSON.stringify(r, null, 2)); return; }
  const line = (e: DirectionEntry): string => e.name;
  console.log(`Direction draws for "${r.project}" (seed ${r.seed}${r.redraw ? `, redraw ${r.redraw}` : ""}${r.tags.length ? `, tags ${r.tags.join(", ")}` : ""})`);
  for (const k of Object.keys(r.locked)) console.log(`locked by the reference: ${k} = ${r.locked[k]}`);
  for (const u of r.userEntries) console.log(`the user's own entry: ${u}`);
  for (const u of r.unknownLocks) console.log(`unknown lock ignored: ${u}`);
  if (r.unknownTags.length || !r.tags.length) console.log(`${r.unknownTags.length ? `unknown tags ignored: ${r.unknownTags.join(", ")}. ` : ""}Tags it knows: ${Object.entries(r.knownTags).map(([k, v]) => `${k} ${v.join("|")}`).join("; ")}`);
  for (const d of r.directions) {
    const hues = d.accent.hues ? ` ${d.accent.hues[0]}–${d.accent.hues[1]}°` : "";
    console.log(`\n${d.n}. surface ${line(d.surface)} · accent ${line(d.accent)}${hues} · type ${line(d.type)} (${(d.type.fonts || []).join(", ")})`);
    console.log(`   layout ${line(d.layout)} · weight carried by ${line(d.carrier)} · material ${line(d.material)} · idea from ${line(d.idea)}`);
    const t = d.ramp;
    console.log(`   type ramp ×${t.ratio}: caption ${t.caption} · body ${t.body} · heading ${t.heading} · title ${t.title} · display ${t.display} px; a label takes the body or caption size, one weight up`);
    // a landing page set its section headings at the app ramp's 31 px while every page rated craft 5 used 96-112 (owner blind 2026-12-10)
    if (d.page) console.log(`   page skeleton ${line(d.page)} (for a landing or marketing page: the order and shape of its sections; there the ramp is for body text and controls, and each section heading is display type at clamp(${Math.round(t.display * 1.5)}px, 7vw, ${Math.round(t.display * 3.5)}px), the hero larger still; each section's vertical padding is clamp(56px, 8vw, 96px), so the space between sections shrinks on a phone instead of keeping its desktop size; the hero line and the sign-off speak in a voice built from a fact in the brief (the name, place, hours, or ritual), so no competitor could sign them, and every other line stays plain (RX-CD-11))`);
    if (d.treatment) console.log(`   treatment ${line(d.treatment)}${d.treatment.check ? ` (check: ${d.treatment.check})` : ""}`);
    if (d.why?.length) console.log(`   why ${d.why.join("; ")}`);
    if (d.pros?.length) console.log(`   pros ${d.pros.join("; ")}`);
    if (d.cons?.length) console.log(`   cons ${d.cons.join("; ")}`);
    if (d.signature) console.log(`   signature ${d.signature}`);
    const bt = d.buttons;
    if (bt) console.log(`   buttons radius ${bt.radius === "pill" ? "pill" : `${bt.radius} px`} · height ${bt.height} px · primary ${bt.primary} · secondary ${bt.secondary}; every call to action uses these two, nothing else. ${bt.store}`);
    const mo = d.motif;
    if (mo) console.log(`   motif one object or mark from ${mo.from}: name it, draw it once, and repeat it in at least ${mo.least} places. On a landing page: ${mo.places.page.join(", ")}. On task screens: ${mo.places.task.join(", ")}, on two screens or more. It does a job where it sits (it counts, marks, or separates) and never covers text or a control. Name each layer that carries it "${mo.mark}<name>" (in code, data-motif="<name>"): ryux audit counts the screens.`);
    const c = d.colours;
    if (c) console.log(`   colours page ${c.page} · section ${c.section} · ink ${c.ink} · muted ${c.muted} · accent ${c.accent} on ${c.onAccent}${c.field ? ` · field ${c.field} (at least a third of the page) on ${c.onField}` : ""}`);
  }
  console.log("\nThe page and section colours are the direction's base: do not swap them for cream, ivory, or another light default.");
  console.log("A colour fitted to a goal (trust, calm, energy) is a common association, not a proven effect, and it changes with culture: state it as an assumption to confirm with the user.");
  console.log(`\nNot as a default (only when the user asks or the brief gives a reason): ${r.notDefault.map((d) => d.note).join("; ")}.`);
  console.log("Build each direction on its draw with its own idea; use the first font in its list that the canvas or project has, and say which. Replace a draw only with a reason from this product, and say it; the user's own choice always wins (--lock, or their entry with --catalog). Ask for others with --redraw 1.");
}

/** Read every file of an installed skill folder, keyed by its path inside the folder. */
async function readBundle(skillDir: string): Promise<Record<string, string>> {
  const files: Record<string, string> = {};
  for (const entry of await readdir(skillDir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const full = join(entry.parentPath, entry.name);
    const key = full.slice(skillDir.length + 1).split(sep).join("/"); // "/" on Windows too, as the bundle names files
    if (inBin(key)) continue;
    files[key] = await readFile(full, "utf8");
  }
  return files;
}

interface Finding {
  level: "ok" | "warn" | "fail";
  where: string;
  message: string;
  /** The command that fixes it, when there is one. */
  fix?: string;
}

async function runCheck(flags: Flags): Promise<void> {
  const scope = scopeOf(flags);
  const findings: Finding[] = [];
  const installs: { dir: string; version: string | null }[] = [];
  const add = (level: Finding["level"], where: string, message: string, fix?: string): void => {
    findings.push({ level, where, message, ...(fix ? { fix: `${CLI_CMD} ${fix}` } : {}) });
  };

  const dirs = detectInstalled(scope);
  if (!dirs.length) add("fail", scope.global ? "~" : ".", `RYUX is not installed ${scope.global ? "in your home directory" : "in this project"}`, "init");
  for (const dir of dirs) {
    const where = rel(dir);
    const skillDir = join(dir, SKILL_NAME);
    const leftovers = OLD_SKILL_DIRS.filter((n) => existsSync(join(dir, n)));
    if (leftovers.length) add("fail", where, `RYUX 1.x folders remain (${leftovers.length})`, "update");
    if (!existsSync(join(skillDir, "SKILL.md"))) {
      add("fail", where, `no ${SKILL_NAME}/ skill`, "update");
      continue;
    }
    const installed = await readBundle(skillDir);
    const report = validateBundle(installed);
    installs.push({ dir: `${where}/${SKILL_NAME}`, version: report.version ?? null });
    for (const e of report.errors) add("fail", `${where}/${SKILL_NAME}`, e, "update");
    for (const w of report.warnings) add("warn", `${where}/${SKILL_NAME}`, w);
    if (report.version && report.version !== VERSION) add("warn", where, `installed RYUX ${report.version}, this CLI is ${VERSION}`, "update");
    if (report.version === VERSION) {
      // Same version as this CLI: the files should be exactly what it renders. A difference is a hand edit, or an
      // install from an unreleased build, and the agent would read text RYUX never shipped.
      const rendered = renderBundle();
      const edited = Object.keys(rendered).filter((f) => f in installed && installed[f] !== rendered[f]);
      if (edited.length) add("warn", `${where}/${SKILL_NAME}`, `${edited.length} file${edited.length === 1 ? "" : "s"} differ from RYUX ${VERSION} as released (${edited.slice(0, 3).join(", ")}${edited.length > 3 ? ", …" : ""})`, "update");
    }
    if (!report.errors.length) add("ok", `${where}/${SKILL_NAME}`, `complete, RYUX ${report.version}`);
  }

  if (dirs.length && !scope.global) {
    const agentsHere = agentsAt(scope, true);
    for (const file of pointersFor(agentsHere)) {
      if (hasBlock(await readIfExists(join(scope.root, file)))) add("ok", file, "RYUX pointer block present");
      else add("warn", file, "no RYUX pointer block", "update");
    }
    const context = contextBody(await readIfExists(join(scope.root, CONTEXT_FILE)));
    if (context !== null) {
      add("ok", CONTEXT_FILE, `project context present, ${filledCount(context)} of ${ASKED_FIELDS.length} setup fields filled (blanks are treated as unknown)`);
      const sections = designSections(await readIfExists(join(scope.root, CONTEXT_FILE)));
      if (sections < DESIGN_SECTIONS.length) add("ok", CONTEXT_FILE, `${sections} of ${DESIGN_SECTIONS.length} design sections. ${AGENT_DESIGN_HINT}`);
    } else add("warn", CONTEXT_FILE, "no RYUX project context", "setup");
  }
  for (const a of await hookAgents(scope.root, scope.global)) add("ok", hookFile(a, scope.global), "scan hook present");
  const notice = await updateNotice({
    current: VERSION,
    now: Date.now(),
    cacheFile: process.env.RYUX_UPDATE_CACHE || DEFAULT_CACHE,
    fetchLatest: () => fetchLatestFromNpm(),
    env: process.env,
  });
  if (notice) add("warn", "npm", notice.message);

  const ok = !findings.some((f) => f.level === "fail");
  if (!ok) process.exitCode = 1;
  if (flags.json) {
    console.log(JSON.stringify({ ok, cli: VERSION, ...(notice ? { latest: notice.latest } : {}), scope: scope.global ? "global" : "project", installs, findings }, null, 2));
    return;
  }
  const mark = { ok: pc.green("✓"), warn: pc.yellow("!"), fail: pc.red("✗") };
  for (const f of findings) console.log(`${mark[f.level]} ${f.where}: ${f.message}${f.fix ? `. Run: ${f.fix}` : ""}`);
  if (ok) console.log(pc.green("\nRYUX is ready."));
}

/** `ryux components`: what to do with controls written again (RX-DS-01) is the user's call. Shows the copies the
 *  scan found and asks: one component, a component with Storybook, or later; --set records an answer the user gave
 *  the agent. Either way the choice goes to DESIGN.md, where the scan and the next agent read it. */
async function runComponents(argv: string[]): Promise<void> {
  const root = process.cwd();
  const at = argv.indexOf("--set");
  if (at !== -1) {
    const choice = argv[at + 1];
    if (!COMPONENT_CHOICES.some((c) => c.value === choice)) {
      console.error(`--set takes ${COMPONENT_CHOICES.map((c) => c.value).join(", ")}: the answer the user gave, not your own pick.`);
      process.exitCode = 2;
      return;
    }
    console.log(`${CONTEXT_FILE}: ${await writeComponents(root, choice)}`);
    return;
  }
  if (argv.includes("--inventory")) return componentsInventory(argv.includes("--json"));
  const verifyAt = argv.indexOf("--verify");
  if (verifyAt !== -1) return componentsVerify(argv[verifyAt + 1]);
  const { componentCopies, componentsChoice } = await import("./scan.js");
  const { files, copies } = await componentCopies(".");
  const current = componentsChoice();
  if (current && !current.startsWith("(")) console.log(`Current choice in ${CONTEXT_FILE}: ${current}`);
  if (!copies.length) {
    console.log("No control is written again across files here: nothing to decide yet.");
    return;
  }
  console.log(`${copies.length} place${copies.length === 1 ? "" : "s"} in ${files} file${files === 1 ? "" : "s"} write a control again instead of using one component:`);
  for (const f of copies.slice(0, 5)) console.log(pc.dim(`  ${f.file}:${f.line}  ${f.message.slice(0, f.message.indexOf(")") + 1)}`));
  if (copies.length > 5) console.log(pc.dim(`  and ${copies.length - 5} more (ryux scan . lists them all)`));
  if (!process.stdin.isTTY) {
    console.log(`\nAsk the user to choose, then record it: ${CLI_CMD} components --set ${COMPONENT_CHOICES.map((c) => c.value).join("|")}`);
    return;
  }
  const v = await p.select({ message: "What should happen to them?", options: COMPONENT_CHOICES.map((c) => ({ value: c.value, label: c.label, hint: c.hint })) });
  if (p.isCancel(v)) return;
  console.log(`${CONTEXT_FILE}: ${await writeComponents(root, String(v))}`);
}

/** `ryux components --inventory`: for each group of copies, what the one component has to carry. */
async function componentsInventory(json: boolean): Promise<void> {
  const { readTree } = await import("./scan.js");
  const { componentInventory } = await import("../engine.js");
  const inv = componentInventory(await readTree("."));
  if (json) {
    console.log(JSON.stringify(inv, null, 2));
    return;
  }
  if (!inv.groups.length) {
    console.log("No control is written again across files here: nothing to make into a component.");
    return;
  }
  console.log(`${inv.groups.length} control${inv.groups.length === 1 ? " is" : "s are"} written again across files. What each component has to carry:\n`);
  inv.groups.forEach((g, i) => {
    console.log(`${i + 1}. <${g.tag}> × ${g.count} in ${g.files.length} files${g.app ? ` (${g.app})` : ""}`);
    console.log(pc.dim(`   classes: ${g.classes}`));
    console.log(`   at: ${g.at.slice(0, 4).join(", ")}${g.at.length > 4 ? `, and ${g.at.length - 4} more` : ""}`);
    for (const v of g.variants) console.log(`   ${v.kind === "drift" ? "drift (make it one)" : `variant (${v.kind})`}: ${v.changes.join(", ")}${v.from ? ` (from ${v.from.slice(0, 40)}…)` : ""} × ${v.count} at ${v.at.slice(0, 2).join(", ")}`);
    const props = g.props.map((p: { name: string; copies: number; of: number; values: string[] }) => `${p.name}${p.values.length ? ` ${p.values.slice(0, 4).join(" ")}` : ""}${p.copies < p.of ? ` (${p.copies} of ${p.of})` : ""}`);
    if (props.length) console.log(`   props: ${props.join(" · ")}`);
    console.log(`   holds: ${g.content.join(", ")} · styles: ${g.states.length ? g.states.join(", ") : "no states"}`);
    for (const m of g.missing) console.log(pc.yellow(`   missing ${m}`));
    if (g.catalog) console.log(`   read first: ${g.catalog} in the RYUX skill (what the component must do; its look stays the project's)`);
  });
  console.log(`\nBuild each component from its entry: every prop a copy passes, a variant for each change (drift becomes one value), and the missing states.
Before the refactor: ${CLI_CMD} components --inventory --json > before.json; after it: ${CLI_CMD} components --verify before.json`);
}

/** `ryux components --verify <before.json>`: the copies left, and the props a file no longer passes. Exit 1 when either. */
async function componentsVerify(file: string | undefined): Promise<void> {
  if (!file || !existsSync(file)) {
    console.error(`--verify takes the inventory saved before the refactor: ${CLI_CMD} components --inventory --json > before.json`);
    process.exitCode = 2;
    return;
  }
  const { readTree } = await import("./scan.js");
  const { componentVerify } = await import("../engine.js");
  const res = componentVerify(JSON.parse(await readFile(file, "utf8")), await readTree("."));
  for (const g of res.groups) {
    const head = `<${g.tag}> ${String(g.classes).slice(0, 60)}`;
    if (!g.copies_left.length && !g.lost.length) console.log(`${pc.green("ok")}   ${head}: one component, every prop still passed`);
    else console.log(`${pc.red("fail")} ${head}`);
    if (g.copies_left.length) console.log(`     still written out at ${g.copies_left.slice(0, 4).join(", ")}`);
    for (const l of g.lost) console.log(l.gone ? `     ${l.file} is gone` : `     ${l.file}: ${l.prop} written ${l.before} times before, ${l.after} now`);
    for (const c of g.check ?? []) console.log(pc.yellow(`     check ${c.file}: ${c.prop} ${c.before} → ${c.after} while ${c.became} ${c.became_before} → ${c.became_after}; renamed on a component? confirm it still does the same`));
    if (g.in_unused_files?.length) console.log(pc.dim(`     left in files nothing imports: ${g.in_unused_files.slice(0, 4).join(", ")}${g.in_unused_files.length > 4 ? `, and ${g.in_unused_files.length - 4} more` : ""}`));
  }
  if (!res.ok) process.exitCode = 1;
}

async function runSetupHere(flags: Flags): Promise<void> {
  if (flags.global) {
    console.error(`setup is per project. Run it inside the project folder: ${CLI_CMD} setup`);
    process.exitCode = 1;
    return;
  }
  return runSetup(flags, scopeOf(flags).root);
}

async function runInit(flags: Flags): Promise<void> {
  if (flags.global) {
    console.error(`init sets up a project. For a global install, use: ${CLI_CMD} install --global`);
    process.exitCode = 1;
    return;
  }
  const scope = scopeOf(flags);
  const path = join(scope.root, CONTEXT_FILE);
  const had = hasBlock(await readIfExists(path), CONTEXT_MARKS);
  if (!(await runInstall({ ...flags, init: true }))) return;
  if (flags["dry-run"]) {
    console.log(`  ${had ? `keep the project context in ${CONTEXT_FILE} as you wrote it` : `add the project context block to ${CONTEXT_FILE}`}`);
    return;
  }
  if (had) {
    console.log(`${pc.green("✓ ")}${CONTEXT_FILE}: project context already present (left as you wrote it). Edit it with: ${CLI_CMD} setup`);
  } else if (!hasBlock(await readIfExists(path), CONTEXT_MARKS)) {
    await upsertBlock(path, contextBlock(scope.root), CONTEXT_MARKS);
    console.log(`${pc.green("✓ ")}${CONTEXT_FILE}: project context added. Fill it in with: ${CLI_CMD} setup`);
  }
  console.log(`\nNext: ${CLI_CMD} check`);
}

function help(): void {
  const agents = AGENT_TARGETS.map((a) => `  ${a.id.padEnd(12)} ${a.label.padEnd(15)} ${a.dir}  (global ~/${a.globalDir})`).join("\n");
  console.log(`ryux v${VERSION}: install RYUX, design intelligence for AI agents and designers, into your agents.
One skill, five entry points: Analyze, Design, Build, Critique, QA. RYUX picks the knowledge each task needs.

Usage:
  ${CLI_CMD} [command] [options]

Commands:
  install     Install RYUX (interactive, or with flags). Interactive also offers setup. Default. Start here.
  setup       Teach RYUX about this project: a few skippable questions, saved to DESIGN.md.
              For the full file, ask your agent: "Write our DESIGN.md from this brief".
  init        Install RYUX and add the DESIGN.md project context block.
  check       Check the install: files, version, references, pointers, project context.
  scan        Check source files for rules a machine can see (Rupiah format, alt text, zoom, focus, ...).
              No LLM, no network. Default path: this folder. Give a URL to measure the rendered page
              (sideways scroll, contrast, target size, colliding text, text under a bar); that needs Playwright.
  audit       Measure a design file's screens with the Figma audit's checks (contrast, targets,
              text cut by a bar, auto layout, empty bands, small text, ...). Takes .figcraft (needs
              figcraft-cli) or the .json it converts to (no network), or a Figma link, read over
              Figma's REST API with FIGMA_TOKEN (read-only; annotations are not in REST).
  report-check  Check that a RYUX report's one-line gate counts the same areas as its detail block.
              Reads a file or stdin; --hook is the Claude Code Stop hook that install --hook adds.
  read-gate --hook
              Claude Code PreToolUse hook (install --hook adds it): before a RYUX run writes to a design
              canvas (Figma, pen.dev, FigCraft), hold the call until it has read the design rules whole.
  synthesize check [synthesis.md]
              Check a research synthesis against its raw data: every quote word for word in that
              participant's file, every "n of N" counted right, no one outside the Data table. Local only.
  components  Show controls written again across files, and ask what to do: one component, a component
              with Storybook, or later; the choice goes to DESIGN.md. --set records the user's answer.
              --inventory lists what each component has to carry (places, variants, props, missing
              states); --verify <before.json> checks the refactor kept every prop and left no copy.
  pick        Open an HTML page (e.g. a directions page) in the browser and wait for a click;
              print the chosen number. Used by the Design step to pick a direction without copy-paste.
  update      Update an install to this version (also migrates RYUX 1.x folders).
  remove      Remove RYUX and the marked blocks.
  help        Show this help.

Agents:
${agents}
  ${AGENTS_MD_INLINE.id.padEnd(12)} any other agent: RYUX inline in AGENTS.md (project only)

Options:
  --agent <list|all>   agents to install for (non-interactive)
  --global             install into your home directory instead of this project
  --mcp                print the ryux MCP connect command
  --yes                skip the confirmation (remove)
  --dry-run            list what install or init would create or update, and write nothing
  --json               print check's, scan's, or audit's findings as JSON (for agents and CI)
  --page <name>        audit: the page to measure (default the file's current page)
  --hook               install: run ryux scan after each edit, for Claude Code, Codex, Cursor, and OpenCode (opt-in)
                       (Claude Code also gets a Stop hook, ryux report-check, and a PreToolUse hook, ryux read-gate, see below)
  --save-dev           install: add the RYUX CLI to the project's devDependencies, so agents run it with npx --no-install (opt-in)
  --list-rules         scan: list what each check looks for
  --design [file]      scan: compare colours, fonts, radius, and durations with DESIGN.md's direction
  --ignore <ids>       scan: skip rules, e.g. RX-DS-03 (or a ryux-ignore RX-.. comment in the file)
  --widths <list>      scan <url>: viewport widths in CSS px (default 320,390,1280)
  --sheet [file.png]   scan <url>: also write every width as one image (default ryux-scan-sheet.png)
                       (a prototype's own controls marked data-ryux-ignore are not measured)
  --timeout <seconds>  pick: how long to wait for a click before falling back (default 240)
  --recommend <n>      pick: mark option n on the page as the recommendation (never chosen for you)
  --product, --work, --audience, --market, --constraints, --intent, --ux, --ui, --voice, --motion <text>
                       set project context fields without questions (setup)

Examples:
  ${CLI_CMD}
  ${CLI_CMD} setup
  ${CLI_CMD} setup --audience "small business owners" --market "Indonesia, id-ID, IDR"
  ${CLI_CMD} init --agent claude
  ${CLI_CMD} check
  ${CLI_CMD} install --agent claude,cursor,codex
  ${CLI_CMD} install --agent all
  ${CLI_CMD} install --agent claude --global
  ${CLI_CMD} update
  ${CLI_CMD} remove --yes
  ${CLI_CMD} init --agent claude --dry-run
  ${CLI_CMD} check --json
  ${CLI_CMD} scan src
  ${CLI_CMD} scan http://localhost:3000/checkout
  ${CLI_CMD} scan --list-rules
  ${CLI_CMD} audit flow.figcraft --page Rak
  ${CLI_CMD} audit "https://www.figma.com/design/<key>/Flow" --page Checkout
  ${CLI_CMD} install --agent claude --hook

Exit codes: 0 done or healthy, 1 a problem was found (for scan: a fail) or the command failed, 2 the command was used wrongly.`);
}

async function main(): Promise<void> {
  const argv = process.argv.slice(2);
  const first = argv[0];

  if (argv.includes("--help") || argv.includes("-h") || first === "help") return help();
  if (argv.includes("--version") || argv.includes("-v") || first === "version") {
    console.log(VERSION);
    return;
  }

  const cmd = first && !first.startsWith("--") ? first : "install";
  const flags = parseFlags(first && first.startsWith("--") ? argv : argv.slice(1));

  switch (cmd) {
    case "report-check":
      return runReportCheck(argv.slice(1));
    case "read-gate":
      return runReadGate(argv.slice(1));
    case "synthesize":
      return runSynthesize(argv.slice(1));
    case "update":
      return runUpdate(flags);
    case "check":
    case "doctor":
      return runCheck(flags);
    case "scan":
      return runScan(argv.slice(1));
    case "pick":
      return runPick(argv.slice(1));
    case "components":
      return runComponents(argv.slice(1));
    case "audit":
      return runAudit(argv.slice(1));
    case "directions":
      return runDirections(argv.slice(1));
    case "init":
      return runInit(flags);
    case "setup":
      return runSetupHere(flags);
    case "remove":
      return runRemove(flags);
    case "install":
      return void (await runInstall(flags));
    default:
      console.error(`Unknown command: ${cmd}\n`);
      help();
      process.exitCode = 2;
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
