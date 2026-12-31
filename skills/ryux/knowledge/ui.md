# UI design

Gives a product a visual system: hierarchy, type, layout, density, color, icons, and detail craft that communicate instead of decorate.

> Group UI · Delivery Gate area UI · RYUX 2.27.0. Levels are defined in `SKILL.md`.

**Visuals are not decoration. They are communication.** RYUX UI owns the visual expression of
a product: what each visual decision communicates, why it exists, and how it behaves. Functional UI
helps the user read, decide, or act. Anything decorative needs a stated reason (see the purpose
gates in `knowledge/unslop.md`). This module is the visual system; art direction, motion, and assets live in
knowledge/imagery.md, and illustration in knowledge/illustration.md, read when the work has them.

**1. UI system.** Work in this order:
1. **Hierarchy**: what is read first, second, third? The primary action and key information win.
2. **Layout and alignment**: a shared grid; groups by meaning; consistent edges.
3. **Spacing and type**: one scale; size and weight carry hierarchy, not color alone.
4. **Density**: compact for repeat work, roomier for first-time or high-stakes decisions.
5. **Color**: roles first (surface, text, accent for the primary action, status); contrast checked.
6. **Containers**: use a container only when it groups or separates something.
7. **Icons**: next to labels, from one set, at consistent sizes, one meaning each (RX-UI-20).

**Justify values.** Every value comes from the scale and has a reason you can say in one line:
"12px between these two fields because they belong together; 24px before the next group because it
is a new topic." Tighter inside a group, looser between groups; density follows the task. If you
cannot say why 8 and not 12, the choice is not a decision yet.

**Set the type, don't only size it** (RX-UI-14). Body text reads best at 45 to 75 characters per line:
give paragraphs a max width and check the rendered count (about 30 to 34em in most text faces; CSS
`ch` is the width of a zero, so 65ch runs well past 75 characters). Line-height falls as size rises:
about 1.5 for body, 1.2 to 1.3 for headings, close to 1.1 for display. Large display text tightens
slightly; small uppercase labels open up (about 0.05em). Numbers people compare or watch change use
tabular figures. Two families at most, three weights at most: hierarchy comes from size and weight
steps, not from more faces. Headings do not end on one stranded word (`text-wrap: balance`, or
rewrite).

**Direction grammar** (RX-UI-26). A direction is a set of visual decisions with reasons, not a style
name. Build it from these dimensions; the values are vocabulary, not a menu:
- **Philosophy**: minimal, expressive, functional, experimental
- **Grounding**: the product's mechanism, an object, a place, a ritual, a material, or none (conventional)
- **Movement**: swiss, editorial, brutalist, retro, vernacular, or none
- **Type**: grotesk, humanist, geometric, serif, slab, mono; a display face with a partner
- **Colour behaviour**: monochromatic, tonal, high contrast, vibrant, muted
- **Shape**: geometric, organic, sharp, soft
- **Layout**: modular, editorial, asymmetric, structured; composition moves that break the stack of
  split sections: a visual crossing a band edge, a full-bleed image with type on it, oversized type
  cropped by the frame, layered cards overlapping, a sticky column beside scrolling content, a
  horizontal rail, an asymmetric editorial grid, one centred statement between wide sections
- **Density**: compact, balanced, spacious
- **Material**: flat, dimensional (soft gradients and shadows), atmospheric (mesh, light, glow with a
  job), textured (grain, print), translucent
- **Imagery**: flat vector, dimensional vector, 3D render, the product's UI composed large and layered,
  retouched photography, mixed media (photo with drawn devices), atmosphere, illustration styles (line,
  hand-drawn, collage, editorial, character; RX-UI-17), or type alone; none needs a reason
- **Motion**: functional, expressive, playful, cinematic (RX-UI-11)

Coherence: at most two dimensions at an extreme, the rest support them; each value has a reason from
the product profile or follows another dimension for unity (say which). Risky pairs carry a condition:
translucent with long text needs measured contrast; compact for older users fails; vibrant on money
screens keeps the status colours readable. A keyword is not a recipe: swiss is not every B2B product,
editorial is not always a big serif, minimal is not always cream and white space, playful is not
always pastel and round.

**Named styles, and what each costs** (NNGroup). A style name is shorthand for a set of choices; say
which name you mean, then check its known cost on the render:

| Style | What it is | Known cost | Check |
| --- | --- | --- | --- |
| Flat | no gloss, 3D, or texture | clickable things lose their signifiers | every control still looks tappable: shape, underline, or label |
| Flat 2.0 (semi-flat) | mostly flat, with subtle shadows, highlights, and layers | little, when the depth marks what can be pressed | depth is used for controls and layers, not for decoration |
| Skeuomorphism | real-world cues: as a learning aid (a trash can, a folder) or as a look (textures, realistic shadows) | heavy realism clutters, slows rendering, dates fast; physical metaphors make odd gestures | keep the metaphor where it teaches, drop the texture where it only decorates |
| Neumorphism | soft embossed depth from paired light and dark shadows | low contrast; controls and plain surfaces look the same | contrast 3:1 or more on every control edge; pressed and static states differ |
| Glassmorphism | translucent, frosted layers over a background | text passes on one background and fails on another | contrast over the busiest background it can sit on; blur that handles all of them; reduced transparency respected (RX-UI-35) |
| Minimalism | only what the task needs: flat surfaces, a limited palette, few elements, negative space, dramatic type | hidden features and weak signifiers when cut too far | nothing the task needs is hidden; hierarchy holds with fewer elements |
| Neobrutalism | saturated colour, thick borders, hard offset shadows, expressive type, retro nods | overwhelms, and some bold pairs fail contrast | two or three bold colours, contrast measured, controls and state changes still signalled, the call to action still leads |

