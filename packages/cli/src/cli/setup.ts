// `ryux setup` and the project context block in DESIGN.md: the fields, the questions that fill them, and the
// prompts suggested afterwards. Install and init call into it; the block's markers come from product.ts.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { CLI_CMD, CONTEXT_END, CONTEXT_FILE, CONTEXT_START } from "../product.js";
import { readIfExists, upsertBlock } from "./fsutil.js";

export function cancel(): void {
  p.cancel("Cancelled.");
}
/** Facts init can detect without guessing: the project name and where design tokens live. */
function detectContext(root: string): { name: string | null; system: string[] } {
  let name: string | null = null;
  try {
    name = (JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as { name?: string }).name ?? null;
  } catch {
    name = null;
  }
  const candidates = [
    "tailwind.config.ts", "tailwind.config.js", "tailwind.config.mjs", "tokens.json", "design-tokens.json",
    "src/components", "components", "app/components", "src/styles", "styles",
  ];
  return { name, system: candidates.filter((c) => existsSync(join(root, c))) };
}

interface Choice {
  value: string;
  label: string;
  hint?: string;
}

interface ContextField {
  label: string;
  /** Text the template shows while the field is blank. */
  hint: string;
  /** Asked by `setup`, settable with --<flag>. Fields without it are detected or keep their default. */
  ask?: {
    flag: string;
    group: "Project" | "Design";
    question: string;
    /** Plain-language choices for people who are not designers; "Write my own" and "Skip" are always added. */
    options: Choice[];
    /** Shown in the "Write my own" text box, so a typed answer has a model to follow. */
    example: string;
    multi?: boolean;
    max?: number;
    /** A second question whose answer is added to the same field. */
    then?: { question: string; options: Choice[]; example: string; multi?: boolean };
  };
}

