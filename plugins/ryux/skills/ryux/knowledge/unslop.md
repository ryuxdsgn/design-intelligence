# Unslop

Stops generic AI output before it ships: no invented numbers or people, decoration with a purpose, and honest claims.

> Group Quality · Delivery Gate area UNSLOP · RYUX 2.25.11. Levels are defined in `SKILL.md`.

Unslop runs in Verify and deliver, after design, build, critique, and QA; it is the final
quality gate, never the
starting point. Unslop is the floor, not the ceiling: a tidy, generic surface still fails on expressive
surfaces (RX-AS-09), and the point of view comes from RX-UI-12. Unslop is not a list of banned
styles. It has three parts.

**Hard Gates**: reject or fix before delivery; no written exception. The list is generated below
from the rules.

**Purpose Gates**: these patterns are allowed when they have a purpose. For each one in the
result, ask three questions: **purpose** (what does it do?), **contribution** (what does it add to
understanding, interaction, or character?), and **necessity** (would something simpler do the
same?). "It looks more interesting" answers none of them; remove what fails. On an expressive
surface, character is a contribution and "simpler" is not "nothing": after removing, check the page
still has its concept (RX-UI-27).

**Quality Locks**: consistency that must hold across the product (listed below).

**Visual tells.** These are signals that a reason is missing, not banned styles. When you see one,
run the purpose gate; keep it when the answer is real, as in the last column.