A style is a visual layer: it never changes the hierarchy, navigation, or interaction model it sits on.
Minimalism is a layout and content strategy; flat is a surface treatment: a screen can be flat without being
minimal.

**Craft is the last 10 percent people notice first** (RX-UI-15). Icons sit on the optical center of
their text, sized to its line-height, with a stroke that matches the type weight. Number columns align
right or on the decimal. Borders, dividers, and shadows come from one small token set. Long text
truncates on purpose, with the full value still reachable.

**Icons: kind, style, meaning** (RX-UI-15, RX-UI-20). Three questions for every icon:
- **Kind** (NNGroup icon classification): **resemblance** (a picture of the object itself: a camera for
  photo) reads best but is hard to draw clearly small, and objects differ by country; **reference** (an
  object that stands for the idea: a clock for history) works only when users already link the two, and a
  stretched link fails; **arbitrary** (meaning by convention: a question mark for help) works only for
  conventions everyone knows, so never invent a new one. A kind drifts over time (the floppy disk for save).
- **Style**, by role. One style per role across the product, and one set within it: same stroke, size,
  corner, and fill.

| Style | Use for | Notes |
| --- | --- | --- |
| Outline | system icons: navigation, actions, 16 to 24 pt | stroke matches the type weight; the same stroke at every size |
| Filled | system icons, often the selected state of an outline set | outline for rest and filled for selected is one set, not two |
| Duotone | system or feature icons that need a second level | the second colour is a lighter tint of the first, never a new hue |
| Two-tone | feature icons | outline plus a partial fill; keep the fill colour one role |
| 3D, clay, glassy, gradient | feature icons and spot illustrations, 48 pt and up | detail disappears below 48 pt; made as images (RX-UI-30), one light and camera for the set |
| Illustrated (hand-drawn) | spot illustrations, empty states | the illustration style rules apply (knowledge/illustration.md) |
| Skeuomorphic | rare: a metaphor that teaches (a folder, a trash can) | detailed realism ages fast and clutters |

  NNGroup names outline and filled sets, flat, and skeuomorphic icons; the other names are working
  vocabulary for common styles, judged by the same rules (consistency, legible at the size used).
- **Meaning**: a visible text label beside every icon except the few everyone knows (home, search, print),
  and beside any standard icon used in a non-standard way; never a label shown only on hover. If you
  cannot think of an icon for the idea in five seconds, users will not read it either: use a word. Keep
  icons simple and schematic; fine detail is lost small. In the test plan, ask people what each new icon
  means before they use it.

Does not cover: component reuse and tokens (see `knowledge/design-system.md`), or imagery, motion, and
assets (see knowledge/imagery.md).

## Evidence from RYUX Knowledge

A design direction from comparable screens: `extract_design_direction` (patterns, principles, pitfalls) with the screen_ids behind it. Without the ryux MCP, say the evidence comes from the design and standards alone.

> Hard Gates always apply, whichever skills are loaded: no invented numbers, people, urgency, business
> rules, or terms; no placeholder shipped as final; no missing critical states. Labeled sample data is
> not an invented number; an unconfirmed capability is never presented as confirmed. See `SKILL.md`.

## Rules

### RX-UI-01 [Required] [Quality Lock] Hierarchy follows priority

- Do: Make the primary action and the key information the most prominent things in each area, with one clear focal point.
  - Place each control next to the data it changes (a hide-balance toggle beside the balance it hides, not in the header).
  - Make the primary action read as an action, not a place: its own button with an action label. It may sit in the center of a bottom bar when it is clearly different from the tabs (its own shape, color, and size, with room around it), but it is never styled as one of the tabs and never crammed between them.
  - Use one display size per screen, for its single most important number or heading.
  - Show each fact and each action once per view. When an action needs two places (a header and a bottom bar), each appears only at the widths where the other is hidden. Show a state as text, not as a disabled button ("Up to date", "All drafted").
  - Group with space, a heading, or one divider before a box. Label a section only when its content does not say what it is.
- Do not: Give everything equal weight, let decoration outrank content, park a control far from what it acts on, make the main action look like one more tab, repeat a count or an action in the same view, wrap every section in its own bordered card, or put a small uppercase label above every block.
- Why: Hierarchy is how users know what to read and do first; a control beside its data shows what it changes, and an action that looks like a tab reads as a place, not a task. A fact shown twice makes users check whether the two agree, and a second button for one action, or a disabled button that only reports a state, takes the place of the next real step. (NNGroup visual hierarchy; Gestalt proximity; Fitts's law (Fitts 1954) for the primary action's size and reach; ryux four-problems blind rating, rater 1 (product designer), 2026-10-16: a hide toggle far from the balance and a CTA crowding the bottom nav were reasons not to ship; explore-judge blind rating 2026-10-18: the same rater shipped a screen with a distinct centered pay button in the bottom bar; owner review of the RYUX editor, 2026-10-28 ("no double information or double action"): one personal-data count shown three times, Publish in both the header and the review card, and disabled "Up to date" and "All drafted" buttons that only reported a state; owner review 2026-11-18 (Figma, Rak-8, "agak slop" after the audit said 0 fail): 13 small uppercase labels on 7 screens and a bordered card around most sections, so every section weighed the same)
- Not when: screens with several equal peers, such as a dashboard of comparable items; use consistent hierarchy within each card instead
- Trade-off: emphasizing one thing de-emphasizes the rest
- Check: visual QA; in Figma, the audit counts small uppercase labels and section cards per screen
- Measured: `ryux scan <url>` flags a bordered or shadowed, rounded box that holds another one (cards inside cards) (warn)

### RX-UI-03 [Preferred] [Quality Lock] One spacing and type scale