/** Every question also offers "Write my own" and "Skip, leave unknown"; a skipped field stays unknown. */
const CONTEXT_FIELDS: ContextField[] = [
  {
    label: "Product", hint: "(what it does, in one sentence:)",
    ask: { flag: "product", group: "Project", question: "What kind of product is it?", example: "Ticketing for local events", options: [
      { value: "Online store", label: "Online store" },
      { value: "Payments or finance", label: "Payments or finance" },
      { value: "Marketplace", label: "Marketplace" },
      { value: "Booking or scheduling", label: "Booking or scheduling" },
      { value: "SaaS or dashboard", label: "SaaS or dashboard", hint: "a tool people use for work" },
      { value: "Content or media", label: "Content or media" },
      { value: "Internal tool", label: "Internal tool", hint: "used by your own team" },
    ] },
  },
  {
    label: "Current work", hint: "",
    ask: { flag: "work", group: "Project", question: "What are you building right now?", example: "The checkout flow", options: [
      { value: "A new product", label: "A new product" },
      { value: "A new feature", label: "A new feature" },
      { value: "A new screen", label: "A new screen" },
      { value: "An existing flow", label: "An existing flow", hint: "changing something that already exists" },
      { value: "A redesign", label: "A redesign" },
    ] },
  },
  {
    label: "Audience", hint: "",
    ask: { flag: "audience", group: "Project", question: "Who is it for?", example: "Freelancers who send invoices", options: [
      { value: "Consumers", label: "Consumers", hint: "people using it for themselves" },
      { value: "Small business owners", label: "Small business owners" },
      { value: "Professionals at work", label: "Professionals at work" },
      { value: "An internal team", label: "An internal team" },
      { value: "Developers", label: "Developers" },
    ] },
  },
  {
    label: "Market and locale", hint: "(for example Indonesia, id-ID, Rupiah; or global, en-US, USD)",
    ask: { flag: "market", group: "Project", question: "Where is it used? This sets language and currency.", example: "Malaysia (ms-MY, MYR)", options: [
      { value: "Global, several markets", label: "Global, several markets" },
      { value: "Indonesia (id-ID, IDR)", label: "Indonesia", hint: "id-ID, Rupiah" },
      { value: "United States (en-US, USD)", label: "United States", hint: "en-US, US dollar" },
    ] },
  },
  { label: "Why choose it", hint: "(why this audience would pick it over what they use now)" },
  { label: "Taste references", hint: "(a product or site whose look they like, and one they do not)" },
  { label: "What people do in it", hint: "(the three main things people do in the product)" },
  { label: "Numbers that may be shown", hint: "(a minimum, a fee, a limit; or none yet)" },
  { label: "Brand and design system", hint: "" },
  { label: "Components", hint: "(extract, storybook, or later: what to do with a control written again in several files; the user chooses, ryux components asks)" },
  { label: "Product docs", hint: "paths RYUX reads for product facts, for example docs/prd.md:" },
  { label: "Evidence sources", hint: "RYUX MCP (early access, by key), Figma files, reference URLs:" },
  {
    label: "Constraints", hint: "platforms, accessibility target (for example WCAG 2.2 AA), what must not change:",
    ask: { flag: "constraints", group: "Project", question: "Where does it run?", example: "Tablet app for shop staff", options: [
      { value: "Mobile app", label: "Mobile app" },
      { value: "Responsive website", label: "Website", hint: "phone and desktop" },
      { value: "Desktop website", label: "Desktop website" },
      { value: "Web and mobile app", label: "Web and mobile app" },
    ], then: { question: "What must stay as it is? Pick any.", example: "Our current logo and colours", multi: true, options: [
      { value: "Existing design system", label: "Existing design system" },
      { value: "Existing brand identity", label: "Existing brand identity" },
      { value: "Accessibility (WCAG 2.2 AA)", label: "Accessibility", hint: "WCAG 2.2 AA" },
    ] } },
  },
  {
    label: "Design intent", hint: "(what users should understand, feel, and do)",
    ask: { flag: "intent", group: "Design", question: "What should people get from it?", example: "Know when their order arrives", options: [
      { value: "Understand their status at a glance", label: "Understand their status at a glance" },
      { value: "Finish a task quickly", label: "Finish a task quickly" },
      { value: "Feel safe and in control", label: "Feel safe and in control" },
      { value: "Learn the product step by step", label: "Learn the product step by step" },
    ] },
  },
  {
    label: "UX direction", hint: "",
    ask: { flag: "ux", group: "Design", question: "How should the experience help users?", example: "Works one-handed at a shop counter", options: [
      { value: "Fast for people who use it often", label: "Fast for people who use it often" },
      { value: "Clear for people using it for the first time", label: "Clear for people using it for the first time" },
      { value: "Easy to scan and understand", label: "Easy to scan and understand" },
      { value: "Guided through a complex task", label: "Guided through a complex task" },
    ] },
  },
  {
    label: "UI direction", hint: "(character, for example calm, trustworthy, restrained)",
    ask: { flag: "ui", group: "Design", question: "What character should it have? A character, not colors or fonts. Pick up to 3.", example: "Warm, precise", multi: true, max: 3, options: [
      { value: "Calm", label: "Calm" },
      { value: "Trustworthy", label: "Trustworthy" },
      { value: "Friendly", label: "Friendly" },
      { value: "Playful", label: "Playful" },
      { value: "Bold", label: "Bold" },
      { value: "Minimal", label: "Minimal" },
      { value: "Information-rich", label: "Information-rich" },
      { value: "Premium", label: "Premium" },
    ] },
  },
  {
    label: "Voice and tone", hint: "(voice words, how it addresses people, what it must never sound like; tone shifts by moment)",
    ask: { flag: "voice", group: "Design", question: "How should it talk?", example: 'Hangat, lugas, pakai "kamu"', options: [
      { value: "Warm and casual", label: "Warm and casual" },
      { value: "Calm and professional", label: "Calm and professional" },
      { value: "Direct and brief", label: "Direct and brief" },
      { value: "Playful", label: "Playful", hint: "only where it costs no clarity" },
      { value: "Reassuring", label: "Reassuring", hint: "for money, health, or waiting" },
    ], then: { question: "What must it never sound like? Pick any.", example: "not preachy", multi: true, options: [
      { value: "not stiff or overly formal", label: "Stiff or overly formal" },
      { value: "not salesy or hyped", label: "Salesy or hyped" },
      { value: "not too familiar", label: "Too familiar" },
      { value: "no jokes when things go wrong", label: "Jokey when things go wrong" },
    ] } },
  },
  {
    label: "Motion direction", hint: "(feel, what motion communicates, what to avoid)",
    ask: { flag: "motion", group: "Design", question: "How much motion?", example: "Only to confirm a payment went through", options: [
      { value: "No motion unless necessary", label: "No motion unless necessary" },
      { value: "Subtle, only to show change", label: "Subtle, only to show change" },
      { value: "Expressive, part of the brand", label: "Expressive, part of the brand" },
    ] },
  },
];
export const ASKED_FIELDS = CONTEXT_FIELDS.filter((f) => f.ask);