| Tell | Why it hurts | Fix | Fine when |
| --- | --- | --- | --- |
| A blue-to-purple gradient wash behind everything | carries no meaning and appears on every AI page | color from the brand and its roles (RX-UI-10), or a plain surface | the gradient is the brand or the direction's chosen material, or it encodes a value |
| A fake app, terminal, or agent window as the hero | the category default, often with invented output | a signature from the product's own idea; product UI only when real or labeled (RX-UI-12, RX-UI-07) | it is the real product with labeled sample data |
| Generic illustration: people with laptops, abstract blobs | unrelated to the product, so it steals attention and says nothing | a contextual illustration made from the brief, or no visual (RX-UI-07) | it explains a concept or an empty state words cannot |
| Floating devices and dashboard mockups | fake screens imply features and data | real screens with labeled sample data (RX-UI-07, RX-AS-01) | the screens are real and labeled |
| The template section order (hero, three cards, three-column pricing, four-column footer) | the page follows a template instead of what this content needs | order and form sections by what the reader needs next (RX-UI-05) | the content really has that shape |
| Identical feature cards in a row | equal boxes flatten priorities that are not equal | give the main point more weight; a list or one strong block (RX-UI-01) | the items are equal and compared side by side |
| A bento grid | a fashionable frame that hides which item matters | a layout from the content and its priority (RX-UI-05) | the items are independent and similar in weight |
| A typeface picked because it is in fashion | the same few faces on every generated page | a face chosen for the product's voice and legibility (RX-UI-10) | the brand already uses it |
| Monospace to look technical | mood instead of meaning; harder to read in prose | monospace only for code, IDs, and aligned numbers | it shows code, commands, or tabular figures |
| A sparkle or robot icon on every AI feature | says "AI" instead of what the feature does | an icon for the action, or none | the product's own AI mark, used once |
| A small badge above the headline that repeats it | a label that adds no information | cut it, or say something the headline does not | it carries real status: beta, new version, date |
| Endless floating, looping, or scroll-triggered motion | decorative motion with no reason, competing with the task | a single L4 moment with a message, or none (RX-UI-11) | it shows state, continuity, or the product's idea once |
| Glass, glow, and blur on every layer | decoration without a job that also lowers contrast | one surface treatment with a purpose (RX-AS-05, RX-A11Y-01) | one overlay needs to show what is behind it |
| Stock teamwork or handshake photos | borrowed people implying endorsement | real people with consent, or no people (RX-AS-02, RX-UI-13) | never as evidence of customers |
| Cards inside cards, surfaces on surfaces | every nesting level costs a border, a radius, and padding, and the grouping stops meaning anything | one container per real group; separate inside it with spacing or a divider (RX-UI-01) | the inner surface is a distinct object the user acts on, such as a selectable option |
| Every group boxed in the same white bordered card | the stack of equal boxes flattens priority and reads as a template | one container for the decision the user makes; other groups flat, with a heading and a divider (RX-UI-01) | each box is a selectable option the user compares |
| One "safe" accent on white with neutral grey everything | the default palette of generated UI; nothing in it is the brand's | colour temperature and surface tone chosen from the product's character (RX-UI-10) | the brand already defines it |
| A placeholder map: grey, or flat blocks in any colour without streets or names | reads as unfinished, and the map is the product's core visual | a styled map with streets, labels, and the route rendered in the brand palette | wireframe stage, labeled as such |
| A stub device status bar (the time and one icon) | the mockup reads as unfinished at first glance | the platform's full status bar (time, signal, Wi-Fi, battery), or no device chrome at all | the frame is a wireframe, labeled as such |
| Every content object drawn as the same icon in a different colour (book covers, place photos, products) | the screen reads as a template, and detail screens lose their main visual | a sample image slot shaped like the real asset (cover ratio, photo crop), labeled sample data (RX-UI-07) | the product really has no imagery for that object |
| Question headings by default ("Where to?", "What are you sending?") on every step | a generated voice once it repeats; the step's label says less than a plain noun would | a plain label for the field or step; a question only where it is clearest | it is the market's convention, with an observed screen (RX-PR-04) |
| One record split into a grid of cards | details that are read together (an order, a profile, a transaction) are scattered into equal boxes | one block with labeled rows or a table (RX-UI-05) | each card is a separate item the user compares or acts on |
| A dashboard of KPI tiles and charts that answer no question | decoration in place of the decision the screen supports | lead with what needs attention and the next action; dense tables where people scan (RX-UI-01, RX-UX-01) | each tile drives a decision and links to its detail |
| Display-size headings on task UI | a hero-sized title pushes the data and the action below the fold | a heading sized for its rank in the page (RX-UI-01, RX-UI-03) | it is the single message of a marketing or brand page |
| The concept in one card: the idea sits in the hero while every other section is the template | the page reads as a template with a sticker; the concept never shapes the reading | give each section a form from the concept's inventory, and repeat its devices (RX-UI-27) | task UI with one brand moment |
| A section of placeholders: "to confirm" chips, dashed [QR code] or [logo] boxes | reads as an unfinished wireframe, the opposite of trust | copy that does not need the missing fact, unknowns in the handoff notes, one quiet treatment in the page's voice (RX-AS-03) | the frame is a wireframe, labeled as such |
| An empty page as restraint: wide plain bands, small grey text, no visual | the most common generated page; nothing in it is the product's | every element with a job, not few elements: the concept's devices, or the product's real screen with labeled sample data (RX-UI-27, RX-UI-07) | task UI, or a quiet brand carried by one strong type move |
| A paper page by default: cream or white surface, ink, one muted accent, text and small cards, no made image | declining the category look by retreating to neutral; four RYUX trials of one brief ended here | a weight carrier at full strength and a colour field from the product's character (RX-UI-29) | the product's brand is paper and ink, and the page still has its carrier |
| A text button dressed as a store badge, or a confirmed partner shown only in text | reads as unfinished or fake; the real mark is recognised before any label | the official badge or mark from its source, at its guideline size (RX-UI-28) | the fact is not confirmed: then no mark at all |
| A device frame with a half-empty screen | the product looks thin and unbuilt, the opposite of what the frame is for | one complete screen at real density: platform status bar, real navigation, a full set of labeled sample data (RX-UI-07) | a wireframe, labeled as such |
| Every direction with no imagery | type and flat colour alone read as a generated page on an expressive surface, and a content product with no content art reads as a wireframe | name an imagery strategy per direction: the product rendered or photographed, an illustration style, or the product's screens (RX-UI-26); in a content product, the direction tile also says how the content art looks (RX-UI-21) | the brand is carried by type on purpose, and the type move is strong |
| Every content item the same neutral stand-in: one grey card, one ring motif, for every event, book, or dish | the list reads as a wireframe and nothing tells the items apart at a glance | its own art per item, generated from one style block, the chrome keeping its palette (RX-UI-21, RX-UI-04) | no image tool: one typographic poster per item, reported as stand-in |
| A landing-page layout for a product screen | hero, feature rows, and a closing CTA on an app screen, a settings page, or a tool | the structure the task needs: list, detail, form, or workspace (RX-UI-05) | the surface really is marketing |