- Do: Use the project's spacing and type scale, or define one (for example multiples of 4 or 8), and align elements to a shared grid.
  - Keep a screen's main content to two or three text sizes, the most important the largest, and count them on the render (RX-AS-10).
  - State the shape lock in one sentence, a radius per component role ("action buttons pill, cards 16, inputs 12, sheets 28").
  - Keep emphasis inside the type family (weight or size), not a second face dropped into one word.
  - One body size across blocks: an address or a summary stands out by weight or position, not by its own larger size.
  - Name the ramp before the first screen, one size per role (caption, body, heading, title, display), each 1.2x to 1.25x the one below (1.333 for a display face), and make each a text style; a drawn direction carries its ramp. A label takes the body or caption size with weight, never a size of its own. Write the ramp in DESIGN.md.
  - On a dense working screen, add a level with weight or a muted colour, not one more size: 13, 14, and 15 px read as one level and the screen reads as flat.
  - Main content on one screen uses two or three of those sizes; the most important element is 30 to 50% larger than the body, and at most two elements are large. On the web, body 14 to 16 px, subheadings 18 to 22, headings up to 32. One family; space between groups wider than space inside a group. Check with a squint: blur the render and the intended elements still stand out. Squint with the real content in place: a photo with strong colour or contrast can take the eye from the heading and the primary action even when it is secondary; then quieten the photo (crop, size, a calmer frame) or give the heading more weight.
- Do not: Pick spacing and sizes one element at a time, or step sizes by one pixel to tell rows apart.
- Why: A scale produces rhythm and makes hierarchy legible. (Material Design 8dp grid; NNGroup principles of visual design (scale: two or three sizes, each matching its importance); NNGroup visual hierarchy (no more than 3 sizes, at most 2 large elements, web body 14–16, subheader 18–22, header up to 32 px, squint test) and anatomy of a good design (key element 30–50% larger, one family, few type styles); in the FigCraft corpus (2026-11-25) a count of large elements and the key-to-body ratio did not tell rated-strong runs from weak ones, so they stay guidance, not audit checks; owner blind rating 2026-11-21: an address block set larger than the body around it; FigCraft corpus 2026-11-25 (27 files): every no-skill screen and 28 of 36 screens in RYUX desktop runs (four of five runs) held more than six sizes or neighbours under 12% apart, while recent RYUX mobile runs held none, and the owner noted the desktop runs as dense with weak hierarchy; shape lock and in-family emphasis: pattern also in appllama-app-design-skill (MIT); written for RYUX)
- Not when: a one-off marketing piece outside the product
- Trade-off: a scale limits choices; occasional exceptions need a written reason
- Check: count radii and type faces (RX-AS-10); on a canvas, ryux audit warns when a screen holds more than six sizes or two pairs under 12% apart; review
- Measured: `ryux scan <url>` flags text in sizes 1 px apart (three or more sizes with a neighbour 1 px above, 11 to 40 px): no type scale (warn)

### RX-UI-04 [Preferred] [Quality Lock] A palette with roles

- Do: Use a small set of colors with defined roles: surface, text, accent for the primary action, and status colors.
  - Pick one grey family, warm or cool, for surfaces, borders, and secondary text.
  - Elements that behave the same look the same, and elements that behave differently look different: a destructive action has its own color role, not the primary accent.
  - A highlight marks one kind of thing: give it to the one fact that decides the task (the condition of a used item, the amount to pay), not also to prices, tabs, and navigation. Two strong accents (a brand colour and an action colour) take separate jobs, one for emphasis and one for actions, never the same element.
  - Lower importance with size, weight, or position, never by lowering text contrast.
  - An action that works looks like it works: a grey button reads as disabled, so an enabled secondary action takes an outline, a tint of the accent, or a text style, not a flat grey fill; grey fill is kept for the disabled state.
- Do not: Introduce new colors per component, use the accent for decoration, recolour content art into the UI palette, or take a colour from content art for an action or a status.
- Why: When color has a role, the accent and status colors mean something. (ryux visual principle; NNGroup principles of visual design (contrast signals a different function; similarity); isolation effect (von Restorff 1933): the one item that differs is the one remembered, so the accent marks only the primary action; one grey family: pattern also in appllama-app-design-skill (MIT); written for RYUX; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): a yellow highlight on condition, prices, and the active tab lost its meaning, beside a blue action colour; owner blind ratings 2026-11-24 and 2026-11-25 (Klipin desktop, FigCraft): a red-orange accent on the CTA, the selected state, and the active step beside a red for errors read as one colour with two meanings)
- Not when: data visualization, which needs its own categorical or sequential palette; content art (an event poster, a book or album cover, a dish or product photo), which keeps its own colours inside its frame while the roles govern the chrome around it (RX-UI-21)
- Trade-off: fewer colors means relying on type and space for emphasis
- Check: count accent hues and grey families (RX-AS-10); on a canvas, ryux audit warns when an error or destructive colour shares the action accent's hue; review
- Measured: `ryux scan <url>` flags the action colour off the actions, once per page: the colour that fills the largest area of labelled buttons (skipped when it reads as ink or paper: HSL lightness under 0.25 or over 0.85, saturation under 0.35, or the main text colour of the page), also on eight or more things that cannot be pressed (a price, a section title, an eyebrow, a badge or tag with words), or on five when one of them is a filled pill, badge, or chip; not counting a selected state, an icon, the hero heading, a logo, an avatar, a device mockup, an illustration, or a bar that holds its own action (warn)

### RX-UI-05 [Preferred] Layout from content, not a template

