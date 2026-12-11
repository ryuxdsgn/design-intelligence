# Design system

Keeps the interface consistent: reuse before create, tokens, component states, and consistency locks.

> Group UI · Delivery Gate area DESIGN SYSTEM · RYUX 2.25.13. Levels are defined in `SKILL.md`.

Prioritize the existing system. Before creating anything:

1. Search existing components.
2. Search existing tokens (color, spacing, radius, type, elevation).
3. Search existing patterns (how similar screens solve this).
4. Reuse if an existing component fits.
5. Extend with a variant if it almost fits.
6. Create a new component only for a real semantic or behavioral difference, and name why.

**Quality Locks** to keep across the product: spacing, typography, color roles, terminology,
components, interaction patterns and states, responsive behavior, and visual hierarchy.

Look for the existing system before defining one: DESIGN.md, a tokens or theme file in the repo, the
design file's variables and components, or a library added to the design file. In Figma, the libraries added to the file come first
(capabilities/design.md, stage 5, Libraries first); a component they lack is built from their tokens and marked as not in
the library yet. If the project has no system yet, define
the smallest token set the screen needs and use it consistently: color roles, a spacing scale, a
radius scale, and a type scale, not color alone. After rendering, count the literal values left and
convert them (RX-DS-03). Do not introduce a component library the project does not use.

## Component catalog

Before making, merging, or checking one of these components, read its file (about 1 KB each): its job, anatomy,
variants, states, behaviour, accessibility, and the mistakes copies usually carry. Read only the ones the task
touches. `ryux components --inventory` names the file for each group of copies it finds. A file says what the
component must do, not how it looks: colour, radius, size, and style come from DESIGN.md and the project's own system,
and the "usually looks like" column only helps recognise a hand-written copy in code.

| Component | How a hand-written copy usually looks | Read |
| --- | --- | --- |
| Button | a <button> (or a link styled as one) with a fill or border, a radius, and padding | `knowledge/design-system/button.md` |
| Field (Input, Select, Textarea) | an <input>, <select>, or <textarea> with a border, a radius, and padding, usually with a label above | `knowledge/design-system/field.md` |
| Card or panel | a box with a background or border, a radius, padding, and several children (title, text, actions) | `knowledge/design-system/card.md` |
| Alert (inline message) | a tinted box with a border, often an icon and one or two lines (bg-red-50, bg-amber-50, bg-green-50) | `knowledge/design-system/alert.md` |
| Badge (tag, status chip) | a small <span> with text-xs, small horizontal padding, a tint, and a full or small radius | `knowledge/design-system/badge.md` |
| Tabs (and segmented control) | a row of buttons or links in a strip (flex, gap-1, p-1, a tinted track) with one marked as current | `knowledge/design-system/tabs.md` |
| Dialog (modal) | a fixed inset-0 overlay (bg-black/50) holding a centred panel; on mobile often a bottom sheet | `knowledge/design-system/dialog.md` |
| Dropdown menu (and picker list) | a small floating panel (absolute, shadow, right-0 or mt-2) or a tight column (flex-col, gap-1, p-1) of rows lit on hover and focus | `knowledge/design-system/dropdown-menu.md` |
| Empty state | a centred block (text-center, large vertical padding) with an icon or picture, a line, and a button | `knowledge/design-system/empty-state.md` |
| Icon tile | one icon inside a tinted square or circle (p-2 or p-3, bg-blue-100, rounded-lg or rounded-full) | `knowledge/design-system/icon-tile.md` |
| Code block | a dark box with font-mono and padding, holding a <pre> or <code> | `knowledge/design-system/code-block.md` |

## Evidence from RYUX Knowledge

How reference apps keep components consistent for this pattern: `search_screens` by component, `extract_design_direction`. Without the ryux MCP, say the evidence comes from the design and standards alone.

> Hard Gates always apply, whichever skills are loaded: no invented numbers, people, urgency, business
> rules, or terms; no placeholder shipped as final; no missing critical states. Labeled sample data is
> not an invented number; an unconfirmed capability is never presented as confirmed. See `SKILL.md`.

## Rules