/** The sections a full DESIGN.md has (capabilities/design-md.md; RX-PR-12). */
export const DESIGN_SECTIONS = ["Users and needs", "Jobs to be done", "Design principles", "Evidence", "Interaction patterns", "Visual and motion language", "Voice and tone", "Business rules", "How we evaluate", "Open questions"];
export const AGENT_DESIGN_HINT = 'To fill the rest (users, jobs, evidence, patterns, how to evaluate), ask your agent: "Write our DESIGN.md from this brief", with the brief or links attached.';
export const designSections = (content: string | null): number =>
  DESIGN_SECTIONS.filter((h) => new RegExp(`^## ${h}\\b`, "m").test(content ?? "")).length;
export const CONTEXT_MARKS: [string, string] = [CONTEXT_START, CONTEXT_END];

const fieldLine = (label: string, text: string): string => `- **${label}**:${text ? ` ${text}` : ""}`;
const fieldRe = (label: string): RegExp => new RegExp(`^- \\*\\*${label}\\*\\*:.*$`, "m");

/** Replace a field's line; a field the block lacks goes after `after` when that field is there, else at the end. */
function setField(body: string, label: string, line: string, after?: string): string {
  if (fieldRe(label).test(body)) return body.replace(fieldRe(label), () => line);
  if (after && fieldRe(after).test(body)) return body.replace(fieldRe(after), (m) => `${m}\n${line}`);
  return `${body}\n${line}`;
}

export function contextBlock(root: string): string {
  const { name, system } = detectContext(root);
  const initial: Record<string, string> = {
    Product: `${name ?? ""} ${CONTEXT_FIELDS[0].hint}`,
    "Brand and design system": system.map((x) => `\`${x}\``).join(", "),
  };
  return `## RYUX project context

RYUX reads this block before any design task. These answers are the team's context and direction,
not evidence or verified facts: RYUX follows them and still backs its decisions with evidence.
Blanks stay unknown. UI direction describes character, not colors, fonts, or spacing.

${CONTEXT_FIELDS.map((f) => fieldLine(f.label, initial[f.label] ?? f.hint)).join("\n")}`;
}

/** The body between the context markers, or null when there is no block. */
export function contextBody(content: string | null): string | null {
  if (!content) return null;
  const start = content.indexOf(CONTEXT_START);
  const end = content.indexOf(CONTEXT_END, start);
  return start === -1 || end === -1 ? null : content.slice(start + CONTEXT_START.length, end).trim();
}

/** What the user (or detection) wrote for a field; template hints count as blank. */
function fieldValue(body: string, f: ContextField): string {
  const line = body.match(fieldRe(f.label))?.[0];
  if (!line) return "";
  const value = line.slice(line.indexOf(":") + 1).trim();
  if (!f.hint) return value;
  if (value === f.hint) return "";
  return value.endsWith(` ${f.hint}`) ? value.slice(0, -f.hint.length).trim() : value;
}

export const filledCount = (body: string): number => ASKED_FIELDS.filter((f) => fieldValue(body, f)).length;

/** Replace only the answered field lines; every other line of the block stays as the user left it. */
async function writeContext(root: string, answers: Record<string, string>): Promise<string> {
  const path = join(root, CONTEXT_FILE);
  let body = contextBody(await readIfExists(path)) ?? contextBlock(root);
  for (const f of ASKED_FIELDS) {
    const value = answers[f.label]?.trim();
    if (!value) continue;
    // A field added in a later version (e.g. Current work) goes after the field before it.
    body = setField(body, f.label, fieldLine(f.label, value), CONTEXT_FIELDS[CONTEXT_FIELDS.indexOf(f) - 1]?.label);
  }
  await upsertBlock(path, body, CONTEXT_MARKS);
  return body;
}

export const COMPONENT_CHOICES = [
  { value: "extract", label: "Make one component in code", hint: "one change reaches every place; the refactor touches each file with a copy, so check them after" },
  { value: "storybook", label: "A component with Storybook", hint: "every variant and state on one page for review; Storybook to set up and keep up to date" },
  { value: "later", label: "Later", hint: "nothing changes now; copies keep growing, and the scan stops warning (ryux components still lists them)" },
] as const;