- Do: Choose the layout from the content, the task, and the reference screens. Set the balance on purpose: symmetric for calm, focused screens, asymmetric for dynamic ones. On the render, check that visual weight is distributed, counting element size and not only the number of elements, with no side left empty or heavy without a reason. A tall empty band between two blocks of one screen is weight left on one side: move the blocks together, give the space a job, or let the content fill it.
- Do not: Default to hero, three feature cards, and a logo wall, or leave a tall empty band in the middle of a screen (a bag whose summary floats far below its items).
- Why: Template layouts look interchangeable and hide what is specific to the product. (ryux unslop principle; NNGroup principles of visual design (balance); owner review 2026-11-16 (Figma, Rak New-6): empty gaps in several screens; owner review 2026-11-18 (Figma, Rak-8, "agak slop" after the audit said 0 fail): about 150 pt between the bag's delivery card and its summary, and the lower 40% of the confirmation empty)
- Not when: a standard pattern users expect fits the content (a settings list, a table); familiarity is the right choice
- Trade-off: custom layouts cost design and build time
- Check: review; in Figma, the audit flags an empty band of 96 pt or more between blocks

### RX-UI-10 [Preferred] Visual language is chosen, not defaulted

- Do: Derive the art direction from the brand, the audience, the product context, and reference screens, and write it as a Visual Brief (template in knowledge/imagery.md) (objective, concept, composition, color, material, lighting, motion, avoid) before designing an expressive surface or generating images, 3D, or motion.
  - For a new product, decide the brand direction before the tokens, task UI included: palette, type, and shape follow from the product's character (fast, warm, trusted, and so on), not from the one accent that passes contrast. Check the temperature against the place and the goods: a secondhand bookshop read cold in pale lavender and royal blue.
  - With no visual direction in the brief or DESIGN.md, discover it with the user before building: three directions, one chosen (RX-UI-26).
- Do not: Reach for the category cliché (coins, money rain, floating dashboards, or gradient blobs for fintech; generic 3D characters for any app), write an image prompt without a brief (role, concept, composition), or decline the category default by retreating to a neutral surface (cream or white, ink, one muted accent, no imagery): declining a look is not choosing one. Do not reach for the current AI default for anything handmade or bookish either (deep green, terracotta, and an editorial serif) without a reason from this product.
- Why: A default visual language makes the product interchangeable with its competitors. (art direction practice; RX-AS-05 purpose gate; owner review 2026-10-27: a food-delivery build "too plain, no illustration" from a DESIGN.md with no visual direction; owner blind review 2026-11-18 of the Rak FigCraft A/B (secondhand books, Yogyakarta; no skill vs RYUX, one run each): the no-skill flow used deep green, terracotta, and an editorial serif, rated tidy but without identity; the RYUX flow's lavender and royal blue read cold for a secondhand bookshop)
- Not when: an existing brand system already defines the visual language; follow it
- Trade-off: a brief takes time before any image exists
- Check: the Visual Brief; review
- Measured: `ryux scan <url>` flags visual tells, once per page: a blue-to-purple gradient behind a large area, prose set in monospace, or an italic serif word inside a display heading (warn)

### RX-UI-26 [Preferred] With no direction given, discover three and let the user choose

- When: a new product, a new look, or an expressive surface, and no visual direction in the prompt, DESIGN.md, or the product that exists
- Do: Build three directions from the Product Discovery answers (RX-PR-13) and the direction grammar (knowledge/ui.md), and name the category default:
  - Name the default as it looks now, which can be more than one look: for an AI or generative product, a dark surface with one glowing neon accent is as much the default as a white SaaS page with a phone mockup. The literal meaning of the product's name is the idea every run reaches first. When it is a category image any product of its kind could use (an app called "shine" as light in the dark, coins for a wallet), at most one direction uses it, and it is recommended only with a reason that beats the other two. When the name holds a scene or object only this product owns (a record stall called "Piringan Senja": the record as the setting sun), one direction takes its idea from the name and may be recommended: in a blind rating, four pages built on that scene outrated four that avoided it on craft (owner review 2026-12-10).
  - one conventional (a familiar structure done well, still with a signature and a visual anchor), one grounded in this audience's world (an object, place, ritual, or material they know; not a paper object by default), one that stretches how the product speaks; name each by its character, not a style keyword, and say which answer it rests on
  - Each idea comes from a different source: the product's own mechanic (what it measures, moves, or records), the audience's everyday objects and rituals, and the audience's culture and place (a craft or textile, a performance, a script, architecture, a landscape, street language), or a name that holds its own scene (above), which can stand in for any one of them. At least one comes from culture and place, at most one from the product mechanic. For a cultural source, name the motif, what it means, and why it fits the product; never use a sacred or restricted motif as decoration, and take the most touristic symbol only when its meaning fits.
  - The three differ in visual language, not only in concept: three or more grammar dimensions, philosophy or grounding among them; base surface from different families (light and cool, dark, a saturated colour; cream, ivory, warm white, and paper are one family, used once at most); temperature (one cool or neutral, whatever the character); weight carrier (RX-UI-29); material and imagery model (flat with flat vectors once at most; a render, a retouched photo, or a UI composite at least once). Palettes follow RX-UI-31; each passes the coherence rules.
  - Calibrate each against a known product of its visual language for craft only: name it in the tile and take nothing from it.
  - Show each as a style tile with the same fields (name and philosophy, base surface, type pair with a heading, body, and figures, palette with roles, a button and a card, medium (one, or a named mix with its binding, RX-UI-32), a small hero holding one asset made for it, signature, calibration product, risk), side by side on the canvas, or as text with the same fields.
  - Ask as choices, the recommended one first, numbered once: the same number in the message, the question, and the tiles; with room to combine (a combination passes the coherence rules again); asked for others, offer three new ones. Without a choice tool, write them as numbered options, end the turn, and wait.
  - Choose yourself only when the user hands this choice back or the task runs without questions (a pipeline, a batch job); "up to you" on another question hands back only that question. Then pick one with a reason, marked provisional in the Assumptions, and offer the other two in a line each.
- Do not: Build the directions from the category alone, draw all three ideas from the product and the transaction, number the options differently in two places, pick three style keywords from a list, offer three palettes of one layout, put all three on light warm surfaces, describe a carrier in the tile instead of making it, offer a conventional direction with no signature or visual anchor, recommend the category default because it feels safer, decline one default look and recommend another (a dark page with a neon glow after declining the white SaaS page), ask an open "what look do you want?" with no options, or let a direction change the facts: assumptions about the look are allowed, assumptions about the product are not (RX-AS-01, RX-PR-02).; or let a direction add product mechanics (a drop, a queue, a countdown, a limited serial, a membership number, a stock count): a direction changes how the product looks, never what it does (RX-PR-02, RX-AS-04)
- Why: With no direction, an agent ranks the familiar look first and ships it, and a rule that tells it to be bold moves it to the next familiar look; the variety has to come from the user's choice among directions that fit. (Art direction practice (style tiles; a direction as a set of reasoned visual decisions); landing-gold rounds 2 to 4 and owner trials T1 to T9, 2026-10-30/31 (docs/benchmarks/landing-gold): with a direction assigned or chosen by the agent, RYUX runs converged on one look and rated below a peer for slop resistance; owner decision 2026-10-31 (Design Direction Intelligence); landing-gold round 5, 2026-11-01, and owner review: all three RYUX runs drew their ideas from the product and the saving habit and offered nearly the same three directions, while the peer drew on Indonesian textile, theatre, and shop culture; owner decision 2026-11-06: a product that exists keeps its own direction, read from its screens and code, instead of being offered three new ones; owner blind ratings 2026-11-13 of an AI product-photo landing (two runs per arm, not published): both RYUX runs reached the same "light in the dark" concept from the name Kilau ("shine"), declined the white SaaS page, and recommended a dark page with a lime glow, read as a SaaS template, visual appeal 3.0 v 4.0, while bolder options they offered (warung sign painting, a daylight kitchen studio) went unused; owner review 2026-11-15 of a concert-ticket flow (Panggung, RYUX 2.22.12, OpenCode with DeepSeek, one run; a DeepSeek review, not blind, checked by hand against the exports): the chosen direction, "The drop", added a drop number, a closing countdown, a 2,148-person queue, a serial out of 3,000, and a member number, none of them in the brief)
- Not when: the prompt or DESIGN.md sets the direction, an existing brand system defines it, or the product already has screens, code, or a design file: their visual language is the direction, read through Analyze and written as the direction: block with status observed and its source files, unless the user asks for a new look; follow it, and on a surface it was not written for, carry it by RX-UI-33. A small change inside an existing product
- Trade-off: one more question and three tiles before the design starts
- Check: the Delivery Gate names the three directions offered, the answer each rests on, the one used, and whether the user chose it or it is provisional; the three differ on at least three grammar dimensions; three base surface families, warm off-white at most one, one cool or neutral direction; `ryux scan` and `ryux audit` warn on a cream page; flat with flat vectors at most one, a render, retouched photo, or UI composite in at least one; three idea sources, one from the audience's culture or place, its meaning named; one numbering for the options; a made asset in each tile
- Measured: `ryux scan <url>` flags a near-black page whose action colour is a saturated neon, with glow: the default look of an AI product; or a cream page (light, warm, a little coloured), the paper look generated pages fall back to (warn)

### RX-UI-31 [Preferred] A palette is built from roles, not picked

- When: a new palette: a new product, a new look, or a direction's tile (RX-UI-26)
- Do: Build the palette in this order and write it down:
  - roles: dominant, supporting, action accent, neutrals, and semantic colours; one meaning per colour everywhere
  - the scheme (monochromatic, analogous, complementary, split-complementary) and why it fits the character
  - neutrals from the dominant hue at very low saturation (a cobalt page gets a blue-tinted white); a warm neutral (cream, ivory) only when the dominant hue is warm, or with a written reason
  - three or four hues besides neutrals; the strongest colour on the primary action, the rest muted; roughly 60/30/10 as a guide
  - every text pair passes WCAG contrast, and colour is never the only cue (RX-A11Y-01)
  - Write the scheme and the neutrals' source into the direction block in DESIGN.md.
- Do not: Reach for cream or ivory as the light colour because the character is warm or the product is gold, add a hue without a role, give one colour two meanings, or spend the strongest colour on decoration while the action stays muted.
- Why: A palette chosen colour by colour drifts to the model's defaults (cream, one accent, grey); roles and a named scheme make every colour answer to the page's meaning and keep the neutrals in the same family as the brand. (NNGroup visual design articles (a limited palette of three or four colours, consistent meaning, bright for what matters, muted for the rest, contrast for low vision and colour blindness); colour practice for schemes and proportions; owner review 2026-10-31 of RYUX trial T5: a cobalt page still used cream for its light bands)
- Not when: a brand or design system that already defines the palette; then follow it
- Trade-off: tinted neutrals tie the page to one hue and make a later change of the dominant colour touch every surface
- Check: the scheme named; the light neutral's hue within 30 degrees of the dominant hue, or a written reason; hues besides neutrals four or fewer; the strongest colour on the primary action; text pairs measured

### RX-UI-33 [Required] A direction moves to a new surface by its brand layer, not its mockups

- When: a direction chosen for one surface (a landing page, a campaign, a marketing image) is used on another (the product app, a dashboard, an email)
- Do: Carry the brand layer and decide the rest again for the new surface:
  - carry: the type pair, the colour roles, shape, voice, and the signature as one motif; in task UI the direction shows through these, not through the marketing page's imagery
  - decide again for the surface's job: density, components, navigation, hierarchy, and motion, with Frame and Explore for that surface (capabilities/design.md, stages 2 and 3)
  - a device mockup inside a marketing image is illustrative, a stand-in for screens nobody had designed; never trace the real screens from it
  - imagery in the app is optional and small: one or two moments at most that have room for it (an empty state, a success), sized to the component it sits in (a spot illustration in a card, not a landscape band); never behind data, figures, or actions; an asset that fails the craft read (RX-UI-30) is left out. Content art is not brand imagery: in a product whose items carry their own art (events, books, music, dishes, places), every item gets its own, at full strength in its frame (RX-UI-21)
  - give the app's brand band one surface treatment taken from the direction's grammar (material, shape, colour), so it is not a flat fill: contour lines for a direction grounded in a landscape, a tonal gradient with a soft light for a warm one, soft shapes for an organic one, glass only when the material is glass or digital; one treatment across the app, drawn flat or as an effect (not a picture), text over it still passing contrast (RX-A11Y-01), and never a trend effect the direction does not call for
  - write a surface entry in the DESIGN.md direction block: what carries, what changes, and which moments, if any, hold imagery
- Do not: Rebuild the marketing page's phone mockup as the app, read a direction written for a page as the spec for task screens, set a landscape render behind a balance or a form, add imagery to a screen only so it looks less plain, leave the brand band a flat fill when the direction has a ground, or pick blobs or glass because they are in fashion.
- Why: A direction is chosen for the surface in front of the user; an app carries it in its type, colour, and one motif, and a page's imagery set behind data reads as forced. (Art direction practice (a brand carried across surfaces); owner review 2026-11-02 of the Raja Emas app: App 3, the landing direction applied to the app, read as flat and as the landing's phone mockup built again; App 5, with imagery mapped to app moments, set a terrace render behind the balance and read as forced; App 6, with imagery left out, read as safe but plain; the owner compared contours, a gradient with warm light, soft bubbles, and glass on its green band and asked for a treatment chosen from the direction)
- Not when: the direction block already has an entry for this surface; a small change inside an existing app
- Trade-off: deciding the surface again costs a Frame and Explore round that the user may think is already done
- Check: the surface entry in the direction block (carry, change, moments, surface treatment and the grammar it comes from); screens not traced from a marketing mockup; imagery on two moments at most, sized to its component, none behind data or actions, each passing the craft read; the brand band carries one surface treatment, text contrast over it measured

### RX-UI-14 [Preferred] [Quality Lock] Type that is set, not only sized

- Do: Set the type, not only its size:
  - body paragraphs at 45 to 75 characters per line, checked in the render
  - line-height from size: about 1.5 for body, 1.2 to 1.3 for headings, about 1.1 for display
  - small uppercase labels opened slightly (about 0.05em), large display text tightened slightly
  - tabular figures for numbers that are compared or that change (amounts, tables, timers)
  - at most two families and three weights
  - headings balanced so none ends on one stranded word
- Do not: Let paragraphs run the full width of a desktop container, use one line-height for every size, set uppercase labels with no tracking, or let amounts in a column shift because digits differ in width.
- Why: Line length and leading decide whether text is read or skimmed; aligned figures make numbers comparable at a glance. (Bringhurst, The Elements of Typographic Style (a measure of 45 to 75 characters; leading by size); WCAG 2.2 SC 1.4.12 text spacing; OpenType tnum; Apple HIG and Material type scales)
- Not when: a single display line or a logo lockup, where the type is an image
- Trade-off: narrower text columns leave more empty space on wide screens
- Check: measure the render: characters per line, line-height, letter-spacing, font-variant-numeric, families and weights in use

### RX-UI-15 [Preferred] [Quality Lock] Detail craft

- Do: Center icons on the optical middle of the text beside them and size them to its line-height, with each icon's glyph centered in its own box (drawn on the set's full grid, or constrained to the center), so an icon that is centered by its box is centered by what you see; take every icon from one set and match its stroke to the type weight, the same stroke at every icon size (resize an icon, never scale it, or draw a master per size), in colours from the palette's roles; right-align (or decimal-align) number columns; take borders, dividers, radii, and shadows from a small token set; lift an overlay (sheet, dialog, toast, a card over a scrim) from what is under it with one elevation token or a border, since the scrim alone does not separate a pale card from a pale page; truncate long text on purpose, with the full value still reachable (a tooltip, a detail view, or wrapping); give buttons that share a row one height, their labels one line, and an icon in each or in none; give every styled <select> appearance: none with a chevron from the icon set inset from the right edge (at least the field's horizontal padding, typically 12 to 16 px) and right padding wide enough that the label clears the glyph; keep the same edge inset and text clearance for any text field or dropdown trigger with a leading or trailing icon or arrow.
- Do not: Let icons sit high or low against their labels, leave a glyph in a corner of its icon box, mix icon sets or stroke weights (a scaled icon changes its stroke), give icons near-duplicate colours, center amounts in a table, invent a one-off shadow for one card, leave a styled <select> with the browser's flush right caret, or place a trailing or leading icon or arrow flush against a field's border with no inset or text clearance.
- Why: Each detail is small; together they are what makes a screen look made rather than generated. (Bringhurst (figures and alignment); Apple HIG and Material iconography (optical size and alignment); NNGroup icon usability (Harley 2014), icon classification (Nielsen 2014), imagery in visual design (Krause 2023): one stroke, size, corner, and fill per set; owner review 2026-10-17: wrong tab icons in withryux.pen; owner review 2026-11-06 (Figma, Sejuk rerun): icon strokes 1.17 to 2.04 from scaled instances and eight icon colours, two of them near-identical greys; owner review 2026-11-13 (Figma design-system trial): the plus glyph sat in the top-left of its 20 px box, so the icon in "Tambah barang" read high and left of its label; owner review 2026-11-18 (Figma, Rak-8, "agak slop" after the audit said 0 fail): "Save QR" sat higher than "Share" beside it and had no icon; owner review 2026-12-26: AI-generated dropdowns and fields with icons often leave the native <select> caret or trailing icon flush against the right edge with no padding)
- Check: render inspection at 390 and 1280: icon center within 2 px of the text center; column alignment; in Figma, the design system listing (capabilities/design-deliver.md): icon strokes, icon colours, and icons whose glyph is off the center of their box; the Figma audit compares buttons in one row; styled <select> uses appearance: none with an inset chevron and clearing right padding, and icons inside fields and dropdown triggers keep an edge inset and text clearance (ryux scan)
- Machine check: `ryux scan` flags in .jsx, .tsx, and .html: a styled single-line <select> with no appearance: none (or appearance-none) in a folder that does not reset select appearance globally, leaving the browser's native caret flush against the right edge (warn)
- Measured: `ryux scan <url>` flags a styled <select> keeping the browser's flush native caret, a <select> background-image arrow flush right or without clearing right padding, or a trailing or leading icon or arrow inside a field or dropdown trigger under 8px from the border or overlapping the field's text padding (warn)

