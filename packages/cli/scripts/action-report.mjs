// Turns `ryux scan --json` into GitHub annotations, a job summary, and step outputs (used by action.yml).
import { appendFileSync, readFileSync } from "node:fs";

const esc = (s) => String(s).replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
const prop = (s) => esc(s).replace(/:/g, "%3A").replace(/,/g, "%2C");

const result = JSON.parse(readFileSync(process.argv[2], "utf8"));
const findings = result.findings ?? [];
for (const f of findings) {
  const where = f.width ? ` (at ${f.width} px${f.selector ? `, ${f.selector}` : ""})` : "";
  const kind = f.level === "fail" ? "error" : "warning";
  console.log(`::${kind} file=${prop(f.file)},line=${f.line || 1},col=${f.column || 1},title=${prop(f.rule)}::${esc(f.message + where)}`);
}

const fails = findings.filter((f) => f.level === "fail").length;
const warns = findings.length - fails;
const env = process.env;
if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, `fails=${fails}\nwarns=${warns}\n`);
if (env.GITHUB_STEP_SUMMARY) {
  const rows = findings.map((f) => `| ${f.level} | ${f.rule} | \`${f.file}:${f.line}\` | ${f.message.replace(/\|/g, "\\|")} |`);
  const head = `### RYUX scan ${result.cli}\n\n${result.files} file${result.files === 1 ? "" : "s"} scanned: ${fails} fail, ${warns} warn.\n`;
  appendFileSync(env.GITHUB_STEP_SUMMARY, rows.length ? `${head}\n| Level | Rule | Where | Finding |\n| --- | --- | --- | --- |\n${rows.join("\n")}\n` : head);
}
console.log(`RYUX scan: ${result.files} files, ${fails} fail, ${warns} warn.`);

const failOn = env.FAIL_ON ?? "fail";
if ((failOn === "fail" && fails) || (failOn === "warn" && findings.length)) process.exitCode = 1;