/** Write the user's choice to the Components field of DESIGN.md's project context, with the date. */
export async function writeComponents(root: string, choice: string): Promise<string> {
  const path = join(root, CONTEXT_FILE);
  let body = contextBody(await readIfExists(path)) ?? contextBlock(root);
  const line = fieldLine("Components", `${choice} (the user's choice, ${new Date().toISOString().slice(0, 10)})`);
  body = setField(body, "Components", line, "Brand and design system");
  await upsertBlock(path, body, CONTEXT_MARKS);
  return line;
}

/** The text box hint: an example answer, and that an empty Enter skips. */
const typed = (example: string): string => `e.g. ${example} · empty Enter skips`;

/** Shown once at the start, not under every question (it stayed on screen after each answer). */
export const KEY_LEGEND = pc.dim("↑/↓ move · Space select · Enter continue · Ctrl+C cancel");

const OWN = "\u0000own";
const KEEP = "\u0000keep";
const SKIP = "\u0000skip";

/** One select: Keep (when set), the choices, Write my own, Skip. Returns "" for skip, null on cancel. */
async function askOne(question: string, options: Choice[], current: string, example: string): Promise<string | null> {
  const v = await p.select({
    message: question,
    options: [
      ...(current ? [{ value: KEEP, label: `Keep: ${current}` }] : []),
      ...options.map((o) => ({ value: o.value || SKIP, label: o.label, hint: o.hint })),
      { value: OWN, label: "Write my own…" },
      { value: SKIP, label: "Skip, leave unknown" },
    ],
    initialValue: current ? KEEP : SKIP,
  });
  if (p.isCancel(v)) return null;
  if (v === KEEP || v === SKIP) return "";
  if (v === OWN) {
    const t = await p.text({ message: question, placeholder: typed(example) });
    return p.isCancel(t) ? null : (t ?? "").trim();
  }
  return v as string;
}

/** A multiselect: pick any, or none to skip. Returns "" for skip, null on cancel. */
async function askMany(question: string, options: Choice[], current: string, example: string, max?: number): Promise<string | null> {
  const parts = current ? current.split(",").map((x) => x.trim()).filter(Boolean) : [];
  const known = options.map((o) => o.value);
  const custom = parts.filter((x) => !known.includes(x)).join(", ");
  for (;;) {
    const v = await p.multiselect({
      message: question,
      options: [
        ...(custom ? [{ value: KEEP, label: `Keep: ${custom}` }] : []),
        ...options.map((o) => ({ value: o.value, label: o.label, hint: o.hint })),
        { value: OWN, label: "Write my own…" },
      ],
      initialValues: [...(custom ? [KEEP] : []), ...parts.filter((x) => known.includes(x))],
      required: false,
    });
    if (p.isCancel(v)) return null;
    const picked = v as string[];
    const values = picked.filter((x) => x !== KEEP && x !== OWN);
    if (picked.includes(KEEP)) values.push(custom);
    if (picked.includes(OWN)) {
      const t = await p.text({ message: question, placeholder: typed(example) });
      if (p.isCancel(t)) return null;
      if (t?.trim()) values.push(t.trim());
    }
    if (max && values.length > max) {
      p.log.warn(`Pick up to ${max}.`);
      continue;
    }
    return values.join(", ");
  }
}

/** Ask the setup questions as choices; every answer can be skipped. Returns null when cancelled. */
async function askContext(root: string): Promise<Record<string, string> | null> {
  const body = contextBody(await readIfExists(join(root, CONTEXT_FILE))) ?? contextBlock(root);
  const answers: Record<string, string> = {};
  let group = "";
  for (const f of ASKED_FIELDS) {
    const ask = f.ask!;
    if (ask.group !== group) {
      group = ask.group;
      p.log.step(group === "Project" ? "Project setup" : "Design setup");
    }
    const current = fieldValue(body, f);
    if (ask.then) {
      // Two questions, one field: split what is stored between them, and keep a part that is skipped.
      const parts = current.split(",").map((x) => x.trim()).filter(Boolean);
      const first = parts.find((x) => ask.options.some((o) => o.value === x)) ?? "";
      const rest = parts.filter((x) => x !== first).join(", ");
      const a = await askOne(ask.question, ask.options, first, ask.example);
      if (a === null) return null;
      const b = ask.then.multi ? await askMany(ask.then.question, ask.then.options, rest, ask.then.example) : await askOne(ask.then.question, ask.then.options, rest, ask.then.example);
      if (b === null) return null;
      answers[f.label] = [a || first, b || rest].filter(Boolean).join(", ");
      continue;
    }
    const v = ask.multi ? await askMany(ask.question, ask.options, current, ask.example, ask.max) : await askOne(ask.question, ask.options, current, ask.example);
    if (v === null) return null;
    answers[f.label] = v;
    if (f.label === "Product" && v) {
      const t = await p.text({ message: "In one sentence, what does it do?", placeholder: typed("A wallet for paying at shops by QR and sending money to friends") });
      if (p.isCancel(t)) return null;
      if (t?.trim()) answers[f.label] = `${v}: ${t.trim()}`;
    }
  }
  return answers;
}

