# RYUX: design rules and modules

> **© 2026 ryux (Redho Yurizal). License: MIT.** Original ryux.design ruleset.
> Written from scratch based on public standards and methods: **Nielsen's 10 usability heuristics
> (Nielsen, 1994)** and **Nielsen Norman Group UX research** (nngroup.com), **WCAG 2.2**,
> **Apple Human Interface Guidelines**, **Material Design**, and findings from ryux's own agent runs.
> A few rules share an idea with another MIT-licensed ruleset; each says so in its source line, and its
> text is written for RYUX. References to standards are factual; all explanations, examples, and
> numbering are written by us.
> **Not a derivative of any third-party licensed text** and not affiliated with NN/g or anyone else.
>
> **Version:** RYUX 2.27.0

RYUX is design intelligence for AI agents and designers, packaged as one skill, `ryux`. It has five
entry points: Analyze, Design, Build, Critique, and QA. The router (`SKILL.md`) picks the
knowledge modules each task needs. Unslop prevents bad, generic output; RYUX also guides good
design decisions. Three things make it distinctly RYUX: **evidence-based** decisions that say what
was observed, inferred, or unknown; a **global core** that adapts to the product's own market; and
**human judgment** for designer notes in the reference library (whose first screens come from
Indonesian products).

## Principle and workflow

Novelty is not a goal; a recognisable brand layer is: familiar structure, distinct surface. Optimize
for clarity, usability, consistency, product fit, accessibility, and intentional design decisions.

One workflow, six stages: Understand → Frame (task, priority, success criteria before any
alternative) → Explore (two or three alternatives that differ in hypothesis and structure) →
Evaluate and select (against the Frame criteria; the user picks) → Build and critique (render,
inspect, fix; Reconsider when a finding contradicts the choice) → Verify and deliver (Hard Gates and
the Delivery Gate). Each entry point runs the stages it needs.

## The skill and its modules

One skill, `ryux`, holds everything. `SKILL.md` is the router: the entry points, how RYUX works, the
levels, the Hard Gates, the task table, and the Delivery Gate. Each knowledge module is a short
framework (questions, decision trees, templates) followed by its rules.

<!-- groups:start -->
| File | What it holds | Rules |
| --- | --- | --- |
| `SKILL.md` | the router: entry points, how RYUX works, levels, Hard Gates, task table, Delivery Gate | |
| `capabilities/analyze.md` | Analyze: inventory of an existing interface | |
| `capabilities/analyze-research.md` | Analyze: raw research to themes, findings, and design implications | |
| `capabilities/analyze-discovery.md` | Analyze: map a problem and pick the frameworks it needs, before any solution | |
| `capabilities/design.md` | Design: create or improve UI and UX without code | |
| `capabilities/design-direction.md` | Design, stage 1: choose a direction, read only when none is set | |
| `capabilities/design-deliver.md` | Design, stage 6: verify and deliver, read when the screens are built | |
| `capabilities/design-md.md` | Design: write or update DESIGN.md | |
| `capabilities/build.md` | Build: implement in the repo's own stack | |
| `capabilities/critique.md` | Critique: Design Read and evidence-backed findings | |
| `capabilities/gate.md` | The Delivery Gate block and how each area is judged, read when the work is done | |
| `knowledge/product.md` | Product thinking: user, task, goal, primary action, constraints, assumptions, and decisions backed by evidence | RX-PR |
| `knowledge/ux.md` | UX architecture: information architecture, navigation, flows, grouping, disclosure, search and filters | RX-UX |
| `knowledge/interaction.md` | Interaction design: before, during, result, recovery; feedback, confirmation, navigation, gestures, states, keyboard, local payments | RX-IX |
| `knowledge/forms.md` | Forms: labels, layout, validation, input preservation, autofill, submission, unsaved work, OTP, address, e-KYC | RX-FM |
| `knowledge/edge-cases.md` | Edge cases: data, form, network, permission, and system states beyond the happy path | RX-EC |
| `knowledge/content.md` | Content design: specific copy, action labels, error messages, terminology, and locale (money, dates, natural Indonesian when the copy is Indonesian) | RX-CD |
| `knowledge/ui.md` | UI design: the visual system of a product: hierarchy, type, layout, density, color, containers, icons, visual language, and detail craft | RX-UI |
| `knowledge/imagery.md` | Imagery and motion: art direction, composition, expressive surfaces, motion, asset sourcing and provenance, and delight | RX-UI |
| `knowledge/illustration.md` | Illustration: each asset's concept and meaning, the written style, one family, the production method, and the render-and-read check | RX-UI |
| `knowledge/design-system.md` | Design system: search before create, tokens, component states, consistency locks | RX-DS |
| `knowledge/accessibility.md` | Accessibility: semantics, keyboard, focus, contrast, targets, names, errors, reduced motion | RX-A11Y |
| `knowledge/responsive.md` | Responsive design: prioritize, simplify, reorganize; tables, overlays, overflow, safe areas | RX-RD |
| `knowledge/frontend.md` | Frontend implementation: the repo's own stack, semantic elements, one home for each piece of logic, tests, no invented logic | RX-FE |
| `capabilities/qa.md` | Visual QA: did the build match the intended design: compare, list deviations, fix, render again | RX-QA |
| `knowledge/unslop.md` | Unslop: hard gates, purpose gates, quality locks, honest claims | RX-AS |
<!-- groups:end -->

Analyze inventories an existing interface, labeling each item Measured, Observed, or Inferred.
Critique is the review playbook: a Design Read across nine dimensions (clarity,
hierarchy, coherence, density, confidence, efficiency, specificity, recoverability, accessibility),
then findings with evidence, impact, recommendation, and confidence, structured through the
`heuristic_eval` MCP tool.

### Load only what the task needs

<!-- activation:start -->
| Task | Read |
| --- | --- |
| UI implementation | `knowledge/product.md`, `knowledge/ux.md`, `knowledge/ui.md`, `knowledge/design-system.md`, `knowledge/frontend.md`, `capabilities/qa.md`, `knowledge/accessibility.md`, `knowledge/unslop.md` |
| Form implementation | `knowledge/product.md`, `knowledge/ux.md`, `knowledge/forms.md`, `knowledge/interaction.md`, `knowledge/accessibility.md`, `knowledge/edge-cases.md`, `knowledge/content.md`, `knowledge/ui.md`, `knowledge/unslop.md` |
| Mobile UI, or a layout that breaks on a phone | `knowledge/ux.md`, `knowledge/ui.md`, `knowledge/content.md`, `knowledge/responsive.md`, `knowledge/accessibility.md`, `knowledge/unslop.md` |
| Checkout or payment | `knowledge/product.md`, `knowledge/interaction.md`, `knowledge/forms.md`, `knowledge/content.md`, `knowledge/edge-cases.md`, `knowledge/ui.md`, `knowledge/accessibility.md`, `knowledge/unslop.md` |
| Data-heavy view (list, table, dashboard) | `knowledge/ux.md`, `knowledge/edge-cases.md`, `knowledge/responsive.md`, `knowledge/design-system.md`, `knowledge/frontend.md`, `knowledge/ui.md`, `knowledge/accessibility.md`, `knowledge/unslop.md` |
| Frontend logic or utilities (formatting, state, data shown to users) | `knowledge/frontend.md`, `knowledge/content.md`, `knowledge/edge-cases.md` |
| AI feature (generated answers, summaries, drafts) | `knowledge/product.md`, `knowledge/ux.md`, `knowledge/content.md`, `knowledge/edge-cases.md`, `knowledge/unslop.md` |
| Copy only (UI text, chat, announcements) | `knowledge/content.md`, `knowledge/unslop.md` |
| Visual refinement | `knowledge/ui.md`, `knowledge/design-system.md`, `capabilities/qa.md`, `knowledge/accessibility.md`, `knowledge/unslop.md` |
| Design system or component library (variables, tokens, components) | `knowledge/design-system.md`, `knowledge/ui.md`, `knowledge/accessibility.md`, `knowledge/content.md`, `knowledge/unslop.md`, `capabilities/design-deliver.md` |
| User flow, journey map, or another UX map | `knowledge/product.md`, `knowledge/ux.md`, `knowledge/edge-cases.md`, `knowledge/content.md` |
| Review or critique | `capabilities/critique.md` (Design Read + heuristic_eval) |
<!-- activation:end -->

## Levels and gates

- **[Required]**: applies within its stated scope; an exception needs a written reason.
- **[Preferred]**: the default; break it only with a short written reason.
- **[Contextual]**: applies only when its "When" situation is present, for example a QRIS payment,
  a WhatsApp message, roles and permissions, or an e-KYC step.
- **[Hard Gate]**: a Required rule with no exceptions; fix it before declaring the work complete.
- **[Quality Lock]**: consistency that must hold across the product.

Rules are written as scoped defaults rather than absolutes. Each has a **Do**, a **Do not**, and a
**Why** with its basis. Rules in the UX, interaction, forms, UI, and responsive skills also say
**Not when** (so they are not applied mechanically) and the **Trade-off** they cost. Rationale cites real standards and thresholds only; rules that came from
ryux's own agent runs say so ("ryux run 2026-10-02").

### Hard Gates

<!-- hardgates:start -->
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
<!-- hardgates:end -->

### Purpose Gates

Unslop does not ban styles. These patterns are allowed when they have a purpose; for each one in
a result, ask **"Why does this exist?"** and remove it when there is no meaningful reason.

<!-- purpose:start -->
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
<!-- purpose:end -->

### Quality Locks

<!-- locks:start -->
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
<!-- locks:end -->

## Delivery Gate

UI, UX, copy, and frontend work ends with this report:

<!-- gate:start -->
```
PATH           quick | standard | deep · the sign in the request
PRODUCT        PASS | FAIL | NOT VERIFIED | N/A  · one-line reason · evidence Strong | Thin | None · rationale <n> lines, annotations <n> | none · modules read <list>, required not read <list> | none
UX             PASS | FAIL | NOT VERIFIED | N/A  · one-line reason · job map: steps <n>, groups <n>, off-step <n> (RX-UX-01) | n/a · pricing: plans <n>, with their own action <n>, free start in the row yes | no | none | no pricing
CONTENT        PASS | FAIL | NOT VERIFIED | N/A  · one-line reason · open rules on screen <tagged>/<shown> | none
UI             PASS | FAIL | NOT VERIFIED | N/A  · one-line reason · point of view: <concept> | task UI, signature: <signature> · directions shown <n> | skipped: <reason> (RX-UI-26), draw seed <seed>, surface kept | replaced: <reason> | none: <reason> · concept sections <n>/<total>, devices <n>, focal subjects <n>/<sections>, carrier <kind>, made assets <n>/<planned>, content art <n>/<items> generated | stand-in | none (anything not generated is stand-in: drawn, vector, typographic; stand-in fails UI when an image tool was available or never searched for), product proof photo | render | drawn (fails UI when the product makes images) | none · illustration style: <where written> | none
DESIGN SYSTEM  PASS | FAIL | NOT VERIFIED | N/A  · one-line reason · icon strokes <n>, icon colours <n> (<unbound> unbound), uneven sets <n>, missing variants <n> (<n> not written off), sets without a smallest-width example <n> · library instances <n>, new local <n> (marked <n>), redrawn <n> | not drawn
ACCESSIBILITY  PASS | FAIL | NOT VERIFIED | N/A  · one-line reason
RESPONSIVE     PASS | FAIL | NOT VERIFIED | N/A  · one-line reason
EDGE CASES     PASS | FAIL | NOT VERIFIED | N/A  · one-line reason · each condition the brief names, with the frame that shows it | none named · then the view × state matrix (RX-EC-01)
CODE QUALITY   PASS | FAIL | NOT VERIFIED | N/A  · one-line reason
VISUAL QA      PASS | FAIL | NOT VERIFIED | N/A  · one-line reason
UNSLOP         PASS | FAIL | NOT VERIFIED | N/A  · one-line reason
FINAL          PASS | FAIL | NOT VERIFIED
```
<!-- gate:end -->

- Each area is PASS, FAIL, or N/A (with a reason when the area does not apply).
- An area FAILS when a [Required] rule in its skills fails without a written exception.
- A Hard Gate failure cannot be excepted.
- VISUAL QA cannot PASS without a render when a render tool is available.
- FINAL is PASS only when no area is FAIL.

Claims in the report describe what was checked and how. "Pixel perfect", "fully accessible",
"production ready", "senior-level", and "UX optimized" are not used without evidence.

## Rule provenance

Every rule ends its Why line with the source it comes from: a public standard or research, an
industry practice, something observed in a RYUX agent run, or a RYUX principle or review. A rule can
cite more than one. **Provenance describes where a rule comes from, not how authoritative or effective
it is.** A standard gives authority; a RYUX run gives an observation; they are not equivalent evidence.
The point is that every rule can be traced, not that the counts score them. Read each rule's Why
line below for its exact source.

<!-- provenance:start -->
| Source cited | Rules citing it | Rules citing only this |
| --- | --- | --- |
| Public standard or research | 110 | 66 |
| Industry practice | 28 | 6 |
| Observed in a RYUX run | 18 | 7 |
| Pattern also in another MIT ruleset (text written for RYUX) | 4 | 2 |
| RYUX principle, taxonomy, or review | 79 | 23 |

All 168 rules cite a source; 64 cite more than one kind, so the "Rules citing it" column adds up to more than 168.
<!-- provenance:end -->

## Rules

Generated from `packages/cli/src/content.ts` by `pnpm sync:skills`. Edit the rules there, not here.

<!-- rules:start -->
168 rules across 15 modules: 70 Required, 41 Preferred, 57 Contextual; 19 Hard Gates and 14 Quality Locks.

### Product thinking (RX-PR) · `knowledge/product.md`

Gate area PRODUCT. Covers user, task, goal, primary action, constraints, assumptions, and decisions backed by evidence. Read when starting a new screen or flow, choosing between patterns, or when the scope is unclear.

#### RX-PR-01 [Required] State the context first

- Do: Before designing, write down the job map, then the business goal, the design intent (what the user must understand, feel, and do), the primary action, and the constraints. The job map: the job (who, in what situation, the outcome they hire the product for, its functional and emotional success); the steps in their order, ending with done; the content (objects, what people read and do on each, labels in their words, the form other apps taught them).
  - Each step is a group with one topic, in that order; a field sits where it is decided (delivery time with the order, not with payment); common option first, smart defaults; done drops stale instructions and offers the next step and a problem report.
  - Take what the prompt and DESIGN.md already give.
  - Ask only when a missing answer materially affects the user flow, what the product can do, or whether the content is correct, or when neither the prompt nor DESIGN.md sets the UI or motion direction: at most three questions in one message, most consequential first, none when the context is complete. Count as material any number the screen shows or depends on: a minimum or maximum amount, a credit limit, a balance cap, a deadline or expiry, a processing or verification time, a fee. One that does not fit in the three questions keeps its place on screen as a labelled sample value (RX-AS-03) and goes in the assumptions as open: never drop it from the screen, and never show it as a decided fact. A new product or a new look runs Product Discovery first (RX-PR-13).
  - Otherwise make the smallest reasonable assumption, write it down, and continue.
- Do not: Start from a generic template with no stated user or task, or ask questions the prompt or DESIGN.md already answers.
- Why: Without a task, design and review drift into taste. (`capabilities/critique.md` playbook; NNGroup task-based evaluation)
- Check: review

#### RX-PR-02 [Required] [Hard Gate] Unknowns stay assumptions

- Do: Sort what the brief does not say into three kinds:
  - Design assumptions (low-risk visual or structural choices such as a merchant category icon or grouping by date): decide them from the context.
  - Unconfirmed capabilities (an action or feature the category usually has, such as sharing a receipt): convention is not proof, so ask when it materially changes the flow or scope; otherwise you may propose it, listed as unconfirmed, never as a requirement.
  - Users: without research data, describe them as a proto-persona labelled as assumptions, with the questions to ask real users; answers from an AI-simulated user are hypotheses, never research findings.
  - Facts, claims, and policies: take them only from the brief, the repo, or the product's own docs (feature and tool names, commands, integrations, platforms, pages, fees, timings, guarantees). Copy the product already ships is a source: a deadline or limit in its text is the product's claim, not one you invented, even when the code or API does not carry it; keep it, and list it as unconfirmed, rather than delete it.
  - A rule the prototype must behave by but nobody decided (what happens when the customer does not answer, a time limit, a charge): the behavior is yours to assume, but its sentence on screen is a promise. In a design mock, write it with a plausible value and label it on that same screen ("Prototype rule, not decided yet"): a screen with the rule left out reads unfinished and hides the question from the person who has to answer it. In copy that ships, leave the promise out or label it; a label in DESIGN.md, the code, or your reply never reaches the user.
  - On a design-tool canvas (Figma, pen.dev), the label is the tool's annotation on that node or its row instead of visible text, for task UI and marketing surfaces alike, and the handoff lists it: the screen is judged as it would ship, and a chip inside the UI competes with the content. A built prototype or code keeps the visible label, beside the value, since nobody sees its annotations. A missing setup detail (the shop's phone number, an account) is never a notice to visitors: the page works without it (a share link, a channel the brief names) and the reply says what to fill in.
  - Keep a source's precision: a value read from a document or a reply carries only the detail the source gives ("January 2024" stays a month, never 2024-01-01), and a field that needs more stays empty for a person to fill.
