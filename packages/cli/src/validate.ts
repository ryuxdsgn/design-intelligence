// Deterministic validation of a RYUX skill bundle. Pure: takes the files, returns findings. Used by
// `ryux check`, by `sync-skills --check`, and by the tests, so all three agree on what "valid" means.
import { RETIRED, RULES, SKILLS } from "./intelligence/content.js";
import { COMPONENT_CATALOG } from "./intelligence/components.js";
import { BRIEFED } from "./intelligence/content.js";

export interface BundleReport {
  errors: string[];
  warnings: string[];
  /** The version written in the router header, when found. */
  version: string | null;
}

/** Every file a complete bundle must contain, relative to the skill folder. */
export function expectedFiles(): string[] {
  return [
    "SKILL.md",
    ...["analyze", "analyze-research", "analyze-discovery", "design", "design-direction", "design-deliver", "design-md", "build", "critique", "qa", "gate"].map((c) => `capabilities/${c}.md`),
    ...SKILLS.filter((s) => s.id !== "visual-qa").map((s) => `knowledge/${s.id}.md`),
    ...BRIEFED.map((id) => `knowledge/${id}.brief.md`),
    ...COMPONENT_CATALOG.map((c) => `knowledge/design-system/${c.id}.md`),
    "report.md",
    "scripts/figma-audit.md",
    "scripts/open-rules.md",
    "scripts/library-listing.md",
    "scripts/ds-listing.md",
  ];
}

/**
 * Character ceilings for the files an agent reads (owner decision 2026-12-02). Skill text stays in the conversation
 * and is paid for again on every model call, so a file may not grow without notice: a new rule makes room by cutting
 * or merging text. Raise a number only with a measured reason in the pull request.
 */
export const SIZE_BUDGETS: Record<string, number> = {
  "SKILL.md": 19700,
  "capabilities/analyze.md": 9400,
  // +the full untrusted-content rule: this guide reads text outsiders write (Snyk W011, 2026-12-29)
  "capabilities/analyze-research.md": 6200,
  "capabilities/analyze-discovery.md": 4400,
  // +RYUX frame for options pages (owner 2026-12-10); the test ceiling stays 29,000
  "capabilities/design.md": 28990,
  "capabilities/design-direction.md": 6400,
  "capabilities/design-deliver.md": 12600,
  "capabilities/design-md.md": 14400,
  // +play on expressive surfaces (owner 2026-12-09); not yet shown to help
  // +name as idea source (owner blind 2026-12-10)
  "capabilities/build.md": 10700,
  // 22,000 since a critique walks each choice in the task to its consequence (MedPick blind, 2026-12-09)
  "capabilities/critique.md": 22000,
  "capabilities/qa.md": 14100,
  "capabilities/gate.md": 5900,
  "report.md": 5950,
  // +play on expressive surfaces (owner 2026-12-09); not yet shown to help
  "knowledge/product.md": 29650,
  // +one thing to do first (owner blind 2026-12-31: preferred in three pairs of three)
  "knowledge/ux.md": 55500,
  "knowledge/interaction.md": 22800,
  "knowledge/forms.md": 12100,
  "knowledge/edge-cases.md": 9550,
  // 33,000 since the dot-and-dash join rule and its scan line (owner note 2026-12-04)
  "knowledge/content.md": 34250,
  // +select caret and field icon inset (owner 2026-12-26)
  // +the thing being worked on is the picture (owner blind 2026-12-31: preferred in three pairs of three)
  "knowledge/ui.md": 55500,
  // +play on expressive surfaces (owner 2026-12-09); not yet shown to help
  "knowledge/imagery.md": 57000,
  "knowledge/illustration.md": 26200,
  "knowledge/design-system.md": 25000,
  // +play on expressive surfaces (owner 2026-12-09); not yet shown to help
  // +the same-rule contrast check of ryux scan (owner 2026-12-28)
  "knowledge/accessibility.md": 18400,
  "knowledge/responsive.md": 7600,
  "knowledge/frontend.md": 18200,
  // +play on expressive surfaces (owner 2026-12-09); not yet shown to help
  "knowledge/unslop.md": 31800,
  // +play on expressive surfaces (owner 2026-12-09); not yet shown to help
  "knowledge/product.brief.md": 10950,
  // +one thing to do first (owner blind 2026-12-31: preferred in three pairs of three)
  "knowledge/ux.brief.md": 13800,
  "knowledge/interaction.brief.md": 8250,
  "knowledge/content.brief.md": 8700,
  // +the thing being worked on is the picture (owner blind 2026-12-31: preferred in three pairs of three)
  "knowledge/ui.brief.md": 7050,
  // +play on expressive surfaces (owner 2026-12-09); not yet shown to help
  "knowledge/accessibility.brief.md": 6100,
  "knowledge/responsive.brief.md": 2950,
  // +play on expressive surfaces (owner 2026-12-09); not yet shown to help
  "knowledge/unslop.brief.md": 8900,
};