### RX-UI-20 [Preferred] An icon means one thing, and says it

- When: the design uses icons for actions, navigation, or status, or shows a list people pick from by kind
- Do: Pick each icon for the action or concept it stands for, not for its look.
  - One icon, one meaning across the product: no icon for two actions, no two icons for one action.
  - Pair the icon with a text label unless it is one of the few users know without one in this context (search, close, back, menu, home). Keep the label in a tab bar, on uncommon actions, and on destructive ones.
  - Tell look-alikes apart by what they do: back leaves the screen, close dismisses a sheet or modal; delete removes, cancel stops.
  - Use the platform's icon for platform actions (share differs on iOS and Android).
  - A list people pick from by kind (services, problems, categories) gives each item one icon or small drawing from one set, beside its label, so the eye finds the item without reading every line; the label stays.
- Do not: Choose an icon because it looks good, reuse one icon for two meanings, or ship an icon-only control whose meaning users have to guess.
- Why: Few icons are recognised without a label; an ambiguous icon costs more than a word, and an icon whose meaning changes breaks what users learned. (NNGroup icon usability; Nielsen heuristic 4 (consistency and standards); Apple HIG and Material iconography; Prägnanz (Gestalt; Wertheimer 1923); owner blind rating 2026-12-15 (AC home service, 4 versions): the service list with an icon per service read fastest (heuristic 6, recognition rather than recall): people read the simplest shape a figure allows, so a simple silhouette is recognised first)
- Not when: a dense expert tool whose users learn the set; then a tooltip plus an accessible name
- Trade-off: labels take space, especially in toolbars and tab bars
- Check: review: a pick-by-kind list has one icon per item from one set; list each icon with its meaning and flag duplicates; heuristic_eval H-04

