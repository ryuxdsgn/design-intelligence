# Unslop

Stops generic AI output before it ships: no invented numbers or people, decoration with a purpose, and honest claims.

> Brief of `knowledge/unslop.md` for the Quick and Standard paths: Required rules with their Do and Do not in full; every other rule as one line. For the reason, the exceptions, or the full text of a rule, open `knowledge/unslop.md` and search its ID.

### RX-AS-01 [Required] [Hard Gate] Only real numbers
- Do: Show counts, ratings, growth, and statistics only with a real source; otherwise leave them out or mark [REAL DATA].
  - Where trust decides the choice (a clinician, a stranger at the door, money), leaving the rating out is not enough: show what a person can check and what was checked: a licence or registration marked verified with who verified it ("STR terverifikasi KKI"), not a bare number, years of practice, the clinic or body behind them, as sample data labelled Sample when the brief gives none.
- Do not: Invent "48.000+ users", "4,8★", or "+12%".

### RX-AS-02 [Required] [Hard Gate] No invented people
- Do: Use testimonials, names, and faces only when they are real and consented.
- Do not: Make up testimonials, reviewers, or customer photos.

### RX-AS-03 [Required] [Hard Gate] Sample data is realistic and labeled; placeholders only for what is missing
- Do: Fill mockups with realistic sample content consistent with the brief (names, merchants, amounts in the brief's currency, dates). Names of people, merchants, and orders are made up, and listed as sample data in the output. A real brand the design needs (a bank, an e-wallet, a card network, a payment or store mark): ask once, with the fact questions, whether to show the real brands with their official logos or made-up names; when you cannot ask, use the real brand with its official logo (RX-UI-28), with an open-rule label when which brands is not decided ("Bank list: sample, not decided"). Never a made-up brand with a drawn logo, or a real brand set as plain text where its logo belongs. A stand-in asset (a sample QR code, a map, a photo, the product's own logo before it exists) carries a Placeholder annotation in the design tool, not a note inside the UI (capabilities/design-deliver.md). On any design-tool canvas, sample values carry a "Sample data" annotation, never a chip in the UI. On a marketing surface (a landing page, a store listing, an ad), nothing on the design says sample, example, or placeholder: sample values in a device mockup carry a "Sample data" annotation, a partner's or regulator's mark still missing is its name set as plain text in the page's type (not drawn like a logo), annotated with the file it needs, and both are listed in the handoff; an empty logo slot reads as a bug. In a code prototype of product UI, which has no annotation layer, a sample value the user would act on (a virtual account or bank account number, a token, a phone number, a code to enter) carries a small visible "Sample" label where it shows; a code comment or the report alone does not reach the person testing the screen.
- Do not: Name places that contradict each other or the map: an origin is one real place at one level (a regency, or a town in it, never both as two origins: Berastagi is in Karo, owner notes H3 and H4); unsure of the geography, use the larger area. Put [REAL DATA], XXX, or lorem text on the canvas where sample data would do, or ship sample data or placeholder copy as final. A sample-data label does not turn a fee, policy, or claim into a fact (RX-PR-02). On a marketing surface, set "Sample data", "Example amount", or "OJK logo" as visible text. In a code prototype, leave a sample account or token number unlabelled on screen because a comment says it is sample. Put street names on an illustrative map: they read as a real map; show the route, the pins, and an "Illustrative map" label. On a design canvas, leave an empty dashed box where a logo goes: it reads as forgotten; place the real mark, or ask, and say what is missing in an annotation outside the screen.

### RX-AS-04 [Required] [Hard Gate] No fake urgency
- Do: State a deadline or a quota only when it is real, as a plain fact.
- Do not: Write "only 2 left", "offer ends tonight", or fake countdowns with nothing behind them.

### RX-AS-05 [Required] Decoration passes a purpose gate
- Do: For each potentially decorative pattern, answer three questions, and keep it only when all three have a real answer:
  - purpose: what does it do?
  - contribution: what does it add to understanding, interaction, or the product's character?
  - necessity: would something simpler do the same?
  - Three feature cards pass when the features are equal and compared; when one matters more, give it more weight instead.
  - On an expressive surface, play the visitor starts (RX-UI-39) passes the gate: it invites them to explore the product's own objects; judge it by how it responds, not by whether the page needs it.
  - An eyebrow (a small line in capitals above a heading) passes when it has a job the heading does not do: a step or chapter number, a date or status, an audience or category people look for ("UNTUK UMKM").
- Do not: Keep cards, gradients, badges, shadows, or animation that have no reason, or accept "it looks more interesting" as one. Set an eyebrow above every section heading by habit, or one that says its heading again ("CARA KERJA" over "Cara kerjanya").

### RX-AS-06 [Required] Complexity with a reason
- Do: Remove elements, options, states, code paths, abstractions, and dependencies that serve no stated need. Complexity that cannot be removed is carried by the product (defaults, formatting, calculation), not handed to the user.
- Do not: Add settings, sections, abstractions, or packages "for later", or features because similar products have them.

### RX-AS-07 [Required] Claims match the evidence
- Do: Describe what was checked and how ("keyboard and focus checked; no automated accessibility test was available"). Call a reference an observed pattern, with where it was observed ("seen in 4 screens across 3 apps").
- Do not: Claim "pixel perfect", "fully accessible", "production ready", "senior-level", or "UX optimized" without evidence, or call a pattern "best practice" because real apps use it.

### RX-AS-08 [Required] Human designer notes
- Do: Have a person write the "why it works / weaknesses" judgment; an agent may summarize it.
- Do not: Let an agent author designer notes.

### RX-AS-09 [Contextual] Clean is not the same as designed: Run the swap test honestly: replace the name and logo with a competitor's in the same category.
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

### RX-AS-11 [Required] [Hard Gate] The product's own mark
- Do: Use the brand's own file wherever the product's mark appears.
  - Look in the repo (public/, assets/, the app icon and favicon), DESIGN.md, the design file's components, and what the user attached, and name the file you used.
  - With no file, set the product name in plain text in the brand's type, or leave a visible [LOGO] placeholder, and list the mark as missing in the handoff.
  - Another company's mark follows the same rule: an App Store or Google Play link uses the store's own badge image, one language for both stores, or a plain text link; never a badge drawn with an icon of its own, nor the store's name set as a filled or bordered button. Take the badge from the files Apple and Google publish (developer.apple.com/assets/elements/badges/, play.google.com/intl/<lang>/badges/), or serve a copy with the page; the hotlinked badge generator at tools.applemarketingtools.com did not load in 6 of 6 uses (H10, H11), and the page showed a broken image or its text fallback.
- Do not: Stand in for the mark with initials in a circle, an emoji, a generic shape, an invented SVG, a letter cut into a tile, or the name typeset to look like a logo; generate a favicon or app icon the user did not ask for; or redraw the brand's mark instead of using its file. Designing a mark is its own task, done only when the user asks for it (RX-UI-23).