const OLD_NAMES = new RegExp(`\\bryux-(core|${["analyze", "critique", ...SKILLS.map((s) => s.id)].join("|")})\\b`, "g");

export function validateBundle(files: Record<string, string>): BundleReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const ruleIds = new Set(RULES.map((r) => r.id));

  for (const f of expectedFiles()) if (!(f in files)) errors.push(`missing ${f}`);

  const router = files["SKILL.md"] ?? "";
  const fm = router.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) errors.push("SKILL.md has no frontmatter");
  else {
    if (!/^name: ryux$/m.test(fm[1])) errors.push('SKILL.md frontmatter: name must be "ryux"');
    const desc = fm[1].match(/^description: (.*)$/m)?.[1];
    if (!desc) errors.push("SKILL.md frontmatter: description is missing");
    else if (desc.length > 1024) warnings.push(`SKILL.md description is ${desc.length} characters; agents may truncate it`);
  }
  const version = router.match(/RYUX (\d+\.\d+\.\d+)/)?.[1] ?? null;
  if (!version) errors.push("SKILL.md has no RYUX version marker");

  for (const [path, max] of Object.entries(SIZE_BUDGETS)) {
    const size = files[path]?.length ?? 0;
    if (size > max) errors.push(`${path} is ${size} characters, over its budget of ${max} characters: cut or merge text before adding more`);
  }
  for (const [path, text] of Object.entries(files)) {
    // Every module path, in backticks or in prose: an agent follows both.
    for (const ref of new Set([...text.matchAll(/(?:knowledge|capabilities)\/[a-z-]+\.md/g)].map((m) => m[0]))) {
      if (!(ref in files)) errors.push(`${path}: reference to ${ref}, which does not exist`);
    }
    for (const id of new Set([...text.matchAll(/RX-[A-Z0-9]+-\d{2}/g)].map((m) => m[0]))) {
      if (ruleIds.has(id)) continue;
      if (id in RETIRED) warnings.push(`${path}: ${id} is retired; cite ${RETIRED[id].to}, where it lives now`);
      else errors.push(`${path}: unknown rule ${id}`);
    }
    const old = [...new Set([...text.matchAll(OLD_NAMES)].map((m) => m[0]))];
    if (old.length) errors.push(`${path}: RYUX 1.x skill names left in the text (${old.join(", ")})`);
  }
  return { errors, warnings, version };
}

/** Internal consistency of the rule set itself (no files needed). */
export function validateRules(): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const r of RULES) {
    if (seen.has(r.id)) errors.push(`duplicate rule id ${r.id}`);
    seen.add(r.id);
    if (r.id in RETIRED) errors.push(`${r.id} is retired but reused`);
    if (r.level === "contextual" && !r.when) errors.push(`${r.id} is contextual but has no "when"`);
  }
  return errors;
}