### RX-DS-01 [Required] [Hard Gate] Search before you create

- Do: Before adding a component, search existing components, tokens, and patterns; reuse, then extend with a variant, and create new only for a real semantic or behavioral difference. When the same control is written again across files and DESIGN.md has no Components choice, ask the user first, with the pros and cons of each: one component in code, a component with Storybook, or later; record the answer (ryux components --set) and build neither a component library nor Storybook without it. Once the user chose, build each component from ryux components --inventory (every prop its copies pass, a variant for each change, the states they miss), saved with --json before the refactor; read the catalog file each group names (knowledge/design-system/, in its catalog field) before building that component; and check the refactor with ryux components --verify.
- Do not: Create a near-duplicate component or pattern for one screen, write the same styled control out again in each file instead of making it one component, or style a <button> or <input> by hand when the project has a Button or Input.
- Why: Duplicates drift apart, multiply maintenance, and break consistency. (Design-system practice)
- Check: for each new component or token, name the existing ones searched and why none fits; fails on a new one that duplicates an existing one; ryux scan (a folder, or each edited file in the hook) warns on a styled control, or a styled box (a hand-built card, alert, or badge), written with the same classes 3+ times across 2+ files (asking for the user's choice until DESIGN.md's Components field holds it; later keeps it quiet), and on a hand-styled <button>, <input>, <select>, or <textarea> that copies the project's Button, Input, Select, or Textarea
- Machine check: `ryux scan` flags in .jsx and .tsx, across the files scanned (in the edit hook, the edited file against the other .jsx and .tsx files of its app): a native control (button, a, input, select, textarea) styled in place with a colour, a radius, and padding, or a box (div, span, li, section, article, aside, header, nav) with a background or border colour, a radius, and padding, named by the component it looks like (a card, an alert, a badge), written with the same classes 3 or more times across 2 or more files of one app (class order ignored; files directly in a ui or primitives folder, tests, and stories skipped; each app of a monorepo counted apart); once per file. Until DESIGN.md's Components field holds the user's choice the warning asks the agent to put the choice to the user (one component, a component with Storybook, or later); extract and storybook say what to build, later keeps it quiet (warn); in .jsx and .tsx, across the files scanned (in the edit hook, the edited file against the other .jsx and .tsx files of its app): a <button>, <input>, <select>, or <textarea> styled by hand beside the project's own component for it: a <button> with Button's default fill (raw chips and toolbar buttons are left alone), or any <input>, <select>, or <textarea> with a colour, a radius, and padding when Input, Select, or Textarea exists in the same app; not in the component's own file (warn)

### RX-DS-02 [Required] [Quality Lock] Consistency, conventions, and states

- Do: Follow platform conventions and the project's own patterns; the same component looks and behaves the same everywhere, with its states (default, hover, focus, pressed, disabled, loading, error) defined once.
  - Buttons: one component, one corner radius, one primary and one secondary style, size variants only; a drawn direction gives them (`ryux directions`, buttons line). Store links show both stores' own badge files, saved in the project and set at one height, never a badge for one and a text button for the other. The badges are the download action wherever it appears: a filled button that leads to the same stores is a second form of one action (owner H5 notes, 2026-11-25: badge heights differed, a magenta button and black badges for one download).