## Hard Gates

| Hard Gate | Rules |
| --- | --- |
| Fake data or fake metrics | RX-AS-01 |
| Fake testimonials or people | RX-AS-02 |
| Invented business rules or product requirements | RX-PR-02, RX-FE-02 |
| Placeholder copy shipped as final | RX-AS-03 |
| Fake urgency or scarcity | RX-AS-04 |
| Missing critical states | RX-EC-01 |
| Broken responsive behavior | RX-RD-01 |
| Accessibility failures | RX-A11Y-01, RX-A11Y-02, RX-A11Y-03, RX-A11Y-04 |
| Competing primary actions | RX-PR-03 |
| Unexplained interaction behavior | RX-IX-01 |
| Duplicate components | RX-DS-01 |
| Build or typecheck fails | RX-FE-16 |
| Primary task cannot be completed | RX-QA-08 |

## Purpose Gates

| Pattern | Acceptable when |
| --- | --- |
| Cards | they group related content or separate items the user compares or acts on individually |
| Gradients | they carry the brand, show emphasis, or encode a value (a scale or progress) |
| Illustrations | they explain a concept, an empty state, or a step that words alone do not |
| Decorative icons | they speed recognition of a repeated item or action, next to a text label |
| Pills | they show a filter, a selectable option, or a short status |
| Badges | they show a count or status the user acts on |
| Shadows | they show elevation that matters: an overlay, a draggable or floating element |
| Large display type | it carries the single most important message of a page |
| Animation | it communicates state, continuity, feedback, or spatial relationships |
| Unusual layouts | the content or task genuinely differs from standard patterns |
| Generous whitespace | it separates groups or slows a high-stakes decision, not when it hides thin content |
| Borders | they separate regions that spacing alone cannot |
| Typeface choice | it is chosen for the product's character and legibility, not because it is the model's usual pick |
| Background patterns (grid, dots, noise) | they carry the identity or support the content, such as a canvas for a design tool |
| Arrows on buttons | the action moves the user somewhere (next step, another page), not on every button |
| Glass and blur | one surface needs to show what is behind it (an overlay over content), and text on it keeps its contrast |
| Glow | it marks the one element that needs attention, not every card, button, and icon |
| Rounded containers | the rounding follows the system radius and the container groups something |

## Quality Locks

| Quality Lock | Rules |
| --- | --- |
| Spacing | RX-UI-03, RX-DS-03 |
| Typography | RX-UI-03, RX-DS-03 |
| Color roles | RX-UI-04 |
| Terminology | RX-CD-05 |
| Components | RX-DS-02 |
| Component property names | RX-DS-07 |
| Interaction patterns and states | RX-DS-02 |
| Responsive behavior | RX-RD-06 |
| Visual hierarchy | RX-UI-01 |
| Radius | RX-UI-03, RX-DS-03 |
| Icons | RX-UI-15, RX-UI-20 |
| Motion | RX-UI-11 |

## Evidence from RYUX Knowledge

Real screens show what real products do instead of invented numbers and urgency: `search_screens`; heuristic findings via `heuristic_eval`. Without the ryux MCP, say the evidence comes from the design and standards alone.

> Hard Gates always apply, whichever skills are loaded: no invented numbers, people, urgency, business
> rules, or terms; no placeholder shipped as final; no missing critical states. Labeled sample data is
> not an invented number; an unconfirmed capability is never presented as confirmed. See `SKILL.md`.

## Rules

### RX-AS-01 [Required] [Hard Gate] Only real numbers