### RX-UI-35 [Contextual] Translucent surfaces stay readable

- When: a surface is translucent or blurred over other content (glass, frosted panels, bars or sheets over images, video, or a scrolling page)
- Do: Check the text and icons on it against every background it can sit over (photos, video, the busiest part of a scrolling page), not only the calm one in the mockup, and raise the blur and the opacity of the fill until they pass (RX-A11Y-01).
  - Give the edge a faint stroke or a tone step so the panel keeps its shape over a similar background.
  - Fall back to a solid surface when the user asks for less transparency or more contrast (prefers-reduced-transparency, prefers-contrast, and the platform settings); where the platform has its own material (Apple materials, Windows Acrylic), use it.
  - Keep it to a few surfaces with a reason (navigation layered over content), not the look of every card.
- Do not: Check glass contrast only over the mockup's background, set body text on a thin blur over a photo, or make every card glass.
- Why: Text on a translucent surface loses contrast over busy content, and the content behind it changes as people scroll, so a panel that passes in the mockup can fail in use. (NNGroup Glassmorphism: Definition and Best Practices (Brown 2024); WCAG 2.2 SC 1.4.3 and 1.4.11; Apple HIG materials and Reduce Transparency; RX-UI-33 (glass only when the direction calls for it); written for RYUX)
- Trade-off: more blur and opacity make the effect quieter
- Check: render over the busiest background it can meet; contrast check; turn on reduced transparency
- Machine check: `ryux scan` flags a backdrop blur in a folder where nothing handles prefers-reduced-transparency or prefers-contrast (warn)

