# Open-rule listing (design-deliver.md, Content)

Read-only. Send the code block below, unchanged, as the code of one use_figma call, with the names on its first line filled in. What to fix and what passes is in capabilities/design-deliver.md.

```js
const PAGE = "Page name", TAG = "Open-rule label component name", WIDTHS = [390, 360], NEAR = 48, SKIP = /^(caption|notes?)\b/i;
// One entry per open rule: words that find it in a row's text, and a word its label must contain.
// A fact the brief sets, or sample data that is not a rule, gets label: null.
const RULES = [
  { rule: "delivery fee", find: ["delivery fee", "shipping"], label: "delivery" },
  { rule: "payment deadline", find: ["pay before", "expires"], label: "deadline" },
  { rule: "sample amounts", find: ["subtotal", "total"], label: null },
];
const MONEY = /(Rp|IDR|US\$|\$|€|£|¥)\s?\d|\d\s?(%|IDR|USD|EUR)\b/i;
const page = figma.root.children.find((p) => p.name === PAGE); await page.loadAsync();
const tagIds = new Set(); // findAll, not findAllWithCriteria: that one skips instances nested in instances
for (const n of page.findAll((x) => x.type === "INSTANCE")) {
  const mc = await n.getMainComponentAsync();
  if ((mc?.parent?.type === "COMPONENT_SET" ? mc.parent.name : mc?.name) === TAG) tagIds.add(n.id);
}
const up = (n, f) => { for (let p = n; p && p.type !== "PAGE"; p = p.parent) if (f(p)) return true; return false; };
const gap = (a, b) => Math.hypot(Math.max(0, a.x - b.x - b.width, b.x - a.x - a.width), Math.max(0, a.y - b.y - b.height, b.y - a.y - a.height));
const texts = (n) => n.findAll((t) => t.type === "TEXT");
const isScreen = (n) => n.type === "FRAME" && WIDTHS.includes(Math.round(n.width)) && n.height >= 100 && !SKIP.test(n.name);
const screens = page.findAll((n) => isScreen(n) && !up(n.parent, isScreen));
const pairs = new Map(), noRule = [];
for (const s of screens) {
  const tags = s.findAll((n) => tagIds.has(n.id) && !up(n, (p) => p.visible === false));
  for (const t of texts(s)) {
    if (up(t, (p) => p.visible === false || tagIds.has(p.id))) continue;
    const sib = t.parent && t.parent !== s ? texts(t.parent) : [];
    const row = (sib.length && sib.length <= 4 ? sib.map((x) => x.characters).join(" ") : t.characters).toLowerCase();
    const hit = RULES.filter((r) => r.find.some((w) => row.includes(w.toLowerCase())));
    if (!hit.length) { if (MONEY.test(t.characters)) noRule.push(s.name + " | " + t.characters.slice(0, 40)); continue; }
    // Labels beside it: in the smallest group around it that holds a label, or within NEAR px.
    let group = null;
    for (let p = t.parent; p && p !== s; p = p.parent) if (tags.some((g) => up(g, (q) => q === p))) { group = p; break; }
    const beside = tags.filter((g) => (group && up(g, (q) => q === group)) || gap(t.absoluteBoundingBox, g.absoluteBoundingBox) <= NEAR)
      .map((g) => texts(g).map((x) => x.characters).join(" ").toLowerCase());
    // An annotation on the text or a parent inside the screen labels it.
    const notes = [];
    for (let p = t; p && p !== s; p = p.parent) for (const a of p.annotations || []) notes.push(((a.label || "") + " " + (a.labelMarkdown || "")).toLowerCase());
    for (const r of hit) {
      if (r.label === null) continue;
      const key = s.name + " | " + r.rule, ok = beside.some((b) => b.includes(r.label.toLowerCase())) || notes.some((b) => b.includes(r.label.toLowerCase()));
      const p = pairs.get(key) || { ok: false, seen: [] };
      p.ok = p.ok || ok; if (!ok && p.seen.length < 2) p.seen.push(t.characters.slice(0, 40) + " ← " + (beside.join(" / ").slice(0, 60) || "no label beside"));
      pairs.set(key, p);
    }
  }
}
// Unit: one rule on one screen. Labelled when a label naming it sits beside it there.
const all = [...pairs], ok = all.filter(([, p]) => p.ok).length;
return { screens: screens.length, count: ok + "/" + all.length, unlabelled: all.filter(([, p]) => !p.ok).map(([k, p]) => k + " · " + p.seen.join(" · ")), amountsWithoutRule: noRule };
```