- Do: Show counts, ratings, growth, and statistics only with a real source; otherwise leave them out or mark [REAL DATA].
  - Where trust decides the choice (a clinician, a stranger at the door, money), leaving the rating out is not enough: show what a person can check and what was checked: a licence or registration marked verified with who verified it ("STR terverifikasi KKI"), not a bare number, years of practice, the clinic or body behind them, as sample data labelled Sample when the brief gives none.
- Do not: Invent "48.000+ users", "4,8★", or "+12%".
- Why: Invented numbers are false claims, however polished the page. (ryux run 2026-10-02: pen.dev landing without ryux; owner blind rating 2026-11-23 (FigCraft home-physio booking bench): the RYUX screens left out the invented rating and showed no trust signal in its place)
- Check: list every number on the screen with its source (brief, docs, data, or a sample label); fails on any number without one
- Machine check: `ryux scan` flags a number that needs a source: a count of users or customers (10.000+ pengguna, 48.000+ active users; 100 or more, or with rb, k, juta, or +), a rating that says so or sits by its reviews (Rating 4,9, 4,8/5, 4,8 ★ dari 1.200 ulasan), a growth claim (+38%, naik 30%, 2x faster, 98% pelanggan puas), or a counter a script counts up to (data-target='85000' data-suffix='+'); not a driver's or shopper's own star, an order count, a number in a filter chip or button, or a simulation's speed; once per file, not in a test file or a file that labels its data as sample where the visitor sees it (warn)

### RX-AS-02 [Required] [Hard Gate] No invented people

- Do: Use testimonials, names, and faces only when they are real and consented.
- Do not: Make up testimonials, reviewers, or customer photos.
- Why: Fake people are fake endorsements. (ryux unslop principle)
- Check: list every person, quote, review, and customer logo on the screen with its source or its sample label; fails on any shown as real without a source
- Machine check: `ryux scan` flags people who need a source: a testimonial section (Testimoni, Apa kata mereka, What our customers say, a testimonial class), a row of customers (Dipercaya oleh, Trusted by), or a face from a generator (pravatar, randomuser, dicebear); once per file for each, not when every quote or logo is left as a stand-in ([Kutipan asli], CUSTOMER LOGO), in a test file, or in a file that labels its data as sample where the visitor sees it (warn)

### RX-AS-03 [Required] [Hard Gate] Sample data is realistic and labeled; placeholders only for what is missing