### RX-UI-36 [Preferred] A selected option looks chosen, not pressable

- When: the user picks from options shown as chips, tiles, or cards (a time slot, a day, a service, a size) on a screen that also has buttons
- Do: Mark the selected option as a state: a check or radio mark, a stroke, and a tint of the action colour, with the label still dark on it; keep the solid action fill for buttons only. The tint is the action colour lightened, or a palette role; never a hue the palette does not have.
  - Selected, unselected, and unavailable read apart in greyscale, and unavailable says why in words (RX-A11Y-06: not colour alone).
  - Name the state once in the component (selected: true or false) so every option set on every screen marks it the same way (RX-DS-02).
  - Only the checked option carries the selected look: draw it from the control state (input:checked, aria-checked, aria-selected), never from a class set by hand, so a second option cannot look chosen while it is not.
- Do not: Fill the selected chip or slot with the primary button's solid colour and white text, so it reads as a second button next to the real one; or mark a done list item with a strike-through alone, which reads as cancelled: a done item shows a check and a word (sudah dibeli).
- Why: A shape filled like the primary button signals an action; when a choice looks the same, people hesitate over which control commits and the screen seems to have two primary actions. (NNGroup signifiers; Nielsen heuristic 4 (consistency and standards); Gestalt similarity: what looks alike is read as alike; Material filter and choice chips (selected shown with a check and a tonal fill); RX-PR-03; written for RYUX; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): a selected chip in a lavender the palette did not have; owner blind rating 2026-12-15 (AC home service): two payment cards looked selected while a third was the checked one)
- Not when: a segmented control or tab bar, whose filled segment is the platform's own selected state
- Trade-off: a tinted selection is quieter than a solid fill; the mark and the stroke must carry it
- Check: render the option set and count the options that look selected: exactly the checked ones; render it with one selected next to the primary button, in greyscale: the selected option and the button do not share fill, text colour, and shape; a row that looks like options with one chosen is a real control, or plain text: `ryux scan <url>` warns on one with no control in it (owner H3 notes, 2026-11-25: day rows on two of five pages read as pickers)
- Measured: `ryux scan <url>` flags a row that looks like a picker and is not one: three or more boxes side by side, one filled as if chosen, and no control in any of them (warn)