- Do not: Style or wire similar components differently from screen to screen.
- Why: Consistency lets users transfer what they learned. (Nielsen heuristic 4; Jakob's law (Nielsen 2000): people spend most of their time in other products and expect yours to work the same way; Apple HIG; Material Design)
- Check: heuristic_eval H-04; `ryux scan <url>` warns on store links in two forms and on one button colour in two corner shapes (owner H3 and H4 notes, 2026-11-25)
- Measured: `ryux scan <url>` flags buttons out of one component: the two store links in two forms (one badge image, one text button), or one button colour in two corner shapes (a pill and a rounded box), or the two store badges at two heights (warn)

### RX-DS-03 [Preferred] [Quality Lock] Tokens over one-off values

- Do: Use tokens or variables for color, spacing, radius, elevation, and type.
  - First look for the ones that exist (DESIGN.md, a tokens or theme file in the repo, the design file's variables and components, a linked library) and use them.
  - When the project has none, define them before the first frame: color roles, a spacing scale, a radius scale, and a type scale (sizes and font families).
  - Name color tokens by role (surface, text, accent, status), not by value, so a second theme is a swap of values, not a rename.
  - In a design tool, create them as the tool's variables, reference them in every value, and make anything that repeats (a row, a button, a bar) a component.
  - After rendering, count the values that are still literal, by kind, and turn each into a token or name why it is an exception.
- Do not: Hard-code one-off values for things the system already defines, or define tokens for color only and leave spacing, radius, and type size literal.
- Why: Tokens keep changes consistent and reviewable; values that are not tokens drift from frame to frame and state to state. (W3C Design Tokens Community Group; ryux four-problems baseline 2026-10-16: in all 12 runs, with or without RYUX, spacing, radius, and font size were 100% literal)
- Check: count literal values after render; review
- Machine check: `ryux scan` flags with --design: a colour, font family, corner radius, or CSS duration the DESIGN.md direction does not have (design drift) (warn); three or more one-off hex colors in a file that is not a token or theme file (warn); over 8 font sizes or 5 radii in the folder (warn)

### RX-DS-05 [Contextual] Every theme you ship works

- When: The product ships more than one theme (light and dark, or brand themes), or a theme is being chosen.
- Do: Choose the default theme from the product, its users, and where it is used, then check every shipped theme with the same care: contrast, every component state, images and charts, and focus.
  - In dark mode: follow the system setting by default (an in-app switch is optional, and few people look for it); lift layers by tone, lighter on top, because shadows do not read on dark; separate cards by a small tone step rather than thin grey lines; tone down saturated colours that vibrate or only just pass contrast; check very thin and very heavy weights.
  - Keep QR codes and barcodes dark on light in every theme (a QRIS code on a white tile), and give a dark logo or illustration a light edge or a dark-mode variant so it does not disappear.
- Do not: Pick dark mode because the product is technical, ship a toggle whose second theme was never rendered, invert a QR code or barcode in dark mode, or trust an automatic dark conversion without looking at it.
- Why: A theme that was never checked fails for everyone who picks it, often in contrast and states first. (pattern also in anti-slop (MIT) R-21, R-34; dark mode: NNGroup Dark Mode: How Users Think about It and Issues to Avoid (Kohler and Zhang 2023; survey of 115 mobile users: about a third each use dark, light, and both); written for RYUX)
- Check: render each theme; contrast check; scan a QR code in each theme

### RX-DS-06 [Preferred] [Quality Lock] The component sheet is a spec

- Do: Lay out each component as a labeled grid: one row per property, one column per state (default, hover on web, pressed, disabled, loading, error), each cell labeled with its variant name, and one line of usage under each component; no overlapping or clipped variants. Render and inspect the sheet like a screen.
  - When the component ships to code, put its contract beside the grid: one row per property with its design-tool type, values, default, the code prop it maps to (or "none: CSS state"), and a note; under it, the token each state changes (fill, text, border per state, RX-DS-13), and in the set's description, under "Not drawn:", each left-out combination with why. Designers and developers read the same table.
- Do not: Leave variants scattered, unlabeled, or cut off at the frame edge, let a variant change size with its state (a picked card 2 px taller moves the layout), or leave a property combination undrawn without a reason.
- Why: Developers build from the component sheet; a variant they cannot find or read gets rebuilt or guessed. (ryux run: blind review of a delivery flow 2026-10-20; owner review 2026-11-06 (Figma, Sejuk rerun): variants 78/80 and 68/70/72 px by state, a button kind with one state of three, the gate passed it unmeasured; design-system practice; written for RYUX)
- Not when: a single screen with no shared components
- Trade-off: takes time to lay out; pays back at handoff
- Check: render the sheet; every variant visible and labeled; in Figma, the design system listing (capabilities/design-deliver.md): no uneven set, no missing variant

### RX-DS-07 [Contextual] [Quality Lock] Property names are the code's props

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code.
- Do: Name each component property and value the way the code names the prop: camelCase names (variant, size, hasLeadingIcon) and lowercase values (primary, secondary, sm, md). When the repo already has the component, take its prop names; otherwise agree them once in the contract (RX-DS-06) and use them on both sides.
- Do not: Name properties for one audience, such as Type=Primary Big in the design file and kind="main" in code, or rename a value on one side only.
- Why: When the panel and the props use the same words, handoff needs no translation table and nobody guesses which variant is which. (Design-system practice; Figma component properties and Code Connect (help.figma.com); written for RYUX)
- Check: compare the property and value names in the design file with the contract and the code props

### RX-DS-08 [Contextual] Each property has the type its job needs

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code.
- Do: Use a variant property for a change in look or structure (variant, size); a boolean for a part that shows or hides (hasLeadingIcon); an instance swap for the icon or slot that fills it (leadingIcon); a text property for copy (label). Set a default for each, the one used most.
- Do not: Make an icon position or a label a variant, or add a variant per icon.
- Why: The right property type keeps the variant count small and the panel readable, and maps one to one to a prop, a boolean, a slot, or a string in code. (Design-system practice; Figma component properties: variant, boolean, instance swap, text (help.figma.com); written for RYUX)
- Check: review the property list against the contract

### RX-DS-09 [Contextual] Variants stay few and valid

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code.
- Do: Before building, multiply the values of every variant axis. Above about 48 variants, or when some combinations make no sense (a loading state on a link-style button), split the component, turn an axis into a boolean or instance swap, or leave the invalid combinations out and note them in the contract.
- Do not: Build every combination because the tool can, or add an axis for one case.
- Why: Each extra axis multiplies what designers scroll through and developers must support; invalid combinations get used. (Design-system practice; ryux owner review 2026-10-25 (3 hierarchies × 3 sizes × 4 states is 36 before icons); written for RYUX)
- Trade-off: a split component is one more name to find
- Check: count the variants per component set; list the combinations left out and why

### RX-DS-10 [Contextual] Interaction states are spec, data states are props

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code.
- Do: Draw hover, pressed, and focus as variants so the look is specified, and mark them in the contract as CSS states with no prop. Make disabled, loading, selected, and error props, because the product sets them: in the design file, each is its own property named like the prop (disabled, loading: false or true), separate from the variant that holds only the CSS states, and the combinations that cannot happen (hover while disabled) are left out and written off (RX-DS-09).
- Do not: Map state=hover to a prop, leave loading and error as drawings with no prop behind them, or fold disabled, loading, and error into the same state variant as hover and focus, so the file says state=loading where the code says loading={true}.
- Why: A hover prop has nothing to set it, and a loading state with no prop never ships. (ryux owner review 2026-10-25 of a design-system proposal; W3C WAI-ARIA states; ryux design-system trial 2026-11-13 (Figma): disabled, loading, and error were values of one state variant, mapped to props only by hand in the contract; written for RYUX)
- Check: every state in the contract is either a prop or marked CSS state; in the design file, each data state is its own property named like its prop, and the state variant holds CSS states only

### RX-DS-11 [Contextual] Components bind semantic variables

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code.
- Do: Keep variables in two layers: primitives (blue/500, space/4) and semantic roles that point to them (text/accent, surface/raised, space/control-gap). Components bind only the semantic layer; themes and brands are modes of the semantic collection. Give code the same names as tokens.
- Do not: Bind a component to a primitive, or make a second theme by duplicating components.
- Why: With one semantic layer, a theme or rebrand changes values in one place and every component follows, in the design file and in code. (W3C Design Tokens Community Group (aliases); Figma variables and modes (help.figma.com); extends RX-DS-03)
- Check: count component values bound to a primitive or to no variable

### RX-DS-12 [Contextual] Components and screens resize like the code

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code. Also any screen built in a design tool (Figma, pen.dev).
- Do: Build each component with auto layout, padding and gap bound to spacing variables, and a stated resize rule (hug the content, or fill the container). Check it with the longest real label, including Indonesian copy, which often runs longer than English, and at the smallest width it is used in: put an instance at that width on the sheet (a 320 px screen less its margins, the narrowest table cell or sidebar), with the longest label, and look at it.
  - Build a screen the same way: auto layout sections (header, content, bottom bar), a list as a stack, and only a layer pinned to an edge on purpose (a status bar, a bottom bar, a sheet, a toast, a scrim) placed absolutely, with a constraint.
  - Keep the page clean: nothing outside the screens but one named frame of parts and components, and shadows and blurs from effect styles.
- Do not: Position layers absolutely inside a component, set a fixed width that clips a long label, or show it only at the comfortable width it was drawn at; build a screen as loose layers placed by x and y, or leave test layers and spare instances on the page.
- Why: A component or screen that does not resize the way the code does gets detached in the design file and rebuilt in code; a screen of loose layers breaks when one text grows, and every later fix moves numbers by hand. (Design-system practice; Figma auto layout (help.figma.com); RX-RD-01; ryux design-system trial 2026-11-13 (Figma): every component in auto layout, none shown at its smallest width; owner review 2026-11-16 of two Figma flows (Panggung and Rak, OpenCode with DeepSeek, one run each): 0 of 16 screens in auto layout, every layer placed by x and y, a test layer and a spare status bar left on the page, a later tidy pass found 38 text boxes shorter than their text; written for RYUX)
- Check: the sheet shows each component at its smallest width with its longest label; render it; nothing clipped, overflowing, or wrapped where it must not; on a Figma page, scripts/figma-audit.md counts screens built in auto layout, loose layers, layers outside the screens, and effects without a style

### RX-DS-13 [Contextual] [Quality Lock] Resolve the token matrix per state

- When: Writing DESIGN.md from a design file or a shipped component library, so a build can be made from the file without opening the design tool.
- Do: For each reusable component, write the resolved token matrix, not only the roles: one entry per variant × treatment × state (default, hover, pressed, focus, disabled), each property (background, text, border, border width, radius, height, padding, gap, typography) given as the token that resolves it (`primary-600`, `rounded-8`), with the sm/md/lg size steps alongside. A state entry lists only what changes from its base. Resolve each token to its value once in a tokens block so the build and `ryux scan --design` read all of them, and flag any text or boundary pair that fails WCAG AA at its size.
- Do not: Stop at roles ("action_bg: Primary/500") and leave the hover, pressed, focus, and disabled values, the size steps, or the failing-contrast pairs for the reader to open the design tool and work out.
- Why: A build needs the value for every state it implements; roles alone send the developer back to the design tool and invite a guess, and an unflagged failing pair ships as an accessibility defect. (owner review 2026-11-11, comparing a ryux DESIGN.md (roles only) with the Legion team's token spec (full per-state matrix) and catching a white-on-Primary/500 button at 4.31:1 the team's doc missed; W3C Design Tokens Community Group; written for RYUX)
- Check: every used component has each state resolved to a token, the size steps listed, and failing contrast pairs named

### RX-DS-14 [Contextual] Capture the system's do's and don'ts

- When: Writing DESIGN.md from a design file or an existing system, where the tokens alone do not carry the system's intent.
- Do: Write the behavioural rules a build cannot derive from the tokens, each as a Do or Don't tied to the component it governs: where a state breaks the usual pattern (an active step that reuses success, not primary), where emphasis is inverted (the current breadcrumb de-emphasised while the others stay the brand colour), a container whose body padding is 0 by design, a field whose hover and focus share one border. Take them from the system's own docs and from how its components actually resolve, not from a general style guide.
- Do not: Record only the tokens and the common pattern, so the one place the system breaks its own rule gets built the usual way and looks wrong.
- Why: These exceptions are the system's tacit knowledge; without them a build is consistent with the tokens and wrong about the system. (owner review 2026-11-11, comparing a ryux DESIGN.md with the Legion team's: the team's Do's and Don'ts carried stepper-active-is-success, current-breadcrumb-is-grey, card-body-padding-0, and hover-equals-focus-border, none derivable from the tokens; written for RYUX)
- Check: the doc lists the component behaviours that depart from its own patterns, each tied to its component