- Do: Fill mockups with realistic sample content consistent with the brief (names, merchants, amounts in the brief's currency, dates). Names of people, merchants, and orders are made up, and listed as sample data in the output. A real brand the design needs (a bank, an e-wallet, a card network, a payment or store mark): ask once, with the fact questions, whether to show the real brands with their official logos or made-up names; when you cannot ask, use the real brand with its official logo (RX-UI-28), with an open-rule label when which brands is not decided ("Bank list: sample, not decided"). Never a made-up brand with a drawn logo, or a real brand set as plain text where its logo belongs. A stand-in asset (a sample QR code, a map, a photo, the product's own logo before it exists) carries a Placeholder annotation in the design tool, not a note inside the UI (capabilities/design-deliver.md). On any design-tool canvas, sample values carry a "Sample data" annotation, never a chip in the UI. On a marketing surface (a landing page, a store listing, an ad), nothing on the design says sample, example, or placeholder: sample values in a device mockup carry a "Sample data" annotation, a partner's or regulator's mark still missing is its name set as plain text in the page's type (not drawn like a logo), annotated with the file it needs, and both are listed in the handoff; an empty logo slot reads as a bug. In a code prototype of product UI, which has no annotation layer, a sample value the user would act on (a virtual account or bank account number, a token, a phone number, a code to enter) carries a small visible "Sample" label where it shows; a code comment or the report alone does not reach the person testing the screen.
- Do not: Name places that contradict each other or the map: an origin is one real place at one level (a regency, or a town in it, never both as two origins: Berastagi is in Karo, owner notes H3 and H4); unsure of the geography, use the larger area. Put [REAL DATA], XXX, or lorem text on the canvas where sample data would do, or ship sample data or placeholder copy as final. A sample-data label does not turn a fee, policy, or claim into a fact (RX-PR-02). On a marketing surface, set "Sample data", "Example amount", or "OJK logo" as visible text. In a code prototype, leave a sample account or token number unlabelled on screen because a comment says it is sample. Put street names on an illustrative map: they read as a real map; show the route, the pins, and an "Illustrative map" label. On a design canvas, leave an empty dashed box where a logo goes: it reads as forgotten; place the real mark, or ask, and say what is missing in an annotation outside the screen.
- Why: Bracketed values read as unfinished and hide the layout's real behavior; unlabeled sample data ships by accident. (ryux unslop principle; ryux visual benchmark 2.5, 2026-10-09: [Brand] and XXX read as unfinished; wallet-detail benchmark, 2.19.2: 3 of 3 runs showed Visa on a sample card; owner decision 2026-11-06 after the Pasarku payment run (made-up banks and QRIS as plain text, a "sample QR" note inside the screen): use the real brand's logo or ask, and mark placeholders with annotations; owner blind review 2026-11-08 of the Raja Emas landing rerun (RYUX 2.22.5, docs/benchmarks/landing-gold): "Sample data" and "Example entry" labels and dashed "OJK logo" boxes on the page read as not ready for production (production 3 against 4 for no skill); ryux decision eval D02, 2026-11-14: a code prototype showed a sample virtual account number, labelled sample only in a code comment; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): an empty dashed logo slot inside the QRIS card read as forgotten; owner blind rating 2026-11-19 of the UX flow benchmark B2, round 4: street names on an illustrative map read as a real map)
- Check: audit_copy C-01; in a code prototype, each sample number the user would copy, pay to, or enter has a visible sample label beside it
- Machine check: `ryux scan` flags lorem ipsum filler (fail); placeholder content: John Doe, Jane Doe, [DATA], [TBD], XXXX; a stand-in asset set as text ([QR], [FOTO], [icon]); a logo slot ([LOGO]) standing alone, with no brand name in plain text beside it (warn)
- Measured: `ryux scan <url>` flags a stand-in box, once per page: a dashed or dotted box whose words name what belongs in it ("Logo Kelasku", "QR", "Foto"); a logo slot with the brand name in plain text beside it is left alone (warn)

### RX-AS-04 [Required] [Hard Gate] No fake urgency

- Do: State a deadline or a quota only when it is real, as a plain fact.
- Do not: Write "only 2 left", "offer ends tonight", or fake countdowns with nothing behind them.
- Why: Manufactured pressure erodes trust once users notice. (NNGroup credibility research; ryux run 2026-10-02: WhatsApp promo; cognitive bias research (Tversky and Kahneman 1974): scarcity and anchoring act before reflection, which is why they are never faked)
- Check: find every timer, deadline, stock count, and 'only N left'; each comes from the brief or real data; fails on any without a source
- Machine check: `ryux scan` flags urgency copy (only 2 left, hurry, offer ends tonight, hanya tersisa 2, buruan, stok terbatas); a low stock count (stok tinggal 3, sisa 2 pcs, 5 seats left); other shoppers as pressure (12 orang sedang melihat); a promotion counting down (flash sale berakhir dalam, sale ends in), unless the file labels its data as sample (warn)

### RX-AS-05 [Required] Decoration passes a purpose gate

- Do: For each potentially decorative pattern, answer three questions, and keep it only when all three have a real answer:
  - purpose: what does it do?
  - contribution: what does it add to understanding, interaction, or the product's character?
  - necessity: would something simpler do the same?
  - Three feature cards pass when the features are equal and compared; when one matters more, give it more weight instead.
  - On an expressive surface, play the visitor starts (RX-UI-39) passes the gate: it invites them to explore the product's own objects; judge it by how it responds, not by whether the page needs it.
  - An eyebrow (a small line in capitals above a heading) passes when it has a job the heading does not do: a step or chapter number, a date or status, an audience or category people look for ("UNTUK UMKM").