### RX-UI-37 [Preferred] The step indicator stays quiet

- When: a multi-step flow shows progress (a stepper, step dots, a progress bar)
- Do: Show the current step and how many are left in a plain, small form ("Langkah 2 dari 3", a thin bar, simple dots) that sits above the task and takes less weight than the screen's title and its options (RX-UX-02).
  - The brand's signature goes where there is room for it (a success screen, an empty state, the brand band, RX-UI-33), not into a control people read at every step.
- Do not: Turn the stepper into the screen's decoration (waves, illustrated tracks, large numbered badges) so it pulls the eye before the task does.
- Why: The indicator answers "how far am I" at a glance and is read on every step; decoration there competes with the choice the screen exists for and is seen so often it becomes noise. (Nielsen heuristics 1 (visibility of system status) and 8 (aesthetic and minimalist design); NNGroup wizards (show the steps and where the user is); visual hierarchy (RX-UI-01); written for RYUX)
- Not when: a single-step task; an onboarding where the progress itself is the story
- Trade-off: the brand shows less on the task screens
- Check: squint test on each step: the eye lands on the title or the options before the step indicator

### RX-UI-38 [Preferred] The first screen shows there is more

- When: a page or screen that scrolls (a landing page, a long form, a feed, a horizontal row of cards)
- Do: Let the edge of the first screen show that the content goes on.
  - Do not end a section exactly at the fold: at the common viewport heights (about 640 to 900 px on a phone, 700 to 900 on a laptop) the next section's top, a heading or the top of an image, shows above the bottom edge, or the section visibly runs past it.
  - A horizontal row that scrolls shows part of the next item, large enough to read as one (about a third of an item or more), not a sliver at the edge.
  - Check at several widths and heights: where the viewport cannot be predicted, a fold that lines up at one size hides the cue at another; when the cut cannot be kept, add a visible cue (a heading that runs on, arrows with a count, "Lihat semua").
  - An icon or mark built on closure (a shape the eye completes) carries a text label and is tested with users.
- Do not: End the hero or a card row flush with the bottom of the screen so the page looks finished; leave the next card as a sliver too thin to notice; or rely on an icon whose shape people must complete without a label.
- Why: People complete a shape they see in part, and they read a screen that looks complete as the end of the page: content below a flush edge goes unseen. A next item cut at the edge says there is more without a word. (NNGroup principle of closure in visual design (Kendrick 2021): the illusion of completeness above the fold, segmenting the next element so it reads as cut (a third button shown at about 40% of its size), a sliver too small to notice, closure icons tested and labelled, harder with unpredictable viewport sizes)
- Not when: a screen that does not scroll (a dialog, a single-view tool); a paged slideshow with its own position indicator
- Trade-off: a cut item looks less tidy in a static mockup, and it lines up only at the sizes it was checked at
- Check: visual QA at 320, 390, and 1280 px wide and at two heights each: something past the first screen shows at its bottom edge, or a cue says there is more; in a scrolling row the next item shows at about a third or more

### RX-UI-41 [Contextual] The thing being worked on is the picture, and its state shows on it

- When: a task screen on which people handle, check, prepare, sort, or book physical or distinct things (gear, rooms, parcels, vehicles, seats)
- Do: Name the object the user works on and where it goes when the work is done, then draw that, not scenery around it.
  - The object is the largest picture on the screen, with the parts, count, or label the task needs; the user acts on it or right beside it.
  - A state changes the object itself as well as its label: a missing part is an empty slot, a broken one tilts and is marked, a finished one settles into its place. Words still say it (RX-A11Y-06).
  - A mark sits on the exact part it is about, and parts that fail separately are separate (front and rear brake are two). Draw this item's own kind, not one stand-in for every kind.
  - Depth has one meaning: raised is still to do, sunk is done. What has a problem stands out most, never close to what is fine.
  - The result screen puts each thing where it goes next (ready, to repair, missing); the title and the picture say the same.
  - Motion shows the object moving between those states and stops there (RX-UI-11).
  - Take the object and its place from this product's own work. A rental return: gear going back on its shelf. A clinic: samples in a rack. A plant nursery: pots on the delivery cart. Never carry a shelf over from another product.
- Do not: Put a landscape, mascot, or pattern above plain white cards and call it the concept; show broken and complete items as the same card with another chip; or line up broken things under a title that says everything is ready.
- Why: The object is what this product has and others do not, and a state seen on it is read before any label. (owner review 2026-12-30 of three hand-made versions of one rental-return app: the version built on gear returning to its shelf came first; in the others a mountain backdrop was only decoration and broken cards looked like complete ones; three versions, one brief, one reviewer; owner blind rating 2026-12-30 of one pair (motorcycle workshop, RYUX with and without RX-UI-41 and RX-UX-23): preferred with them, appeal 4 v 3, part state 3 v 4: the rear brake finding was marked on the front wheel and every manual bike had one drawing; revised, a second pair 2026-12-31 (catering): appeal 5 v 3, state 5 v 4; a third (tailor): appeal 5 v 3, state 4 v 4; written for RYUX)
- Not when: forms, settings, money, and dense tables, where the values are the content; an expressive surface (RX-UI-12)
- Trade-off: each object needs a drawing per state, and pictures take room: at small sizes keep the object and drop its setting
- Check: remove the pictures: if what is left could be any app and nothing is lost, the picture was scenery; cover the labels: broken, missing, and done still read apart, in greyscale too; compare the result title with what is drawn; for one finding, read its text and point at its mark: same part, same side