export async function setupInteractive(root: string): Promise<Record<string, string> | null> {
  p.log.info("Teach RYUX about this project. Every question can be skipped: blanks stay unknown, and RYUX asks when they matter.");
  const answers = await askContext(root);
  if (!answers) return null;
  const body = await writeContext(root, answers);
  p.log.success(`${CONTEXT_FILE} updated · ${filledCount(body)} of ${ASKED_FIELDS.length} setup fields filled`);
  return answers;
}

/** Curated, per product kind (setup's Product answer): a typical screen and flow to name in example prompts. */
const SUGGESTED: Record<string, { screen: string; flow: string }> = {
  "Online store": { screen: "the checkout page", flow: "our checkout flow" },
  "Payments or finance": { screen: "the transaction detail screen", flow: "our send-money flow" },
  "Marketplace": { screen: "the seller's new listing form", flow: "our listing flow" },
  "Booking or scheduling": { screen: "the date and time slot picker", flow: "our booking flow" },
  "SaaS or dashboard": { screen: "the billing settings page", flow: "our onboarding flow" },
  "Content or media": { screen: "the article reading page", flow: "our sign-up flow" },
  "Internal tool": { screen: "the orders table with filters", flow: "our approval flow" },
};

/** Three concrete prompts, one per entry point, from the setup answers; the README examples when there are none. */
function promptSuggestions(answers: Record<string, string>): string[] {
  const kind = Object.keys(SUGGESTED).find((k) => (answers["Product"] ?? "").startsWith(k));
  if (!kind) {
    return [
      "Design the transaction detail screen for our wallet, in pen.dev.",
      "Critique our pricing page at https://example.com/pricing.",
      "Analyze this checkout screen (screenshot attached).",
    ];
  }
  const { screen, flow } = SUGGESTED[kind];
  const changing = /existing flow|redesign/i.test(answers["Current work"] ?? "");
  return [
    `Design ${screen} for our app.`,
    `Critique ${flow} and tell us what to fix first.`,
    changing ? `Analyze ${flow} before we change it (screenshots attached).` : `QA the build of ${screen} against the design.`,
  ];
}

export const suggestionsText = (answers: Record<string, string>): string =>
  [...promptSuggestions(answers).map((s) => `"${s}"`), "", "RYUX may ask up to three questions first."].join("\n");

/** `ryux setup` in the project at `root`: fields from flags, or the questions in a terminal. */
export async function runSetup(flags: Record<string, string | boolean>, root: string): Promise<void> {
  const fromFlags: Record<string, string> = {};
  for (const f of ASKED_FIELDS) {
    const v = flags[f.ask!.flag];
    if (typeof v === "string") fromFlags[f.label] = v;
  }

  if (Object.keys(fromFlags).length) {
    const body = await writeContext(root, fromFlags);
    console.log(`${pc.green("✓ ")}${CONTEXT_FILE} updated · ${filledCount(body)} of ${ASKED_FIELDS.length} setup fields filled`);
    console.log(`\nTry:\n${suggestionsText(fromFlags).split("\n").map((l) => (l ? `  ${l}` : "")).join("\n")}`);
    console.log(`\n${AGENT_DESIGN_HINT}`);
    return;
  }
  if (!process.stdin.isTTY) {
    const names = ASKED_FIELDS.map((f) => `--${f.ask!.flag}`).join(" ");
    console.error(`setup asks questions and needs a terminal. Without one, pass fields as flags (${names}) or edit ${CONTEXT_FILE}.`);
    process.exitCode = 1;
    return;
  }
  p.intro(pc.bgCyan(pc.black(" RYUX setup ")));
  p.log.message(KEY_LEGEND);
  const answers = await setupInteractive(root);
  if (!answers) return cancel();
  p.note(suggestionsText(answers), "Try");
  p.log.info(AGENT_DESIGN_HINT);
  p.outro(`RYUX is ready. Next: ${CLI_CMD} check`);
}