- Do not: Keep cards, gradients, badges, shadows, or animation that have no reason, or accept "it looks more interesting" as one. Set an eyebrow above every section heading by habit, or one that says its heading again ("CARA KERJA" over "Cara kerjanya").
- Why: Unjustified decoration is what makes AI-generated UI look the same. (ryux unslop principle; selective attention and banner blindness (Benway and Lane 1998; NNGroup eyetracking): people skip what looks like an ad or decoration, so a key message never wears that look; owner, rating RX-UI-04 sheet 16 (2026-11-27): eyebrows often read as slop, and are fine when they have a real job; ryux scan corpus (2026-11-30): eyebrows above most section headings on 19 of 85 diversity pages; owner blind check of 20 bench pages (2026-11-30): the scan told 12, 11 rated slop and 1 mixed, 0 false alarms; it missed 1 page with 2 of 4 eyebrows)
- Check: review
- Measured: `ryux scan <url>` flags visual tells, once per page: three or more glowing elements (a coloured shadow around them), three or more blurred glass layers, a pill above the main heading with no status in it, eyebrows (a small line in capitals) above three or more and two thirds of the section headings, or an eyebrow that only says its heading again; one with a job stays quiet (a number, a status, an audience) (warn)

### RX-AS-06 [Required] Complexity with a reason

- Do: Remove elements, options, states, code paths, abstractions, and dependencies that serve no stated need. Complexity that cannot be removed is carried by the product (defaults, formatting, calculation), not handed to the user.
- Do not: Add settings, sections, abstractions, or packages "for later", or features because similar products have them.
- Why: Unneeded complexity costs every user and every future change. (Nielsen heuristic 8; Tesler's law of conserved complexity (Tesler, 1980s): some complexity cannot be removed, only moved; clean-code practice; Occam's razor: of two designs that do the job, keep the one with fewer parts)
- Check: list each element, option, state, and dependency the work added and the need it serves; fails on any without one or a written reason

### RX-AS-07 [Required] Claims match the evidence

- Do: Describe what was checked and how ("keyboard and focus checked; no automated accessibility test was available"). Call a reference an observed pattern, with where it was observed ("seen in 4 screens across 3 apps").
- Do not: Claim "pixel perfect", "fully accessible", "production ready", "senior-level", or "UX optimized" without evidence, or call a pattern "best practice" because real apps use it.
- Why: False confidence hides the work that is still needed. (ryux delivery principle)
- Check: review

### RX-AS-08 [Required] Human designer notes

- Do: Have a person write the "why it works / weaknesses" judgment; an agent may summarize it.
- Do not: Let an agent author designer notes.
- Why: The human judgment is the point of the notes. (ryux data principle)
- Check: review

### RX-AS-09 [Contextual] Clean is not the same as designed

- When: the surface is expressive: a hero, landing page, onboarding, empty state, or brand moment, or the brief asks for a new look or more personality; on a new product's task UI, the brand layer only (see Do)
- Do: Run the swap test honestly: replace the name and logo with a competitor's in the same category. If the layout, the visual, and the headline would still work for them, the surface has no point of view yet; give it one (RX-UI-12). Report the answer in the Delivery Gate.
  - On task UI: keep the structure familiar and run the test on the brand layer only (palette, type, surfaces, iconography, map styling). On a new product, "only the logo would change" is a FAIL.
  - Correct is not finished: look at the screens small, in greyscale. When every block sits on the same surface at the same weight, the screen reads flat; give each screen one focal mass (the cover, the price, the code) at a clearly larger scale or darker value, and at least one change of surface (a raised sheet, a tinted band, imagery that bleeds to the edge).
- Do not: Treat a tidy, generic layout as done because it passes every other gate; generic restraint is slop too.
- Why: Removing slop is the floor, not the ceiling; interchangeable design makes the product forgettable. (ryux delivery principle; Critique Design Read: specificity; owner blind review 2026-11-18 of the Rak FigCraft A/B (secondhand books, Yogyakarta; no skill vs RYUX, one run each): the RYUX flow led on context, consistency, and production, but rated 4 against 5 on visual appeal and read flat to the owner)
- Not when: an existing product whose brand system already defines the surface; follow it
- Trade-off: takes a design decision, not only removals
- Check: swap test; review

