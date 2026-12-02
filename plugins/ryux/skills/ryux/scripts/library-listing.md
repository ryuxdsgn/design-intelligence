# Library listing (RX-DS-01)

Read-only. Send the code block below, unchanged, as the code of one use_figma call, with the names on its first line filled in. What to fix and what passes is in capabilities/design-deliver.md.

```js
const PAGE = "Page name", KNOWN = ["button", "input", "card"], LOCAL = /^Local\//, MARK = /^Not in the library yet/i;
await figma.loadAllPagesAsync();
const page = figma.root.children.find((p) => p.name === PAGE);
const names = new Set(KNOWN.map((k) => k.toLowerCase())), leaf = (n) => n.split("/").pop().trim().toLowerCase();
let lib = 0, local = 0;
for (const n of page.findAll((x) => x.type === "INSTANCE")) {
  const mc = await n.getMainComponentAsync(); if (!mc) continue;
  names.add(leaf(mc.parent?.type === "COMPONENT_SET" ? mc.parent.name : mc.name));
  if (mc.remote) lib++; else local++;
}
const created = figma.root.findAllWithCriteria({ types: ["COMPONENT", "COMPONENT_SET"] }).filter((c) => LOCAL.test(c.name))
  .map((c) => c.name + ((c.annotations ?? []).some((a) => MARK.test(a.label ?? "")) ? "" : " · unmarked"));
const redrawn = page.findAll((x) => x.type === "FRAME" && names.has(leaf(x.name))).map((x) => x.name);
return { libraryInstances: lib, localInstances: local, newLocal: [...created], redrawn };
```
