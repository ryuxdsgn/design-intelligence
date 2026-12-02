# Design system listing (RX-UI-15, RX-DS-06)

Read-only. Send the code block below, unchanged, as the code of one use_figma call, with the names on its first line filled in. What to fix and what passes is in capabilities/design-deliver.md.

```js
const PAGE = "Page name", ICON = /^icons?[\/ ]/i, STATE = /state|status|selected|checked|active|pressed|disabled/i;
const page = figma.root.children.find((p) => p.name === PAGE); await page.loadAsync();
const hex = (c) => "#" + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
const strokes = {}, colours = {}, unbound = new Set(), byPlace = new Map(), offCenter = new Set();
for (const n of page.findAll((x) => x.type === "INSTANCE")) {
  const mc = await n.getMainComponentAsync();
  const name = mc?.parent?.type === "COMPONENT_SET" ? mc.parent.name : mc?.name;
  if (!name || !ICON.test(name)) continue;
  const own = new Set();
  for (const v of n.findAll((x) => "strokes" in x && x.visible)) {
    if (v.strokes.length && typeof v.strokeWeight === "number") { const w = +v.strokeWeight.toFixed(2); strokes[w] = (strokes[w] || 0) + 1; }
    for (const p of [...v.strokes, ...(v.fills || [])]) if (p.type === "SOLID" && p.visible !== false) {
      const h = hex(p.color); colours[h] = (colours[h] || 0) + 1; own.add(h); if (!p.boundVariables?.color) unbound.add(h);
    }
  }
  // Where the icon sits: the variant of the nearest component around it, and its parent layer.
  let place = n.parent.name;
  for (let p = n.parent; p && p.type !== "PAGE"; p = p.parent) if (p.type === "INSTANCE" || p.type === "COMPONENT") { place = (p.type === "INSTANCE" ? (await p.getMainComponentAsync())?.name : p.name) || place; break; }
  // A hidden icon (no visible paint) has no colour to compare.
  const k = place + " · " + n.parent.name; if (own.size) { if (!byPlace.has(k)) byPlace.set(k, new Set()); byPlace.get(k).add([...own].sort().join("+")); }
  // The glyph inside the icon's box: its visible shapes, centered within half a pixel.
  const box = n.absoluteBoundingBox, shapes = n.findAll((x) => x.visible && x.absoluteBoundingBox && !["FRAME", "GROUP", "INSTANCE", "COMPONENT"].includes(x.type)).map((x) => x.absoluteBoundingBox);
  if (box && shapes.length) {
    const l = Math.min(...shapes.map((r) => r.x)), t = Math.min(...shapes.map((r) => r.y)), r = Math.max(...shapes.map((r) => r.x + r.width)), b = Math.max(...shapes.map((r) => r.y + r.height));
    const dx = (l + r) / 2 - (box.x + box.width / 2), dy = (t + b) / 2 - (box.y + box.height / 2);
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) offCenter.add(name + " (" + dx.toFixed(1) + ", " + dy.toFixed(1) + " px)");
  }
}
const mixed = [...byPlace].filter(([, s]) => s.size > 1).map(([k, s]) => k + ": " + [...s].join(" / "));
const uneven = [], missing = [], notWrittenOff = [], noExample = [];
for (const set of page.findAll((x) => x.type === "COMPONENT_SET")) {
  const props = Object.entries(set.variantGroupProperties || {});
  const val = (v) => Object.fromEntries(v.name.split(", ").map((kv) => kv.split("=")));
  // A state property: named like one, or true/false. Variants equal in every other property must be the same size.
  for (const [prop] of props.filter(([k, { values }]) => STATE.test(k) || values.every((x) => /^(true|false)$/.test(x)))) {
    const groups = new Map();
    for (const v of set.children) { const o = val(v); delete o[prop]; const g = JSON.stringify(o); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(v); }
    for (const vs of groups.values()) for (const k of ["width", "height"]) { const z = [...new Set(vs.map((v) => Math.round(v[k])))]; if (z.length > 1) uneven.push(set.name + " " + k + " " + z.join("/") + " across " + prop); }
  }
  const have = new Set(set.children.map((v) => v.name.split(", ").sort().join(", ")));
  const combos = props.reduce((acc, [k, { values }]) => acc.flatMap((c) => values.map((v) => [...c, k + "=" + v])), [[]]);
  const gaps = combos.filter((c) => !have.has([...c].sort().join(", ")));
  for (const c of gaps) missing.push(set.name + ": " + c.join(", "));
  // Left-out combinations are written off in the set's description, under "Not drawn:".
  if (gaps.length && !/not drawn|tidak digambar/i.test(set.description || "")) notWrittenOff.push(set.name + " (" + gaps.length + ")");
  // The smallest-width example: an instance of the set on the sheet, outside any component (RX-DS-12).
  const inComponent = (n) => { for (let p = n.parent; p && p.type !== "PAGE"; p = p.parent) if (p.type === "COMPONENT" || p.type === "COMPONENT_SET" || p.type === "INSTANCE") return true; return false; };
  const examples = [];
  for (const i of page.findAll((x) => x.type === "INSTANCE")) if ((await i.getMainComponentAsync())?.parent === set && !inComponent(i)) examples.push(i);
  if (!examples.length) noExample.push(set.name);
}
return { iconStrokes: strokes, iconColours: colours, unbound: [...unbound], mixedInOnePlace: mixed, offCenterIcons: [...offCenter], unevenSets: uneven, missingVariants: missing, notWrittenOff, noSmallestWidthExample: noExample };
```