### RX-AS-10 [Required] [Quality Lock] Count before handoff

- Do: Before handing off, count on the render or in the design file's variables, and report the counts against these limits:
  - accent hues 1 (status colors, and secondary colors the brand defines, are named and excluded)
  - grey families 1
  - corner radii only from the scale, matching the shape lock
  - display sizes per screen 1; text sizes in a screen's main content 3 at most
  - icon sets 1, in the chosen icon style
  - emoji in interface chrome 0; invented logos or app icons 0 (RX-AS-11); gradients without a brand reason 0
  - labels for the same intent 1
  - A count over its limit fails unless the brief or DESIGN.md gives the reason.
- Do not: Judge consistency by eye only, or hand off a screen with five accent hues, mixed icon sets, or two labels for one action because it looks fine.
- Why: Counts are harder to talk past than impressions; a design that passed a by-eye review still shipped five hues and the wrong tab icons. (isolation effect (von Restorff 1933): several accents cancel each other out; pattern also in appllama-app-design-skill (MIT), unslop counts; written for RYUX; owner review 2026-10-17: withryux.pen passed RYUX with 5+ hues and wrong tab icons)
- Check: count on the render or the design file's variables; report in the Delivery Gate
- Measured: `ryux scan <url>` flags the counts before handoff, once per page: emoji in a control, a tab, a menu, or navigation; gradients with colour that is not among the page's colour tokens (CSS custom properties), leaving out gradients that draw a thing (an illustration, a device mock, a small shape with no text) (warn)

### RX-AS-11 [Required] [Hard Gate] The product's own mark

- When: the design has a logo, wordmark, app icon, or favicon
- Do: Use the brand's own file wherever the product's mark appears.
  - Look in the repo (public/, assets/, the app icon and favicon), DESIGN.md, the design file's components, and what the user attached, and name the file you used.
  - With no file, set the product name in plain text in the brand's type, or leave a visible [LOGO] placeholder, and list the mark as missing in the handoff.
  - Another company's mark follows the same rule: an App Store or Google Play link uses the store's own badge image, one language for both stores, or a plain text link; never a badge drawn with an icon of its own, nor the store's name set as a filled or bordered button. Take the badge from the files Apple and Google publish (developer.apple.com/assets/elements/badges/, play.google.com/intl/<lang>/badges/), or serve a copy with the page; the hotlinked badge generator at tools.applemarketingtools.com did not load in 6 of 6 uses (H10, H11), and the page showed a broken image or its text fallback.
- Do not: Stand in for the mark with initials in a circle, an emoji, a generic shape, an invented SVG, a letter cut into a tile, or the name typeset to look like a logo; generate a favicon or app icon the user did not ask for; or redraw the brand's mark instead of using its file. Designing a mark is its own task, done only when the user asks for it (RX-UI-23).
- Why: An invented mark looks finished and is the first thing a team has to throw away; it also passes for a decision nobody made. (pattern also in superdesign-skill (MIT), logo invariant; RX-UI-13 asset provenance; ryux owner review 2026-10-18 (the logo and favicon are the owner's to make); written for RYUX)
- Check: list every mark slot and the file it uses, or the placeholder; fails on a slot filled by an invented mark; `ryux scan <url>` warns on a store badge drawn with an icon of its own (owner H3 notes, 2026-11-25: a phone icon and a triangle as store badges)
- Measured: `ryux scan <url>` flags a letter in a tile as the logo, once per page: one or two letters in a filled or bordered box of 16 to 72 px inside an element whose class names a logo or brand; or an App Store or Google Play badge drawn by hand (an icon of its own, or the badge's two lines stacked in text, "Unduh di" over "App Store", or the store's name in a filled or bordered button) instead of the store's badge image, or a store badge image that did not load; one line of text with no box is a plain link and is left alone (warn)