- Do not: Invent business rules, policies, guarantees, metrics, user data, permissions, pricing, requirements, or API behavior, or name a tool, command, integration, platform, or page the product does not have. Do not present an unconfirmed capability as a confirmed one. Do not show an undecided rule as a plain sentence on screen because it is listed as an assumption elsewhere; in a design file an undecided policy is annotation only, not UI copy: exports drop annotations. Do not add precision a source does not give (a day to a month, one figure for a range).
- Why: Invented facts turn into promises and bugs that someone has to unwind; a screen trimmed to the brief's literal words reads unfinished and hides what still needs confirming. (ryux run 2026-10-02: an unconstrained agent invented a 30-day trial and user counts; ryux visual benchmark 2.6 human rater, 2026-10-13: RYUX screens lost on a missing receipt action; NNGroup proto-personas and synthetic users (AI output is hypotheses, not research); owner blind 2026-12-07, ferry: annotated policy read as fact; owner review 2026-10-27, food-delivery rounds 1 and 2, the no-answer rule for an unavailable item labelled an assumption only in DESIGN.md and the reply, read as fact on the screen; ryux run: laundry Figma benchmark 2026-11-05, the gate reported 22 tagged / 22 shown while a Rp10.000 fee repeated on six screens had no label naming it; reruns with the listing, 2026-11-06: B3 missed the payment rule (no listing word for it), and on a new brief (Pasarku payment) the delivery fee sat 44 px from a label naming the payment fee and was judged labelled, while the gate counted rule kinds (6/6); the listing now checks the label's word itself; owner blind 2026-11-09, checkout: the "not decided" chips inside the UI competed with the content and the total; owner decision: on a design-tool canvas the label is an annotation on the node, for task UI too; ryux editor, research extraction, 2026-11-13: a public report printed "Published January 2024" and 3 of 3 AI reads filled in 2024-01-01; owner blind rating 2026-11-19, B3 (Kantong top up revamp): both runs removed a shipped "transfer within 24 hours" deadline because the API did not carry it, and the owner read the lost deadline as critical)
- Not when: This rule is not a reason to drop content the brief implies or to leave a screen looking unfinished: sample content is RX-AS-03, design assumptions are yours to make.
- Check: never invent an account number, a virtual account, or a payee on a payment page (a sample payment method is fine); compare every product fact on the screen (features, prices, fees, policies, names, integrations) with the brief, DESIGN.md, docs, or repo; each is sourced, or labelled as an assumption on the same screen (on a design-tool canvas, by an annotation on the node); then sweep: list every undecided rule and number (Assumptions, open questions, DESIGN.md), search the text of every screen for each, and count them with the listing in capabilities/design.md (one rule on one screen is the unit; every amount is placed as an open rule, a fact, or sample data; a fee the brief does not set is an open rule; labelled only when a label beside it contains the rule's word, or on a design-tool canvas an annotation on it or its row does), never from memory; report open rules on screen <tagged>/<shown>; fails on one shown as fact without a source, labelled only outside the screen (a read-me board or notes frame counts as outside), or a count that the listing does not reproduce

#### RX-PR-03 [Required] [Hard Gate] One clear goal; one primary action when the task has one

- Do: Give each screen one clear, dominant goal. When the task has a clear next step (a form, checkout, a confirmation), give it one primary action and make secondary actions look secondary.
- Do not: Put two equal-weight calls to action side by side.
- Why: A single clear path shortens the decision and the task. (Hick's law (Hick 1952; Hyman 1953): more options, longer decisions; NNGroup visual hierarchy; choice overload (Iyengar and Lepper 2000): a longer list of options can lower the chance that anyone chooses at all)
- Not when: Monitoring and configuration screens (dashboards, settings) need a clear goal but not a single dominant action; do not invent one to satisfy this rule.
- Check: name the screen's goal and its primary action, then count the controls styled as primary in the main state; fails when two compete at the same weight

#### RX-PR-04 [Required] Back decisions with real screens

- Do: Cite at least one real screen_id for each meaningful design decision, or label it a judgment call with no reference.
- Do not: Claim "apps usually do X" without a screen to show it.
- Why: A cited screen makes a decision checkable instead of a matter of opinion. (ryux evidence principle)
- Check: search_screens, delivery_gate

#### RX-PR-05 [Required] The product's market first

- Do: Start from how users in the product's own market pay, sign in, write addresses, and read money and dates; check a pattern from another market before reusing it.
  - Take the market from the brief or the codebase, and ask when it is unclear. When you ask, propose no market as your default: RYUX's own examples are Indonesian, the product may not be. If you must proceed without an answer, follow the brief's language and its common currency, and list it under Assumptions.
  - When the brief does not name payment methods (or another market-standard capability), show the market's standard set as unconfirmed capabilities, labeled as proposed in Assumptions, rather than leaving them out: a market's table stakes are not "for later" (RX-AS-06). Ask when the set would change the flow.
  - A payment from an e-wallet or bank account hands off to that provider for the PIN or OTP (its app, page, or SDK sheet, with its name and mark); the merchant app never draws its own PIN pad for another company's account.
- Do not: Import one market's checkout, currency, language, or tax rules into a product built for another market.
- Why: Payment, address, and trust habits differ by market (local payment rails, address formats, messaging channels). (ryux taxonomy of local patterns; wallet-detail benchmark, 2.19.2: 3 of 3 runs proposed Indonesia and IDR as the default for a brief with no market; owner blind review 2026-11-18 of the Rak FigCraft A/B (secondhand books, Yogyakarta; no skill vs RYUX, one run each): an e-wallet PIN pad drawn inside the shop app with no provider named, which reads like phishing)
- Check: search_screens

#### RX-PR-09 [Required] Compare patterns before choosing

- Do: For a consequential decision (a new flow, payment, identity, navigation), list two or three candidate patterns with their context, strength, and weakness, then choose the one whose context matches, not the one that looks best.
- Do not: Pick the first familiar pattern, or choose by taste.
- Why: A pattern is right for a context, not in general; comparing makes the reason visible and checkable. (ryux evidence principle; NNGroup competitive usability practice)
- Not when: small, reversible decisions inside an established pattern; follow the design system instead
- Trade-off: takes longer than picking the familiar option
- Check: search_screens, compare_apps

#### RX-PR-10 [Required] Say when the evidence is not enough

- Do: Rate the evidence for a decision as Strong (two or more comparable screens in the same context), Thin (one, or a different context), or None; when it is None on a consequential choice, present the options and their trade-offs or ask, instead of picking silently.
- Do not: Invent a reference, or present a judgment call as if real products backed it.
- Why: Knowing what you do not know is part of design judgment; false certainty ships the wrong pattern. (ryux evidence principle)
- Check: review

#### RX-PR-11 [Contextual] An AI feature has a written standard for its output

- When: the product shows content generated by AI: an answer, a summary, a draft, a recommendation
- Do: Before designing it, write what good and bad output look like, per kind of response:
  - Sort the responses the feature gives (a short answer, an open explanation, a list, a draft, a refusal) and write pass criteria for each kind, concrete enough for a reviewer to check: "answers the question in the first sentence; at most two related details", not "not too verbose".
  - Design the states generated output brings: a long and a short answer, no answer or a refusal, an answer that is wrong, slow generation, and a failed request (RX-EC-01).
  - Hand the criteria to the team as the feature's test: real inputs checked against them before launch, and again after every model or prompt change.
- Do not: Design an AI feature around one ideal sample answer, judge its output by feel, or leave out the states where the output is wrong, empty, or slow.
- Why: Generated output cannot be specified exactly, so the design is only as good as its definition of good; a screen built around one perfect answer breaks on the next one. (NNGroup design critique in the AI era (criteria per response type; judge, evaluate, iterate; watch for regressions); RX-EC-01)
- Not when: AI that works behind the scenes and shows users no generated content
- Trade-off: criteria per response type take time before the first screen and need real inputs to write well
- Check: review: a criteria list per response type, and the wrong, empty, slow, and failed states in the design

#### RX-PR-12 [Contextual] A DESIGN.md answers five questions or names what is unknown

- When: writing or updating DESIGN.md from a brief, product docs, references, or an existing product
- Do: Write DESIGN.md so it answers, each from a named source:
  - who the users are and what they need
  - which job they want done, and what done looks like
  - what evidence supports each design decision, with its strength (Strong, Thin, None)
  - which interaction patterns fit the context, and why
  - how the result is evaluated: success criteria, machine checks, the riskiest assumption and its cheapest test
  - and, apart from the five, the product's design principles: three to five value statements, each "X over Y" with why it matters to these users and where it gives way, so a trade-off is decided by a stated value, not by taste. They come from the user, the brief, or research; ones you propose are marked proposed until the team confirms them.
  - Ask in rounds of at most three questions until each has an answer or a recorded Unknown; values you choose (colors, type, timing) are tokens with a one-line reason, marked proposed until the team confirms them. When updating, keep the lines the user wrote.
- Do not: Fill a DESIGN.md with personas, research, metrics, or policies nobody gave, present your chosen values as the team's, rewrite lines the user wrote without asking, or write a design principle that takes no side ("simple and powerful"), or one you made up, as the team's.
- Why: DESIGN.md is what every later task reads first: an invented user or rule there spreads into every screen, and a file that only lists colors leaves the next agent to guess the user and the job. (owner review 2026-10-27; ryux run: wallet-expressive benchmark rounds 2 and 3 (a DESIGN.md that dictated values tested spec-following; one that named only character left the values unexplained); RX-PR-02, RX-PR-10; design principles as value statements that take a side and decide trade-offs: NNGroup, Crafting Product-Specific Design Principles (Rosala 2020); owner decision 2026-11-06)
- Trade-off: takes a few rounds of questions before the first screen
- Check: review: the five questions each answered with a source or listed under Open questions; three to five design principles that each take a side, sourced or marked proposed; chosen tokens marked proposed with a reason

#### RX-PR-13 [Preferred] Before a direction, learn what makes this product specific

- When: a new product, a new look, or an expressive surface, and the prompt, DESIGN.md, and the product docs do not say who exactly it is for and why they would choose it, or what the product does and which numbers may be shown
- Do: Before any visual direction, read the PRD, the product docs, and the prompt, then ask only what they do not answer, in one message of five questions at most, in this order (business goal, then user and problem, then scope and constraints, then success metric, then what the page can say), as choices with a recommended answer and room for the user's own; say the user may skip any, and infer a skipped one:
  - business goal: why the product exists, the business problem it solves, and what changes if it works
  - user and problem: who exactly (the group and their moment), what they are trying to do, the pain, how often it happens, and what they do today when it happens
  - scope and constraints: what this work covers and what it does not, and the limits (time, platform, brand, budget, regulation)
  - success metric: the number that says it worked (downloads, bookings, repeat use); Critique and QA judge the result against it, and a design that cannot move it says so
  - why they would choose it over what they use now
  - its character in three words and what it must never feel like; recommend a personality (warm, bold, witty, proud) from the audience and the why, never a word for restraint (plain, clean, minimal): restraint is how a page behaves, not who the product is
  - one product or site whose look they like, and one they do not
  - the page's status and goal: live or not, and what the visitor should do
  - what the page can say: the three things people do in the product, the numbers that may be shown (a minimum, a fee, a limit), and whether real screenshots or photos exist; ask these even when who and why are known
  - the product facts (RX-PR-01), and for a fact with a mark (a store, a partner, a regulator) its official files (RX-UI-28)
  - The answers feed the draw: the user and the problem, in the user's words, are the `--context` of `ryux directions`, and the audience and how often they use it are its tags (glance or session).
  - Record each answer in the DESIGN.md context (Business goal, Audience, Problem, Scope, Success metric, Why choose it, UI direction, Taste references, Design intent, What people do in it, Numbers that may be shown); a missing or blank field is unanswered, and Confirmed capabilities does not say what people do.
  - When the user hands a question back, infer that answer, label it inferred, and continue.
- Do not: Build directions from the category alone (every gold app gets a gold shop), recommend plain, clean, or minimal as the character, ask open questions with no options, ask what the context already answers, or treat an inferred answer as the user's.
- Why: Without the product's own audience and reason to exist, an agent fills the gap with the category's cliché, so every product of a kind gets the same look; the answers are what make the direction specific. (Brand strategy and design discovery practice (audience, positioning, personality, references before visual work); NNGroup design thinking (empathize and define before ideate) and UX success metrics (a goal is defined before the design is judged); kept from PR #132 (2026-11-21, the question order and the success metric) when its direction gate was dropped, 2026-11-25; landing-gold rounds 3 and 4 and owner trials T1 to T9, 2026-10-31 (docs/benchmarks/landing-gold): with only the category to go on, every RYUX run proposed the same gold-shop direction, and without content questions the pages stayed thin; owner review)
- Not when: the context already answers them, or a small change inside an existing product
- Trade-off: one more round of questions before any design; the answers are kept, so it is asked once per product
- Check: review: the questions asked or the answers cited from the context, each recorded in DESIGN.md or marked inferred

#### RX-PR-14 [Required] Every shaping decision carries its reason

- When: a design, a direction, or a page is delivered
- Do: Write the design rationale before the Delivery Gate: the five to seven decisions that shape the result (the direction and concept, the weight carrier, the section order, the palette, the type, where the primary action sits, and what was cut), one line each:
  - **Decision** → **because**: the user, the brief, or the evidence it answers, with its source and strength (Strong, Thin, None) → **principle**: the UX principle it applies, by name, and how it works here (a law of UX, a Nielsen heuristic, a Gestalt principle, or the platform's convention), with where it stops applying when that matters; a RYUX rule ID, name, or title is not a principle, so name the principle behind it; the line on what was cut names one too. A line with a cost trades one value for another: also name the design principle, from DESIGN.md or the brief, that decided it; a cost a decided fact forced names that fact in place of the design principle, and the UX principle stays; else say none is written (a judgment call) → **cost**: what it gives up → **would change if**: the result or fact that would reverse it
  - Name the alternative that lost and why, in the line or right after it.
  - A reason points to a person, a task, or a fact ("first-job savers distrust gold shops, so trust comes second, before how it works"), never to a taste word: modern, clean, premium, elegant, and sleek are not reasons.
  - A choice made on judgment says so (evidence None); a cultural or visual reference names what it means and why it fits.
- Do not: Describe what was made and call it the rationale, give a reason that only restates the choice ("indigo, because indigo feels trustworthy"), cite research, users, or numbers nobody gave (RX-AS-01, RX-PR-02), explain every small choice, name a principle without saying how it applies to this screen, cite one that does not fit the decision, or put rule IDs and evidence codes on the canvas.
- Why: A design whose reasons are missing can only be liked or disliked; with its reasons it can be checked, argued with, and changed for the right cause, and the next person keeps what was deliberate. (Design rationale practice (a decision recorded with its goal, the options weighed, and its cost); NNGroup design critique (feedback tied to goals, not taste); owner review 2026-11-02 of trial T10: the final message listed what was made and its risks, but not why the concept, colour, type, or order were chosen; owner request 2026-11-06: the rationale explains each decision with the UX principle behind it, in the chat and on the canvas)
- Not when: a small change inside an existing product, where one line on what changed and why is enough
- Trade-off: a longer final message; five to seven lines, not a receipt for every choice
- Check: review: five to seven rationale lines, each with a user, brief, or evidence reason and its strength, a UX principle named and applied to this screen, a cost, and what would change it; the losing alternative named; no taste word as a reason; on a design-tool canvas, the annotations beside the frames, each naming its principle in plain words, and the final message saying how many, where, and how to see them

#### RX-PR-15 [Contextual] The first screen looks worth what it costs

- When: a landing page, a pricing page, onboarding, or any first screen a visitor judges before they act
- Do: Make what the first screen signals match the product's value proposition, and make the first step look light.
  - Name the positioning from the brief: price (budget, mid, premium), service, or exclusivity. When the brief does not say, it is an open question for the user (RX-PR-02), not a guess.
  - Match the visual signals to it: density, colour, imagery, and trust cues (a guarantee, a licence, reviews that exist). A budget offer can look dense and bright with its deals up front; a premium or service offer looks calm, with room and fewer, better images. A mismatch (a budget look at a premium price, or luxury signals on a discount) is a finding.
  - Lower the perceived cost before the value is seen: the first action and what it takes are clear on the first screen (how many steps, what is needed, whether it is free to start); no long form, account wall, or wall of text before the visitor sees what they get.
  - Keep the first screen uncluttered for a product that depends on trust (money, health, a child, a home): count the competing elements above the fold, and cut what does not serve the visitor's first question (RX-UX-13).
- Do not: Dress a discount offer in luxury signals or a premium one in a crowded deals layout; put a sign-up wall or a long form before the value; crowd the first screen of a trust-dependent product; or decide the positioning yourself when the brief does not give it.
- Why: People weigh what a page seems to offer against what it seems to cost them, and they make that call on the first screen: when it looks hard, cheap, or not for them, they leave before the value is seen. A cluttered page reads as careless, and that impression spreads to the whole business. (NNGroup perceived value in user interfaces (Harley 2016): expected utility as perceived value against perceived cost, from information foraging; perceived cost drives the first assessment; a site's look must match the business's value proposition (a budget airline's dense deals page against a premium airline's calm one); clutter signals low attention to detail, and the halo effect spreads it to the organisation)
- Not when: task UI the user already chose and returns to; a brand system that already sets the look and the positioning
- Trade-off: matching a budget positioning can look less polished to a designer's eye, and a calm premium page can hide the price a bargain hunter wants first
- Check: review; Critique and Design: the positioning named from the brief, or listed as an open question; the first screen's density, colour, imagery, and trust cues read against it (match or mismatch, with the element); the first action and its cost visible on the first screen; competing elements above the fold counted for a trust-dependent product

---

### UX architecture (RX-UX) · `knowledge/ux.md`

Gate area UX. Covers information architecture, navigation, flows, grouping, disclosure, search and filters. Read when designing multi-screen flows, navigation, or data-heavy views.

#### RX-UX-01 [Required] Structure from the user's goal

- Do: Choose the information architecture and pattern from what users come to do and how they look for it: job map first (knowledge/product.md), a group per step. Keep together what the user checks together, and show each fact once.
- Do not: Apply a stock SaaS layout (sidebar, KPI cards, table) because it is familiar, or show the same fact twice on one screen (the merchant or the amount in the summary and again in a row, the balance in the header and in a card).
- Why: The right structure depends on the task; a template answers a different question. A repeated fact costs reading time and leaves the user to wonder which one is right. (NNGroup IA research (IA vs. Navigation, Mental Models, JTBD, forms); owner review 2026-12-15 (Galonku); Gestalt proximity and common region (Palmer 1992): items close together or in one container read as one group; ryux four-problems blind rating, rater 1 (product designer), 2026-10-16: repeated facts were a reason not to ship; Pareto principle (Juran, after Pareto): a few tasks carry most of the use, so they get the structure first; uniform connectedness (Palmer and Rock 1994): elements joined by a line or a shared fill read as related)
- Not when: the product already has an established structure users rely on; change it only with evidence
- Trade-off: a less familiar layout can cost users a moment of learning
- Check: review

#### RX-UX-02 [Preferred] Where am I, what's left, how do I leave

- Do: Give each screen a clear title and keep a back or cancel path visible; in multi-step flows show the current step ("Langkah 2 dari 3") and a summary the user can review before committing. Show how close the goal is, and let an interrupted task resume where it stopped instead of starting over.
- Do not: Leave screens without a title or a way out, or run a multi-step flow with no sense of progress or review.
- Why: Orientation, progress, and an exit lower anxiety and abandonment. (NNGroup wayfinding and progress-indicator research; Nielsen heuristic 3; goal-gradient effect (Hull 1932; Kivetz, Urminsky and Zheng 2006): people speed up as the goal comes into view; Zeigarnik effect (Zeigarnik 1927): unfinished tasks stay on the mind, so a resumable task is less likely to be abandoned)
- Not when: a focused full-screen step such as payment in progress, where leaving would lose state; say how to cancel instead
- Trade-off: a persistent title and back path take vertical space on small screens
- Check: heuristic_eval H-03

#### RX-UX-06 [Contextual] Search, filter, and sort that match the hunt

- When: a list or catalog is longer than a screen or two
- Do: Offer search, filters, or sorting that match how users look for items, show active filters, and give a one-step way to clear them.
  - A shopping home names the product and puts the search entry at the top; categories alone make a person who knows the title hunt for it.
- Do not: Add every possible filter, or hide which filters are applied.
- Why: Users narrow by the attributes they care about; invisible filters cause "missing" items. (NNGroup filtering and faceted search research; owner blind review 2026-11-18 of the Rak FigCraft A/B (secondhand books, Yogyakarta; no skill vs RYUX, one run each): a shelf with categories only, no search and no product name)
- Not when: the list fits in a screen or two; filters slow down scanning
- Trade-off: each filter is UI to maintain and can hide items users expect to see
- Check: review

#### RX-UX-07 [Contextual] Ask for sign-in when it is needed

- When: a flow asks for an account (checkout, saving, history)
- Do: Let users browse and build a cart first, then offer fast sign-in (OTP, WhatsApp, Google) or a guest path at the point it is needed.
- Do not: Force account creation before the user can see or try anything.
- Why: Early forced registration is a well-documented cause of abandonment. (NNGroup and Baymard checkout research)
- Not when: the core value requires an identity from the start (banking, a personal ledger)
- Trade-off: late sign-in can lose a cart or draft if it is not carried over
- Check: review

#### RX-UX-08 [Preferred] Recognition over recall; the product carries the load

- Do: Show options and context (recent items, saved addresses, visible choices) instead of asking users to remember them.
  - Take over what users would otherwise read, remember, or decide: a smart default from the last choice, information they entered shown again where they need it, a picture where it is faster than text, and familiar patterns that need no learning.
  - Cut extraneous load (decoration, redundant links, meaningless type flourishes, a new pattern for a solved problem) and keep the intrinsic load, the content and decisions that are the task itself.
- Do not: Make users retype or recall information the app already has, or cut content the task needs to make the screen look lighter.
- Why: Working memory is small; every task the product takes over leaves more of it for the decisions that matter. (Nielsen heuristic 6 (1994); limited working memory (Miller 1956; Cowan 2001); NNGroup minimize cognitive load (intrinsic and extraneous load; avoid clutter, build on mental models, offload tasks))
- Not when: a one-time task, where showing history or saved values adds clutter
- Trade-off: higher visual density; more on screen to scan
- Check: heuristic_eval H-06

#### RX-UX-10 [Required] Change what is broken, keep what works

- Do: Before changing an existing screen or flow, list what works today (from Analyze, the user, or analytics) and keep it. Every significant change names the problem it fixes and its evidence (a Critique finding, a user report, a metric); a pattern with no named problem stays as it is. Report what was kept as well as what changed.
- Do not: Replace a working layout, component, or interaction for novelty; restyle parts the brief did not ask to change; or treat "more modern" as a problem by itself.
- Why: A redesign that throws away what people already know costs them relearning and can make the product worse while looking newer. (ryux design principle (owner, 2026-10-19); Jakob's law (people expect a product to work like the ones they already know); ryux run: judge and motion benchmarks 2026-10-18; written for RYUX)
- Not when: a new product or screen with nothing to keep, or a brief that asks to replace the whole design
- Trade-off: a redesign can look less new; the gain is in fewer regressions and less relearning
- Check: the change list, each with its problem and evidence; the kept list; review

#### RX-UX-11 [Contextual] Accelerators for frequent users

- When: people use the product often (daily payments, ordering, messaging, work tools)
- Do: Give frequent users faster paths that novices can ignore: recent and saved items, repeat order or transfer, defaults from the last choice, search that jumps to an action, and keyboard shortcuts or gestures where the platform has them.
  - Keep every accelerator a second path: the visible, standard path still works and stays the one a new user sees.
- Do not: Make a gesture or shortcut the only way to an action, or fill a first-time screen with power-user controls.
- Why: The same product serves first-time and daily users; accelerators save the daily user time without costing the newcomer clarity. (Nielsen heuristic 7 (flexibility and efficiency of use); NNGroup 10 usability heuristics)
- Not when: a one-off or rarely used flow (a sign-up, a yearly tax form)
- Trade-off: each accelerator is one more thing to design, test, and keep consistent
- Check: heuristic_eval H-07

#### RX-UX-12 [Contextual] A test plan travels with the design

- When: the work is a new flow, a consequential change (payment, sign-up, navigation, a core task), or a recommendation on an open brief
- Do: Close the design or build with a usability test plan a person can run; RYUX prepares it, people run it. When the open question is not usability, name the method that answers it instead (a tree test for a navigation change, a concept test for an open idea, a desirability study for a look; knowledge/ux.md, research methods):
  - research questions: the open unknowns, the Frame success criteria, and the heuristic evaluation findings marked as needing a test
  - three to five task scenarios that are realistic, ask the participant to do something rather than describe it, and use none of the interface's labels or steps ("Kamu ingin membayar pesanan makan siang dengan saldo e-wallet", not "Ketuk Bayar lalu pilih GoPay")
  - participants: five per user group for a qualitative test; around forty when the goal is a number
  - a success measure per task, taken from the Frame criteria, and a satisfaction measure: the Single Ease Question after each task, the System Usability Scale for the whole, so releases can be compared
  - after launch: the metrics to watch (task success, time on task, errors, completion, support tickets) and the baseline to measure before release
  - Plan at least two rounds of test and fix; a result that changes the context or the criteria sends the work back to Understand or Frame.
  - Before a full design exists (a proposal or a direction), the Decision Receipt's Test field is the minimum plan: never close a recommendation without it.
- Do not: Claim the design was tested with users, present AI-simulated users as participants, or write tasks that name the buttons to tap.
- Why: Rules and heuristics find likely problems; only people using the design show which ones are real, and a baseline is what makes the after-launch number mean something. (NNGroup when to use which UX research methods (Rohrer 2022) and UX research cheat sheet (Farrell 2017): the method follows the question; NNGroup usability testing 101; NNGroup how many test users (5 per group, about 40 for quantitative); NNGroup Usability 101 (Nielsen): SEQ and SUS as the standard satisfaction measures; NNGroup task scenarios; NNGroup iterative design (at least three versions); NNGroup establishing baselines; NNGroup design thinking (test and implement))
- Not when: a small change (a colour, one label, spacing) or when the user says no test plan
- Trade-off: a plan nobody runs is only a list; say who should run it and when
- Check: review

#### RX-UX-13 [Preferred] A page's sections answer the visitor's questions, in their order

- When: a marketing or landing page, onboarding, or any page read top to bottom to reach one decision
- Do: Before the layout, write the questions this visitor has, in the order they have them, from the audience and the page goal (RX-PR-13): for a first-time saver, "what is this?", "is it for someone like me?", "what do I get for a small amount?", "can I trust it?", "how do I start?".
  - Each section answers one question; a question the visitor does not have gets no section, and a section that answers none is cut.
  - Each question is answered once: how it works is one set of steps, not a triad of benefits that repeats them and then the steps again.
  - A product people pay for answers "how much?" on the page: the price, the range, or how it is billed (per kg, a monthly invoice for a business). A first-time visitor decides on it, and a student or a business owner leaves without it.
  - The order of the questions is the order of the page; the primary action sits where the visitor is ready for it, and again at the end.
  - The visual concept gives each section its form (RX-UI-27); it never adds a section or changes the order.
  - When the answer that decides is a number nobody confirmed (the minimum buy, a price, a fee), ask for it with the fact questions (RX-PR-13); when no answer can come, answer the question with what is confirmed and no number, and put that number first in the handoff's open questions as what the visitor needs most. The price question still gets its section: show a neutral sample price labelled as one on that same screen ("Contoh harga, belum final"), or the way it is billed without a number. Never a made-up number shown as fact (RX-PR-02).
- Do not: Start from the usual section list (hero, features, how it works, FAQ, call to action) and fill it, or let a visual idea decide which sections exist.
- Why: A page that follows a template answers questions nobody asked and skips the one that decides; the visitor's own questions are what make the structure specific to this product. (Content strategy and conversion practice (a page as the answer to the reader's questions in order); NNGroup inverted pyramid; landing-gold concept-system trial 2026-10-31: a concept carried into every section still sat on the template order, as an independent reviewer and the owner noted; serial position effect (Ebbinghaus 1885; Murdock 1962): people recall the first and last items of a sequence best, so the action sits early and again at the end; owner blind review 2026-11-08 of the Raja Emas landing rerun (RYUX 2.22.5, docs/benchmarks/landing-gold): no run showed a minimum buy (the brief confirmed none), and the owner named it the most important missing fact for small savers in three of four pages; owner blind review 2026-11-25, diversity bench H5 (Bilas laundry, five briefs): no price on four of five pages (fatal for students, no billing for a villa business), and how it works told twice on two)
- Not when: task UI (a list, a form, a dashboard), where the user's task sets the structure (RX-UX-01)
- Trade-off: the order can differ from what the team expects to see; show the question list with the layout
- Check: review: the question list in Frame, and each section mapped to one question

#### RX-UX-14 [Preferred] Options show what sets them apart

- When: the user picks between two or more peer options: services, plans, tiers, delivery or payment methods, design directions
- Do: Put the attributes that differ first and make them visible at a glance (price, what is included, time, the one limit); keep what every option shares in one line above the options, not repeated in each.
  - Show the same attributes in the same order on every option, so they compare row by row.
  - Mark a recommended option only when the brief or the evidence names one, and say why.
  - On a pricing section: every plan carries its own action, a free start sits in the same row as the paid plans, and on mobile the plans run cheapest first. The question a visitor still has at the price (what happens after the free ones, can I stop) gets a short answer on the page, from confirmed facts only.
- Do not: Repeat the same feature list in every card so the differences hide in the middle, or make options look identical except for a name.
- Why: People weigh every trade-off only when the options are few and the differences are easy to see; when they have to hunt for the difference, they take the first option that seems good enough. (NNGroup psychology study guide: explicit differences, compensatory and noncompensatory decisions, satisficing; Hick's law and choice overload (RX-PR-03); written for RYUX; owner blind ratings 2026-11-13 of an AI product-photo landing (not published): pricing without an action per plan, the free start left out of the plans, mobile plans most expensive first, and no answer to what happens after the free photos)
- Not when: a single option, or options that differ only in one value the control already shows (a size picker, a time slot)
- Trade-off: shared details move out of the cards; a reader who reads only one card sees less
- Check: review: list each option's attributes; the differing ones come first and in the same order on every option; on a pricing section, count the plans and the plans with their own action (the gate's UX line), and every plan, the free start included, sits in one row

#### RX-UX-15 [Preferred] A running total sits with the action it pays for

- When: a screen sums what the user picks (a cart, a booking, an order with quantities or add-ons) and ends in an action that commits to that sum
- Do: Show the total in the bar that holds the primary action, pinned to the bottom on a phone, and update it as the user picks; the line items and fees stay on the review screen or open from the total.
  - Say what the total covers when part of it is unknown ("+ biaya perbaikan setelah dicek"), next to the figure.
  - A summary above the list may repeat the choice, never the only place the total lives.
  - The action is ready, or says why not, before it is pressed. A choice the action needs (a payment method) starts on the last one used or, with no history, the one most users pick, with its cost shown (RX-IX-17); when no choice can be assumed, the bar names what is missing in the action's own label, not in small text under a button that still reads "Bayar Rp…" ("Pilih metode pembayaran" until one is picked), and pressing the action moves focus to that choice with the message beside it.
  - The bar and the summary beside the action name the chosen method next to the total, with a way to change it ("Bayar dengan QRIS · Ganti"), so what is paid and how are read together.
  - On a wide screen the choice the action depends on stays in the same view as the action: beside it in the side column, or above it, never below the fold while the action sits at the top right.
- Do not: Put the only total above the list it sums, where it moves as items are added and scrolls away from the button that commits to it. Leave a required choice empty under a button that looks ready, or put the choice a screen-height away from the button on desktop.
- Why: People check the price at the moment they commit; a total next to the button is read with it, and one at the top must be remembered or scrolled back to, and loses its context as the list grows. (Gestalt proximity; Nielsen heuristics 1 (visibility of system status) and 6 (recognition rather than recall); Fitts's law (a pinned bar keeps the action in thumb reach, RX-RD-03); owner blind rating 2026-11-20 of the front-end build bench (a Next.js checkout, no skill vs RYUX, three runs each): the bar was missing in 5 of 6 runs, 2 of them with RYUX; all three RYUX runs started with no payment method and an active-looking Bayar; on desktop two RYUX runs put the methods far below the fold, away from Bayar at the top right; owner blind rating 2026-11-21 (round 3, six RYUX runs): the method named beside the total ("Dibayar dengan QRIS", "Dengan Virtual Account BCA" in the bar) and a "Ganti metode" link praised, a summary that never names the preselected method noted, a label that reads "Pilih metode pembayaran" until a choice praised and helper text under an active Bayar called ambiguous; NNGroup radio-button defaults (preselect the method most orders use) and mobile checkout (fees in the summary, where they are read); written for RYUX)
- Not when: one fixed price with no choices; a long statement or invoice read top to bottom
- Trade-off: a pinned bar takes vertical space on every scroll position
- Check: render at 390 with the most items the brief allows: the total and the primary action are visible together without scrolling, at the top of the page and at the end; with nothing chosen, the action is ready (a choice is preset) or its label names what is missing, and pressing it moves focus to the choice; with a method chosen, its name sits next to the total; at 1280, the choice the action needs and the action are in one viewport (ryux scan <url> warns when the page's only radio group starts below the first screen at 1024px or wider while a button that carries an amount is on it)
- Measured: `ryux scan <url>` flags at 1024px and wider, the page's only choice (one radio group) starts below the first screen while a button that carries an amount ("Bayar Rp1.424.000") is on it (warn)

#### RX-UX-16 [Preferred] What decides is shown; details open on demand

- When: a screen holds more than most users need at once: price breakdowns, terms, specifications, advanced settings, long explanations
- Do: Show what most users need to decide on the first level: the option's price, the total before commitment (RX-IX-05), and the one limit that changes the choice.
  - Put the rest one tap away behind a control that names what it opens ("Lihat rincian biaya", "Syarat pembatalan"), not "Selengkapnya" (RX-CD-12).
  - Two levels at most; when a third seems needed, simplify the content first.
  - Never hide a fee, a condition, or a cost the user will pay: disclosure postpones detail, it does not hide what decides.
  - When the user buys from an independent seller (a marketplace, a secondhand copy), what decides includes trust: the seller's record (rating, sales, how long they have sold), how long a single copy is held for this buyer, and how the payment is protected (held until the buyer confirms delivery, or the refund path). State each as an open rule when the brief does not decide it (RX-PR-02).
- Do not: List every price, fee, and condition on the first screen of a choice, or hide a cost behind a disclosure until after the user has committed.
- Why: Fewer things on the first level make the important ones easier to see and the task faster; details stay available for the few who want them. (NNGroup Progressive Disclosure (Nielsen 2006): frequent needs first, two levels at most, a control labelled with what it reveals; Hick's law (more options, slower choice); owner review of the Sejuk bland test 2026-11-07 ("terlalu banyak menampilkan harga dari awal"); owner blind review 2026-11-18 of the Rak FigCraft A/B (secondhand books, Yogyakarta; no skill vs RYUX, one run each): the RYUX flow showed no seller rating, no hold time on a one-copy book, and no payment protection, where the no-skill flow showed all three)
- Not when: a review or receipt screen whose job is the full breakdown
- Trade-off: a detail behind a tap is missed by people who needed it; choose the split from what most users need
- Check: per screen: list what is on the first level and what is behind a control; each control names its contents; no third level; nothing the user pays is only behind the control before commitment

#### RX-UX-17 [Preferred] The dominant usability quality follows the usage cadence

- Do: Name how often one person repeats this task, and let that pick the usability quality the design optimizes and the criteria test: learnability for a task done once or rarely (onboarding, e-KYC, a mortgage application), efficiency for a tool used daily (a cashier flow, an ops dashboard, an editor), memorability for a task people return to after months (an annual renewal, yearly tax, a report filed each quarter). Write the cadence and the chosen quality into the Frame criteria, and critique with that lens: a daily tool is judged on steps and time for the practiced user, a rare task on whether a first-timer succeeds unaided, a returning task on whether it works without remembering.
- Do not: Optimize every screen for the first-time user, judge a daily ops tool by its friendliness to beginners, or build a returned-to-after-a-year flow that relies on what users remember from last time.
- Why: Which usability quality matters most depends on how often the same person does the task; criteria that ignore the cadence praise the wrong design. (NNGroup Usability 101 (Nielsen): usability's five quality components (learnability, efficiency, memorability, errors, satisfaction) and their relative importance by product type — a yearly tax app leans on learnability, a daily professional tool on efficiency; owner review 2026-11-11; written for RYUX)
- Not when: the cadence is unknown and no evidence sets it: write it as an open question and design for the first use
- Trade-off: efficiency for the practiced user (density, accelerators) can cost the newcomer clarity; RX-UX-11 serves both
- Check: the Frame criteria name the cadence and the dominant quality; Critique weighs its findings with that lens

#### RX-UX-18 [Required] A user flow shows every path, not only the happy one

- When: a flow is designed, changed, or asked for (a user flow, task flow, or wireflow)
- Do: Read the screens or routes first when the product exists, then draw the flow for one task in one product:
  - The entry point: where the user arrives from and what they came to do.
  - The steps, each a user action and the system's response.
  - The decisions, each with every answer it can take.
  - Every failure branch the brief or the product can produce (a payment that fails, a slot that is taken, data that does not match), each with its way back to the task.
  - The end point: what done looks like to the user, and what they see there.
  - Write it as a Mermaid flowchart with a list of the failure branches and their ways back (knowledge/ux.md, User flows and journey maps); draw it in Figma or FigJam only when it is connected and asked for.
- Do not: Draw only the happy path, leave a failure branch without a way back, or end the flow at the last button instead of at what the user sees when it is done.
- Why: A flow is where missing states and dead ends show up before they are built; the happy path alone hides exactly the screens that fail in use. (NNGroup User Journeys vs. User Flows (Kaplan, 2023): a flow is one task in one product, the user's steps and the system's responses; RYUX critical states and interaction outcomes (RX-EC-01, RX-IX-01); written for RYUX)
- Not when: a single screen with no branches, where the view x state matrix (RX-EC-01) covers it
- Trade-off: a full flow takes longer than a happy path; the failure branches are what the build would otherwise discover late
- Check: the flow names its entry, decisions, failure branches with ways back, and its end; each failure branch maps to a state in the design

#### RX-UX-19 [Required] A journey map says where every row comes from

- When: a user journey map or customer journey map is asked for
- Do: Before making it, ask what the brief and the repo do not answer: the actor, the scenario and its goal, where the journey starts and ends, and what data exists (interviews, analytics, support tickets, research).
  - Its parts follow NNGroup: the actor; the scenario and expectations; the phases; per phase the actions, thoughts (mindsets), and emotions; and the opportunities. The touchpoints and an owner per opportunity are RYUX additions.
  - With research from the user or the ryux MCP (search_research), each cell cites its source (a study with its page and sample, an analytics report, a ticket set) as in the core evidence model. When research covers only some cells, it is a mixed map: cited cells and asumsi cells side by side, and the title says mixed.
  - With none, the map is titled assumption-based (a hypothesis map): every thought, emotion, and pain point is marked as a guess, and the map ends with how to test the riskiest guesses (RX-UX-12).
  - Use the table in knowledge/ux.md, User flows and journey maps.
- Do not: Write emotions, quotes, or pain points as if users said them when no one asked them, invent percentages or scores, or leave out the source row.
- Why: A journey map is only as reliable as the evidence behind it; an invented emotion reads like research and sends the design after a problem nobody has. (NNGroup Journey Mapping 101 (Wang and Gibbons): actor, scenario and expectations, phases, actions, mindsets and emotions, opportunities; research-based maps and hypothesis maps that make assumptions explicit; owner decision 2026-11-19 (ask first; research through the MCP or labelled persona assumptions))
- Trade-off: a map marked as guesses looks less finished; it says what to research next instead of hiding it
- Check: every row has a source (a cited study, user data, or asumsi); an assumption-based map is titled so and ends with tests

#### RX-UX-20 [Required] Name the size of the change: polish, revamp, or redesign

- When: the ask is to improve or restyle an existing screen, page, or flow
- Do: Name which of three changes the request is, and keep what that size keeps. Adding a feature, fixing a bug, or a named small edit (rename a button, add a filter) is none of the three: do it without asking.
  - Polish: the flow and the basic look stay; details, hierarchy, and states are tidied (capabilities/build.md, Polish).
  - Revamp: the flow and the functions stay; the look and the screen structure change a lot. Run capabilities/design.md, stages 2 to 5, with the flow locked, and in a code project then implement it through capabilities/build.md.
    - A revamp changes the visual language, not only the layout: the type scale and pairing, surfaces, component shapes, icons, and density; a re-layout in the same paint is a polish. A result with the same surfaces (the same background, the same white cards) and a new arrangement reads as a restructure, not a revamp: change the surfaces too, unless DESIGN.md or the brand system sets them as brand surfaces; then the type, shapes, and density carry the change, and the reply says so. A revamp of a product with a direction offers structures, not new visual directions: the action colour keeps its one use, and there is no new ornament or motif on a task screen (money, a form, a confirmation). Inside the brand the change still shows, and keeps what people read: a field keeps the product's surface pattern (a white card on an off-white page, not a grey fill that reads as disabled) and marks an error on its border and message, not the whole field; the title keeps the context it carried (Top up via BCA), or that context sits next to it; and the revamp reaches the next task on the screens that exist (a Copy on the active VA card where the flow already lands) and adds no screen to the flow.
    - The brand anchors stay unless the user says otherwise: the logo, the name, and the primary accent. Record each change to the DESIGN.md direction as old -> new. Controls people know (Help, back, the cart) keep their place unless a named reason moves them, and the reply says what moved and why. Behaviour is part of the flow: when a button is enabled, when validation shows, and how many taps a retry takes stay as they were unless the reply names the change and why; a retry stays one tap. A button that opens a confirmation names the step (Lanjut, Tinjau), not the result the confirmation's own button names.
    - It covers every state, the error, empty, loading, and offline states as much as the happy one: list the states first, by name, in the reply (the view x state matrix, RX-EC-01) and render each one before and after. A state left as it was is named in the reply with its reason.
    - An error or offline state keeps what is known, from data the app already has: the order or item summary, and the last status with its time if the app holds it, next to the retry, not a bare message on an empty screen (RX-EC-06). Help stays active there; a failure is when help matters most, and one way to it is enough: keep the Help people know where it is and do not add a second help row in the content. When the screen already has two, keep the one people know and name the removed one in the reply. The error state is composed for the screen: what is known and the actions fill its space, not a short card above an empty screen. A need for data the app does not keep (a cache of the last status) is a new function: list it in the reply as a proposal, and do not build it in a revamp.
    - Disclosure never hides what a state needs: the step times that explain a late order stay visible while it is late, and a just placed order shows its items, since that is when people check them. A list follows the state: open where its contents matter, a one-line summary that opens while people only wait, so the waiting screen is not as long as before (on an order screen: open when placed, unavailable, or delivered; folded while preparing or on the way). Each state leads with the items it is about: an out-of-stock state shows the unavailable items first, the rest after, and a state that asks for a decision keeps more weight than an ordinary item (its own frame or colour), not the same weight as the list. The status keeps its weight when a figure becomes the hero: a late or failed order changes the hero itself, not only an accent, a changed time shows the old one struck through next to the new one, with a text label a screen reader reads ("was 6:40"), not only in a sentence, and the hero leaves the next action and the map or main content on the first screen.
    - Labels fit: a stepper's labels fit at 320 px and at 200% text without wrapping, or it shows fewer labels (the current step named, the rest as marks). Fewer is not none: a stepper in the hero names the current step there, not only in a list further down.
    - Clear the standing clutter: stacked notes merge into one, and no toast or floating control covers content or the docked action bar. The main actions of a mobile screen sit in the thumb zone (a docked bar), not mid-page.
  - Redesign: the flow, the information architecture, and the problem itself may be rethought, starting from evidence (research, analytics, a Critique), and drawn as a new flow (RX-UX-18).
  - The asks listed under Polish (premium, cleaner, easier to find, a find-it or mood ask) name polish.
  - When the request names none (perbaiki, bikin lebih bagus, improve this), ask once before changing anything, with the three options and what each would change on this screen. When it names one, do not ask.
  - RX-UX-10 applies to all three: list what works, and change only what has a named problem.
- Do not: Turn a polish into a revamp, change the flow or functions in a revamp, start a redesign without evidence, or guess the size of an ambiguous request.
- Why: The three sizes promise different risks: users relearn nothing after a polish, the look after a revamp, and the task itself after a redesign; a wrong guess either breaks what people know or under-delivers. (owner definitions 2026-11-19; owner blind ratings 2026-11-19 of the UX flow benchmark B2 (order tracking revamp), rounds 2 to 5, and B3 with its reruns (Kantong top up revamp, 2026-11-19; a rule that said the revamp ends at "the screen that shows the result" made both variance runs add a result screen, flow 3 v 4); NNGroup Radical Redesign or Incremental Change? (Loranger, 2015): improve incrementally by default, overhaul only when evidence shows small fixes cannot solve it)
- Trade-off: one question before work on an ambiguous request; it costs less than redoing the wrong size
- Check: the reply names the size; an ambiguous request got one question before the first change; a revamp keeps the flow and handlers, and has before and after renders of every state in the matrix; a moved control has its reason in the reply, the error state fills its screen, a stepper names the current step, and a changed time shows the old time struck through with a text label

#### RX-UX-21 [Required] [Hard Gate] A synthesis stands on its raw data

- When: turning raw research into findings: interviews, usability tests, co-creation sessions, or user feedback
- Do: Go from data to themes to findings to design implications in that order, each layer naming the one below it (capabilities/analyze-research.md).
  - The Data table lists every participant (P1, P2, ...) with their kind of data and file; nobody is quoted or counted who is not in it.
  - A theme says how many back it, as n of N with their IDs, keeps the voices against it, and quotes word for word, with who said it.
  - Observation and interpretation stay apart: what someone said or did, then what it may mean, marked as such.
  - An implication is a design decision with its trade-off (business, technical, other users), not the request a participant made: what people say they want is data about their need.
  - Run `ryux synthesize check` before handing it over; a person decides which findings and recommendations stand.
- Do not: Quote from memory or tidy a quote into what they should have said; count a theme by impression; turn one participant into users want X; drop the small cluster or the outlier because it does not fit; write findings or a designer's note the person did not review as if they were decided.
- Why: Raw data describes problems and rarely says what to build; a synthesis that reaches past its data becomes a confident decision nobody can trace, and a design made from it carries the error. (NNGroup thematic analysis (Rosala 2022: gather, read all, code, theme, return, test the themes against the data); NNGroup affinity diagramming (Krause and Pernice 2024: write apart, cluster, prioritise into actions); NNGroup, Can AI Generate Good Designs from Raw User Data? (Chan and Banawa 2026: designs from synthesized findings scored 77.9% against 69.5% from raw comments, with a researcher deciding the findings); owner request 2026-11-25 (co-creation, feedback, in-depth interviews, usability tests); written for RYUX)
- Trade-off: a checked synthesis takes longer than a summary; the check counts, it does not judge what a theme means
- Check: `ryux synthesize check synthesis.md`: every quote word for word in that participant's file, every n of N counted right, no one outside the Data table, every theme with a support line

#### RX-UX-22 [Required] Discovery frames the problem before any solution

- When: asked to find or frame a problem (discovery, why people drop off, what is wrong), or a brief names a solution without the problem it solves
- Do: Follow capabilities/analyze-discovery.md: a problem statement first (one problem, no solution), the job map (RX-PR-01), only the maps the unknowns need; end with the statement rewritten with its evidence and one to three How Might We that name no solution, or a reason not to go on.
- Do not: Start from the solution in the brief; run every map by habit; write an assumption as a finding.
- Why: A team that starts from a solution often solves a problem that does not matter; a stated problem with evidence lets design aim at the cause, not the symptom. (NNGroup: Discovery (Double Diamond: discover, define), Problem Statements, Tracking Questions, Assumptions and Facts, Why Map in Discovery (ecosystem, chronological, process maps; using them all could be overkill), Three Levels of Pain Points, How Might We Questions, Task Analysis; owner request 2026-12-15 (RYUX Discovery: map the problem and pick the framework it needs); written for RYUX)
- Trade-off: a framed problem takes a step before any screen; a clear, evidenced brief skips it
- Check: discovery.md: a problem statement with no solution in it; every assumption with a source or a next research step; every map with its trigger; every pain point with a level, a job step, and an evidence label; one to three How Might We with no named feature, or a reason not to go on

#### RX-UX-23 [Contextual] One thing to do first, one question at a time

- When: the screen is a list of work to get through (orders, visits, returns, repairs), or a task made of small judgments repeated over many items
- Do: Make the next step answerable at a glance, on every screen of the task.
  - The list opens with the one item to do now, larger and holding the screen's only filled button; the rest are compact rows in the order they are due, still tappable. A checked item that still needs work is its own group ("Perlu dikerjakan"), never filed under done.
  - Inside the task, ask one question at a time and make the bottom buttons its answers ("Semua bagian ada?": "Ada masalah", "Semua ada"). When an answer changes the task, the question changes with it ("Bagian mana yang rusak?"). A button that only moves on is never the loudest before the question is answered.
  - A follow-up ("Kurang berapa?") opens at the button that raised it, right above its save button, never at the other end of the screen; it offers a stepper or likely reasons, and free text is optional.
  - What the answer depends on stays on that screen: why the item is here (the customer's complaint) and a deadline that has passed, which is marked wherever its time shows. No docked bar or panel covers it, on the smallest screen too.
  - A long run of items gets a shortcut for the rest ("Tandai 6 sisanya lengkap"): quieter than the answers, undoable, and it skips items already half checked.
  - The button that moves on names the next item ("Lanjut ke TND-04"), and the finish screen leads to the next piece of work. Its title claims only what was done ("Selesai diperiksa", not "Servis selesai" while parts still need replacing), and each result on it can be changed there ("Ubah").
- Do not: Give every item in the list the same card and button, show the checklist, the condition picker, and the next button all at once, or end on a success screen that only goes back to the list.
- Why: When everything is offered at once the person has to work out the order before they can start; a screen that asks one thing and takes its answer needs no working out. (owner review 2026-12-30 of a hand-made rental-return app: look and motion rated attractive, but "not clear what to do first" while all cards weighed the same and the parts, the conditions, and Next showed together; owner blind rating 2026-12-30 of one pair (see RX-UI-41): what to do first 4 v 3 with the rule, but the complaint was gone from the check screen and a passed deadline was not marked; revised, a second pair 2026-12-31 (catering kitchen): 5 v 3, but the follow-up sat 530 px from its button; a third, with that line (tailor): 5 v 3, follow-up at its button, but a note was covered, results could not be changed on the finish screen, and unfinished work sat under done; those three lines are untested; RX-PR-03; Hick's law; written for RYUX)
- Not when: a list people browse or compare; an expert's bulk table; fields that are only understood together, which stay on one screen; high-impact items, which get no shortcut (RX-IX-04)
- Trade-off: more, smaller steps; people who want another order tap past the first card
- Check: on each render, name the one thing to do and the control that does it in one sentence; the filled button answers the question on that screen; walk from the list to the finish and into the next item

---

### Interaction design (RX-IX) · `knowledge/interaction.md`

Gate area UX. Covers before, during, result, recovery; feedback, confirmation, navigation, gestures, states, keyboard, local payments. Read when adding or changing anything the user can act on.

#### RX-IX-01 [Required] [Hard Gate] Before, during, result, recovery

- Do: For each meaningful action, decide what the user sees before acting, while it runs, when it finishes, and how they recover if it fails. Make the result the clearest moment of the flow: what happened, the detail the user will check, and the next step.
  - A screen that tells the person their moment has come (their turn is near, their order is ready, their report needs more) carries the action for that moment as its primary button ("Saya sudah tiba di poli", "Ambil foto baru"), not only a link back to the status screen.
- Do not: Ship an action whose in-progress, result, or failure behavior is undefined.
- Why: Undefined behavior becomes inconsistent behavior once it is implemented. (Nielsen heuristics 1 and 9; peak-end rule (Kahneman et al. 1993): people judge an experience largely by its most intense moment and its end; ryux interaction model)
- Not when: trivial actions with no wait and no failure mode (toggling a local view)
- Trade-off: more states to design, build, and test
- Check: for each async action, point to its before, during, result, and recovery states in the render or the design file; fails on any that is missing

#### RX-IX-02 [Required] Feedback that matches the wait

- Do: Give an immediate pressed state; past about 1 second show a loading indicator; past about 10 seconds show progress with an estimate or let the user leave and come back. A loading skeleton has the shape of the layout it stands in for: the same blocks in the same places, so nothing jumps when the content arrives.
  - When an action changes a value outside the element that was touched (a total in a bottom bar, a cart count, a badge), mark the change where it lands: a short highlight or a number transition, or keep the value next to the control.
  - The in-progress label ("Booking…") stays on the button until the result replaces the screen: keep the button's width and fade the label in place, rather than morphing the button into a spinner that cuts its label, and never show the idle label again on the way out.
  - Say the wait to assistive technology too, not only with a spinner hidden by aria-hidden: aria-busy on the region that is loading, or the in-progress label read by a polite live region.
  - A toast confirms on the screen where the action happened and then leaves; the next screen does not repeat it as a fixed banner.
- Do not: Let a payment or save run with no visible status, or change a total away from where the user is looking with no sign that it changed.
- Why: Silence during a wait reads as failure and invites double taps. (Nielsen response-time limits (0.1 / 1 / 10 s); Nielsen heuristic 1; Doherty threshold (Doherty and Thadani 1982): responses under about 400 ms keep people engaged; skeleton shape: pattern also in appllama-app-design-skill (MIT); written for RYUX; flow (Csikszentmihalyi 1990): a task without interruptions or unexplained waits keeps people absorbed in it; change blindness (NNGroup psychology study guide): people miss changes outside their focus; owner review 2026-11-20 of the dialog check sheet (inline alertdialog confirmations in an editor): an inline confirmation is not modal, and the open question is whether focus moves into it; owner blind review 2026-11-09 of the motion head-to-head (docs/benchmarks/motion): in both runs the confirm button's label overlapped or flipped back to the idle label during the transition, and one cut it in a spinner morph; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): "added to your bag" shown again as a fixed banner on the bag screen; owner review 2026-11-18 of the markup detector sheet (scan findings in 5 projects, parser candidates in 5 React projects): pay buttons whose spinner and check were aria-hidden with nothing announced)
- Not when: instant actions under about 0.1 s; a spinner that flashes is noise
- Trade-off: progress indicators need real progress data; a fake bar misleads
- Check: heuristic_eval H-01
- Machine check: `ryux scan` flags in .jsx, .tsx, and .html: a loading indicator (a spinner, loader, loading, or skeleton class; a component by such a name defined in the file, taken from an icon set, or imported from a project module whose own markup announces nothing; or "Loading…", "Memuat…", "Memproses…" text) in a file, with the scripts an HTML page loads, that has no aria-busy, aria-live, role="status", "progressbar", or "alert", <output>, or <progress>; once per file, and not when a page loads a script the scan cannot read (warn)

#### RX-IX-03 [Required] Cancel, back, and undo

- Do: Let users cancel, go back, or undo without losing their work; where a step is genuinely irreversible, say so before it. A finished flow is the exception: back leaves it instead of reopening it (RX-IX-14).
- Do not: Trap users in a flow with no exit.
- Why: Freedom to back out makes people willing to explore. (Nielsen heuristic 3 (1994))
- Not when: the step is genuinely irreversible once confirmed (a sent transfer); say so up front instead
- Trade-off: undo needs soft-delete or delayed execution in the backend
- Check: heuristic_eval H-03

#### RX-IX-04 [Required] Protect high-impact actions by reasoning

- Do: Weigh each destructive or costly action: is it reversible, how big is the impact, how easy is recovery? Prefer undo for reversible actions; confirm with the specifics (amount, recipient, item) when it is irreversible and costly; skip confirmation when it only adds friction.
  - A confirmation restates the request and its effect ("Hapus 3 foto dari album Liburan? Foto tidak bisa dikembalikan."), and its buttons name the outcomes ("Hapus foto" and "Batal"), never Ya/Tidak or OK.
  - While a confirmation is open it is the only control for that action: the button that opened it steps aside, and the confirming button repeats the trigger's label ("Publish changes", not "Publish now").
  - Give a destructive confirmation no default button; ask for typing a word only for the rarest, most dangerous actions.
  - A destructive action is never the screen's primary button. When an item is gone (sold, expired, removed by someone else), the primary action leads on (similar items, back to browsing), removing it is secondary, and counts and badges already show the change.
- Do not: Confirm every action by reflex, use a bare "Are you sure?" before a payment, or leave the trigger beside its confirmation under another name.
- Why: Confirmation that appears everywhere gets dismissed by habit; specifics and undo catch real mistakes. Two buttons for one action, under two names, make people wonder whether they differ. (Nielsen heuristic 5; NNGroup confirmation-dialog guidance; owner review of the RYUX editor, 2026-10-29: editing a published flow showed "Publish changes" and "Publish now" at once; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): a sold book left the bag badge at 1 and made "Remove from bag" the primary button)
- Not when: reversible, low-impact actions where undo is enough
- Trade-off: one extra step versus irreversible loss
- Check: heuristic_eval H-05

#### RX-IX-05 [Required] Full cost before commitment

- Do: Show items, shipping, admin fees, and tax as a breakdown and total before the user commits.
  - From the step where the user first holds a choice (a seat held, an item in the bag), the price shown includes its fees, or names the fee as a line to confirm; the pay step only repeats it.
  - The confirmation repeats the total and says how it is paid, so the person knows whether it is settled or what to have ready ("Bayar ke terapis setelah sesi"). When the brief does not set the method, show a neutral, likely one as sample data instead of leaving the line out (a gap ships; a marked sample gets decided): no brand the brief did not name, and the same sample marker the file uses for every other sample value (one component or style, findable before release), as RX-PR-05 does for payment methods the brief does not name.
- Do not: Reveal fees for the first time on the final step, show a held choice's price without its fees until the pay step, or confirm an order without saying how it is paid.
- Why: Unexpected extra costs are among the most reported reasons for abandoning checkout. (Baymard checkout usability research; NNGroup e-commerce research; owner review 2026-11-15 of a concert-ticket flow (Panggung, RYUX 2.22.12, OpenCode with DeepSeek, one run; a DeepSeek review, not blind, checked by hand against the exports): the service fee first appeared on the pay step; owner blind rating 2026-11-24 (Rawat r4, FigCraft three-screen booking bench): confirmations with no payment method marked down, "Bayar setelah sesi" and "Lunas via GoPay" praised; owner chose sample data over leaving the method out)
- Not when: prices are not known until a later choice (shipping before an address); show an estimate and say when it is final
- Trade-off: a full breakdown adds lines to a small screen
- Check: review

#### RX-IX-09 [Contextual] QRIS: amount and merchant first

- When: the flow takes a QRIS payment
- Do: Show the amount and the merchant name before the user scans or confirms, and the paid status afterwards. A payment called QRIS shows the QR code; "approve it in your banking app" with no code is a push or virtual-account flow, not QRIS.
  - When the user pays on the same phone that shows the code, the QR stays on screen with a way to save or share it, and the apps that can pay it are named; a deep link to one app is an addition, not the payment.
  - Dynamic QRIS waits on its own page: amount, merchant, QR, timer, auto status; expiry offers a new QR.
- Do not: Show a QR code without the amount or the merchant, send a same-phone QRIS payment to "open your banking app" with no QR to scan or save, or wait in a sheet.
- Why: Users check who they are paying and how much before they pay. (QRIS standard (Bank Indonesia); ryux reference screens; owner review 2026-11-16 of a secondhand-book flow (Rak, RYUX with #78, OpenCode with DeepSeek, one run): the paying screen said "Open banking app" and showed no QR; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): one flow chose QRIS and then asked the user to approve in a banking app, with no QR shown)
- Not when: a static QRIS printed for any amount, where the user types the amount; show the merchant name
- Trade-off: an extra confirmation step before the code
- Check: search_screens qris

#### RX-IX-10 [Contextual] Virtual account: copy, deadline, steps

- When: the flow pays by virtual account
- Do: Give a copy button for the VA number, the payment deadline, and per-bank steps.
- Do not: Show a VA number with no copy button or no deadline.
- Why: Users switch to their banking app and need the number and steps at hand. (ryux reference screens)
- Not when: the app pays the VA itself in one step (auto-debit)
- Trade-off: per-bank steps make the screen longer
- Check: search_screens virtual-account

#### RX-IX-11 [Contextual] Paylater and installments in full

- When: the flow offers paylater or installments
- Do: Show the limit, the tenor options, and the total cost including interest and fees before commitment.
- Do not: Show only the monthly amount.
- Why: Credit decisions need the full cost to be informed ones. (OJK consumer-protection disclosure expectations)
- Not when: a single full payment with no credit involved
- Trade-off: the full cost can discourage a purchase; that is the point of disclosure
- Check: review

#### RX-IX-12 [Required] Every control leads somewhere real

- Do: Give every link, button, tab, menu item, and form a destination or an effect that exists: a page or section that is there, an action that runs. A control whose target is not built yet is removed, or shown disabled with the reason.
  - An option that promises what comes next ("Isi data kartu di halaman ini") shows it in place when chosen.
  - A control that acts on an object sits on it or right beside it, or the object itself is the control (tap the record to spin it), not a separate button elsewhere on the page.
- Do not: Ship navigation to sections that do not exist, buttons that do nothing, or forms that pretend to submit.
- Why: A dead control breaks trust the moment someone tries it, and it hides what the product really does. (pattern also in anti-slop (MIT) R-24, R-26; NNGroup progressive disclosure (the secondary part appears when asked for); owner blind rating 2026-11-21: a card option promised a form that never appeared; NNGroup direct manipulation; Gestalt proximity; owner blind rating 2026-12-11 (record-shop landing): a "Spin the record" button sat apart from the record it spun; written for RYUX)
- Check: click every control in the render, and pick every option that promises a next step; review
- Machine check: `ryux scan` flags in .jsx, .tsx, and .html: a link to "#", "", or javascript: with no click handler, or an empty click handler (onClick={() => {}}); not with spread props, not in a directions preview (directions.html), and in HTML only on a page with no script; once per file (warn); in .jsx, .tsx, and .html: a <button> with a bare disabled (not an expression) and no title or aria-describedby saying why; not with spread props, and in HTML only on a page with no script; once per file (warn)

#### RX-IX-13 [Required] Each transition means one thing

- Do: Choose how a screen arrives by what it means, and keep that meaning across the product:
  - push to go one level deeper (back returns)
  - replace to move to a new stage (back does not return to the old one)
  - a modal for a self-contained task the user finishes or cancels
  - a sheet for a short interruption that keeps the screen behind it in view
  - Follow the platform's back gesture and button.
- Do not: Open the same kind of screen as a push in one place and a modal in another, push a step the user can never usefully go back to, or put a long multi-step task in a sheet.
- Why: People predict where back goes from how a screen arrived; a mixed model makes every exit a guess. (Apple HIG and Material navigation; pattern also in appllama-app-design-skill (MIT), navigation semantics; written for RYUX)
- Check: review the flow map; click back on every screen in the render

#### RX-IX-14 [Required] One-way doors

- Do: Once a payment, submission, or onboarding is complete, the result screen replaces the flow: back goes to where the user started, never into the finished steps. Block back only in two cases, while a request is in flight and while there is unsaved work, and say why on the screen ("Processing payment, please wait", or a discard confirmation).
- Do not: Let back reopen a paid checkout or a submitted form, or block back for any other reason.
- Why: Going back into a finished payment invites a double charge or a confused resubmission; blocking back without a reason feels like a trap. (Nielsen heuristic 3; pattern also in appllama-app-design-skill (MIT), one-way doors; written for RYUX)
- Not when: a draft the user can reopen and edit on purpose
- Check: walk the flow and press back on each step, including after completion

#### RX-IX-15 [Contextual] Gestures follow the finger

- When: the design uses direct manipulation: drag, swipe, pull to refresh, a draggable sheet or card
- Do: Track the finger from where the element is, keep the release velocity when the user lets go, let the user catch it again mid-animation, resist with a rubber band at the edges, and use one set of spring values across the product.
  - On the web the drag surface sets user-select: none and a touch-action for its axis, with a grab cursor, so a drag never selects page text or scrolls the page instead.
- Do not: Let a drag select the text beside it, jump to a fixed start point when the gesture begins, ignore how fast the user flicked, or lock the element until its animation ends.
- Why: A gesture that keeps up with the hand feels like moving a real object; one that lags or snaps feels broken. (Apple HIG gestures; pattern also in appllama-app-design-skill (MIT), gestures; MDN user-select and touch-action; owner blind rating 2026-12-11 (record-shop landing): dragging the hero record selected the paragraph beside it on desktop; written for RYUX)
- Check: record the gesture and step through the frames (capabilities/qa.md)

#### RX-IX-16 [Contextual] Haptics as punctuation

- When: the product runs as a native mobile app with haptic feedback
- Do: Use at most one haptic per action, at the same moment as its visual change, for meaningful moments (a payment confirmed, a toggle set, an error), and follow the system setting.
- Do not: Make haptics the only feedback, fire them while scrolling or on repeated events, or stack several for one action.
- Why: Haptics confirm what the eye already sees; used constantly they become noise and drain attention. (Apple HIG playing haptics; pattern also in appllama-app-design-skill (MIT); written for RYUX)
- Check: review the interaction spec

#### RX-IX-17 [Preferred] Choices that change the price sit with the price

- When: a screen shows a total that the user's choices change: payment method, insurance, delivery or service tier, add-ons
- Do: Show each price-changing choice with its current value and its cost inline on the screen that shows the total, so the user sees what they pay for before they confirm.
  - Each choice is made once: the next step shows the chosen value with a way to change it, and does not ask again (a payment method picked at checkout is not offered again in the pay sheet).
  - The screen where the total is confirmed shows every choice behind it, including one made earlier (the courier chosen in the bag is a line at checkout).
  - When the brief sets no cost for an option the market usually charges for (a virtual account fee, cash on delivery, a faster courier), do not leave it out: an option with no cost reads as free. Ask when the answer changes the flow; in a prototype, show the cost with a sample label beside it ("Biaya contoh") and the summary row it adds (RX-PR-02).
- Do not: Hide a choice that changes the price behind a list row or a later screen, show the total without the choices that make it up, or ask for the same choice on two steps in a row.
- Why: People check a total against the choices behind it; a cost they cannot see next to the total reads as a surprise fee. (ryux run: blind review of a delivery checkout 2026-10-20; NNGroup visual hierarchy; owner review 2026-11-16 of a secondhand-book flow (Rak, RYUX with #78, OpenCode with DeepSeek, one run): the payment method was chosen at checkout and offered again in the pay sheet, and the courier chosen in the bag was not shown at checkout; owner blind rating 2026-11-20 of the front-end build bench (Next.js checkout, three runs per arm): all three RYUX runs left the virtual account fee out because the brief set none, and the owner read the missing fee as a gap, where the no-skill runs showed it (unlabelled); written for RYUX)
- Not when: a single fixed price with no choices on the screen
- Trade-off: a longer checkout screen; group the choices so the total stays visible
- Check: review the checkout render: every price-changing choice visible next to the total; every option the market charges for shows its cost, sourced or labelled sample beside it

---

### Forms (RX-FM) · `knowledge/forms.md`

Gate area UX. Covers labels, layout, validation, input preservation, autofill, submission, unsaved work, OTP, address, e-KYC. Read when building or reviewing any form.

#### RX-FM-01 [Required] Visible labels tied to fields

- Do: Give each field a label tied to it, visible unless the context already names it (a lone search box beside a labeled button).
- Do not: Use placeholder text as the only label.
- Why: Placeholder labels vanish while typing and are often not announced. (NNGroup form-design research; WCAG 2.2 SC 1.3.1 and 3.3.2)
- Not when: a lone search field beside a labeled button, where context names it; still give it an accessible name
- Trade-off: labels above fields make the form taller
- Check: review
- Machine check: `ryux scan` flags in .jsx, .tsx, and .html: a field (input, select, textarea; not type hidden, submit, button, reset, or image) on screen (not hidden, display none, a hidden or invisible class with no variant that shows it again, or aria-hidden with tabindex -1 or disabled) with no label tied to it: not inside a <label>, and no <label> or wrapper component with htmlFor equal to its id, no aria-label, aria-labelledby, or title; a placeholder is not a label; not with spread props or an id the parser cannot read; once per field (warn)

#### RX-FM-03 [Required] Validate near the field, keep the input

- Do: Validate close to the field when it helps, and keep everything the user typed when something fails.
  - Show an error after the person acts: on leaving a field they filled, or on pressing the action. A required field or choice nobody has touched is neutral, never red on first load ("Pilih metode pembayaran dulu" in red before any tap).
- Do not: Clear the form, only report errors after a full submit, or show an error before the person has done anything.
- Why: Re-entering data is the most frustrating part of a failed form. (NNGroup inline-validation research; NNGroup hostile error messages (an error before the user could have erred reads as scolding); owner blind rating 2026-11-21 of a checkout that showed the missing-method warning in red on load)
- Not when: while the user is still typing; validate after they leave the field or the format is complete
- Trade-off: early validation can nag; late validation can surprise
- Check: render the first load: no error styling before input; review

#### RX-FM-05 [Preferred] The right keyboard and autofill

- Do: Match the keyboard to the input (numeric for amounts, phone numbers, and OTP) and support autofill and paste. Accept the formats people type or paste (spaces, dashes, a country code or a leading zero) and normalize them in the product. An answer in the person's own words (a problem, a note, a reason) goes in a textarea that grows with its text: field-sizing: content, with a script that sets the height from scrollHeight where it is not supported.
- Do not: Show a text keyboard for numbers, block pasting codes, or put a written answer in a fixed box that hides what was typed past its edge.
- Why: The right keyboard removes taps and typos on phones; a person rereads what they wrote before sending, and a fixed box makes them scroll inside a scrolling page to do it. (HTML inputmode and autocomplete (one-time-code); CSS field-sizing (CSS Basic User Interface Level 4); platform input guidance; robustness principle (Postel, RFC 761, 1980): be liberal in what you accept; Parkinson's law (Parkinson 1955): work expands to the time it is given, so defaults and autofill shrink a task; ryux rule check 2026-11-13: a run that read RX-EC-03 still built a fixed five-row help field)
- Not when: free-text fields where a restricted keyboard blocks valid input (names with punctuation)
- Trade-off: inputmode varies across browsers; test on real devices
- Check: review; ryux scan: a textarea with nothing that makes it grow (static), or one that hides 8 lines past its edge (rendered)
- Machine check: `ryux scan` flags in .jsx, .tsx, and .html: a phone, OTP, or amount field by its name, id, or autocomplete (phone, tel, hp, whatsapp, otp, nominal, amount, one-time-code) with type text or none and no inputmode; once per file (warn); in .jsx, .tsx, and .html: autocomplete="off" on a field whose name, id, or type names the person's email, phone, name, or address, unless the field or its form is named for someone else (invite, recipient, member, contact); once per file (warn); a textarea in a folder where nothing makes a textarea grow with its text (warn)
- Measured: `ryux scan <url>` flags a shown textarea that, filled with 8 lines for a moment, keeps its height and hides the text past its edge (warn)

#### RX-FM-06 [Required] Submission states

- Do: On submit, prevent double submission, show progress, then show success with what happens next, or failure with the input kept and a retry.
  - While busy, the button keeps its label and adds a spinner, at the same width; a busy label that does not fit ("Mengecek…" cut to "Cek..." in a short Pakai button) is a defect.
  - After a purchase, success answers what comes next for the thing bought: where and when it is used (a gate, the doors, a pickup point), what to bring, and where to find it again. A fact the product has not given (a gate, an ID rule, a re-entry rule) is a slot marked to confirm, never an invented rule (RX-PR-02).
  - A booking or an order confirmed says whether it is paid and, if not, how and when to pay; names the person or place it is with and a way to reach them; and its primary action leads to the order in the product ("Lihat pesanan" when there is an orders tab), with a calendar or share action beside it, not in its place.
  - A form with three or more choices repeats them in one summary above the submit button ("Poli Umum · Selasa 1 Des · 09.10 · BPJS"), so the person checks what they send without scrolling back up.
- Do not: Leave the submit button live during a request, end on a blank screen, end a purchase on a receipt with no next step, or fill its next step with venue or policy rules nobody gave.
- Why: Submission is where users lose work and trust. (Nielsen heuristics 1 and 9; owner review 2026-11-15 of a concert-ticket flow (Panggung, RYUX 2.22.12, OpenCode with DeepSeek, one run; a DeepSeek review, not blind, checked by hand against the exports): the ticket had a seat and a QR code but no gate or door time; the review praised another run for venue rules that run had invented; NNGroup button states (loading keeps the label, spinner beside it); owner blind rating 2026-11-21: a promo button's busy label cut to "Cek..."; owner blind rating 2026-11-23 (FigCraft home-physio booking bench, three RYUX runs): confirmations without payment status or a way to reach the therapist, and one led by "Tambah ke kalender" while the order sat behind a text link)
- Not when: instant local saves with no network round trip
- Trade-off: more states to build and test
- Check: render the busy state at 390: the label fits; review

#### RX-FM-08 [Contextual] OTP: channel choice and paste

- When: the flow sends a one-time code
- Do: Offer SMS or WhatsApp, allow paste and autofill, and allow a resend after a short countdown.
- Do not: Lock users to one channel with a long, punishing countdown.
- Why: SMS delivery is unreliable for some users; WhatsApp is often the faster channel. (ryux reference screens)
- Not when: the channel is fixed by the provider or by regulation
- Trade-off: more channels mean more delivery paths to maintain
- Check: search_screens otp

#### RX-FM-09 [Contextual] Addresses with landmarks

- When: the form collects a delivery address
- Do: Support landmarks, block or RT/RW, and courier notes alongside the map pin.
  - With saved addresses, the change control opens the saved addresses to pick from, the current one marked; adding or editing is a second action inside it ("Tambah alamat", "Ubah"), not the only form.
- Do not: Rely on a map pin alone, or make changing the address mean retyping it.
- Why: Many Indonesian addresses are found by landmark rather than by street number. (ryux reference screens; NNGroup recognition over recall (pick from saved items); owner blind rating 2026-11-21: an address dialog that was only an edit form)
- Not when: delivery uses precise coordinates only (a pickup locker)
- Trade-off: more fields to fill
- Check: review

#### RX-FM-10 [Contextual] e-KYC: reason and guidance first

- When: the flow asks for an ID card or selfie
- Do: Explain why the data is needed and show framing guidance before opening the camera.
- Do not: Open the camera with no reason and no guidance.
- Why: People share identity data more willingly, and with fewer retakes, when they know why and how. (UU PDP No. 27/2022 (transparency); ryux reference screens)
- Not when: a returning user who has already been verified
- Trade-off: an extra screen before the camera
- Check: review

#### RX-FM-11 [Contextual] Names as people write them

- When: a form asks for a person's name
- Do: Use one full-name field unless a document or a regulation needs the parts, and then say which one.
  - Accept a single name (many Indonesians have one), long names, spaces, apostrophes, hyphens, periods, and accented letters; trim spaces instead of rejecting them.
  - When the product addresses people by name, ask what to call them instead of guessing from the first word.
  - When a real limit applies (a bank's character limit, the name exactly as on the KTP), say so at the field, before the user types.
- Do not: Require a first and a last name, reject an apostrophe or a hyphen, cap the length below real names without saying why, or make a person with one name type it twice.
- Why: A form that rejects a real name tells the person they do not fit; they type a false name or leave. (NNGroup Inclusive Design (Kendrick 2022): name fields that reject real names; W3C Internationalization: Personal names around the world; Indonesian naming practice (single names are common); written for RYUX)
- Not when: the field must match a document exactly; then say so and follow the document
- Trade-off: one field makes sorting by family name harder; store parts only when a real need asks for them
- Check: type a single name, a long name, and names with an apostrophe and a hyphen

---

### Edge cases (RX-EC) · `knowledge/edge-cases.md`

Gate area EDGE CASES. Covers data, form, network, permission, and system states beyond the happy path. Read when building data views, flows, or anything that talks to a network.

#### RX-EC-01 [Required] [Hard Gate] Critical states exist

- Do: Design the loading, empty, error, and success states of each data view and action that can be slow, empty, or fail.
- Do not: Ship only the filled, happy-path screen.
- Why: Users meet the other states often, and they are where trust is lost. (Nielsen heuristics 1 and 9)
- Check: write a matrix in the Delivery Gate: each data view or action × loading / empty / error / success → frame name, or "cannot happen: reason"; a blank cell is a FAIL; audit_ui when the ryux MCP is connected

#### RX-EC-02 [Required] Errors with a way forward

- Do: When something fails, say what happened, why if it helps, and the next action (retry, another method, contact).
- Do not: End on an error with only an "OK" button.
- Why: A recoverable error keeps the task alive. (Nielsen heuristic 9 (1994))
- Check: heuristic_eval H-09

#### RX-EC-03 [Preferred] Data volume, shape, and length

- Do: Check one item, many items, duplicates, missing fields, long names and long Indonesian words, and large amounts such as Rp1.250.000.000; paginate or virtualize long lists, and wrap or truncate with access to the full value. A field that holds a sentence or more (a title, a method, a note) grows with its text instead of hiding the rest past its edge; one that must stay one line keeps line breaks out.
  - A row of choices the person picks from (days, time slots, kinds of problem) shows every option inside the frame: wrap to a second row, or show fewer with a "Lainnya" control. An option cut at the frame edge reads as a fault, and a sideways scroll hides choices from people who do not know the gesture.
- Do not: Design only around a tidy sample of five short items, or put text that runs to sentences in a one-line field. Leave a choice half cut at the edge of the frame as the only sign that more exist.
- Why: Real data is uneven and longer than sample data, and layouts break at the extremes. (Localization practice; ryux review practice; ryux editor, research review, 2026-11-13: a one-line field hid the report's stated limitation past its edge, at 1440 and 400 px)
- Check: visual QA

#### RX-EC-06 [Contextual] Slow, timeout, offline, server failure

- When: the screen depends on network data
- Do: Keep user input, show cached data with its age, offer retry, and say plainly when the server failed versus the connection.
  - A screen whose figure changes while the person waits (a queue position, a status, a balance) draws the stale state on that screen: a banner above the figure it qualifies, saying since when the data stands ("Sinyal terputus. Data terakhir 09.15"), with retry as a button, not a small text link. A line under the send button, or a banner on the home screen only, does not cover the screen people watch.
  - A stale figure shrinks and shows its time ("Perkiraan per 09.52: tiba sekitar 10.40"); every claim the stale state makes false goes with it: "diperbarui otomatis", a live dot, a running countdown.
- Do not: Show an endless spinner, an empty screen, or lose input when the request fails. Put the stale-data notice below the figure it qualifies, or size it as a caption on a screen read outdoors.
- Why: Connection quality varies a lot between places and moments. (ryux review practice; owner blind rating 2026-12-15 (AC home service, 4 versions): every version kept the arrival time at display size offline, one kept "Diperbarui otomatis" under the offline banner)
- Check: render the offline state of each screen whose figure changes: the figure is smaller than when live and carries its time; no live claim (auto-updating, live dot, countdown) is left

#### RX-EC-07 [Contextual] Roles, access, and sessions

- When: the product has roles, permissions, read-only modes, or sessions
- Do: Design read-only and restricted states (say why an action is unavailable and who can do it, using roles that exist), and on session expiry keep the user's work and return them to the same place after signing in.
- Do not: Invent roles, show actions that fail only after the user tries them, or dump users on a login screen and lose their progress.
- Why: Users need to know whether to ask someone, and re-authentication should cost seconds, not the task. (ryux review practice)
- Check: review

#### RX-EC-09 [Contextual] Design for the person who would misuse it

- When: money moves, an account holds value (balance, points, promos, credit), identity is checked, or one person's action reaches another
- Do: Name the antipersona before the flow: the one person most likely to abuse it here (a promo hunter with many fake accounts, a thief with an unlocked phone, a scammer asking for a QRIS payment or an OTP, a family sharing one account) and what they would try.
  - Design the step that stops them where the honest user barely notices it: a confirmation that shows the recipient's name before paying, a PIN or biometric before a transfer or a paylater limit change, a cooling-off period for a new device, one promo per verified identity.
  - Say plainly what never happens: the app never asks for the OTP or PIN by chat or phone, and a refund never needs the user to pay first.
  - Give the victim a way back: report, freeze, or sign out every device, reachable from the transaction itself.
- Do not: Add friction to every step for everyone, show a recipient's full name or number to anyone who types a guess, or leave the scam path (pay first to receive) looking like a normal flow.
- Why: Fraud on payments, promos, and accounts is a daily cost of local money flows; a control the honest user barely sees is cheap, and a missing one is paid by the victim. (NNGroup UX deliverables glossary (antipersona: a user group that could misuse the product and harm target users or the business); written for RYUX)
- Check: review

---

### Content design (RX-CD) · `knowledge/content.md`

Gate area CONTENT. Covers specific copy, action labels, error messages, terminology, and locale (money, dates, natural Indonesian when the copy is Indonesian). Read when writing or reviewing any user-facing text.

#### RX-CD-01 [Contextual] Natural Bahasa Indonesia

- When: the interface or message is in Bahasa Indonesia
- Do: Write the way Indonesian users speak; keep English only for terms they already use (checkout, promo).
- Do not: Ship stiff translations such as "Silakan melakukan pembayaran Anda".
- Why: Natural language reads faster and feels trustworthy. (ryux copy principle)
- Check: audit_copy, review

#### RX-CD-02 [Contextual] Rupiah as Rp1.250.000

- When: the product shows prices in Rupiah
- Do: Write money with Rp directly before the number, dots for thousands, and no decimals for whole Rupiah, in English copy too. Other numbers (grams, percentages) follow the copy's language: 1.25 g in English, 1,25 g in Bahasa Indonesia.
- Do not: Write Rp 1.250.000, IDR 1250000, or Rp1,250,000, or mix decimal marks within one page (1,2500 g in English copy).
- Why: It is the common Indonesian form; mixed formats look careless next to prices. (PUEBI currency notation; ryux run 2026-10-02; owner blind review 2026-11-09 of the PR #39 landing rerun: Rp100,000 in English copy should be Rp100.000, and 1,2500 g read as inconsistent with English copy)
- Check: audit_copy C-07
- Machine check: `ryux scan` flags Rupiah written as Rp 1.000, Rp. 1.000, Rp1,000, Rp1.000,00, Rp1000, IDR 1000, or Rp followed by a space before a value (fail)

#### RX-CD-03 [Preferred] Specific, plain copy

- Do: Lead with the point and cut words that add length without meaning; write labels as RX-CD-12 says; use sentence case and plain lists, with at most one emoji where the channel expects it.
  - Generated text (an AI answer, a summary, a draft) answers first, sized to the question: the first sentence carries the answer, details follow in a real list, and nothing the user did not ask about (no cross-sell, no recap of the question).
  - When numbers are compared and lower is better (errors, invented policies, cost), say so beside the label ("fewer is better").
- Do not: Use vague labels ("Submit", "Learn more", "Get started" when a specific action exists), hype words ("unlock", "elevate", "seamlessly", "revolutionary", "next-generation"), emoji bullets, ALL CAPS, or stacked exclamation marks.
- Why: Specific, plain copy tells users what happens next; decoration on every line buries it and reads as generated. (NNGroup 3 C's of informational microcopy (clarity, concision, character); NNGroup button and link-label guidance; NNGroup Product-Specific GenAI Needs to Write for the Web (Dykes 2025): generated answers run long, bury the answer, and ignore what was asked; ryux run 2026-10-02: unconstrained WhatsApp copy; owner review of a benchmark video 2026-10-28: "8 vs 0, why does 0 look better?")
- Check: audit_copy

#### RX-CD-04 [Required] Errors: what, why, how to recover

- Do: Say what happened, why when it helps the user act, and how to recover, next to where it happened, without blaming the user.
  - Keep what the user entered, even when it is wrong, and point to it; never clear the field or the form.
  - Say what is needed, not that the user was wrong: "Nomor HP diawali 08 atau +62", not "Nomor HP tidak valid"; words that judge the input (tidak valid, salah, ilegal, invalid, incorrect) name no fix.
  - Size the message to the problem: beside the field for one field, a banner at the top for the page or the form, a dialog only when the work stops or data would be lost; never a dialog for one field.
  - Show a field's error after the user has finished with it (on leaving the field or on submit), not while they are still typing; check as they type only an input they are likely to get wrong, and then with guidance, not an error.
  - Name the real cause: when the fault is the service (it is down, out of quota or credit, or its key was refused), say so and do not point at the user's input or file; offer a retry only when one can succeed (a timeout, a rate limit), otherwise the manual path or who can fix it.
  - When the product does not know the cause (why an order is late, why a transfer is held), say what is known and what happens next; never supply a cause it cannot see (a busy restaurant, traffic, the bank), which is an invented fact (RX-PR-02).
- Do not: Show codes like TXN_0x8004 or "Something went wrong" on their own, write an error that only judges the input ("Format tidak valid"), open a dialog for one field's error, clear the user's input after an error, mark a field wrong before the user has finished typing, blame the user's input for a failure of the service, give a cause the product does not know ("the restaurant is busier than usual"), or offer "try again" when a retry cannot succeed.
- Why: Users can only recover from what they understand. (NNGroup error-message guidelines (Neusesser and Sunwall 2023: say what went wrong and how to fix it, avoid words that blame such as invalid, illegal, incorrect, and match the message to the error's severity, a modal only for severe errors); NNGroup An Error Messages Scoring Rubric (Neusesser and Sunwall 2023): preserve user input, avoid showing errors too early; ryux editor, research upload, 2026-11-13: with the AI account out of credit, the message said the PDF could not be read, and four other AI actions said to try again; ryux decision eval D17, 2026-11-14: a late-order message invented "the restaurant is busier than usual")
- Check: audit_copy C-04; for each error state: the input is still there, and the error appears only after the field was left or the form sent; for each failure that is not the user's (service down, quota or credit, a refused key): the message names it, and a retry is offered only when one can succeed; every stated cause comes from data the product has

#### RX-CD-05 [Required] [Quality Lock] One name per thing

- Do: Use one term for each concept across screens, buttons, and messages.
  - Use one label for each intent too: the same action is "Start" everywhere, not "Start" here and "Let's start" there.
  - Write product and brand names exactly as the brief or brand guide gives them, including the wordmark; when an older design in the file disagrees with the brief, follow the brief and say so.
  - One form of address across the flow: "Anda", or "kamu" with "-mu", never both. For a general public that includes people past 50, "Anda".
- Do not: Call the same thing "pesanan", "order", and "transaksi" on different screens, or restyle a brand name (RYUX as "ryux") because an older frame did.
- Why: Changing terms make users wonder whether it is a different thing; a misspelled brand name looks careless or fake. (Nielsen heuristic 4 (1994); ryux run 2026-10-02: pen.dev hero wordmark)
- Check: review

#### RX-CD-09 [Contextual] Dates, times, and numbers in Indonesian form

- When: the product serves Indonesian users, in Bahasa Indonesia or in English copy written for them; other markets follow their own locale
- Do: Write dates as 2 Okt 2026 or Jumat, 2 Oktober 2026; times as 14.30 in 24-hour form, with WIB, WITA, or WIT when the time zone matters; decimals with a comma (1,5) and thousands with a dot (12.500); phone numbers as +62 812-3456-7890. English copy for Indonesian users keeps these number forms (Rp67.000, 1,2 km), so the same value never reads two ways in one product.
  - In interface copy (buttons, headings, lists, cards, prices, counts, steps), a specific number is a digit, also at the start of a line: "3 langkah", "2 hari kerja", not "tiga langkah". A number that is not exact stays in words ("ribuan penjual", "puluhan kota"). Long editorial text (an article, a blog post) may follow PUEBI and spell out a number of one or two words.
- Do not: Write 10/02/2026, 2:30 PM, or 1.5 in copy for Indonesian users, in either language, or spell out a specific number in interface copy ("tiga langkah").
- Why: Slash dates are ambiguous and English number formats read as foreign or as the wrong value. (NNGroup Show Numbers as Numerals When Writing for Online Readers (Nielsen 2007): digits for specific facts, even at the start of a line, words for vague amounts; owner decision 2026-11-26: digits in interface copy, PUEBI for long editorial text; PUEBI number and time notation; id-ID locale conventions; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): "1.2 km" in English copy for a Yogyakarta app)
- Check: audit_copy C-08
- Machine check: `ryux scan` flags dates as 10/02/2026 and times as 2:30 PM in Indonesian copy (lang id, id-ID, Rupiah, or Indonesian words in the folder); test files are skipped (warn)

#### RX-CD-10 [Contextual] A FAQ answers questions people ask

- When: The page has a FAQ or help section.
- Do: Take the questions from support data, sales calls, the brief, or the product's docs, and answer them with the product's real policies; mark an answer that nobody has confirmed as [CONFIRM].
- Do not: Fill a FAQ with template questions ("Is it secure?", "Can I cancel anytime?") or answer with policies nobody decided.
- Why: A template FAQ answers nothing, and an invented answer becomes a promise someone has to keep. (pattern also in anti-slop (MIT) R-28; written for RYUX)
- Check: review

#### RX-CD-11 [Preferred] Tone fits the moment, voice stays

- Do: Set a tone profile once, from the brand and the users, on four scales: formal to casual, serious to funny, respectful to irreverent, matter-of-fact to enthusiastic; add a few tone words and the anti-tone words to avoid ("hangat, tidak sok akrab").
  - Take it from the Voice and tone field in DESIGN.md when it is set. When it is blank, infer it from the product's existing copy or brand docs, label it inferred in Assumptions, and keep it out of DESIGN.md until the user confirms it: copy that is live is observed, not a brand rule.
  - Keep the voice the same everywhere and shift the tone with the user's state: matter-of-fact and serious for errors, money, and waiting; brief for success, where a check mark already says it worked ("Alamat disimpan", without "berhasil" unless the voice wants the warmth); warmer only in onboarding and empty moments.
  - Add personality only where it costs no clarity or length: clarity first, concision second, character third.
  - Where trust decides the choice (money, insurance, health, identity), lean serious and plain over playful: trust moves people far more than friendliness does.
  - Humour never takes the job of a heading or a label: a witty headline still says what is below it.
  - On a landing or marketing page, where the reader decides whether to remember the product, give the hero line and one or two signature lines (a section heading, the sign-off) a voice only this product has: build each from a fact in the brief (its name, place, hours, or ritual), so no other product in the category could sign it, and keep every other line plain; a signature line that would fit any competitor is rewritten.
- Do not: Joke in an error or a payment failure, cheer on a routine save, or switch between "kamu" and "Anda" across screens, write a pun headline that does not say what the section is, or ship a landing page whose every line would fit any competitor ("Where there's smoke, there's us" on a home-security page).
- Why: The same words feel caring in one moment and careless in another; tone measurably changes how users judge a product. (NNGroup tone-of-voice dimensions (four dimensions; tested tone profiles); NNGroup 3 C's of informational microcopy; NNGroup The Impact of Tone of Voice on Users' Brand Perception (Moran 2016, survey of 100 US users): trustworthiness explained about 52% of the variation in willingness to recommend and friendliness only about 8% more; a playful auto insurer was rated friendlier but less trustworthy; pun headlines read as corny and failed to say what was below; owner blind review 2026-12-10 (record-shop landing, 4 pages): the pick's sign-off "See you at dusk*" came from the shop's name, and the tidiest page scored honest 5 but was called forgettable; ryux corpus 2026-12-11 (31 landing pages): AI-copy tells already near zero in RYUX copy, so the gap is voice, not slop)
- Not when: the brand guide already defines the tone; follow it
- Trade-off: a sober tone in serious moments gives up some brand flavour
- Check: review against the Voice and tone field in DESIGN.md; a profile taken from existing copy is labeled inferred

#### RX-CD-12 [Required] Labels say what happens

- Do: Start a button with a verb and name the result ("Bayar Rp45.000", "Simpan alamat", "Lanjut ke pembayaran"), in about four words or fewer.
  - Make a link meaningful on its own, as if it is the only thing read: specific ("Lihat syarat promo", not "Selengkapnya"), front-loaded, and sincere: the screen it opens is the one it promised.
  - Labels on a scale, axis, or slider name what its control moves along, nothing else.
  - Front-load headings, list items, and notification titles too: the first two words (about 11 characters) carry the meaning, so a scanning eye that reads only them still knows what the line is about; no stock openers ("Selamat datang di", "Yuk", "Ayo", "Introducing", "Welcome to").
  - Keep a label and the title of the screen or dialog it opens the same words (RX-CD-05).
- Do not: Use "Submit", "OK", "Klik di sini", "Selengkapnya", or "Get started" when a specific action exists, or a label that promises one thing and opens another ("Lihat detail & pesan" that opens a contact form).
- Why: Users read the label, not the text around it; a label that breaks its promise costs trust on the next tap. (NNGroup better link labels (4Ss: specific, sincere, substantial, succinct); information scent (Pirolli and Card 1999; NNGroup): people follow the label that seems to lead to their goal; NNGroup UI copy guidance on command names; NNGroup button and link-label guidance; NNGroup First 2 Words: A Signal for the Scanning Eye (Nielsen 2009); owner blind rating 2026-12-11 (record-shop landing): a 1970s–1990s axis above genre dividers read as a timeline the control was not)
- Check: audit_copy; read only the first two words of each heading, list item, and link: each still says what it is about; read each scale's labels against what its control moves
- Machine check: `ryux scan` flags a link or button whose whole text is generic (Selengkapnya, Klik di sini, Learn more, Read more, Click here, Submit), with no information scent (warn); a heading that opens with a stock phrase (Selamat datang di, Yuk, Ayo, Welcome to, Introducing), so its first two words carry no meaning (warn)

#### RX-CD-13 [Required] Empty states teach and lead

- When: a list, search, inbox, or dashboard can be empty
- Do: Show an empty state only after loading has finished, and say plainly that nothing is here yet.
  - Tell the user what will appear here and how to fill it, in brief, explicit steps ("Simpan tempat favorit dengan ikon hati, nanti muncul di sini").
  - Give one direct action that starts that task, and keep a no-results state apart from a first-use state: name the active filters and offer to clear them.
  - A panel that fills only after a choice holds one prompt line until then, not the height of its filled state.
- Do not: Leave the area blank, show "Belum ada data" alone, flash an empty state while data is still loading, or describe what to do without how.
- Why: An empty area is the moment users learn what a feature is for; a premature or bare message reads as broken. (NNGroup designing empty states in complex applications (system status, learning cues, direct pathways); owner blind rating 2026-12-11 (record-shop landing): an empty "Pick a section" box held a large blank before any choice)
- Trade-off: each empty state needs its own copy and action
- Check: review; the view × state matrix (RX-EC-01)

#### RX-CD-14 [Contextual] Notifications and permission requests earn their place

- When: the product sends push notifications or asks for a device permission
- Do: Make each notification self-sufficient: what happened, what the user needs to do, and when ("Paketmu tiba besok, 10.00–12.00"), understandable without opening the app.
  - Combine bursts into one notification and send only what the user would want, with notification settings inside the app.
  - Ask for a permission in context, after the user has seen the value, and say what they get in plain words ("Izinkan lokasi untuk melihat tempat baca terdekat").
- Do not: Ask for notifications on first launch, promise "pengalaman yang lebih baik", send several alerts at once, or truncate the one fact that matters.
- Why: Notifications compete with everything on the phone; an irrelevant or unclear one gets the whole channel turned off. (NNGroup mobile push-notification mistakes; NNGroup permission-request design considerations)
- Not when: the operating system or a regulation sets the wording
- Trade-off: fewer notifications means fewer re-engagement chances
- Check: review

#### RX-CD-15 [Required] The user's words and order

- Do: Use the words, phrases, and concepts your users use, taken from the brief, support tickets, research, or the market's own apps, not the team's internal or system terms ("Saldo", not "Wallet balance ledger"; "Pesanan", not "Order entity").
  - Put information in the order people expect from the real world: an Indonesian address from street to province, a receipt from items to total, a schedule from date to place.
  - Explain a term that cannot be avoided where it first appears, in one line.
  - A brand concept or metaphor stays in the visuals and the headline at most; labels, step names, and calls to action use the plain word for the action ("Step 1", "Download the app", not "Row 1", "Start your first row").
- Do not: Show database field names, status codes, internal feature names, or a translation of the team's English jargon ("Disbursement pending", "Status: PROCESSING_2").
- Why: Users should understand a screen without looking up a word; a term from the system's model makes them translate before they can act. (Nielsen heuristic 2 (match between the system and the real world); NNGroup 10 usability heuristics; owner blind review 2026-11-08 of a RYUX landing page ("rows woven" as a UI label added load) and owner-reviewed rating 2026-11-13 of a RYUX landing rerun (labels "ROW 1-4" and the call to action "Start your first row" lost production plausibility, 3 against 4))
- Not when: an expert tool whose users share the domain's technical terms; use their terms
- Trade-off: the user's word may differ from the term the code and the team use, so the two need a written mapping
- Check: heuristic_eval H-02

#### RX-CD-16 [Contextual] Help where the question comes up

- When: a task has a step users may not understand on their own (a fee, a verification, a setting with consequences)
- Do: First make the step clear enough to need no help; when it still needs some, put it in context at that step (a line of helper text, a tooltip, an info sheet), not only in a help centre.
  - Write help as concrete steps for the user's task, and make longer help searchable by the words users type.
- Do not: Send users to a generic FAQ or a help centre home for a question about one field, or explain the interface instead of the task.
- Why: Help is read only at the moment of doubt; help elsewhere is help nobody finds. (Nielsen heuristic 10 (help and documentation); NNGroup 10 usability heuristics; paradox of the active user (Carroll and Rosson 1987): people start using a product before reading any instructions, so help sits where the question comes up)
- Trade-off: help in context adds text to the screen; keep it to the steps that need it
- Check: heuristic_eval H-10

#### RX-CD-17 [Required] Choices are framed honestly

- Do: Write each option as the person's own intent in plain words ("Lewati", "Tidak, terima kasih"), say what each one costs or gives, and leave paid add-ons unchecked: insurance, protection, a tip, a donation, or a subscription is opted into, not out of.
  - Show the options with equal clarity; the option the business prefers is primary only when it is also the user's likely goal (RX-PR-03).
  - Make the copy match what the interface does: "Gratis" is free, and "Batalkan kapan saja" is a tap away.
- Do not: Shame the decline ("Tidak, saya tidak mau hemat"), push with a loss ("Kamu akan kehilangan semua keuntungan") when nothing real is lost, pre-check a paid add-on, or hide the decline as a faint link.
- Why: Framing changes what people choose; a choice won by pressure costs trust and comes back as complaints, refunds, and churn. (NNGroup Interface Copy Impacts Decision Making; Thaler and Sunstein, Nudge (2008): choice architecture; RX-AS-04 (no fake urgency); RX-IX-05 (full cost before commitment); written for RYUX)
- Check: review every choice screen: the labels, the defaults, and the way to decline

#### RX-CD-18 [Preferred] Every line earns its words

- Do: Give each line one job (inform, influence, or interact) and cut the line that has none; then cut the words that do not serve that job.
  - Helper text adds what the label cannot say: a format, a limit, a reason, or a consequence; text that restates the label in more words is cut ("Jumlah AC" needs no "Masukkan jumlah AC yang ingin diservis").
  - Cut filler: favour-granting verbs ("memungkinkan Anda", "allows you to"), stock openers ("Kami memahami bahwa", "Perlu diketahui bahwa", "We understand that"), empty intensifiers ("sangat", "benar-benar", "very", "really"), and fancy words where a plain one exists.
  - Budget the words on a task screen: a helper line about 12 words or fewer, a block about 50 words or fewer on a phone; longer text goes behind a named disclosure (RX-UX-16).
  - Plain words are not more words: a simpler sentence is also a shorter one.
  - Size the copy to the job, not always small: microcopy (under 3 sentences) guides a step; short-form (2 to 3 paragraphs, one idea) explains one thing; long-form (3 or more paragraphs under headings, the point first) carries terms, policies, and steps where the detail decides trust (paylater terms, how e-KYC data is used, refund rules). There a bite-sized summary reads as hiding something: keep the short summary on top and the full text under it.
  - Format long-form so it stays scannable and calm on the page: a summary set apart under its own heading, chunks under headings that say what they hold (RX-CD-21), secondary detail in accordions or behind in-page links, bold on the key phrase only (about 30% of the text at most), short bullets that lead with a bold word when they run long, a callout for the one fact people must not miss, and informational visuals (a table, a diagram, a real photo) instead of decorative ones.
- Do not: Explain every label, open with a courtesy sentence, or stack two lines that say the same thing in different words.
- Why: People read about a fifth of the words on a page and more text lowers how much of it they read; concise copy made a site measurably easier to use, so every extra word costs the one that matters. (NNGroup How Little Do Users Read? (Nielsen 2008); NNGroup Concise, SCANNABLE, and Objective (Morkes and Nielsen 1997: concise text 58% more usable); NNGroup Cringeworthy Words to Cut from Online Copy (Loranger 2016); NNGroup The 3 I's of Microcopy (Dykes, Moran, and Kaley 2025); NNGroup UX Copy Sizes: Long, Short, and Micro (Dykes 2025): only long-form carries complex detail, and bite-sized copy can create distrust when people read to commit; NNGroup 5 Formatting Techniques for Long-Form Content (Wang and Chan 2023): summaries, sparing bold (no more than 30% of the text), concise bullets, callouts, and informational over decorative visuals helped comprehension and engagement; owner review of the Sejuk bland test 2026-11-07 ("terlalu wordy"))
- Not when: terms, policies, and help that people read to decide or to fix something; those get long-form under headings, with the word budget applied per line, not to the whole text
- Trade-off: a terse screen can leave out a reason a first-time user needed; test it with one
- Check: for each line: name its one job; flag helper text that repeats its label's nouns and adds no format, limit, reason, or consequence; count words per helper line and per block; ryux scan warns on filler phrases
- Machine check: `ryux scan` flags filler phrases in visible text (memungkinkan Anda, kami memahami bahwa, perlu diketahui bahwa, allows you to, enables you to, we understand that) (warn)

#### RX-CD-19 [Preferred] Claims the page can prove

- Do: Describe the product with facts, not praise: each adjective about the product or the company is backed by a fact on the same screen ("cepat" by "teknisi datang dalam 2 jam" only when that is promised), or it is cut.
  - Superlatives ("terbaik", "tercepat", "termurah", "nomor 1", "best", "fastest") need a source the brief gives; without one, write the fact that would have earned them.
  - A struck-through price names what it is ("Harga baru Rp120.000" beside a used copy); an unexplained crossed-out price reads as a discount the seller never gave.
- Do not: Write marketing adjectives into task screens, or claim to be the best, fastest, or cheapest without a source.
- Why: Readers discount promotional language and trust the page less for it; objective copy alone made a site measurably easier to use. (NNGroup Concise, SCANNABLE, and Objective (Morkes and Nielsen 1997: objective text 27% more usable, all three together 124%); RX-AS-07 (claims match the evidence); RX-AS-01 (no invented metrics); written for RYUX; owner blind review 2026-11-18 of the Rak FigCraft A/B (secondhand books, Yogyakarta; no skill vs RYUX, one run each): a crossed-out Rp 120.000 above a secondhand price with no reference)
- Not when: a quoted, sourced award or ranking, shown with its source
- Trade-off: factual copy can read flatter than praise; the brand's voice carries the character (RX-CD-11)
- Check: list each adjective about the product; each has a fact on the screen or a source in the brief; ryux scan warns on superlatives in markup
- Machine check: `ryux scan` flags superlative claims in visible text (terbaik, tercepat, termurah, nomor 1, #1, the best, fastest, cheapest, world-class) (warn)

#### RX-CD-20 [Contextual] An unfamiliar unit comes with its everyday value

- When: the page or screen shows a quantity in a unit the audience does not count in daily (grams of gold, units of a fund, points, kWh) to people who are new to it
- Do: Show the unit's value in money the reader knows beside it ("2,418 g (Rp4.836.000)" as sample data), in the copy's number form (RX-CD-09).
  - Give the unit the precision a beginner reads, not the ledger's: fewer decimals in the headline number, the full precision in the history or detail where it is checked.
  - One number is the hero of a page or screen; other sample quantities are smaller, not the same size repeated in every section.
  - A conversion rate, price, or fee behind the money value is a fact or an open rule (RX-PR-02); sample data shows the format, not a promised rate.
- Do not: Lead with a four-decimal unit alone (2.4180 g) for first-time users, or repeat large sample numbers in every section until none of them leads.
- Why: A beginner cannot judge a quantity in a unit they do not use, and precise decimals read as technical and intimidating; the money value answers "how much is that?". (NNGroup: speak the users' language (match between system and the real world, heuristic 2); owner blind review 2026-11-08 of the Raja Emas landing rerun (RYUX 2.22.5, docs/benchmarks/landing-gold): a 2.4180 g hero could intimidate beginners, show the Rupiah value too; repeated large numbers (2.4180, 5.0000, 0.1000) weakened the hierarchy)
- Not when: an expert tool whose users count in the unit (a trading desk, a lab), or a ledger or receipt where the exact value is the point
- Trade-off: a second number beside the first; keep it quieter than the unit
- Check: each unfamiliar unit on screen has its money value beside it; headline precision; one hero number per screen

#### RX-CD-21 [Preferred] The point first, in sentences people read at a glance

- When: copy longer than a label: a description, helper text, an explanation, an onboarding or landing section, a help article, a generated answer
- Do: Put the point first and keep each sentence easy to read on the first pass.
  - Inverted pyramid: the first sentence of a block, and of each paragraph, carries its point; detail and background come after, most useful first.
  - One idea per sentence, no more than 15 to 20 words, in everyday words the audience uses; split a sentence that stacks clauses ("yang ... sehingga ... karena ..."). Mostly active ("Kami kirim kode ke nomor Anda"); passive is fine when the thing acted on is what the reader looks for, as in a heading ("Pesanan dikirim hari ini").
  - Join two facts with a comma, a label and its value, a new line, or words ("4 Des, 3 barang"), never a middle dot or a long dash between them ("4 Des · 3 barang", "Bu Sri — kasbon"): that join marks generated copy.
  - A heading names its topic and still makes sense read alone (in a list of results, a notification, a table of contents): no empty heading ("Overview", "Info lainnya"), no idiom, pun, or slogan in place of the topic.
  - Text longer than a few sentences is chunked: meaningful subheadings people can scan down, and a real list for items, steps, or options, not a list written as a paragraph.
  - Reading level: English copy for a general audience aims at about grade 8, and for an expert or business audience at about grade 12, measured with a readability formula as a rough guide. Bahasa Indonesia has no validated grade formula: judge it by sentence length, everyday words, and terms the audience knows, never by an invented score.
- Do not: Open with background, a courtesy sentence, or the history before the point; pack two ideas into one sentence with several clauses; write a clever heading that does not say what the section is; or report a reading score for Indonesian copy.
- Why: People scan and read little: they take the first sentence and the subheadings, and stop when those do not answer them. Clear text is understood and remembered better, by experts as much as by everyone else. (NNGroup Inverted Pyramid (Schade 2018); NNGroup Legibility, Readability, and Comprehension (Nielsen 2015: grade 8 for a broad audience, about grade 12 for an educated or B2B one; formulas measure word and sentence length, not comprehension; a B2B rewrite raised recall from 33% to 65%); NNGroup Text Scanning Patterns (Pernice 2019: layer-cake scanning follows meaningful subheadings; walls of text are barely read); NNGroup Headings Are Pick-Up Lines (Loranger 2015: headings work out of context, no cute words or idioms); NNGroup Passive Voice Is Redeemed for Web Headings; NNGroup Plain Language Is for Everyone, Even Experts (Loranger 2017: sentences no more than 15 to 20 words, one idea per paragraph); NNGroup UX Writing Study Guide (Kaley 2024))
- Not when: a legal text whose wording is fixed; an expert tool whose users share the domain's terms (keep their terms, still the point first)
- Trade-off: the point first can feel abrupt in a brand story; keep the story after the point, not before it
- Check: review: read the first sentence of each block and each heading alone: each says the point or the topic; flag sentences with more than one idea or over 20 words; flag lists written as paragraphs; for English copy, a readability formula as a rough guide, not a pass or fail
- Machine check: `ryux scan` flags a sentence in visible text longer than 20 words (NN/g ceiling 15 to 20) (warn); visible text joined by a middle dot or a long dash with spaces around it ("4 Des · 3 barang", "Bu Sri — kasbon"), once per file with the count (warn)

---

### UI design (RX-UI) · `knowledge/ui.md`

Gate area UI. Covers the visual system of a product: hierarchy, type, layout, density, color, containers, icons, visual language, and detail craft. Read when doing visual design or visual refinement.

#### RX-UI-01 [Required] [Quality Lock] Hierarchy follows priority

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

#### RX-UI-03 [Preferred] [Quality Lock] One spacing and type scale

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

#### RX-UI-04 [Preferred] [Quality Lock] A palette with roles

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

#### RX-UI-05 [Preferred] Layout from content, not a template

- Do: Choose the layout from the content, the task, and the reference screens. Set the balance on purpose: symmetric for calm, focused screens, asymmetric for dynamic ones. On the render, check that visual weight is distributed, counting element size and not only the number of elements, with no side left empty or heavy without a reason. A tall empty band between two blocks of one screen is weight left on one side: move the blocks together, give the space a job, or let the content fill it.
- Do not: Default to hero, three feature cards, and a logo wall, or leave a tall empty band in the middle of a screen (a bag whose summary floats far below its items).
- Why: Template layouts look interchangeable and hide what is specific to the product. (ryux unslop principle; NNGroup principles of visual design (balance); owner review 2026-11-16 (Figma, Rak New-6): empty gaps in several screens; owner review 2026-11-18 (Figma, Rak-8, "agak slop" after the audit said 0 fail): about 150 pt between the bag's delivery card and its summary, and the lower 40% of the confirmation empty)
- Not when: a standard pattern users expect fits the content (a settings list, a table); familiarity is the right choice
- Trade-off: custom layouts cost design and build time
- Check: review; in Figma, the audit flags an empty band of 96 pt or more between blocks

#### RX-UI-10 [Preferred] Visual language is chosen, not defaulted

- Do: Derive the art direction from the brand, the audience, the product context, and reference screens, and write it as a Visual Brief (template in knowledge/imagery.md) (objective, concept, composition, color, material, lighting, motion, avoid) before designing an expressive surface or generating images, 3D, or motion.
  - For a new product, decide the brand direction before the tokens, task UI included: palette, type, and shape follow from the product's character (fast, warm, trusted, and so on), not from the one accent that passes contrast. Check the temperature against the place and the goods: a secondhand bookshop read cold in pale lavender and royal blue.
  - With no visual direction in the brief or DESIGN.md, discover it with the user before building: three directions, one chosen (RX-UI-26).
- Do not: Reach for the category cliché (coins, money rain, floating dashboards, or gradient blobs for fintech; generic 3D characters for any app), write an image prompt without a brief (role, concept, composition), or decline the category default by retreating to a neutral surface (cream or white, ink, one muted accent, no imagery): declining a look is not choosing one. Do not reach for the current AI default for anything handmade or bookish either (deep green, terracotta, and an editorial serif) without a reason from this product.
- Why: A default visual language makes the product interchangeable with its competitors. (art direction practice; RX-AS-05 purpose gate; owner review 2026-10-27: a food-delivery build "too plain, no illustration" from a DESIGN.md with no visual direction; owner blind review 2026-11-18 of the Rak FigCraft A/B (secondhand books, Yogyakarta; no skill vs RYUX, one run each): the no-skill flow used deep green, terracotta, and an editorial serif, rated tidy but without identity; the RYUX flow's lavender and royal blue read cold for a secondhand bookshop)
- Not when: an existing brand system already defines the visual language; follow it
- Trade-off: a brief takes time before any image exists
- Check: the Visual Brief; review
- Measured: `ryux scan <url>` flags visual tells, once per page: a blue-to-purple gradient behind a large area, prose set in monospace, or an italic serif word inside a display heading (warn)

#### RX-UI-26 [Preferred] With no direction given, discover three and let the user choose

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

#### RX-UI-31 [Preferred] A palette is built from roles, not picked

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

#### RX-UI-33 [Required] A direction moves to a new surface by its brand layer, not its mockups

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

#### RX-UI-14 [Preferred] [Quality Lock] Type that is set, not only sized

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

#### RX-UI-15 [Preferred] [Quality Lock] Detail craft

- Do: Center icons on the optical middle of the text beside them and size them to its line-height, with each icon's glyph centered in its own box (drawn on the set's full grid, or constrained to the center), so an icon that is centered by its box is centered by what you see; take every icon from one set and match its stroke to the type weight, the same stroke at every icon size (resize an icon, never scale it, or draw a master per size), in colours from the palette's roles; right-align (or decimal-align) number columns; take borders, dividers, radii, and shadows from a small token set; lift an overlay (sheet, dialog, toast, a card over a scrim) from what is under it with one elevation token or a border, since the scrim alone does not separate a pale card from a pale page; truncate long text on purpose, with the full value still reachable (a tooltip, a detail view, or wrapping); give buttons that share a row one height, their labels one line, and an icon in each or in none; give every styled <select> appearance: none with a chevron from the icon set inset from the right edge (at least the field's horizontal padding, typically 12 to 16 px) and right padding wide enough that the label clears the glyph; keep the same edge inset and text clearance for any text field or dropdown trigger with a leading or trailing icon or arrow.
- Do not: Let icons sit high or low against their labels, leave a glyph in a corner of its icon box, mix icon sets or stroke weights (a scaled icon changes its stroke), give icons near-duplicate colours, center amounts in a table, invent a one-off shadow for one card, leave a styled <select> with the browser's flush right caret, or place a trailing or leading icon or arrow flush against a field's border with no inset or text clearance.
- Why: Each detail is small; together they are what makes a screen look made rather than generated. (Bringhurst (figures and alignment); Apple HIG and Material iconography (optical size and alignment); NNGroup icon usability (Harley 2014), icon classification (Nielsen 2014), imagery in visual design (Krause 2023): one stroke, size, corner, and fill per set; owner review 2026-10-17: wrong tab icons in withryux.pen; owner review 2026-11-06 (Figma, Sejuk rerun): icon strokes 1.17 to 2.04 from scaled instances and eight icon colours, two of them near-identical greys; owner review 2026-11-13 (Figma design-system trial): the plus glyph sat in the top-left of its 20 px box, so the icon in "Tambah barang" read high and left of its label; owner review 2026-11-18 (Figma, Rak-8, "agak slop" after the audit said 0 fail): "Save QR" sat higher than "Share" beside it and had no icon; owner review 2026-12-26: AI-generated dropdowns and fields with icons often leave the native <select> caret or trailing icon flush against the right edge with no padding)
- Check: render inspection at 390 and 1280: icon center within 2 px of the text center; column alignment; in Figma, the design system listing (capabilities/design-deliver.md): icon strokes, icon colours, and icons whose glyph is off the center of their box; the Figma audit compares buttons in one row; styled <select> uses appearance: none with an inset chevron and clearing right padding, and icons inside fields and dropdown triggers keep an edge inset and text clearance (ryux scan)
- Machine check: `ryux scan` flags in .jsx, .tsx, and .html: a styled single-line <select> with no appearance: none (or appearance-none) in a folder that does not reset select appearance globally, leaving the browser's native caret flush against the right edge (warn)
- Measured: `ryux scan <url>` flags a styled <select> keeping the browser's flush native caret, a <select> background-image arrow flush right or without clearing right padding, or a trailing or leading icon or arrow inside a field or dropdown trigger under 8px from the border or overlapping the field's text padding (warn)

#### RX-UI-20 [Preferred] An icon means one thing, and says it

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

#### RX-UI-35 [Contextual] Translucent surfaces stay readable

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

#### RX-UI-36 [Preferred] A selected option looks chosen, not pressable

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

#### RX-UI-37 [Preferred] The step indicator stays quiet

- When: a multi-step flow shows progress (a stepper, step dots, a progress bar)
- Do: Show the current step and how many are left in a plain, small form ("Langkah 2 dari 3", a thin bar, simple dots) that sits above the task and takes less weight than the screen's title and its options (RX-UX-02).
  - The brand's signature goes where there is room for it (a success screen, an empty state, the brand band, RX-UI-33), not into a control people read at every step.
- Do not: Turn the stepper into the screen's decoration (waves, illustrated tracks, large numbered badges) so it pulls the eye before the task does.
- Why: The indicator answers "how far am I" at a glance and is read on every step; decoration there competes with the choice the screen exists for and is seen so often it becomes noise. (Nielsen heuristics 1 (visibility of system status) and 8 (aesthetic and minimalist design); NNGroup wizards (show the steps and where the user is); visual hierarchy (RX-UI-01); written for RYUX)
- Not when: a single-step task; an onboarding where the progress itself is the story
- Trade-off: the brand shows less on the task screens
- Check: squint test on each step: the eye lands on the title or the options before the step indicator

#### RX-UI-38 [Preferred] The first screen shows there is more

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

#### RX-UI-41 [Contextual] The thing being worked on is the picture, and its state shows on it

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

---

### Imagery and motion (RX-UI) · `knowledge/imagery.md`

Gate area UI. Covers art direction, composition, expressive surfaces, motion, asset sourcing and provenance, and delight. Read when the work has photos, illustration, 3D, motion, or an expressive surface (hero, landing, onboarding, empty state, brand moment).

#### RX-UI-07 [Contextual] Imagery has a job and is what it claims

- When: the design uses photos, illustration, or 3D
- Do: Name each visual's job in one line: explain, orient, demonstrate, set the emotion, carry the identity, give context, or tell the story. Use real product screens or clearly illustrative art.
  - A photo of the item the buyer will receive (a secondhand copy, a used phone) is evidence of its condition: give it a real-photo slot with a gallery and zoom, and mark an illustrated stand-in with a Placeholder annotation. Gallery dots promise photos that exist.
- Do not: Add a visual because the hero looks empty, or present a stock photo of a stranger, or a generated image, as a real customer or product screen.
- Why: A visual without a job competes with the content; borrowed faces and fake screens imply things that do not exist. (ryux run 2026-10-02: pen.dev landing without ryux; RX-AS-05 purpose gate; owner blind review 2026-11-18 of the Rak FigCraft A/B (secondhand books, Yogyakarta; no skill vs RYUX, one run each): the seller's photo of a copy drawn as an illustration, and gallery dots on a detail page with one image)
- Not when: pure illustration that clearly is not a photo of a customer
- Trade-off: real product screenshots age quickly and need updating
- Check: review

#### RX-UI-09 [Contextual] Composition leaves room for the content

- When: a visual sits next to or behind text or actions
- Do: Place the visual's focal point away from the headline and the primary action, keep text contrast over the image, and check the crop at every target width. On expressive surfaces, try three compositions first (subject left, subject right, centered or full-bleed) and choose by focal point, hierarchy, negative space, relation to the copy, and balance.
- Do not: Put the subject's focal point behind the headline, or let a crop cut the subject or the text at narrow widths.
- Why: The eye goes to the strongest focal point first; when it fights the headline, neither is read. (visual hierarchy (RX-UI-01); WCAG 1.4.3 contrast (RX-A11Y-01))
- Not when: a full-bleed visual with no text over it
- Trade-off: less freedom to place the subject
- Check: render at each width; review

#### RX-UI-11 [Contextual] [Quality Lock] Motion earns its level

- When: the design adds motion or transitions
- Do: Classify each motion: L1 state feedback, L2 component transition, L3 page transition, L4 storytelling, L5 decorative; the higher the level, the stronger the reason it needs.
  - Weigh how often people see it: a surface opened many times a day (menu, dropdown, tabs, list selection) gets a short transition that can be interrupted, about 150 to 250 ms of opacity with a small scale or a few pixels of movement from its trigger, and only a keyboard-opened command palette or shortcut appears at once; standard transitions belong to occasional surfaces (modal, drawer, toast), and expression to rare or first-time moments, where a completed payment or a first success may celebrate once without moving the amount.
  - When a control changes what is shown (tabs, segmented control, filter), the content moves with it: the indicator slides by transform and the panels cross-fade with a few pixels of travel in the same direction, together.
  - Take timing and easing from one motion personality, define them once as motion tokens, animate transform and opacity rather than layout properties, and honor reduced motion (RX-A11Y-08).
  - Anything that opens and closes (menu, popover, dialog, drawer) uses transitions that can reverse halfway, so a close or reopen mid-animation turns back from where it is, and it closes no slower than it opened.
  - Time each motion by its size and the distance it travels, then tune it to the motion personality: simple feedback (a toggle, a checkbox) about 100 ms; a component or a modal entering about 200 to 300 ms; 400 ms only for a large move across a large screen; near 500 ms, task UI reads as waiting. What leaves takes a little less than it took to enter. Ease out what enters; ease in or in-out can suit what leaves; linear only for loops and progress.
  - Match the motion to who started the change: a change the user made and is watching moves fast and short; a change they did not ask for (a new message, a background update) arrives slowly with little or no change of position, as a fade; only something they must act on now may move to catch the eye. Never shift text someone is reading.
  - One movement holds attention at a time: no two animations compete on screen; on an expressive surface, motion the visitor starts by touching an object (RX-UI-39) does not count as competing. Items that enter together stagger by about 30 to 50 ms, the most important first, and the whole sequence stays within about 500 ms on task UI.
  - Animate a change the user would otherwise miss (a cart count far from the button they pressed), and let direction carry meaning: slide for forward and back in a process, zoom in to go deeper and out to go up a level, a sheet that rises can be pulled down. Motion never stands in for a visible label.
  - Hand motion off as a spec: per element, the trigger, the properties that change, the duration in ms (not frames), the delay, the easing in the platform's form (cubic-bezier for CSS, named curves on iOS and Android), and what reduced motion shows instead; a video supports the spec, it does not replace it.
  - L1 feedback is part of building a control, not a choice to offer: a button, link, or card that changes colour or shadow on hover or press gets a short transition on those properties (about 150 ms, ease-out), with hover styles only where hover exists (@media (hover: hover)). A press that changes size stays under 100 ms. Do not ask about it or list it.
- Do not: Animate everything, give a surface people open many times a day an entrance longer than about 250 ms or one they must wait for, move a tab indicator while the panel content snaps, freeze it with no transition at all when a short one would show where it came from, repeat a celebration, play an open-only keyframe animation on something people can close or reopen at any moment, use one generic duration and easing (transition: all 0.3s) everywhere, let decorative motion delay content or input, move data the user is reading (a balance, an amount, a table value) for effect, run two animations at once that compete for attention, slide or bounce in a change the user did not ask for, or hand off motion as a video alone.
- Why: Motion directs attention; unearned motion steals it from the task and can make some people unwell. (NNGroup animation and usability guidance; WCAG 2.3.3 animation from interactions; frequency check: pattern also in emilkowalski/skills (MIT) find-animation-opportunities; reversible open and close: pattern also in emilkowalski/skills (MIT) animate; default timing, press state, and still data: pattern also in appllama-app-design-skill (MIT); short transitions on frequent surfaces, content that moves with its control, and one celebration on rare moments: ryux owner blind ratings 2026-10-18 (explore-judge Part C, motion-loosen round 1) and hero-finance follow-up; durations by size and distance, shorter exits, easing, motion matched to who started the change, one movement at a time, change blindness, direction as meaning, and the motion spec in ms: NNGroup Animation Duration and Motion Characteristics (Laubheimer 2020), The Role of Animation and Motion in UX (Laubheimer 2020), and Animation for Attention and Comprehension (Harley 2014; motion captures attention: Pratt et al. 2010); stagger timing: Material motion, pattern also in owl-listener/designer-skills (MIT) motion-system; all written for RYUX; owner sheet 12 (2026-11-24): hover with no transition rated polish, not a finding (0 of 6), so it is written into the build; a part a flag shows with a cut, rated real 3 of 3)
- Not when: L1 feedback on standard controls that follows the platform defaults
- Trade-off: fewer flourishes on marketing pages
- Check: review; reduced-motion test; for a handoff, the motion spec per element
- Machine check: `ryux scan` flags a transition on all properties or on layout properties (width, height, top, left, margin, padding) (warn); a UI transition longer than 500 ms (warn); elements that wait over 500 ms before they move, or a stagger step of 100 ms or more, once per file (tooltips, loaders, loops, and success moments aside) (warn); motion note, L2: in JSX, a part shown and hidden by a flag (open, show, visible, expanded) in a file with no motion; a component counts only when its own file is scanned and has no motion (note)

#### RX-UI-12 [Contextual] A point of view on expressive surfaces

- When: the surface is expressive: a hero, landing page, onboarding, empty state, or brand moment, or the brief asks for a new look or more personality; on a new product's task UI, the brand layer only (see Do)
- Do: Run Explore (capabilities/design.md, stage 3) with alternatives that each carry a name, a concept taken from the product's own idea (for a tool about evidence: receipts, citations, marks of proof), and a signature element (type, composition, imagery, or motion); then make the rest of the design serve the chosen signature and put its concept in the Visual Brief. On an expressive surface the signature can be a set of objects a visitor can touch (sleeves, cards, tickets), each with its own response (RX-UI-39), not one object alone.
  - On task UI: the alternatives are structure hypotheses and the conventions that must hold stay fixed. A new product's brand layer must carry one signature from its own domain (a mark, the type voice, a colour temperature, or one brand moment in the flow), never a layout change and never decoration without a job (RX-AS-05). Record it in the Delivery Gate UI line.
  - When the brief names reference products, read each one before it shapes the alternatives: the principle you borrow, what stays theirs (colours, mascot, signature features), and where you use it. Carry the borrowed character at the strength the brief asks for: when it asks for a reference's feel (playful, chunky, gamified), the feel shows on every main screen, in type weight, shape, colour energy, and one brand moment, not only in a button detail. A reference's signature mechanics (a streak, a daily goal, a score) are unconfirmed capabilities: propose them, never show them as facts.
- Do not: Show alternatives that differ only in colour or copy, choose for the user without showing them, or let the signature be the category's default (for developer tools a terminal or agent-session panel; for SaaS a dashboard screenshot; copy on the left and product on the right), or relabel that default as a concept. A product screen can support the signature, not be it. Turn a named reference into adjectives ("calm, white, soft") or copy what belongs to its brand.
- Why: Users remember a product by its idea; a correct but generic surface is forgotten and could belong to any competitor. (brand and art direction practice; RX-UI-05 layout from content; rendered variants on named axes, compared side by side, chosen by the user: pattern also in emilkowalski/skills (MIT) prototype; fit first with craft as tie-break, pairwise with a runner-up: ryux owner blind ratings 2026-10-18 (judge round 1: weighting distinctiveness picked against the designer); written for RYUX; owner review of a no-skill vs RYUX run (2026-10-20): RYUX kept the reference's feel to one button detail; aesthetic-usability effect (Kurosu and Kashimura 1995): people judge a better-looking interface as easier to use, which can also hide its problems in a test)
- Not when: an existing product whose brand system already sets the brand layer, or a small change inside a fixed design system; follow it
- Trade-off: a strong idea takes a decision someone may disagree with; keep it honest and on brand
- Check: the swap test (RX-AS-09); review

#### RX-UI-27 [Preferred] On an expressive surface, the concept shapes the page, not one card

- When: an expressive surface (a landing page, onboarding, a brand moment) with a chosen concept
- Do: Sections and their order come from the visitor's questions (RX-UX-13); the concept gives each its form from the concept's inventory (the parts the real thing has), and a generic section form needs a reason (knowledge/imagery.md, Expressive surfaces).
  - The hero's concept object does the product's core job with sample data, not a sample on display.
  - Devices: write three from the inventory, drop the one any product in the category would draw first (for gold: a coin, a bar, a scale, a ruler), and keep two or three, each naming the part of the inventory it comes from (one that names none is cut); each appears in three or more sections where it does a job (shows data, marks structure, leads to the next step); a decorative repeat counts once, and none sits between a message and its action.
  - The system repeats, the subject does not: what returns across sections is a pattern, a ground, a divider with meaning, a data form, or a rhythm, changing its role or form each time; each section's focal visual has its own subject (a scene, a figure, a moment of use), and one subject is the focal visual of two sections at most (a new angle or state of the same object counts as the same subject).
  - One decisive type move and one dominant colour field come from the concept.
  - Compose, do not stack: at most two same-skeleton sections in a row (text one side, a visual the other), and two or more composition moves (knowledge/ui.md, Direction grammar, Layout), each keeping the reading order and the path to the action.
  - Headlines in the concept's language; unknown facts go to the handoff notes, never a section of placeholders.
  - Before the gate, run the skeleton, swap, and thumbnail tests, with fresh eyes when a subagent is available (capabilities/design.md, stage 5).
- Do not: Let the concept add sections or set their order, put the concept in one hero card and build the rest from the template order, leave the page empty and call it restraint, repeat a device as a divider to reach a count, use a device as wallpaper behind the product shot or as a band of its own between sections, redraw the hero object as the focal visual of section after section, alternate text-left and text-right splits down the page, fill a section with "to confirm" chips or dashed boxes, or let a device or the concept invent a product fact (RX-AS-01, RX-PR-02).
- Why: A concept that lives in one card is decoration: the rest of the page is the same template every generated page uses, and that is what reads as AI-made. (Art direction practice (a concept carried as a system of forms and devices); landing-gold round 3 side-by-side read and owner trials T7 and T8, 2026-10-31: RYUX pages kept the concept in one card over a template order, then repeated one device as a divider and alternated split sections; owner review; landing-gold round 5, 2026-11-01: the same jar or ruler was the focal visual of three or four sections and read as monotonous (owner review), while the peer repeated a pattern or a scene break and changed the subject; owner-reviewed rating 2026-11-13 of a landing rerun: a triangle motif behind the hero phone and as standalone bands read as busy and cost production plausibility)
- Not when: task UI, where the structure stays familiar (RX-AS-09); a brand system that already defines the page
- Trade-off: a concept-shaped page takes longer and can overreach; each device still passes the purpose gate (RX-AS-05)
- Check: sections whose form comes from the concept (at least half), devices doing a job in three or more sections (decorative repeats counted once), the category's first-idea device dropped, same-skeleton sections in a row (two at most), composition moves (two or more), focal subjects per section listed (none focal in more than two sections), sections that are mostly placeholders (none), and the skeleton, swap, and thumbnail tests; report them in the Delivery Gate UI line

#### RX-UI-29 [Preferred] An expressive page has one weight carrier, made at full strength

- When: an expressive surface (a landing page, onboarding, a brand moment)
- Do: Name what carries the page's visual weight and make it at full strength, its asset first and read alone (RX-UI-30): atmosphere (a colour field or mesh made as an asset), a photo or render (labeled when not real), the product's UI (half the hero width or more, layered, with depth), illustration (a set for this product, in the hero and two more sections), or display type (80px or more on desktop over a colour block).
  - Floor: the hero holds the carrier, not only text and buttons; a full-bleed non-neutral band or a dark and light switch (the base surface counts: coloured bands over a cream page are still a cream page); a named depth system; at most one text-only section; images in one family, each section with its own subject (a new angle of the same object is not a new subject, RX-UI-27).
  - The carrier never costs the task: the primary action visible on the first screen at desktop and at 390 by 844; nothing decorative between a message and its action; on mobile the hero visual pushes the next section at most one screen down; sample-data labels next to their figures; decorative layers hidden from assistive technology.
  - A mascot the brief names shares the weight with the carrier: introduced once by name, with a job in the story (it does the step it is named for), in one style at the turns of the page (the hero, its step, the closing call to action), at a size that reads beside the carrier. A glow, a dot, or a trail alone is not an appearance.
  - When the product makes or changes images (a photo editor, an AI image or product-photo tool), its proof is a photo-real result beside its source: a generated or retouched photo, labeled as a sample, in a setting the buyer would use it in (a shop listing, not a holiday landscape). The page's illustration style (the mascot, the devices) frames the proof and never redraws it; a drawn result reads as a promise, not an output. With no real pairs from the user, ask the generation question (RX-UI-30: how many images, what it costs) with generating recommended, and say real pairs replace them later; drawn stand-ins are not an option for the proof.
  - Write the carrier and the depth system into the direction block in DESIGN.md (capabilities/design.md, stage 1); all of it speaks the direction's world (RX-UI-32).
- Do not: Shrink a mascot the brief names to a glow or a sticker beside the carrier, draw the result of a product that makes photos, ship a hero of text and buttons with a small card beside it, set every band on one neutral surface, name a carrier and then draw it small or leave it out, or fall back to text because making an image or a vector takes longer.
- Why: A page with no weight carrier has nothing for the eye to land on; the reader sees layout and text, which is the look of every generated page, however correct its rules are. (Art direction practice; published design-language descriptions of five marketing sites (VoltAgent awesome-design-md, MIT): each puts its weight in one medium made at full strength; owner review 2026-10-31 of RYUX trials T1 to T4, all on cream or white with text and small cards, read as plain and AI-made; owner blind ratings 2026-11-13 of an AI product-photo landing with a firefly mascot (two runs per arm, not published): both RYUX runs made the photos the carrier and shrank the mascot to a glow, mascot 2.5 v 4.0 for no skill, where the best page introduced the mascot and kept it in the hero, its step, pricing, and the last call to action; AI-rated rerun 2026-11-14 of the same landing (not published, not blind): with the mascot rule both RYUX pages drew the product scenes instead of generating photos, and output showcase fell from 4.5 to 2; rerun 2026-11-14 at the first proof rule: one of two runs asked whether real photos existed, recommended drawn stand-ins itself, and offered generation only after the page was built)
- Not when: task UI; a brand system that already sets the page's look
- Trade-off: making the carrier's asset takes time and tool calls before the page, and a strong carrier can crowd the message if its focal point fights the headline
- Check: the primary action on the first screen at 1440 and 390 by 844; no decoration between a message and its action; sample-data labels next to their figures; no image used twice; the carrier named and present in the hero; full-bleed non-neutral bands or a mode switch (count); depth system named; text-only sections (at most one); report the carrier in the Delivery Gate UI line
- Measured: `ryux scan <url>` flags at 1024 px or wider, the product's proof in a small card beside the hero heading: one filled or bordered box right of the main heading, narrower than half the page, with text and no large image; a centred hero, a split with a visual at half the width or more, or the proof as the hero are left alone (warn)

#### RX-UI-32 [Required] One page, one world

- When: an expressive surface built from a chosen direction
- Do: Hold the page to the direction's world:
  - every asset, device, and section shares the direction's material and light; an asset from another direction is reused only when its material matches, and a changed direction rebuilds from its new direction block
  - one medium for the page: flat 2D, 3D render, retouched photo, or UI composite, or one named mix with its binding, chosen with the direction:
    - photo and vector: the photo cut out and graded to the palette; the vector in one line weight and colour that touches, wraps, or annotates the photo, never floating beside it; the same pairing in every section
    - render and UI: the product's screens set into rendered devices as their textures, not flat vector phones beside renders
    - render and flat shapes: flat shapes only as ground and background, every object rendered, the render's light and shadow falling on the flat ground
    - ornaments, dividers, and icons take the page's medium; a mix without a name and a binding is two pages
  - plan the backgrounds as a rhythm before building: two or three surfaces in a repeating pattern, with the transitions designed
  - the concept runs through the page, not only the first and last section, as a system (material, pattern, ground, rhythm) while each section's focal subject changes (RX-UI-27)
  - the counts in RX-UI-27, RX-UI-29, and RX-UI-30 are minimums that serve the concept: an idea that fights unity is translated into the world's material, light, and shapes, and cut only when it cannot be; unity never lowers the carrier or the boldness the user chose
  - Before the gate, fresh eyes list the elements that look as if they came from another page; fix them.
- Do not: Make the page neat by making it timid, tick each rule with a different idea, carry a render from a rejected direction into the chosen one, set photoreal renders beside flat vector devices with nothing binding them, change the background world every section, or add a composition move only to reach a count.
- Why: A page that satisfies every rule with a different idea reads as a collage; people read unity as care and a collage as unfinished, however good each part is. (Art direction practice (unity of one surface); owner review 2026-10-31 of trial T8 (a render from the rejected direction and a new background world every section, read as disconnected) and trial T9 (with a cut-first version of this rule, neat but less creative); owner review 2026-11-02 of trial T11: renders, flat vector phones, and a flat roof-tile edge on one page read as undecided between 3D and 2D; a photo edited and paired with vector is a combination that holds when it is chosen and bound)
- Not when: task UI; a page that is deliberately a collage, where that is the chosen concept
- Trade-off: unity narrows choices and can cut an idea that is good on its own
- Check: the page's medium or named mix, with its binding, in the direction block; fresh-eyes list of elements from another page (none left); every asset's material and light matching the direction block; the background rhythm written before the build

#### RX-UI-13 [Contextual] Source assets on purpose

- When: the design needs photos, illustration, 3D, icons, logos, or video
- Do: Pick each asset's source in this order: real product screens or the brand's own assets; standard marks of a confirmed fact, from their official source (RX-UI-28); a licensed library (one icon set, photos whose license you can name); a custom or generated asset made from the Visual Brief (the design tool's image generation when it has one) and labeled illustrative; otherwise a placeholder that looks like one (RX-AS-03). Record where each asset came from.
- Do not: Draw or imitate another company's logo (use its official file, RX-UI-28), invent the product's own mark (RX-AS-11), mix icon sets, use a photo you cannot license, or fill a gap with a generic stock scene.
- Why: Assets carry claims about the product and its users; an unsourced or borrowed asset is a claim nobody can back. (licensing and trademark practice; RX-UI-07; RX-AS-02)
- Not when: a wireframe or internal prototype where placeholders are expected
- Trade-off: real or licensed assets take longer than a stock search
- Check: asset list with sources; review

#### RX-UI-28 [Preferred] Standard marks are used as they are, when their fact is confirmed

- When: the design shows where to get the app, how to pay, or who stands behind the product, and the brief, DESIGN.md, or the user confirms the fact, or the design needs real brands nobody has chosen yet (which banks offer a virtual account)
- Do: Use the official mark of a confirmed fact, from its owner, at its guideline size and clear space: store badges (App Store, Google Play) in the page's language; accepted payment marks (QRIS, confirmed banks, e-wallets, cards); a confirmed partner's or regulator's mark, with a handoff note that it needs the owner's permission; real platform chrome on device screens.
  - Ask for the files with the fact questions (RX-PR-13). Get each in this order: the user's file; the owner's brand or media kit page (found by searching, not guessed URLs); the platform's component library; a public archive that names source and license (Wikimedia Commons). Upload it as it is, and list every mark in the handoff: the mark, the file's source URL, its licence or terms, and "needs the brand owner's permission before launch" for a bank, partner, or regulator mark.
  - Brands nobody chose yet (the banks for a virtual account, the e-wallets offered): ask the user whether to show real brands with their logos or made-up names. When you cannot ask, use well-known real brands with their official logos and an open-rule label on the list (RX-AS-03); never a made-up name.
  - When no file works, ask the user before the build; only if they hand it back, a slot with the mark's exact shape, named for the file in its layer name, with a Placeholder annotation (on a marketing surface, the owner's name as plain text in the page's type instead of an empty slot, with the same annotation) and listed in the open tasks with its source. Never a text lookalike or a silent placeholder.
- Do not: Draw a text button in place of a store badge, redraw or recolour an official mark, or show an unconfirmed mark as a fact (a store the app is not on, a bank shown as a partner without an open-rule label): that is an invented claim (RX-PR-02).
- Why: People recognise standard marks faster than any label, and their absence makes a page look unfinished; drawn lookalikes read as fake. (App Store and Google Play badge guidelines; licensing and trademark practice (use the owner's file as provided); owner review 2026-10-31 of RYUX trials T1 and T2: store badges drawn as text pills, then partner logos left as empty slots after guessed URLs failed; owner decision 2026-11-06: QRIS and banks set as plain text in a payment run whose brief named QRIS; use the real logo, or ask the user; owner blind review 2026-11-09 of the PR #39 landing rerun: an empty UBS slot in the hero and a card read as a bug; owner decision: on a marketing page, the name as text with an annotation)
- Not when: a wireframe
- Trade-off: official files take a download and their rules (size, clear space, no recolouring) limit the layout
- Check: review: each mark tied to a confirmed fact and an official source; no drawn lookalikes; every slot left has a source to get it from and was asked for

#### RX-UI-16 [Contextual] Delight stands on three legs

- When: the brief asks for delight, personality, or a memorable experience, or the design adds a moment meant to please (an animation, an illustration, a reward)
- Do: Build delight on all three of Norman's levels, in this order of dependence:
  - behavioral: the task is easier than the user expected; no delight covers a usability problem
  - visceral: the first impression comes from the brand layer (RX-UI-12), not from decoration without a job
  - reflective: the product speaks to the user's values and aims, not only the task ("membangun kebiasaan membaca", not only "target 8 halaman")
  - Read the user's state before adding joy: none in a payment failure, an error, a loss, or a long wait; there the delight is a fast, calm way out.
  - Count delight only above the needs it rests on, in order: it works (the screen serves a clear need), it is reliable (no flaky or failing action), it is usable (labelled, findable, every link says where it leads); then pleasure. A lower need that fails is fixed first, and the delight on top is not counted.
  - Tell surface delight from deep delight. Surface: an animation, playful microcopy, a beautiful image, a sound; it pleases once and turns gimmicky on a flawed product. Deep: the information the user needs appears at the moment they need it, advanced options come on demand, and the features are few and tied to the main task. A design that claims delight names at least one deep source, not only surface ones.
  - Anything that looks clickable works: a tab, a chip, a card with a hover, or a picture wall that does nothing on a click is a false affordance and fails the usable need, however pleasing it looks.
- Do not: Add confetti, mascots, or jokes to a flow that is still hard to use, or celebrate in a moment of failure or worry; claim delight from surface touches alone; or style an element as interactive when it does nothing.
- Why: Delight on one leg is superficial and people remember the bad more than the good; forced joy at the wrong moment annoys. Delight rests on a product that works, is reliable, and is usable: surface touches on a flawed product read as gimmicks, while deep delight comes from the product doing the right thing at the right moment. (NNGroup three pillars of user delight (visceral, behavioral, reflective; Norman, Emotional Design; Fessenden 2022); NNGroup a theory of user delight (Fessenden 2017: functional, reliable, usable, pleasurable, after Walter's hierarchy of user needs; surface vs deep delight); NNGroup delightful UX video; owner blind note on an H11 landing page (2026-11-26): goal tabs that looked interactive on a static page, a false affordance)
- Not when: a utility or internal tool whose brief asks for none; ease of use is its delight
- Trade-off: the reflective layer needs knowledge of what users value, which may need research; deep delight takes more product work than a surface touch
- Check: review; Critique Design Read: each need (works, reliable, usable) passes before any delight is counted; delight sources listed as surface or deep, at least one deep; no element styled as interactive that does nothing. Delight itself is not measured from a screen: call it a hypothesis, tested with contextual inquiry or a diary study

#### RX-UI-23 [Contextual] A mark designed on request

- When: the user asks for a logo, wordmark, lettermark, app icon, or favicon
- Do: Brief first (capabilities/design.md, stage 1, at most three questions): the name, what the product does, the audience, the one idea the mark should carry, where it appears (app icon down to a 16 px favicon, the header, social avatars), and any brand assets or limits that exist.
  - Explore three directions that differ in the kind of mark (wordmark, lettermark or monogram, pictorial or abstract, combination), each with a concept from the product's own domain, not the category's cliché.
  - Build each as vector (SVG, RX-UI-21): geometric construction on a grid with few anchor points; a wordmark is adjusted (spacing, a modified letter), not the name typed in a font, and the typeface's license is named.
  - Keep the concept's character for the audience (warmth, energy, trust) in colour and form; take detail away only where small sizes need it, with a simplified favicon when the full mark breaks down.
  - An app icon is the mark on a full-bleed square tile in the brand colour; the platform applies the mask. One silhouette: no overlapping shapes that merge at 16 px.
  - Before handing off, render every direction's icon at 16, 32, and 256 px and the lockup on light and dark (a browser or an SVG converter), look at the renders, and fix what fails: legibility at 16 and 32 px, a one-colour version, black and reversed, a clear silhouette, the negative space, and square and round masks. Write the clear space and minimum size. A check you could not run is named, and that direction is not called ready.
  - Deliver: SVG in full colour, one colour, and reversed; app icon or favicon sizes when asked; a short usage note (clear space, minimum size, colours as tokens); a Decision Receipt; the user picks the direction.
  - Say plainly that similarity and trademark were not checked and that a trademark search is needed before use; never call a mark unique or safe.
- Do not: Use the default marks (initials in a circle, a swoosh, a globe, a generic leaf, a gradient blob), imitate another brand's mark, hand off a raster from an image model as the final file, show a single direction with no choice, ship an app icon with no tile, or hand off sizes you did not render and look at.
- Why: A generated mark drifts to the category's default and fails at small sizes; a mark nobody checked for similarity can collide with another company's. (Brand identity practice (mark types, small-size and one-colour tests, clear space); RX-AS-11; RX-UI-21; owner review 2026-10-24: request that RYUX design a logo when asked)
- Not when: the product already has a mark; use its file (RX-AS-11)
- Trade-off: three vector directions take longer than one generated image
- Check: the renders at 16, 32, and 256 px, light and dark, in one colour, inspected before handoff; review

#### RX-UI-34 [Contextual] An animated scene tells one story

- When: the design animates a scene: a hero, a banner, an intro, an explainer, or an animated illustration (L4 in RX-UI-11)
- Do: Let the concept choose the motion: write what the scene says in one line, then pick the movement that shows that idea, not a device reused from another piece (something growing, things floating up).
  - Tie cause to effect at one spot: when something lands, the change happens where it landed, so the eye follows one chain instead of parallel events.
  - Use fewer elements than the still version would. Light the actor of each beat and quiet the rest; the actor stands in front, never behind the scenery.
  - Stage it as a story: the action resolves, a beat of stillness, then the message. Text never appears while things still move.
  - Keep the physical world honest: a held object sits in a hand with a pose that holds it, nothing floats; a character faces whoever they deal with and looks at the object in use; a seated figure has the chair back behind them and the desk in front along the way they face; people in conversation face each other.
  - Hold the moment of contact: a handover, a tap, or a catch rests about 0.2 to 0.3 s with the object in both hands before anything moves on, so it can be read.
  - One continuous movement (the sun crossing the sky, a vehicle along a road) is one segment with one easing; split into segments that each ease, it stalls at every joint.
  - A character leaves by an action the scene can show (walks back inside, the door closes), never by fading out in an open doorway.
  - Paths of moving elements stay clear of the controls on the piece (a pause button); place the controls where nothing passes.
  - A loop ends where it starts: the last frame flows into the first (an exit that wraps around, a staggered tidy-up), with no hard cut.
  - Step through the frames, or a recording, before handoff, and fix any floating object, wrong gaze, depth error, stall, collision with a control, or seam.
- Do not: Reuse one motion device across unrelated concepts, run several unrelated movements at once, show the closing line while the scene still moves, leave a held object floating, turn a character away from what they use, hide the beat's actor behind scenery, let a handover pass in a blink, split one continuous movement into eased segments, fade a character out of an open doorway, drive an element across a control, or cut a loop back to its start.
- Why: A scene is read as a story in a few seconds: one chain of cause and effect is followed, parallel motion reads as noise, and one physical error (a floating sheet of paper, a wrong gaze) is what people remember. (owner review 2026-11-02 of the README banner animation (held objects in a hand, gaze on the object, a seamless loop, furniture order in an isometric scene, the beat's actor in front); owner review 2026-11-05 of the Antar banner light test (a handover held about 0.05 s, the sun stalling between two eased segments, the customer fading out in an open doorway, the scooter passing over the pause button); NNGroup Animation for Attention and Comprehension (Harley 2014): motion captures attention, so one movement at a time; concept-led motion, cause at one spot, restraint, and resolve-pause-message: general motion-design and film staging practice, ideas also in iart-ai/generative-illustration-skills (no license given; no text or structure used); written for RYUX)
- Not when: UI transitions and feedback (RX-UI-11); a still illustration (RX-UI-24)
- Trade-off: checking frame by frame takes longer than watching the loop once
- Check: step through the frames or a recording; play the loop twice across the seam

#### RX-UI-39 [Contextual] An expressive surface invites play

- When: an expressive surface (a hero, landing page, portfolio, onboarding, or success moment) shows objects a pointer, a tap, or a scroll can reach
- Do: Make the surface answer the hand, so a visitor learns it by touching it.
  - Every object that looks touchable responds, not only the hero: each record, sleeve, card, or ticket leans, lifts, or wakes near the pointer, and a tap gives it a small action of its own (a hop, a flip, a light that turns on). Hover play only where a fine pointer exists (@media (hover: hover) and (pointer: fine)); a tap does the same on touch, and a focused object answers Enter.
  - An object that moves in the real world can be dragged (a record, a sleeve, a ticket): it follows the pointer, carries its speed when let go, and settles or springs back; the keyboard gets the same result from a button.
  - Play comes before the exit: a first tap on an object plays with it; leaving the page (a chat, a store) takes a labelled button.
  - Drive play with springs that keep their velocity when the target changes, one per object, so a sweep of the pointer becomes a wave that trails the hand and a reversal halfway never snaps; stop the frame loop when every spring rests.
  - Teach the play once: after the page settles, a short demo runs the interaction by itself one time, stops at the first click, key, scroll, or tab switch, and never repeats.
  - The first frame is never empty: paint a still of the finished scene (an image or CSS) where the heavy version will sit, prepare the heavy part in small steps while it is closed or off screen, cross-fade it in when ready, and keep the still when it fails (no WebGL, a slow device).
  - When content swaps in place (a word, a quote), animate its box to the new size so the text around it glides instead of jumping, and clip the swap to the box.
  - Idle life is rare and small: at most one minor event every several seconds, at random, and nothing while the surface is off screen or the tab is hidden.
  - Use the platform's own motion where it exists, behind a feature check: a view transition for a theme or page change, scroll-driven animation for a reveal, @starting-style for an entrance.
  - Sound, when used, is opt-in, quiet, and follows an action the user made.
  - Reduced motion shows the scene at its final state, still and complete, with every action still reachable.
- Do not: Build a hero that can only be watched, make a still object look touchable, run play on fixed-duration tweens that restart from zero when interrupted, loop a demo, show a blank or a spinner while a 3D scene loads, let the sentence jump when a word changes, animate anything off screen, play sound unasked, or remove the scene for reduced motion.
- Why: A surface people can play with is remembered and reads as made with care; motion that ignores the hand reads as a video, and motion that snaps when interrupted reads as broken. (direct manipulation (Shneiderman 1983): visible objects and rapid, reversible actions with an immediate visible result; owner review 2026-12-09: two hand-built expressive sites set the quality bar for expressive surfaces (a spring per object, a one-time demo that any input cancels, a still cover before the 3D scene, preparation in small steps, reduced motion at the final state); principles only, no code, text, or look used; written for RYUX)
- Not when: task UI and surfaces people open many times a day (RX-UI-11); a scene meant to be watched, such as a banner or a video (RX-UI-34)
- Trade-off: more build time, and more to test on touch, keyboard, and slow devices
- Check: count the objects that answer a touch (the hero alone is not enough); touch every object with a mouse, a finger, and the keyboard; drag what can move; interrupt a motion halfway; throttle the CPU and turn WebGL off; turn on reduced motion; review

---

### Illustration (RX-UI) · `knowledge/illustration.md`

Gate area UI. Covers each asset's concept and meaning, the written style, one family, the production method, and the render-and-read check. Read when the work draws, revises, or reviews illustration, a mascot or character, or a custom icon set.

#### RX-UI-17 [Contextual] Illustration follows a written style

- When: the design adds or makes illustration (spot, empty state, onboarding, hero) and the brand has no illustration system
- Do: Before the first drawing, write the style in five lines (six with characters) in DESIGN.md or the Assumptions:
  - line: stroke weight and cap, or no stroke
  - shape: geometric or hand-drawn, and the corner radius
  - colour: 2 to 4 tokens from the palette, one accent
  - depth and detail: flat, one shadow tone, or 3D; how much detail
  - subject: objects from the product, people, or abstract
  - texture, when the style has any: one family, its source, and its strength (RX-UI-22)
  - characters, when the style has people or a mascot: proportions, face detail, the range of people shown, and a short set of poses and expressions; one character system across the product
  - Derive each line from the visual language (RX-UI-10): the stroke from the icon set, the radius from the components, the colour from the tokens. Functional icons stay in the icon set (RX-UI-13), not in the illustration style.
  - Record the style as a Decision Receipt: evidence from a brand guide, references, or the brief; Evidence None when it is derived from the visual language alone.
- Do not: Draw in the generator's default style (flat people with oversized limbs, gradient blobs, isometric 3D), or mix line and filled illustration in one product.
- Why: Without a written style, illustration drifts toward the generator's default and away from the UI around it. (Art direction practice (a written illustration style); RX-UI-10 chosen visual language; unslop tell (generic illustration); owner review 2026-10-22: request for illustration guidance)
- Not when: the brand already has an illustration system; follow it (RX-UI-13)
- Trade-off: one more step before the first drawing, and less variety
- Check: review

#### RX-UI-18 [Contextual] A set reads as one family

- When: the product uses more than one illustration (empty states, onboarding steps, errors)
- Do: Make the set together: same canvas and framing, same stroke and palette, same subject scale and footprint (an added badge stays inside it), viewpoint, and level of detail.
  - Tie each subject to the screen's job: an empty state shows the person's moment in the product's world with nothing there yet (RX-UI-24), not a mascot shrugging.
  - In an icon set, each icon is a different object: two services never share one main object (cleaning and a refill both drawn as a bottle). When the set is about one thing (the AC unit), that thing stays in every icon and the icons differ in what happens to it. Check that no cue reads as the opposite state (steam on an AC reads as heat).
  - Put the set side by side before handoff and fix the one that stands out.
  - People in the set look like the product's users: skin tones, ages, bodies, and dress (a hijab, glasses, a wheelchair) chosen from who uses it, not one default figure; an outline figure with no skin tone is often read as white, so give each figure a tone on purpose.
- Do not: Make each illustration in a separate prompt and hand them off without comparing them, give one more detail or colour than the rest, or draw every person as the same default figure.
- Why: Users read a mismatched set as a mistake or a different product, and a generator drifts in style from prompt to prompt. (Design-system practice (one illustration family); RX-DS-02 consistency; owner review 2026-10-22: request for illustration guidance; people who look like the users: NNGroup Inclusive Design (Kendrick 2022); benchmark 2026-11-08 (docs/benchmarks/illustration, owner blind): a RYUX icon set drew two services as the same bottle, a no-skill set put steam on an AC)
- Not when: a single illustration
- Trade-off: the whole set is redone when the style changes
- Check: render, side by side

#### RX-UI-19 [Contextual] Illustration ships as a themed, accessible asset

- When: illustration goes into a build, or into a design file that will be built
- Do: Flat and line art as SVG: colours from tokens (currentColor or CSS variables) so dark mode follows (RX-DS-05), a viewBox with no fixed size, no embedded raster, no text inside the art; text stays in the HTML so it can be translated and scaled.
  - Raster art (generated or 3D) at 2x the displayed size, compressed, with width and height set so the layout does not jump; a transparent background, or one image per theme when its background shows (a tile colour, dark mode).
  - Decorative art gets aria-hidden or an empty alt; art that carries meaning gets alt text that says the meaning, not the drawing (RX-A11Y-04).
- Do not: Hard-code colours that vanish on dark, bake words into the image, ship an export with editor metadata, or write alt text that describes the picture ("a woman holding a box") instead of what it means.
- Why: Art that ignores tokens breaks in other themes, text inside an image cannot be read, translated, or zoomed, and alt text that only describes the drawing says nothing. (WCAG 2.2 SC 1.1.1 (non-text content); RX-DS-03; RX-DS-05; RX-A11Y-04; owner review 2026-10-22: request for illustration guidance)
- Not when: a concept frame that will not be built
- Trade-off: SVG built from tokens takes longer than one export
- Check: render in every theme; read the SVG source
- Machine check: `ryux scan` flags an .svg file whose root has no viewBox, so it cannot scale (fail); an .svg file with a fixed width or height on the root, an embedded raster, <text> inside the art, or editor metadata (warn)

#### RX-UI-21 [Contextual] Pick the production method from the asset's job

- When: the design makes illustration, 3D, or a generated visual rather than sourcing one (RX-UI-13), including content art in a product whose items carry their own (an event poster, a book cover, a dish photo)
- Do: Choose the method from what the asset must do later, and write it on the Visual Brief's Method line:
  - Generated raster, RYUX directing: the default for feature icons at 48 pt and up, spot, empty-state, success, and onboarding illustration when an image tool is available (in Figma, generate_image). RYUX writes the concept line per asset and one art direction for the set (type, palette as hex, light, camera, background, detail); the model draws; RYUX reads the result at display size. The same style block goes into every prompt of a set, no text inside the image, at most two regenerations per asset before the concept or the method changes, then refine in steps (mask, edit), not by re-rolling.
  - Before deciding there is no image tool, look for one: a connector's tools can be loaded on demand (in Claude Code, search the tools for generate_image).
  - Paid generation is asked once, with the count and generation recommended. When the user cannot answer during the run, end the turn with that question, as with a direction pick; do not draw vectors in its place. Whichever method is used, the Method line and the final message name it and why.
  - Content art, in a product whose items carry their own art (an event poster, a book or album cover, a dish, product, or place photo): generated is the default when an image tool is available, without the credit question for up to 12 images (name the count and the tool in the final message; ask once above 12). One concept line per item from its own subject or genre (a folk night is warm and analog, an electronic night is cold and lit), one shared style block so the set is one world (RX-UI-32), and no text inside the image: the title and wordmark are set as type on top. Each item gets a different image; the same image follows its item from the list to the detail hero, the summary, and the ticket or receipt, cropped for each size, text over it passing contrast. Never a real person's likeness, a real artist, or a real brand's art; label each image generated, and annotate it as sample on a design canvas (RX-AS-03). "Slow", "expensive", or "might look fake" is not a reason to skip it, and a drawn or typographic cover is not a choice while a tool is there: read each result at display size, regenerate a weak one, and report what was kept. Where the item's own look is information (a used book, secondhand goods, a rental room), the real photo of that copy is the evidence: generated art stands in for it, labelled sample, and the screen states the condition in words; never let one uniform generated style imply that every copy looks new. With no image tool, make one typographic poster per item (its own colour field and type move from its genre), and report the content art as stand-in with the reason.
  - SVG, drawn or procedural: system icons always; and art that must follow the theme by itself, animate, stay editable as vectors, or be made with no image tool (RX-UI-19).
  - 3D render: when form, material, and light carry the meaning, or the same object appears from several angles or in motion. One scene per set: the same camera, lights, and materials, coloured from tokens.
  - Combined: for example a 3D render with an SVG overlay; text stays in the HTML either way.
  - Name the tool you actually have. With no generator or 3D tool available, hand off the brief with SVG or a placeholder that looks like one (RX-AS-03), and never claim a render you did not make.
  - On a screen, the art sits on the screen's surface: give the generator that surface colour as its background and let the scene fade into it at the edges, so no tile edge or full-bleed backdrop of its own shows on the phone. A framed card is a choice the layout makes, not the generator's default.
- Do not: Hand-draw detailed illustration as vectors when an image tool is available and nothing needs the vectors, give a generator a vague prompt instead of the written art direction, make an empty state that must follow dark mode as one raster (make one per mode, or SVG), re-roll a prompt until something looks good, switch to drawn vectors without saying so because generation needed an answer, place a generated scene with its own full-bleed backdrop as a hard-edged tile on a screen, mix 3D and flat art in one set without a rule for it, or give every content item the same neutral stand-in (one grey card, one motif) when an image tool is available.
- Why: The method decides what the asset can do later (theme, scale, animate, edit) and how far its style drifts from one image to the next. (Art direction practice (choosing a production method); RX-UI-19; owner review 2026-10-23: request for illustration production methods; ryux illustration trials 2026-10-29 to 31: drawn vectors trailed on craft in every pass; ryux run 2026-11-07 (Sejuk, one run, owner-rated): a generated set directed by one written style block rated craft 4.67 against 1.67 for drawn vectors, mean 4.18 against 2.82; benchmark 2026-11-08 (docs/benchmarks/illustration, RYUX 2.22.5, headless): no run generated, because the credit question had no one to answer, and the vector fallback went unmentioned; owner blind rating 2026-11-13 (Sejuk empty state, one run per arm, untested fix): a generated room in its own rounded tile with a full-bleed backdrop broke against the phone screen (fit 2), a scene fading into the surface did not (fit 4); owner review 2026-11-14 of a concert-ticket flow (Panggung, RYUX 2.22.12, OpenCode with DeepSeek, one run): every event drawn as the same grey card and ring motif read as a wireframe next to the no-skill run's poster per event; the run had the image tool and skipped it as slow; content-art trial 2026-11-15 (#78 build, OpenCode with DeepSeek, one run each): Panggung did not read imagery or illustration and drew gradient posters, Rak read imagery but not RX-UI-21 and drew typographic covers as "slow/expensive", both with the tool available, 0 images generated; retests 2026-11-15 after the routing fix (two runs): imagery read in one, skipped in the other though its own plan listed it, illustration.md read in neither; one run reported its vector posters as "drawn" so the stand-in fail did not trigger, and did not search for an image tool missing from its tool list; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): generated covers in one uniform style made every used copy look new, hiding its condition)
- Not when: the brand's illustration system already sets the method; follow it
- Trade-off: a generated raster cannot be edited as vectors or follow the theme by itself, and paid generation costs credits; say how many images before generating
- Check: the Visual Brief's Method line; review

#### RX-UI-22 [Contextual] Texture has a source and a limit

- When: the style uses texture or mixed media: grain, risograph, halftone, paper cut, collage, or hand-drawn marks
- Do: Choose one texture family and write it into the illustration style (RX-UI-17): what it refers to (a print process, a paper, a craft), why that fits the product's concept, and its strength.
  - Keep it on illustration and brand surfaces, never behind body text, amounts, or data, and measure contrast with the texture on (RX-A11Y-01).
  - Risograph uses two or three inks from the tokens with one fixed misregistration offset; collage uses only pieces the team made or can license (RX-UI-13).
  - On the web, build it as an SVG filter or a small tiled asset and check the page weight; reduce it at small sizes, where it turns to noise.
- Do not: Add grain or noise to make generic art look handmade, stack several textures, put texture under text or numbers, or run a wobble filter over geometric art and call it hand-drawn.
- Why: Texture with no source reads as an effect applied afterwards, not as character, and it costs contrast and page weight. (Art direction practice (print and craft texture: risograph, halftone, collage); RX-A11Y-01; RX-UI-13; owner review 2026-10-23: request for texture and mixed media)
- Not when: a clean, flat illustration style with no texture
- Trade-off: one texture family limits how expressive a single piece can be
- Check: render at the smallest and largest size; contrast with the texture on

#### RX-UI-24 [Contextual] Each illustration shows its meaning

- When: the design draws illustration, a mascot, or a custom icon rather than taking one from the icon set
- Do: Before drawing, write one line per asset: what it must say (an empty recipe box: "nothing saved yet, add the first"), the concept that says it, taken from the product rather than the category (RX-UI-12), and the one visible cue that proves it (the box is open and empty; a crew-list icon has the list).
  - Write two or three concepts per asset, a line each, and pick the one that reads fastest without its label; draw only the chosen one.
  - The state is the meaning: an empty state is visibly empty (no cards, no full shelf, no rows, ticks, or text lines on a list or form), a no-results scene shows the search finding nothing, an offline scene shows the broken link.
  - An empty state starts from the person's moment, not from the list's container: what is true for them now and what comes next, in the product's world and in its principle (a savings app with no goal yet: a clear jar on a shelf, ready for the first coin). A generic container (a clipboard, a box, a folder) is at most one cue in that scene, never the whole concept.
  - A stock pictogram (a plain sailboat, two people, a sun and a cloud) is a choice: use it only when the meaning is the generic one, and say so.
  - The product's own object looks like the product (gold as a bar or a gram reading, not a card that reads as a credit card), and a mascot's or character's tone matches the stakes: for money, gold, health, or legal matters, no cartoon clowning.
  - One picture carrying several steps or states (an order tracker, a stepper, onboarding) is one asset per step: each shows that step's own action or object (the courier taking the bag, the scale, the machine, the scooter, the doorstep), not the same token recoloured or ticked. When the steps are too small for that at display size, keep the stepper plain and give the current step its own scene.
  - After rendering, look at each asset at its display size with the label covered and write what it says. When that is not the line you wrote, or a part reads as something else (a magnifier as a pan, a vehicle lost against a same-coloured background), redraw that part and look again.
- Do not: Draw the category's pictogram for a specific meaning, mark the steps of a tracker with one repeated shape that only colour or a label tells apart, put content in an empty state, make a clipboard, form, or list the whole picture of an empty list, or judge the art only enlarged with its caption beside it.
- Why: An illustration that does not show its meaning is decoration; in the illustration baseline every low score was a concept that said the wrong thing, none was broken drawing. (Art direction practice (concept before rendering; the read test without a caption); illustration baseline 2026-10-29 (docs/benchmarks/illustration): a crew-list icon with no list, empty states that read as full; AI rater approved by the owner; owner decision 2026-10-29: art direction first, no geometry engine; owner review 2026-11-05 of a laundry order tracker in Figma (RYUX 2.22.1, archived at tag archive/laundry-figma-2.22.1): five identical shirts on a clothesline, each step told apart only by colour and label; owner blind review 2026-11-08 of the Raja Emas landing (first round, not published): a gold card that read as a credit card, and a playful mascot judged wrong for a gold product; owner ratings 2026-11-07 of illustration direction A (two runs, not published): both RYUX empty states for an order list were a clipboard with rows, concept 3 v 4 for a no-skill calm room with the AC running; rerun 2026-11-13 with this change (owner blind, one run per arm): concept 4 and 5, against 3 and 2 before and 4 for no skill)
- Not when: the brand's illustration system already fixes the subject for this asset; follow it
- Trade-off: a written line per asset and one more look at the render before handoff
- Check: the concept lines, one per step for a multi-step picture; the render at display size with the label covered

#### RX-UI-30 [Preferred] Planned imagery is made, and passes a craft read before the page uses it

- When: the direction's carrier or imagery is an illustration, a render, or a photo
- Do: Make each planned asset before the page (RX-UI-29), by the method its job needs (RX-UI-21), with the tools in knowledge/imagery.md, Making images; label generated and retouched images, and before paid generation say how many and ask once (for the proof of an image-making product, generating is the recommended answer, RX-UI-29).
  - Before the first asset, write one asset spec for the page in the direction block, so the subjects change and the treatment does not: the medium (RX-UI-32); for renders and photos, the camera (height, lens, angle) and the light (direction, temperature); the scale of an object that recurs; the staging (a contact shadow on a ground, or floating), the same for every asset; the crop and edge; the colour grade.
  - When the set is made, lay it side by side against the spec; an asset that differs on two or more axes is remade before the page uses it.
  - Read each asset alone at display size against seven checks: the silhouette reads with the label covered; the object has its defining parts; one light direction; three tones per material; clean joints; the written style (RX-UI-17); it reads at its smallest size.
  - Two or more fails: redraw or switch method (a render instead of hand-built vectors), two rounds at most, then use the better one and say what is weak.
  - Record each asset's method and read in the Delivery Gate.
- Do not: Drop a planned illustration or render for type, a slot, or a stock icon because making it takes longer; build a subject from stacked rectangles and circles; or place an asset on the page before reading it alone.
- Why: A direction sold on its imagery and then built without it is a different, plainer direction; an asset nobody read alone reaches the page with its flaws. (Illustration and art direction practice (silhouette, construction, light and tone; a shot list with one camera and light for a set); owner review 2026-10-31 of RYUX trials T1 to T4: no image was made in three, and the pages read as plain; owner review 2026-11-02 of trial T11: three renders with different cameras, scales, and staging read as three pages)
- Not when: the direction's imagery is type alone or the product's screens
- Trade-off: making and reading each asset costs tool calls before the page exists; the read stops when the seven checks pass, not when nothing could be polished
- Check: the asset spec written before the first asset; the set compared side by side against it; assets made out of those planned, each with its method and the seven-check read; report them in the Delivery Gate UI line

---

### Design system (RX-DS) · `knowledge/design-system.md`

Gate area DESIGN SYSTEM. Covers search before create, tokens, component states, consistency locks. Read when adding or changing components, styles, or tokens.

#### RX-DS-01 [Required] [Hard Gate] Search before you create

- Do: Before adding a component, search existing components, tokens, and patterns; reuse, then extend with a variant, and create new only for a real semantic or behavioral difference. When the same control is written again across files and DESIGN.md has no Components choice, ask the user first, with the pros and cons of each: one component in code, a component with Storybook, or later; record the answer (ryux components --set) and build neither a component library nor Storybook without it. Once the user chose, build each component from ryux components --inventory (every prop its copies pass, a variant for each change, the states they miss), saved with --json before the refactor; read the catalog file each group names (knowledge/design-system/, in its catalog field) before building that component; and check the refactor with ryux components --verify.
- Do not: Create a near-duplicate component or pattern for one screen, write the same styled control out again in each file instead of making it one component, or style a <button> or <input> by hand when the project has a Button or Input.
- Why: Duplicates drift apart, multiply maintenance, and break consistency. (Design-system practice)
- Check: for each new component or token, name the existing ones searched and why none fits; fails on a new one that duplicates an existing one; ryux scan (a folder, or each edited file in the hook) warns on a styled control, or a styled box (a hand-built card, alert, or badge), written with the same classes 3+ times across 2+ files (asking for the user's choice until DESIGN.md's Components field holds it; later keeps it quiet), and on a hand-styled <button>, <input>, <select>, or <textarea> that copies the project's Button, Input, Select, or Textarea
- Machine check: `ryux scan` flags in .jsx and .tsx, across the files scanned (in the edit hook, the edited file against the other .jsx and .tsx files of its app): a native control (button, a, input, select, textarea) styled in place with a colour, a radius, and padding, or a box (div, span, li, section, article, aside, header, nav) with a background or border colour, a radius, and padding, named by the component it looks like (a card, an alert, a badge), written with the same classes 3 or more times across 2 or more files of one app (class order ignored; files directly in a ui or primitives folder, tests, and stories skipped; each app of a monorepo counted apart); once per file. Until DESIGN.md's Components field holds the user's choice the warning asks the agent to put the choice to the user (one component, a component with Storybook, or later); extract and storybook say what to build, later keeps it quiet (warn); in .jsx and .tsx, across the files scanned (in the edit hook, the edited file against the other .jsx and .tsx files of its app): a <button>, <input>, <select>, or <textarea> styled by hand beside the project's own component for it: a <button> with Button's default fill (raw chips and toolbar buttons are left alone), or any <input>, <select>, or <textarea> with a colour, a radius, and padding when Input, Select, or Textarea exists in the same app; not in the component's own file (warn)

#### RX-DS-02 [Required] [Quality Lock] Consistency, conventions, and states

- Do: Follow platform conventions and the project's own patterns; the same component looks and behaves the same everywhere, with its states (default, hover, focus, pressed, disabled, loading, error) defined once.
  - Buttons: one component, one corner radius, one primary and one secondary style, size variants only; a drawn direction gives them (`ryux directions`, buttons line). Store links show both stores' own badge files, saved in the project and set at one height, never a badge for one and a text button for the other. The badges are the download action wherever it appears: a filled button that leads to the same stores is a second form of one action (owner H5 notes, 2026-11-25: badge heights differed, a magenta button and black badges for one download).
- Do not: Style or wire similar components differently from screen to screen.
- Why: Consistency lets users transfer what they learned. (Nielsen heuristic 4; Jakob's law (Nielsen 2000): people spend most of their time in other products and expect yours to work the same way; Apple HIG; Material Design)
- Check: heuristic_eval H-04; `ryux scan <url>` warns on store links in two forms and on one button colour in two corner shapes (owner H3 and H4 notes, 2026-11-25)
- Measured: `ryux scan <url>` flags buttons out of one component: the two store links in two forms (one badge image, one text button), or one button colour in two corner shapes (a pill and a rounded box), or the two store badges at two heights (warn)

#### RX-DS-03 [Preferred] [Quality Lock] Tokens over one-off values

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

#### RX-DS-05 [Contextual] Every theme you ship works

- When: The product ships more than one theme (light and dark, or brand themes), or a theme is being chosen.
- Do: Choose the default theme from the product, its users, and where it is used, then check every shipped theme with the same care: contrast, every component state, images and charts, and focus.
  - In dark mode: follow the system setting by default (an in-app switch is optional, and few people look for it); lift layers by tone, lighter on top, because shadows do not read on dark; separate cards by a small tone step rather than thin grey lines; tone down saturated colours that vibrate or only just pass contrast; check very thin and very heavy weights.
  - Keep QR codes and barcodes dark on light in every theme (a QRIS code on a white tile), and give a dark logo or illustration a light edge or a dark-mode variant so it does not disappear.
- Do not: Pick dark mode because the product is technical, ship a toggle whose second theme was never rendered, invert a QR code or barcode in dark mode, or trust an automatic dark conversion without looking at it.
- Why: A theme that was never checked fails for everyone who picks it, often in contrast and states first. (pattern also in anti-slop (MIT) R-21, R-34; dark mode: NNGroup Dark Mode: How Users Think about It and Issues to Avoid (Kohler and Zhang 2023; survey of 115 mobile users: about a third each use dark, light, and both); written for RYUX)
- Check: render each theme; contrast check; scan a QR code in each theme

#### RX-DS-06 [Preferred] [Quality Lock] The component sheet is a spec

- Do: Lay out each component as a labeled grid: one row per property, one column per state (default, hover on web, pressed, disabled, loading, error), each cell labeled with its variant name, and one line of usage under each component; no overlapping or clipped variants. Render and inspect the sheet like a screen.
  - When the component ships to code, put its contract beside the grid: one row per property with its design-tool type, values, default, the code prop it maps to (or "none: CSS state"), and a note; under it, the token each state changes (fill, text, border per state, RX-DS-13), and in the set's description, under "Not drawn:", each left-out combination with why. Designers and developers read the same table.
- Do not: Leave variants scattered, unlabeled, or cut off at the frame edge, let a variant change size with its state (a picked card 2 px taller moves the layout), or leave a property combination undrawn without a reason.
- Why: Developers build from the component sheet; a variant they cannot find or read gets rebuilt or guessed. (ryux run: blind review of a delivery flow 2026-10-20; owner review 2026-11-06 (Figma, Sejuk rerun): variants 78/80 and 68/70/72 px by state, a button kind with one state of three, the gate passed it unmeasured; design-system practice; written for RYUX)
- Not when: a single screen with no shared components
- Trade-off: takes time to lay out; pays back at handoff
- Check: render the sheet; every variant visible and labeled; in Figma, the design system listing (capabilities/design-deliver.md): no uneven set, no missing variant

#### RX-DS-07 [Contextual] [Quality Lock] Property names are the code's props

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code.
- Do: Name each component property and value the way the code names the prop: camelCase names (variant, size, hasLeadingIcon) and lowercase values (primary, secondary, sm, md). When the repo already has the component, take its prop names; otherwise agree them once in the contract (RX-DS-06) and use them on both sides.
- Do not: Name properties for one audience, such as Type=Primary Big in the design file and kind="main" in code, or rename a value on one side only.
- Why: When the panel and the props use the same words, handoff needs no translation table and nobody guesses which variant is which. (Design-system practice; Figma component properties and Code Connect (help.figma.com); written for RYUX)
- Check: compare the property and value names in the design file with the contract and the code props

#### RX-DS-08 [Contextual] Each property has the type its job needs

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code.
- Do: Use a variant property for a change in look or structure (variant, size); a boolean for a part that shows or hides (hasLeadingIcon); an instance swap for the icon or slot that fills it (leadingIcon); a text property for copy (label). Set a default for each, the one used most.
- Do not: Make an icon position or a label a variant, or add a variant per icon.
- Why: The right property type keeps the variant count small and the panel readable, and maps one to one to a prop, a boolean, a slot, or a string in code. (Design-system practice; Figma component properties: variant, boolean, instance swap, text (help.figma.com); written for RYUX)
- Check: review the property list against the contract

#### RX-DS-09 [Contextual] Variants stay few and valid

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code.
- Do: Before building, multiply the values of every variant axis. Above about 48 variants, or when some combinations make no sense (a loading state on a link-style button), split the component, turn an axis into a boolean or instance swap, or leave the invalid combinations out and note them in the contract.
- Do not: Build every combination because the tool can, or add an axis for one case.
- Why: Each extra axis multiplies what designers scroll through and developers must support; invalid combinations get used. (Design-system practice; ryux owner review 2026-10-25 (3 hierarchies × 3 sizes × 4 states is 36 before icons); written for RYUX)
- Trade-off: a split component is one more name to find
- Check: count the variants per component set; list the combinations left out and why

#### RX-DS-10 [Contextual] Interaction states are spec, data states are props

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code.
- Do: Draw hover, pressed, and focus as variants so the look is specified, and mark them in the contract as CSS states with no prop. Make disabled, loading, selected, and error props, because the product sets them: in the design file, each is its own property named like the prop (disabled, loading: false or true), separate from the variant that holds only the CSS states, and the combinations that cannot happen (hover while disabled) are left out and written off (RX-DS-09).
- Do not: Map state=hover to a prop, leave loading and error as drawings with no prop behind them, or fold disabled, loading, and error into the same state variant as hover and focus, so the file says state=loading where the code says loading={true}.
- Why: A hover prop has nothing to set it, and a loading state with no prop never ships. (ryux owner review 2026-10-25 of a design-system proposal; W3C WAI-ARIA states; ryux design-system trial 2026-11-13 (Figma): disabled, loading, and error were values of one state variant, mapped to props only by hand in the contract; written for RYUX)
- Check: every state in the contract is either a prop or marked CSS state; in the design file, each data state is its own property named like its prop, and the state variant holds CSS states only

#### RX-DS-11 [Contextual] Components bind semantic variables

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code.
- Do: Keep variables in two layers: primitives (blue/500, space/4) and semantic roles that point to them (text/accent, surface/raised, space/control-gap). Components bind only the semantic layer; themes and brands are modes of the semantic collection. Give code the same names as tokens.
- Do not: Bind a component to a primitive, or make a second theme by duplicating components.
- Why: With one semantic layer, a theme or rebrand changes values in one place and every component follows, in the design file and in code. (W3C Design Tokens Community Group (aliases); Figma variables and modes (help.figma.com); extends RX-DS-03)
- Check: count component values bound to a primitive or to no variable

#### RX-DS-12 [Contextual] Components and screens resize like the code

- When: Building or changing reusable components or variables in a design tool (Figma, pen.dev) or a component library, meant to be used by designers and in code. Also any screen built in a design tool (Figma, pen.dev).
- Do: Build each component with auto layout, padding and gap bound to spacing variables, and a stated resize rule (hug the content, or fill the container). Check it with the longest real label, including Indonesian copy, which often runs longer than English, and at the smallest width it is used in: put an instance at that width on the sheet (a 320 px screen less its margins, the narrowest table cell or sidebar), with the longest label, and look at it.
  - Build a screen the same way: auto layout sections (header, content, bottom bar), a list as a stack, and only a layer pinned to an edge on purpose (a status bar, a bottom bar, a sheet, a toast, a scrim) placed absolutely, with a constraint.
  - Keep the page clean: nothing outside the screens but one named frame of parts and components, and shadows and blurs from effect styles.
- Do not: Position layers absolutely inside a component, set a fixed width that clips a long label, or show it only at the comfortable width it was drawn at; build a screen as loose layers placed by x and y, or leave test layers and spare instances on the page.
- Why: A component or screen that does not resize the way the code does gets detached in the design file and rebuilt in code; a screen of loose layers breaks when one text grows, and every later fix moves numbers by hand. (Design-system practice; Figma auto layout (help.figma.com); RX-RD-01; ryux design-system trial 2026-11-13 (Figma): every component in auto layout, none shown at its smallest width; owner review 2026-11-16 of two Figma flows (Panggung and Rak, OpenCode with DeepSeek, one run each): 0 of 16 screens in auto layout, every layer placed by x and y, a test layer and a spare status bar left on the page, a later tidy pass found 38 text boxes shorter than their text; written for RYUX)
- Check: the sheet shows each component at its smallest width with its longest label; render it; nothing clipped, overflowing, or wrapped where it must not; on a Figma page, scripts/figma-audit.md counts screens built in auto layout, loose layers, layers outside the screens, and effects without a style

#### RX-DS-13 [Contextual] [Quality Lock] Resolve the token matrix per state

- When: Writing DESIGN.md from a design file or a shipped component library, so a build can be made from the file without opening the design tool.
- Do: For each reusable component, write the resolved token matrix, not only the roles: one entry per variant × treatment × state (default, hover, pressed, focus, disabled), each property (background, text, border, border width, radius, height, padding, gap, typography) given as the token that resolves it (`primary-600`, `rounded-8`), with the sm/md/lg size steps alongside. A state entry lists only what changes from its base. Resolve each token to its value once in a tokens block so the build and `ryux scan --design` read all of them, and flag any text or boundary pair that fails WCAG AA at its size.
- Do not: Stop at roles ("action_bg: Primary/500") and leave the hover, pressed, focus, and disabled values, the size steps, or the failing-contrast pairs for the reader to open the design tool and work out.
- Why: A build needs the value for every state it implements; roles alone send the developer back to the design tool and invite a guess, and an unflagged failing pair ships as an accessibility defect. (owner review 2026-11-11, comparing a ryux DESIGN.md (roles only) with the Legion team's token spec (full per-state matrix) and catching a white-on-Primary/500 button at 4.31:1 the team's doc missed; W3C Design Tokens Community Group; written for RYUX)
- Check: every used component has each state resolved to a token, the size steps listed, and failing contrast pairs named

#### RX-DS-14 [Contextual] Capture the system's do's and don'ts

- When: Writing DESIGN.md from a design file or an existing system, where the tokens alone do not carry the system's intent.
- Do: Write the behavioural rules a build cannot derive from the tokens, each as a Do or Don't tied to the component it governs: where a state breaks the usual pattern (an active step that reuses success, not primary), where emphasis is inverted (the current breadcrumb de-emphasised while the others stay the brand colour), a container whose body padding is 0 by design, a field whose hover and focus share one border. Take them from the system's own docs and from how its components actually resolve, not from a general style guide.
- Do not: Record only the tokens and the common pattern, so the one place the system breaks its own rule gets built the usual way and looks wrong.
- Why: These exceptions are the system's tacit knowledge; without them a build is consistent with the tokens and wrong about the system. (owner review 2026-11-11, comparing a ryux DESIGN.md with the Legion team's: the team's Do's and Don'ts carried stepper-active-is-success, current-breadcrumb-is-grey, card-body-padding-0, and hover-equals-focus-border, none derivable from the tokens; written for RYUX)
- Check: the doc lists the component behaviours that depart from its own patterns, each tied to its component

---

### Accessibility (RX-A11Y) · `knowledge/accessibility.md`

Gate area ACCESSIBILITY. Covers semantics, keyboard, focus, contrast, targets, names, errors, reduced motion. Read when building or reviewing any UI.

#### RX-A11Y-01 [Required] [Hard Gate] Readable contrast

- Do: Keep text contrast at least 4.5:1, and at least 3:1 for large text and component boundaries.
  - Over a photo, illustration, or gradient (a status bar on a full-bleed hero, a caption on an image), measure against the worst pixel behind the text or icon, not the average; fix it with a scrim or the bar's light or dark appearance.
  - Every state keeps it, not only the default: a selected chip or slot differs from its unselected neighbours by a full fill or by a fill or border at 3:1 against them (WCAG 1.4.11), not by a similar tint, and carries a mark (a check or an icon) so colour is not the only cue, and an unavailable option stays readable at 4.5:1 and says why it is unavailable (taken, closed) instead of fading out.
- Do not: Put light grey text on white or white text on a pale accent.
- Why: Low contrast fails outdoors, on cheap screens, and for low vision. (WCAG 2.2 SC 1.4.3 and 1.4.11; ryux Figma pilot critique 2026-10-28: a dark status bar over a dark food photo (1.3:1), then a white one over a light grocery photo (2.7:1) until the scrim was darkened; owner blind rating 2026-11-23 (FigCraft three-screen booking bench): selected and unavailable time slots too faint to read; 2026-11-24 (Rawat r4): selected dates and hours in a near-white tint marked down on two runs; the owner kept a pale fill with border and check where the contrast is clear)
- Check: audit_ui
- Machine check: `ryux scan` flags text and background colours set together (a CSS rule, a style attribute or object, Tailwind classes) under 4.5:1 (3:1 when large or an icon) (warn)
- Measured: `ryux scan <url>` flags text under 4.5:1 contrast (3:1 when large); over an image or a gradient, measured on the pixels behind it (its weakest tenth), up to 40 texts per width; a text greyed by a filter is told how to leave out a logotype (data-ryux-ignore) (fail); texts whose contrast was not measured, once per page: under a blend mode or a filter other than a colour one (blur, url), over a picture the page could not photograph (out of view, or redrawn by the page), or past the 40 measured (warn); parts that are not text under 3:1 (WCAG 1.4.11): a field's edge (its border, ring, or fill) against what is around it, judged by the box around a field with no edge of its own, and the icon of an icon-only control against the control; a native checkbox or radio, and what sits on a picture, are left out (fail); text that passes WCAG 2 contrast and still reads weak by APCA for its size, the three weakest colour pairs: under Lc 75 below 16 px (14 px bold), Lc 60 at body sizes, Lc 45 at 24 px and up (APCA's minimums; a quality floor, not a standard) (warn)

#### RX-A11Y-02 [Required] [Hard Gate] Readable text, reachable targets

- Do: Keep body text around 14 to 16px on mobile, and touch targets at least 24×24px, preferably 44×44px. The target is the hit area, not the glyph: a 20 to 24px icon sits inside a 44×44 button, and a text link ("Remove", "Change") gets the same padded hit area as a button. Measure it on the element or node; a name or comment that states a size is not a measurement.
- Do not: Shrink body text or crowd small targets together.
- Why: Small text and targets cause misreads and mis-taps. (WCAG 2.2 SC 2.5.8 (24px minimum); Apple HIG 44pt; Material 48dp; Fitts's law (Fitts 1954): bigger and nearer targets are faster to hit; ryux Figma pilot critique 2026-10-28: a layer named "Close (44 pt tap)" measured 24×44; owner review 2026-11-18 (Figma, Rak-8, "agak slop" after the audit said 0 fail): author, shop, address, and order lines set at 11 pt grey across the flow; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): a small "Remove" text link as the only way to remove a bag item)
- Check: audit_ui; in Figma, the audit counts text under 12 px
- Machine check: `ryux scan` flags zoom turned off: user-scalable=no, maximum-scale=1, userScalable: false, maximumScale: 1 (fail); text set below 12px (CSS font-size, Tailwind text-[Npx], fontSize in style objects) (warn)
- Measured: `ryux scan <url>` flags controls under 24x24px that are crowded by neighbours (warn when spaced as WCAG 2.5.8 allows); rendered text under 12px (warn) (fail)

#### RX-A11Y-03 [Required] [Hard Gate] Keyboard and visible focus

- Do: Make actions operable from the keyboard, show a visible focus indicator, and keep focus order the same as the visual order. Only input whose path is the content (a signature, freehand drawing) is exempt; a box drawn by dragging, a before-and-after slider, or a sheet dragged open still needs a keyboard way, such as arrow keys to move and resize, or a button to expand. Give every drag a single-pointer alternative too: a tap, or buttons that step the value. Show the focus indicator for keyboard focus (CSS :focus-visible), not after a tap or click; when a screen change moves focus to its heading for screen readers, give the heading tabindex="-1" and no outline on pointer input. When an inline confirmation (role="alertdialog" in a row or bar, not modal) opens, move focus to one of its buttons, since a screen reader announces it only when focus moves inside. While a dialog or sheet is open, Esc closes it and Tab stays inside it; a click on its scrim may close it too, as a mouse shortcut beside its own close control. When a dialog, menu, or popover closes, put focus back on the element that opened it, or on the nearest sensible element if that one is gone.
- Do not: Build pointer-only or drag-only actions, or remove focus outlines without an accessible replacement.
- Why: Keyboard and switch users navigate and act by focus. (WCAG 2.2 SC 2.1.1, 2.4.3, 2.4.7, and 2.5.7; WAI-ARIA APG dialog and slider patterns; CSS Selectors Level 4 :focus-visible; owner review 2026-11-18 of the markup detector sheet (scan findings in 5 projects, parser candidates in 5 React projects): a drag-only comparison slider and a box drawn only by pointer; owner blind review 2026-11-09 of the motion head-to-head (docs/benchmarks/motion): a focus ring on the title after the first tap read as a glitch)
- Check: tab through the render from the top: every control is reached in reading order and shows a visible focus indicator (3:1 against its background); fails on a skipped control, a focus trap, an invisible focus, or a drag with no keyboard way; then open each dialog and press Esc and Tab
- Machine check: `ryux scan` flags a positive tabindex, which takes the element out of the visual focus order (fail); focus outlines removed on a control (a button, link, input, or :focus rule) with no focus-visible replacement (warn); in .jsx, .tsx, and .html: a modal dialog (role="dialog" or "alertdialog" with aria-modal, or with a scrim around it or just before it; an inline alertdialog is not modal) whose file, with the scripts an HTML page loads from the project, shows no Esc key check or no Tab kept inside (a Tab key check, a focus trap, inert); showModal() or a dialog or focus-trap library gives both; once per file, and not when a page loads a script the scan cannot read (warn); in .jsx, .tsx, and .html: an inline confirmation (role="alertdialog" that is not modal) with no autofocus on it or inside it, in a file that, with the scripts an HTML page loads from the project, calls no .focus(); once per file, and not when a page loads a script the scan cannot read (warn); in .jsx and .tsx: an element that starts a drag (onPointerDown, onMouseDown, onTouchStart, onDragStart) with no keyboard way (no onKeyDown, onKeyUp, tabIndex, or role), not a native control and with no spread props (warn)
- Measured: `ryux scan <url>` flags focus, up to 80 controls per width, each focused from a script: a control that shows nothing (no outline, ring, border, fill, or underline on it or its parent), and a focus indicator under 3:1 against what is around it (fail)

#### RX-A11Y-04 [Required] [Hard Gate] Semantic structure, native controls, and names

- Do: Use real headings, landmarks, lists, buttons, links, and the right input types before custom elements, and give icon-only buttons and meaningful images an accessible name or alt text. Hide decorative icons and images from assistive technology (aria-hidden, or an empty alt), animated ones included: a logo animation beside the wordmark is decoration, so the page names the brand once. A label a script fills in still starts with default text in the markup, so the control has a name if the script fails or is late. A button in a form that does not submit it says type="button". An aria-label starts with the visible label, so voice control finds it. Radio buttons or checkboxes that answer one question sit in a <fieldset> with a <legend>, or a role="radiogroup" or "group" with aria-labelledby, so the question is read with each option; a choice with one option is a checkbox or plain text, not a lone radio button. Set <html lang> so a screen reader uses the right voice.
- Do not: Build structure or controls from styled divs, ship unlabeled icon buttons, or give a decorative graphic the same name as the text beside it.
- Why: Assistive technology navigates by semantics and announces unlabeled buttons as just "button"; native controls bring keyboard and platform behavior for free. (WCAG 2.2 SC 1.1.1, 1.3.1, 2.5.3, and 4.1.2; HTML: a button's type defaults to submit; owner review 2026-11-18 of the markup detector sheet (scan findings in 5 projects, parser candidates in 5 React projects): payment buttons whose label span a script filled, and a source picker with no type in a form; ryux editor, sign-in, 2026-11-13: an animated mark labelled like the wordmark made the phone accessibility tree name the brand twice)
- Check: read the accessibility tree (a Playwright accessibility snapshot, or the design file's layer types): every control is a native element or has a role, and every one has a name; headings are in order; fails on an unnamed control or a div acting as a button
- Machine check: `ryux scan` flags in .jsx, .tsx, and .html: two or more radio buttons with the same literal name, none inside a <fieldset>, a role="radiogroup" or "group" with aria-label or aria-labelledby, a form with one, or a landmark with one that holds no other field; once per file, saying how many groups (warn); in .jsx, .tsx, and .html: an <a> with a click handler and no href or tabindex, which Tab does not reach; not with spread props; once per file (warn); in .jsx, .tsx, and .html: two or more checkboxes with the same literal name, grouped as for radio buttons; once per file, saying how many groups (warn); in .jsx, .tsx, and .html: a radio button whose literal name no other radio button has, not inside a JSX expression that may render it more than once, and in HTML only on a page with no script; once per file (warn); in .jsx, .tsx, and .html: an <html> with no lang (in JSX, not with spread props); not in a folder named assets-src (warn); <img> with no alt attribute (fail); a clickable <div> or <span> with no role (a scrim whose first child is a role="dialog" is skipped) (warn); an icon-only <button> with no accessible name (an empty child a script fills, by id or data-bind, counts as its name) (warn); a heading that skips a level (h2 straight to h4) (warn); in .jsx, .tsx, and .html: a <button> with no type inside a <form>, which submits it (not one with a type or spread props; the last typeless button with no click handler counts as the submit when the form has no explicit one; a method="dialog" form is skipped) (warn)

#### RX-A11Y-06 [Required] Not color alone

- Do: Pair color with text or an icon when it carries meaning (errors, status, selection).
- Do not: Signal an error or a selected state with color only.
- Why: Color-blind users and grayscale screens miss color-only signals. (WCAG 2.2 SC 1.4.1; grayscale check: NNGroup 5 Visual Treatments that Improve Accessibility (Gordon 2022))
- Check: review; render in grayscale and confirm every meaning survives

#### RX-A11Y-07 [Required] Errors announced and tied to fields

- Do: Link error messages to their fields and announce them to assistive technology. After a failed submit, move focus to where the fix starts: the first field in error, or for an error on the whole form (a wrong password) the field to retype, with its text selected; a submit button disabled while sending otherwise drops focus to the page.
- Do not: Show errors only as red borders or as text that is not associated with the field, or leave focus on the page after a failed submit.
- Why: An error the user cannot perceive cannot be fixed, and a keyboard or screen reader user who lost focus has to find the field again before trying. (WCAG 2.2 SC 3.3.1, 4.1.3, and 2.4.3; ryux editor, sign-in, 2026-11-13: the submit button, disabled while signing in, dropped focus to the page body after a wrong password (Playwright, phone emulation))
- Check: submit once with a wrong value, keyboard only: the error is announced and focus lands on the field to fix, not the page body
- Machine check: `ryux scan` flags in .jsx, .tsx, and .html: a field marked aria-invalid (not "false") with no aria-describedby or aria-errormessage; once per file (warn)

#### RX-A11Y-08 [Required] Respect reduced motion

- Do: When reduced motion is requested, replace large movement with a fade or a cut, and turn off parallax, scroll-jacking, and carousels that advance on their own.
  - Anything that moves, blinks, or scrolls on its own for more than 5 seconds beside other content (a carousel, a ticker, a looping animation) can be paused, stopped, or hidden by a control that is visible and works without the reduced-motion setting; a loading indicator is exempt while the wait lasts.
  - A long intro or onboarding animation can be skipped, and nothing repeats to win attention.
  - Nothing flashes more than three times in one second.
- Do not: Ignore the system reduced-motion setting, loop an animation with no way to stop it, or make people sit through an animation to reach the content.
- Why: Large motion can cause discomfort for people with vestibular disorders, motion that never stops pulls attention away from reading, and flashing can trigger seizures. (WCAG 2.2 SC 2.3.3 (animation from interactions), SC 2.2.2 (pause, stop, hide), SC 2.3.1 (three flashes); prefers-reduced-motion; Apple HIG; NNGroup Animation Duration and Motion Characteristics (Laubheimer 2020): parallax, auto-advancing carousels, and scroll-jacking affect people with vestibular disorders; NNGroup Animation for Attention and Comprehension (Harley 2014): repeated animation, and a skip for long ones)
- Check: review; on the render, click the pause or stop control with reduced motion off: it shows and the motion stops
- Machine check: `ryux scan` flags animation in a folder where nothing handles prefers-reduced-motion (warn); an animation that repeats forever and is not a loading indicator, with no way to pause it (warn)

#### RX-A11Y-10 [Contextual] Older users read, tap, and understand without effort

- When: the brief, DESIGN.md, or the research names people over 60, or the product serves them (health, pension, family care)
- Do: Body text 18 px or more, and the layout survives the system text size at 200%; targets 48 px or more, with space between them.
  - A technical name carries its plain purpose beside it (a medicine name with what it is for, a fee with what it pays).
  - Group a list by what needs doing first, with a count per group ("2 obat perlu diisi ulang"), not one long list.
  - A metaphor (a pillbox, a progress ring) always has a plain reading in words next to it.
  - Every icon has a visible label; no action only behind a swipe, a long press, or a timer.
- Do not: Use body text under 18 px, icon-only buttons, a metaphor with no words, or a list where the urgent item is found only by reading every row.
- Why: Older users read more slowly, tap less precisely, and give up on hidden gestures and unexplained terms more often than younger users. (WCAG 2.2 SC 1.4.4 (resize text) and 2.5.8; NNGroup Usability for Senior Citizens (Pernice, Estes, Nielsen): larger text and targets, visible labels, no hidden gestures; owner blind notes, prescription-refill bench 2026-12-07: purpose under each medicine name, a text-size control, refills grouped by urgency with counts, and a plain reading under the pillbox progress)
- Not when: a product for a general audience: RX-A11Y-02 and RX-A11Y-01 already hold there
- Trade-off: fewer items per screen and longer pages; a denser view can sit behind a setting
- Check: at 390 px with the system text at 200%: body 18 px or more, targets 48 px, every icon labelled, each technical name with its purpose, urgent items grouped first with a count; fails on any one

---

### Responsive design (RX-RD) · `knowledge/responsive.md`

Gate area RESPONSIVE. Covers prioritize, simplify, reorganize; tables, overlays, overflow, safe areas. Read when building a layout that ships to more than one width.

#### RX-RD-01 [Required] [Hard Gate] Stated viewport plus the smallest

- Do: Check the stated viewport and the smallest supported width, with no horizontal page scroll at either.
  - Take the smallest width from the brief, then DESIGN.md or the code, then the platform default: web 320 CSS px, iOS 375 pt, Android 360 dp. Write the width you used in Assumptions; ask only when the platform itself is unclear (a product that may be desktop-only).
  - On a native app, also check the largest system text size (Dynamic Type, Android font scale): it breaks layouts more often than width does.
  - The check is a test, not a deliverable: fix what broke in the main frames and report it in the Delivery Gate. Add frames for another width only when asked, or when the structure changes there (a table becomes cards).
  - A brief that fixes the frame size ("390x844") has set the viewport for this job: check that width and the largest text size, and name the smallest width in the final message as not checked, in one line.
- Do not: Design for one width only when the brief leaves the widths open, test a native iOS app at 320, or hand off a set of frames that only prove the layout did not break.
- Why: Users meet the layout at many widths and text sizes; a test at a width the platform does not have finds nothing, and proof frames bury the design. (WCAG 2.2 SC 1.4.10 (reflow at 320 CSS px); Apple Human Interface Guidelines (Dynamic Type); Android font-scale guidance; owner review of the Ujicoba run (2026-10-21): four 320 frames on a native iOS design)
- Not when: a desktop-only internal tool with a documented minimum width
- Trade-off: more widths to design and test
- Check: visual QA
- Measured: `ryux scan <url>` flags a page that scrolls sideways at a scanned width, naming the widest elements (fail)

#### RX-RD-02 [Required] Prioritize, simplify, reorganize

- Do: As space shrinks, decide what matters most, simplify what remains, then reorganize: stack, collapse, or move secondary content behind a control. Keep text size.
  - On a phone a row's name keeps its line: a side value (a fee, a badge) moves under the name before the name wraps ("BCA Virtual / Account" beside "+Rp4.000").
  - A row that scrolls sideways shows that it does: the next item is cut at the edge, or arrows or a count sit beside it.
- Do not: Squeeze the desktop layout into a smaller viewport.
- Why: Shrinking keeps the layout and loses the reader. (WCAG 2.2 SC 1.4.10; responsive design practice; owner blind rating 2026-11-21: payment names wrapped to two lines at 390 in two runs; owner blind rating 2026-12-11 (record-shop landing): record sleeves ran off the right edge at 390 with no sign they scroll)
- Not when: the content is already simple enough to stack as is
- Trade-off: mobile users may need a tap to reach secondary content
- Check: render at 390: option names on one line; visual QA
- Measured: `ryux scan <url>` flags a control label that does not fit at a scanned width: part of it hidden (an ellipsis, or overflow hidden or clipped), or a short name (four words or fewer, as shown) that wraps to a second line; not a link in a sentence, a bare text link, an FAQ question, or a hidden screen-reader label (warn)

#### RX-RD-03 [Required] Safe areas and thumb reach

- Do: Keep content inside the safe areas and the primary action within thumb reach on phones.
  - On a phone page whose goal is one contact action (chat, call, book), that action stays in a bottom bar once the first button has scrolled out of view, with bottom padding the height of the bar.
- Do not: Put the main action under the notch or the home indicator.
- Why: Hidden or hard-to-reach actions stall the task. (Apple HIG layout; Material layout guidance; owner blind ratings 2026-12-10 (app landing: no sticky install action at 390) and 2026-12-11 (record-shop landing: no sticky contact action at 390; the page with a bottom status and WhatsApp bar scored fit 5))
- Not when: desktop-only layouts
- Trade-off: bottom-anchored actions cover content and need scroll padding
- Check: visual QA

#### RX-RD-04 [Contextual] Tables and overlays on small screens

- When: the layout has a data table, or modals, drawers, or popovers
- Do: Pick a table's priority columns, then stack rows into labeled blocks or scroll the table inside its own container with the key column fixed; on phones, show overlays as a full-screen or bottom sheet with the close and primary actions reachable.
- Do not: Shrink a wide table until it is unreadable, scroll the whole page sideways, or show a desktop-sized modal that overflows a phone.
- Why: Tables carry comparisons and overlays can trap users when they overflow. (NNGroup mobile tables guidance; Apple HIG sheets; Material bottom sheets)
- Not when: the table is two or three columns and fits as is
- Trade-off: stacked rows lose side-by-side comparison
- Check: visual QA

#### RX-RD-06 [Preferred] [Quality Lock] Consistent responsive behavior

- Do: Make the same component adapt the same way wherever it appears.
- Do not: Collapse the same navigation differently on different pages.
- Why: Predictable adaptation is part of consistency. (Nielsen heuristic 4 (1994))
- Not when: a page has a genuinely different purpose that needs a different pattern; write down why
- Trade-off: shared behavior can be suboptimal for an individual page
- Check: visual QA

---

### Frontend implementation (RX-FE) · `knowledge/frontend.md`

Gate area CODE QUALITY. Covers the repo's own stack, semantic elements, one home for each piece of logic, tests, no invented logic. Read when writing or changing frontend code, including formatting, state, data logic that users see, and its tests.

#### RX-FE-01 [Required] Work in the repo's own stack

- Do: Before writing UI code, read package.json and nearby components, and use the framework, styling approach, and patterns already there.
- Do not: Assume React, Tailwind, or a component library the project does not use.
- Why: Code in a foreign stack is a rewrite waiting to happen. (Clean-code practice)
- Check: review

#### RX-FE-02 [Required] [Hard Gate] No invented logic in UI code

- Do: Take prices, limits, permissions, and rules from data, config, or the API; mark unknown ones as assumptions.
- Do not: Hard-code business rules or API behavior nobody specified.
- Why: Invented logic ships as real behavior. (ryux product principle (see RX-PR-02))
- Check: list each rule the UI code computes (fees, limits, eligibility, rounding, dates) and its source (API, spec, brief); fails on any computed from a guess

#### RX-FE-05 [Required] Actionable errors

- Do: Handle errors with messages that say what to fix, in the user's language when users see them. A catch handles the error, shows it, or rethrows it; when ignoring it is right, a comment in the block says why.
- Do not: Swallow errors silently (an empty catch, or a fallback such as ?? 0 or || [] that hides data that should be there), or show raw developer messages to users.
- Why: Silent failures hide bugs: an empty catch leaves no sign the call failed. Raw messages leave users stuck. (Clean-code practice; Nielsen heuristic 9; ESLint no-empty (in eslint:recommended))
- Check: scan: an empty catch with no comment; review for fallbacks that hide missing data
- Machine check: `ryux scan` flags in scripts and components: an empty catch block with no comment saying why the error can be ignored (warn)

#### RX-FE-06 [Preferred] Comments say why

- Do: Write comments that explain the reason behind the code.
- Do not: Write doc comments that only repeat a field, type, or function name.
- Why: Restating comments add noise and drift out of date. (ryux run 2026-10-02: order-total.ts without ryux)
- Check: review

#### RX-FE-07 [Preferred] Fit the codebase

- Do: Follow the formatting, naming, and patterns of the surrounding files; name things by what they hold or do; remove unused code, imports, and commented-out blocks.
  - change what the task needs: no reformatting, renaming, or tidying in files the task does not touch, so the diff reads as one change
  - keep a function shallow: return early instead of nesting conditions three levels deep, and split a function that does several jobs
  - type values: describe the shape, or take unknown and narrow it; any only with a comment saying why
  - remove console.log and other debugging output from UI code before handing off
  - an eslint-disable or @ts-expect-error says why after it (-- the library's types miss the size prop)
- Do not: Introduce a new style, use data, temp, or helper without context, leave dead code and empty TODOs behind, silence the type checker with any, leave console.log in a component, or disable a lint rule with no reason.
- Why: Code that reads like its neighbors is easier to review, and dead code misleads the next reader. A small diff is reviewed well; deep nesting is what makes a function hard to follow; any and an unexplained disable hide the problem the tool found. (Clean-code practice; Google engineering practices, Small CLs; SonarSource, Cognitive Complexity (nesting weighs most); typescript-eslint no-explicit-any; ESLint no-console and descriptions on directive comments)
- Check: scan: any in TypeScript, console.log in a component, a lint or type directive with no reason; review for the rest
- Machine check: `ryux scan` flags in scripts and components: any in TypeScript (once per file, with the count), console.log, debug, info, dir, or table left in a .jsx or .tsx component, and an eslint-disable with no reason after -- or a @ts-ignore, @ts-expect-error, or @ts-nocheck with no reason (warn)

#### RX-FE-12 [Contextual] Rupiah formatting in code

- When: the product is built for the Indonesian market and shows Rupiah; elsewhere, use Intl with the user's locale and add no market-specific branches nobody asked for
- Do: Format the number with id-ID grouping and prepend Rp yourself.
- Do not: Rely on Intl currency style alone, which inserts a space after Rp.
- Why: The built-in output does not match the Rp1.250.000 form used in copy. (ryux run 2026-10-02: order-total.ts with and without ryux)
- Check: audit_copy C-07 on rendered strings
- Machine check: `ryux scan` flags Intl currency style with IDR, which prints Rp 1.250.000,00 (a space, and decimals unless set to 0) (warn)

#### RX-FE-13 [Required] One home for each piece of logic

- Do: Put logic in the layer the repo already uses: components render, hooks or stores hold state, pure modules hold calculations, formatting, and validation, and one data-access layer talks to the API. Before writing a function, search for an existing one and reuse or extend it.
  - a value that can be computed from props or state is computed while rendering, not copied into state by an effect; state that resets when a prop changes gets a key on the component
  - abstract when the same logic is needed a second or third time; when a shared helper grows a flag or a branch for each caller, inline it back and extract again
  - a new value list (statuses, options) is the one source; delete the old copies (a badge's if-chain)
  - handle the errors the code can meet, one message each; add no retry, reload, or recovery action the task did not ask for
- Do not: Copy logic between components, add a near-duplicate helper, mix API calls or business logic into render code, or add a layer, abstraction, or pattern the repo does not use.
- Why: Logic with one home is changed once and tested once; copies drift apart and ship different behavior. An effect-copied value is stale for a frame; a one-caller abstraction bends with flags. (Clean-code practice; owner review 2026-10-06; react.dev, You Might Not Need an Effect; Sandi Metz, The Wrong Abstraction (2016); messy-repo bench 2026-12-15; GitClear 2025 (vendor study): duplicated blocks rose eightfold in 2024)
- Check: scan: an effect whose only work is setting state from a value; review for the rest
- Machine check: `ryux scan` flags in scripts and components: a useEffect with dependencies whose only work is calling a state setter with a value (setTotal(a + b)), with no fetch, timer, storage, window, document, await, or function in it (warn)

#### RX-FE-14 [Required] Test logic and critical flows

- Do: Write the tests, then run them:
  - unit tests for every new or changed pure function (calculations, formatting, validation, state transitions), including edge cases such as zero, empty, maximum, and invalid input
  - integration tests for critical flows (checkout, payment, form submit, sign-in), covering the success and failure paths
  - the repo's test runner and conventions; with none, write them for Node's built-in runner (node:test and node:assert, run by node --test; import by relative path with the .ts extension, and set allowImportingTsExtensions in a noEmit tsconfig), which adds no dependency, and keep them next to the code they test; ask before adding a runner package
  - while iterating, run the tests the change touches; run the whole suite once before handing off, with quiet output (a summary or dot reporter, failures in full)
- Do not: Ship changed logic without tests, check it in a temporary folder and delete the check, write snapshot-only tests or tests that mock the code under test, or claim tested without running the tests.
- Why: Tests catch the regressions review misses, before users find them in production. (Testing practice; owner review 2026-10-06; ryux run: food-delivery round 2 (2026-10-27) ran the full suite 21 times in one build, about a quarter of its steps; ryux run 2026-12-11 (React search bench, 2 runs): both wrote assertion checks for a pure form module in /tmp and left no test in the repo, which had no runner)
- Check: run the project's tests

#### RX-FE-15 [Required] Change the source, not the output

- Do: Make UI changes in the source files that own them (components, styles, tokens), so the next build and the next person see the same code.
- Do not: Build a feature with a script that rewrites CSS or source by string replacement, or patch generated files.
- Why: Patched output is overwritten by the next build and hides where the behavior lives. (pattern also in anti-slop (MIT) R-33; written for RYUX)
- Check: review the diff

#### RX-FE-16 [Required] [Hard Gate] The build passes

- Do: Before handoff, run the checks the repo already has (build, typecheck, lint, tests) and fix what fails. Report each one you ran and its result; a check you could not run is named, and the work is not called done.
- Do not: Hand off code that does not build or typecheck, silence an error to make it pass (a type cast, a disabled rule, a skipped test), or call it done without running the checks.
- Why: A build that fails cannot be reviewed, rendered, or shipped; every other check in the Delivery Gate depends on it. (Continuous integration practice; owner review 2026-10-25: build failure belongs with the checks that cannot be argued)
- Not when: design-only work with no code; then CODE QUALITY is N/A
- Check: run the repo's build, typecheck, lint, and tests; fails on any error

#### RX-FE-17 [Preferred] A visual library is offered as a choice, the lightest first

- When: the build needs motion, 3D, a shader, or animated illustration that CSS and SVG cannot carry, and the repo has no library for it
- Do: Offer two or three libraries as choices, the lightest that does the job first, each with its weight, license, the static fallback, and what happens under prefers-reduced-motion:
  - UI and scroll motion: CSS first; Motion for React, GSAP elsewhere or for timelines
  - animated illustration: Lottie (dotLottie) for exported animations, Rive for interactive state
  - 3D: Three.js, React Three Fiber with drei in React, a Spline runtime when the scene is made in Spline
  - gradients and shaders: OGL or a small WebGL shader, with a static image under it
  - 2D canvas and generative: PixiJS, p5.js
  - smooth scrolling (Lenis) only with a reason, never on long reading pages
  - One library per job; record the choice in DESIGN.md with the reason, and load it lazily, after the page is usable.
- Do not: Add a library for an effect CSS or SVG can do, add two libraries for one job, ship a 3D or shader hero with no static fallback, or ignore reduced motion.
- Why: A visual library is a long-term cost in weight, upkeep, and accessibility; the user should choose it knowing what it costs, and the page must work without it. (Web performance and accessibility practice (WCAG 2.3.3 animation from interactions, prefers-reduced-motion); each library's documentation; owner request 2026-10-31 that RYUX offer library options when a direction needs them)
- Not when: the repo already uses a library for this job: use it
- Trade-off: a choice to make before building, and the lightest option may limit the effect
- Check: options offered with weight, license, fallback, and reduced-motion behaviour; one library per job; static fallback renders

#### RX-FE-18 [Preferred] A hard job gets a proven library, offered as a choice

- When: the build needs a job that is hard to get right by hand (an accessible dialog, menu, combobox, or tabs; a form with validation; data from a server; a large table or list; dates; a chart; tests), and the platform and the repo do not cover it
- Do: Choose in this order: the platform (<dialog>, <details>, the popover attribute, Intl.NumberFormat for Rupiah, Intl.DateTimeFormat, CSS), then a library the repo already has, then two or three options for the repo's framework, each with its size, license, last release, accessibility support, and framework fit:
  - accessible components: Radix UI, React Aria, or Base UI (React); Reka UI (Vue); Bits UI or Melt UI (Svelte); Kobalte (Solid); Angular CDK (Angular); Ark UI on Zag.js across React, Vue, Solid, and Svelte; shadcn/ui and its Vue and Svelte ports when the team wants to own the component code
  - forms and validation: TanStack Form (most frameworks), React Hook Form (React), VeeValidate (Vue), Superforms (SvelteKit), Angular's reactive forms; a schema in Zod or Valibot shared with the server
  - server data: TanStack Query (React, Vue, Svelte, Solid, Angular), SWR (React)
  - tables and long lists: TanStack Table and TanStack Virtual, across frameworks
  - dates: date-fns or Day.js; money and numbers with Intl, no library
  - charts: ECharts or Chart.js in any framework; Recharts or visx in React
  - icons: Lucide, with a package per framework; toasts: Sonner (React) or its Vue and Svelte ports
  - tests: Vitest, Testing Library for the framework, Playwright, and axe-core
  - Before adding one, check on the npm registry and its documentation that the package exists under that exact name, is maintained, fits the framework version, and has the API you will call; this list is a starting point, not a source of truth.
  - Ask before adding it (a dependency is a long-term choice), one library per job, and record the choice with its reason (RX-PR-14).
- Do not: Hand-roll a focus trap, a combobox, or date arithmetic the platform or a proven library does correctly; add a library the platform covers; add a second library for a job the repo already solves; install a package name from memory without checking it exists; or call an API you have not read in its documentation (RX-FE-02).
- Why: The hard parts of these jobs are keyboard, focus, screen readers, time zones, caching, and edge cases; hand-written versions usually miss them, and an unchecked package name can be one that does not exist or that someone registered to catch exactly that mistake. (W3C WAI-ARIA Authoring Practices (dialog, menu, combobox, and tabs patterns); each library's documentation; software supply chain practice (verify a package before installing it); owner request 2026-11-02 that RYUX recommend frontend libraries across frameworks)
- Not when: the repo already uses a library for the job: use it; a prototype the user says will be thrown away
- Trade-off: a question and a check before the build; a dependency to keep up to date
- Check: review: the platform and the repo checked first; two or three options with size, license, last release, accessibility, and framework fit; each package verified on the registry and its docs before use; one library per job; the choice recorded with its reason

#### RX-FE-19 [Preferred] Build a system component from its tokens and rules

- When: The repo or DESIGN.md documents a design system (a token matrix, component entries, do's and don'ts) and the build makes one of its components.
- Do: Build each component from its resolved token matrix (RX-DS-13): bind every state (default, hover, pressed, focus, disabled) to the token the matrix names, and follow the system's do's and don'ts (RX-DS-14) where they depart from the usual pattern. When a state or value the build needs is not in the doc, add it to Open questions and ask, rather than inventing it.
- Do not: Build a documented component from a screenshot or memory, hard-code a value the matrix already names, skip the states the matrix lists, or ignore a do or don't because the common pattern looks fine.
- Why: A system component built by eye drifts from the tokens and misses the exceptions; the doc exists so the build does not guess. (owner review 2026-11-11, from the DESIGN.md comparison; extends RX-FE-01 and RX-DS-11; written for RYUX)
- Check: review: each state bound to the matrix's token, the component's do's and don'ts followed, missing values raised not invented

---

### Visual QA (RX-QA) · `capabilities/qa.md`

Gate area VISUAL QA. Covers did the build match the intended design: compare, list deviations, fix, render again. Read when something visual has been implemented and is about to be called done, or a build must match a design.

#### RX-QA-01 [Required] Render, inspect, fix, render again

- Do: Render the result at the target viewport (browser, screenshot, or design-tool export).
  - Inspect the main state, one empty or error state, and the smallest supported width (RX-RD-01), plus the largest text size on native.
  - Look for the defects source code hides: misaligned edges, type or spacing off the scale, density wrong for the task, overflow and clipping, a component that looks different from its siblings, a control that does nothing.
  - Look at the states of one width together: tile their screenshots into one contact sheet and inspect that (`ryux scan <url> --sheet` makes it for the default state at every width), open a single screenshot only to check a defect up close, and after a fix render again only what it touched.
  - Rank issues by impact, fix from the top, and render again. Name the widths and states you inspected; if no render tool is available, say so in the report.
  - Whether the design itself is right or intentional is Critique's call; QA reports what it can verify.
- Do not: Claim visual quality for a layout you have only seen as code, or fix by guesswork without checking the result.
- Why: Overlaps and clipping are invisible in source and obvious on screen; the loop turns a draft into a reviewed result. (ryux run 2026-10-02: two runs shipped overlaps they never saw; ryux run: food-delivery round 2 (2026-10-27) read 21 screenshots one at a time, and every read stays in the context for the rest of the build)
- Check: screenshot

#### RX-QA-03 [Required] No covered or colliding text

- Do: Keep floating cards and mockups over empty space only, and keep navigation items clear of the logo and buttons.
  - Device mockups (phones, laptops) do not overlap each other or get cut by a section edge, unless the cut is designed (bleeding off the page edge); check each breakpoint's render, desktop and mobile, not one.
  - Labels in a row (steps, tabs, chips) stay visibly apart at the smallest width: at least twice a word space between two labels, or show only the current one.
  - On a map, keep street and place labels clear of markers, chips, and the route.
  - Text that can outgrow its box (a seller name with its area, a long title) wraps, or ends in an ellipsis; it is never cut at the frame edge mid-word. A title that identifies the item (a book, a product) wraps to two lines before it ends in an ellipsis: "Ekonomi Mi…" hides the word that tells it apart.
- Do not: Let a card cover prices or labels, let nav items touch, or let a line run out of its frame with no ellipsis.
- Why: Covered text is lost information and looks broken; labels a word space apart read as one phrase. (ryux run 2026-10-02: QRIS card over prices, colliding nav; ryux Figma pilot critique 2026-10-28: "On the way" and "Delivered" 6 pt apart at 360, a courier marker over street labels; owner blind review 2026-11-08 of the Raja Emas landing rerun (RYUX 2.22.5, docs/benchmarks/landing-gold): two hero phones overlapping and cut by a green band on desktop, and cut on mobile; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): a seller and area cut at the frame edge with no ellipsis; owner blind review 2026-11-18 of the Rak FigCraft A/B (secondhand books, Yogyakarta; no skill vs RYUX, one run each): "Ekonomi Mi…" cut to one line in a book grid)
- Check: screenshot at every breakpoint, mockups included
- Measured: `ryux scan <url>` flags text boxes of unrelated elements that overlap (warn); text a fixed or sticky bar cuts on the first screen while the bar repeats it, and text a bottom bar still covers with every scroller at its end (fail)

#### RX-QA-04 [Required] Numbers agree

- Do: Make line items add up to subtotals and totals, and show the same value the same way everywhere on the screen.
  - Times follow one timeline across a flow: the status-bar clock, timestamps, and estimates on each frame fit its stage.
- Do not: Show sample numbers, times, or facts that contradict each other (a translator credited on a book shown in the language it was written in).
- Why: Readers check sums and clocks; one wrong total or an arrival time already past undermines everything else. (ryux README checkout image (items Rp125.000, subtotal Rp1.200.000); ryux Figma pilot critique 2026-10-28: a 7:31 clock on every frame beside a 7:38 last update and a 6:15 arrival window; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): a translator credited on an Indonesian original)
- Check: review

#### RX-QA-06 [Preferred] Match the intended design

- Do: When a reference exists (a Figma or pen.dev frame, DESIGN.md, an approved screenshot), capture it and the build at the same viewport, compare spacing, typography, color, size, position, components, states, and responsive behavior, and list each deviation with its fix; without one, compare with at least one reference screen_id.
- Do not: Call the build done while it visibly differs from the design without saying so, or judge it only against itself.
- Why: Visual QA answers whether the build matches the intent; whether the design is good is Critique's question. (ryux visual QA loop; ryux evidence principle)
- Check: screenshot comparison, search_screens

#### RX-QA-08 [Required] [Hard Gate] The primary task completes

- Do: In the running build or a clickable prototype, do the screen's primary task from start to result as a user would (tap, type, submit), then one failure path (invalid input or a failed request). Name the path you ran.
- Do not: Hand off a primary flow with a dead end: a button that does nothing, a submit that never resolves, a step that cannot be reached, or an error with no way back.
- Why: A broken primary action fails the one thing the screen exists for, whatever else is right. (Usability testing practice (task completion); owner review 2026-10-25: a broken main interaction belongs with the checks that cannot be argued)
- Not when: static mockups with no interaction; then say the flow was not run and VISUAL QA is NOT VERIFIED
- Check: run the primary task and one failure path in the render; fails on any dead end; ryux scan warns on a <button> with no handler, no submit, and nothing around it that acts
- Machine check: `ryux scan` flags in .jsx and .tsx: a <button> that does nothing when pressed: no onClick or other press or key handler, no type="submit" or "reset", no spread props, id, or ref a script could wire, not disabled, and no form, link, label, asChild trigger, or click handler around it; tests and stories skipped (warn)
- Measured: `ryux scan <url>` flags script errors thrown while the page loads (warn)

---

### Unslop (RX-AS) · `knowledge/unslop.md`

Gate area UNSLOP. Covers hard gates, purpose gates, quality locks, honest claims. Read when work is about to be delivered, or during visual refinement.

#### RX-AS-01 [Required] [Hard Gate] Only real numbers

- Do: Show counts, ratings, growth, and statistics only with a real source; otherwise leave them out or mark [REAL DATA].
  - Where trust decides the choice (a clinician, a stranger at the door, money), leaving the rating out is not enough: show what a person can check and what was checked: a licence or registration marked verified with who verified it ("STR terverifikasi KKI"), not a bare number, years of practice, the clinic or body behind them, as sample data labelled Sample when the brief gives none.
- Do not: Invent "48.000+ users", "4,8★", or "+12%".
- Why: Invented numbers are false claims, however polished the page. (ryux run 2026-10-02: pen.dev landing without ryux; owner blind rating 2026-11-23 (FigCraft home-physio booking bench): the RYUX screens left out the invented rating and showed no trust signal in its place)
- Check: list every number on the screen with its source (brief, docs, data, or a sample label); fails on any number without one
- Machine check: `ryux scan` flags a number that needs a source: a count of users or customers (10.000+ pengguna, 48.000+ active users; 100 or more, or with rb, k, juta, or +), a rating that says so or sits by its reviews (Rating 4,9, 4,8/5, 4,8 ★ dari 1.200 ulasan), a growth claim (+38%, naik 30%, 2x faster, 98% pelanggan puas), or a counter a script counts up to (data-target='85000' data-suffix='+'); not a driver's or shopper's own star, an order count, a number in a filter chip or button, or a simulation's speed; once per file, not in a test file or a file that labels its data as sample where the visitor sees it (warn)

#### RX-AS-02 [Required] [Hard Gate] No invented people

- Do: Use testimonials, names, and faces only when they are real and consented.
- Do not: Make up testimonials, reviewers, or customer photos.
- Why: Fake people are fake endorsements. (ryux unslop principle)
- Check: list every person, quote, review, and customer logo on the screen with its source or its sample label; fails on any shown as real without a source
- Machine check: `ryux scan` flags people who need a source: a testimonial section (Testimoni, Apa kata mereka, What our customers say, a testimonial class), a row of customers (Dipercaya oleh, Trusted by), or a face from a generator (pravatar, randomuser, dicebear); once per file for each, not when every quote or logo is left as a stand-in ([Kutipan asli], CUSTOMER LOGO), in a test file, or in a file that labels its data as sample where the visitor sees it (warn)

#### RX-AS-03 [Required] [Hard Gate] Sample data is realistic and labeled; placeholders only for what is missing

- Do: Fill mockups with realistic sample content consistent with the brief (names, merchants, amounts in the brief's currency, dates). Names of people, merchants, and orders are made up, and listed as sample data in the output. A real brand the design needs (a bank, an e-wallet, a card network, a payment or store mark): ask once, with the fact questions, whether to show the real brands with their official logos or made-up names; when you cannot ask, use the real brand with its official logo (RX-UI-28), with an open-rule label when which brands is not decided ("Bank list: sample, not decided"). Never a made-up brand with a drawn logo, or a real brand set as plain text where its logo belongs. A stand-in asset (a sample QR code, a map, a photo, the product's own logo before it exists) carries a Placeholder annotation in the design tool, not a note inside the UI (capabilities/design-deliver.md). On any design-tool canvas, sample values carry a "Sample data" annotation, never a chip in the UI. On a marketing surface (a landing page, a store listing, an ad), nothing on the design says sample, example, or placeholder: sample values in a device mockup carry a "Sample data" annotation, a partner's or regulator's mark still missing is its name set as plain text in the page's type (not drawn like a logo), annotated with the file it needs, and both are listed in the handoff; an empty logo slot reads as a bug. In a code prototype of product UI, which has no annotation layer, a sample value the user would act on (a virtual account or bank account number, a token, a phone number, a code to enter) carries a small visible "Sample" label where it shows; a code comment or the report alone does not reach the person testing the screen.
- Do not: Name places that contradict each other or the map: an origin is one real place at one level (a regency, or a town in it, never both as two origins: Berastagi is in Karo, owner notes H3 and H4); unsure of the geography, use the larger area. Put [REAL DATA], XXX, or lorem text on the canvas where sample data would do, or ship sample data or placeholder copy as final. A sample-data label does not turn a fee, policy, or claim into a fact (RX-PR-02). On a marketing surface, set "Sample data", "Example amount", or "OJK logo" as visible text. In a code prototype, leave a sample account or token number unlabelled on screen because a comment says it is sample. Put street names on an illustrative map: they read as a real map; show the route, the pins, and an "Illustrative map" label. On a design canvas, leave an empty dashed box where a logo goes: it reads as forgotten; place the real mark, or ask, and say what is missing in an annotation outside the screen.
- Why: Bracketed values read as unfinished and hide the layout's real behavior; unlabeled sample data ships by accident. (ryux unslop principle; ryux visual benchmark 2.5, 2026-10-09: [Brand] and XXX read as unfinished; wallet-detail benchmark, 2.19.2: 3 of 3 runs showed Visa on a sample card; owner decision 2026-11-06 after the Pasarku payment run (made-up banks and QRIS as plain text, a "sample QR" note inside the screen): use the real brand's logo or ask, and mark placeholders with annotations; owner blind review 2026-11-08 of the Raja Emas landing rerun (RYUX 2.22.5, docs/benchmarks/landing-gold): "Sample data" and "Example entry" labels and dashed "OJK logo" boxes on the page read as not ready for production (production 3 against 4 for no skill); ryux decision eval D02, 2026-11-14: a code prototype showed a sample virtual account number, labelled sample only in a code comment; owner blind review 2026-11-18 of three Rak flows (secondhand books, Yogyakarta): an empty dashed logo slot inside the QRIS card read as forgotten; owner blind rating 2026-11-19 of the UX flow benchmark B2, round 4: street names on an illustrative map read as a real map)
- Check: audit_copy C-01; in a code prototype, each sample number the user would copy, pay to, or enter has a visible sample label beside it
- Machine check: `ryux scan` flags lorem ipsum filler (fail); placeholder content: John Doe, Jane Doe, [DATA], [TBD], XXXX; a stand-in asset set as text ([QR], [FOTO], [icon]); a logo slot ([LOGO]) standing alone, with no brand name in plain text beside it (warn)
- Measured: `ryux scan <url>` flags a stand-in box, once per page: a dashed or dotted box whose words name what belongs in it ("Logo Kelasku", "QR", "Foto"); a logo slot with the brand name in plain text beside it is left alone (warn)

#### RX-AS-04 [Required] [Hard Gate] No fake urgency

- Do: State a deadline or a quota only when it is real, as a plain fact.
- Do not: Write "only 2 left", "offer ends tonight", or fake countdowns with nothing behind them.
- Why: Manufactured pressure erodes trust once users notice. (NNGroup credibility research; ryux run 2026-10-02: WhatsApp promo; cognitive bias research (Tversky and Kahneman 1974): scarcity and anchoring act before reflection, which is why they are never faked)
- Check: find every timer, deadline, stock count, and 'only N left'; each comes from the brief or real data; fails on any without a source
- Machine check: `ryux scan` flags urgency copy (only 2 left, hurry, offer ends tonight, hanya tersisa 2, buruan, stok terbatas); a low stock count (stok tinggal 3, sisa 2 pcs, 5 seats left); other shoppers as pressure (12 orang sedang melihat); a promotion counting down (flash sale berakhir dalam, sale ends in), unless the file labels its data as sample (warn)

#### RX-AS-05 [Required] Decoration passes a purpose gate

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

#### RX-AS-06 [Required] Complexity with a reason

- Do: Remove elements, options, states, code paths, abstractions, and dependencies that serve no stated need. Complexity that cannot be removed is carried by the product (defaults, formatting, calculation), not handed to the user.
- Do not: Add settings, sections, abstractions, or packages "for later", or features because similar products have them.
- Why: Unneeded complexity costs every user and every future change. (Nielsen heuristic 8; Tesler's law of conserved complexity (Tesler, 1980s): some complexity cannot be removed, only moved; clean-code practice; Occam's razor: of two designs that do the job, keep the one with fewer parts)
- Check: list each element, option, state, and dependency the work added and the need it serves; fails on any without one or a written reason

#### RX-AS-07 [Required] Claims match the evidence

- Do: Describe what was checked and how ("keyboard and focus checked; no automated accessibility test was available"). Call a reference an observed pattern, with where it was observed ("seen in 4 screens across 3 apps").
- Do not: Claim "pixel perfect", "fully accessible", "production ready", "senior-level", or "UX optimized" without evidence, or call a pattern "best practice" because real apps use it.
- Why: False confidence hides the work that is still needed. (ryux delivery principle)
- Check: review

#### RX-AS-08 [Required] Human designer notes

- Do: Have a person write the "why it works / weaknesses" judgment; an agent may summarize it.
- Do not: Let an agent author designer notes.
- Why: The human judgment is the point of the notes. (ryux data principle)
- Check: review

#### RX-AS-09 [Contextual] Clean is not the same as designed

- When: the surface is expressive: a hero, landing page, onboarding, empty state, or brand moment, or the brief asks for a new look or more personality; on a new product's task UI, the brand layer only (see Do)
- Do: Run the swap test honestly: replace the name and logo with a competitor's in the same category. If the layout, the visual, and the headline would still work for them, the surface has no point of view yet; give it one (RX-UI-12). Report the answer in the Delivery Gate.
  - On task UI: keep the structure familiar and run the test on the brand layer only (palette, type, surfaces, iconography, map styling). On a new product, "only the logo would change" is a FAIL.
  - Correct is not finished: look at the screens small, in greyscale. When every block sits on the same surface at the same weight, the screen reads flat; give each screen one focal mass (the cover, the price, the code) at a clearly larger scale or darker value, and at least one change of surface (a raised sheet, a tinted band, imagery that bleeds to the edge).
- Do not: Treat a tidy, generic layout as done because it passes every other gate; generic restraint is slop too.
- Why: Removing slop is the floor, not the ceiling; interchangeable design makes the product forgettable. (ryux delivery principle; Critique Design Read: specificity; owner blind review 2026-11-18 of the Rak FigCraft A/B (secondhand books, Yogyakarta; no skill vs RYUX, one run each): the RYUX flow led on context, consistency, and production, but rated 4 against 5 on visual appeal and read flat to the owner)
- Not when: an existing product whose brand system already defines the surface; follow it
- Trade-off: takes a design decision, not only removals
- Check: swap test; review

#### RX-AS-10 [Required] [Quality Lock] Count before handoff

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

#### RX-AS-11 [Required] [Hard Gate] The product's own mark

- When: the design has a logo, wordmark, app icon, or favicon
- Do: Use the brand's own file wherever the product's mark appears.
  - Look in the repo (public/, assets/, the app icon and favicon), DESIGN.md, the design file's components, and what the user attached, and name the file you used.
  - With no file, set the product name in plain text in the brand's type, or leave a visible [LOGO] placeholder, and list the mark as missing in the handoff.
  - Another company's mark follows the same rule: an App Store or Google Play link uses the store's own badge image, one language for both stores, or a plain text link; never a badge drawn with an icon of its own, nor the store's name set as a filled or bordered button. Take the badge from the files Apple and Google publish (developer.apple.com/assets/elements/badges/, play.google.com/intl/<lang>/badges/), or serve a copy with the page; the hotlinked badge generator at tools.applemarketingtools.com did not load in 6 of 6 uses (H10, H11), and the page showed a broken image or its text fallback.
- Do not: Stand in for the mark with initials in a circle, an emoji, a generic shape, an invented SVG, a letter cut into a tile, or the name typeset to look like a logo; generate a favicon or app icon the user did not ask for; or redraw the brand's mark instead of using its file. Designing a mark is its own task, done only when the user asks for it (RX-UI-23).
- Why: An invented mark looks finished and is the first thing a team has to throw away; it also passes for a decision nobody made. (pattern also in superdesign-skill (MIT), logo invariant; RX-UI-13 asset provenance; ryux owner review 2026-10-18 (the logo and favicon are the owner's to make); written for RYUX)
- Check: list every mark slot and the file it uses, or the placeholder; fails on a slot filled by an invented mark; `ryux scan <url>` warns on a store badge drawn with an icon of its own (owner H3 notes, 2026-11-25: a phone icon and a triangle as store badges)
- Measured: `ryux scan <url>` flags a letter in a tile as the logo, once per page: one or two letters in a filled or bordered box of 16 to 72 px inside an element whose class names a logo or brand; or an App Store or Google Play badge drawn by hand (an icon of its own, or the badge's two lines stacked in text, "Unduh di" over "App Store", or the store's name in a filled or bordered button) instead of the store's badge image, or a store badge image that did not load; one line of text with no box is a plain link and is left alone (warn)
<!-- rules:end -->

## Installation via CLI

```bash
npx @ryuxdsgn/design-intelligence install --agent claude          # or --agent all; see the README for every agent
```

RYUX installs one folder, `ryux/`. The browsable skill lives in [`skills/ryux/`](../skills/ryux).
`update` also cleans up installs from RYUX 1.x.

## Mapping to code

Checks in the ryux MCP's review tools (tool-local numbering `R-0x` and `C-0x`):

| RYUX rule | Check in code |
| --- | --- |
| RX-PR-04 | `delivery_gate` (screen_id citations) |
| RX-AS-03 | `audit_copy` C-01 |
| RX-CD-03 | `audit_copy` C-02, C-03 |
| RX-CD-04, RX-EC-02 | `audit_copy` C-04 + `heuristic_eval` H-09 |
| RX-CD-02 | `audit_copy` C-07 (Rupiah format) |
| RX-A11Y-01 | `audit_ui` R-03 |
| RX-A11Y-02 | `audit_ui` R-01, R-02 |
| RX-EC-01 | `audit_ui` R-05 |
| Nielsen heuristics 1-10 | `heuristic_eval` H-01..H-10 |

## History

Rule IDs are never reused. These tables show where retired and RX-1.x IDs went.

<details>
<summary><b>Retired in rules 1.3</b></summary>

Rules 1.3 cut the rule set from 109 to 76. Each retired ID was merged into another rule or moved into
its skill's guide as guidance.

<!-- retired:start -->
| Retired ID | Now in |
| --- | --- |
| RX-PR-06 | ryux-product guide |
| RX-PR-07 | ryux-product guide; RX-AS-06 |
| RX-PR-08 | ryux-product guide |
| RX-UX-03 | ryux-ux guide |
| RX-UX-04 | ryux-ux guide |
| RX-UX-05 | RX-UX-02 |
| RX-UX-09 | ryux-ux guide |
| RX-IX-06 | RX-A11Y-03 |
| RX-IX-07 | ryux-interaction guide |
| RX-IX-08 | ryux-interaction guide |
| RX-FM-02 | ryux-forms guide |
| RX-FM-04 | ryux-forms guide |
| RX-FM-07 | ryux-forms guide |
| RX-EC-04 | RX-EC-03 |
| RX-EC-05 | ryux-edge-cases guide |
| RX-EC-08 | RX-EC-07 |
| RX-CD-06 | RX-CD-03 |
| RX-CD-07 | ryux-content guide |
| RX-CD-08 | ryux-content guide |
| RX-UI-02 | RX-AS-05 |
| RX-UI-06 | ryux-ui guide |
| RX-UI-08 | ryux-ui guide |
| RX-DS-04 | RX-DS-02 |
| RX-A11Y-05 | RX-A11Y-04 |
| RX-A11Y-09 | ryux-accessibility guide |
| RX-RD-05 | RX-RD-04 |
| RX-FE-03 | RX-A11Y-04 |
| RX-FE-04 | ryux-frontend guide |
| RX-FE-08 | RX-FE-07 |
| RX-FE-09 | RX-FE-07 |
| RX-FE-10 | RX-AS-06 |
| RX-FE-11 | ryux-frontend guide |
| RX-QA-02 | RX-QA-01 |
| RX-QA-05 | RX-QA-01 |
| RX-QA-07 | RX-QA-06 |
<!-- retired:end -->

</details>

<details>
<summary><b>Migration from RX-1.x</b></summary>

The current rule set groups every rule by module. RX-1.x IDs map as follows; some old rules were
merged, and some were split across skills.

<!-- migration:start -->
| RX-1.x ID | Current ID |
| --- | --- |
| RX-C-01 | RX-PR-04 |
| RX-C-02 | RX-UI-05 |
| RX-C-03 | RX-AS-01 |
| RX-C-04 | RX-AS-02 |
| RX-C-05 | RX-AS-03 |
| RX-C-06 | RX-CD-03 |
| RX-C-07 | RX-UI-04 |
| RX-C-08 | RX-UI-03 |
| RX-C-09 | RX-AS-08 |
| RX-C-10 | RX-CD-03, RX-AS-04 |
| RX-H-01 | RX-IX-02 |
| RX-H-02 | ryux-ux guide (retired RX-UX-09) |
| RX-H-03 | RX-IX-03 |
| RX-H-04 | RX-DS-02 |
| RX-H-05 | RX-IX-04 |
| RX-H-06 | RX-UX-08 |
| RX-H-07 | ryux-interaction guide (retired RX-IX-08) |
| RX-H-08 | RX-AS-05 |
| RX-H-09 | RX-EC-02 |
| RX-H-10 | ryux-content guide (retired RX-CD-07) |
| RX-H-11 | RX-A11Y-01 |
| RX-H-12 | RX-A11Y-02 |
| RX-H-13 | RX-A11Y-03 |
| RX-H-14 | RX-EC-01, RX-RD-01, RX-RD-03, RX-QA-03 |
| RX-K-01 | RX-FE-06 |
| RX-K-02 | RX-FE-07 |
| RX-K-03 | RX-FE-07 |
| RX-K-04 | RX-FE-07 |
| RX-K-05 | RX-AS-06 |
| RX-K-06 | RX-FE-05 |
| RX-L-01 | RX-IX-09 |
| RX-L-02 | RX-IX-10 |
| RX-L-03 | RX-FM-08 |
| RX-L-04 | RX-IX-05 |
| RX-L-05 | RX-FM-09 |
| RX-L-06 | RX-CD-02 |
| RX-L-07 | RX-CD-01 |
| RX-L-08 | RX-PR-05 |
| RX-L-09 | RX-IX-11 |
| RX-L-10 | RX-FM-10 |
| RX-N-01 | RX-IX-02 |
| RX-N-02 | RX-FM-01 |
| RX-N-03 | RX-FM-03 |
| RX-N-04 | ryux-forms guide (retired RX-FM-04) |
| RX-N-05 | RX-CD-04 |
| RX-N-06 | RX-IX-05 |
| RX-N-07 | RX-UX-02 |
| RX-N-08 | RX-UX-07 |
| RX-N-09 | RX-AS-04 |
| RX-N-10 | RX-FM-05 |
| RX-N-11 | RX-IX-04 |
| RX-N-12 | RX-UX-02 |
<!-- migration:end -->

</details>

## License & ownership

This ruleset (text, the skill structure, numbering) is original ryux work, **MIT license**,
copyright © 2026 ryux. It references public standards (Nielsen 1994, WCAG 2.2, HIG, Material)
factually; it contains no text, images, paid checklists, or course material from any party, and is
not affiliated with them.
