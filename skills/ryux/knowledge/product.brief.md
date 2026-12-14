# Product thinking

Turns a vague request into a clear product decision: who it is for, the one job, what is assumed, and which pattern wins, backed by evidence.

> Brief of `knowledge/product.md` for the Quick and Standard paths: Required rules with their Do and Do not in full; every other rule as one line. For the reason, the exceptions, or the full text of a rule, open `knowledge/product.md` and search its ID.

### RX-PR-01 [Required] State the context first
- Do: Before designing, write down the job map, then the business goal, the design intent (what the user must understand, feel, and do), the primary action, and the constraints. The job map: the job (who, in what situation, the outcome they hire the product for, its functional and emotional success); the steps in their order, ending with done; the content (objects, what people read and do on each, labels in their words, the form other apps taught them).
  - Each step is a group with one topic, in that order; a field sits where it is decided (delivery time with the order, not with payment); common option first, smart defaults; done drops stale instructions and offers the next step and a problem report.
  - Take what the prompt and DESIGN.md already give.
  - Ask only when a missing answer materially affects the user flow, what the product can do, or whether the content is correct, or when neither the prompt nor DESIGN.md sets the UI or motion direction: at most three questions in one message, most consequential first, none when the context is complete. Count as material any number the screen shows or depends on: a minimum or maximum amount, a credit limit, a balance cap, a deadline or expiry, a processing or verification time, a fee. One that does not fit in the three questions keeps its place on screen as a labelled sample value (RX-AS-03) and goes in the assumptions as open: never drop it from the screen, and never show it as a decided fact. A new product or a new look runs Product Discovery first (RX-PR-13).
  - Otherwise make the smallest reasonable assumption, write it down, and continue.
- Do not: Start from a generic template with no stated user or task, or ask questions the prompt or DESIGN.md already answers.

### RX-PR-02 [Required] [Hard Gate] Unknowns stay assumptions
- Do: Sort what the brief does not say into three kinds:
  - Design assumptions (low-risk visual or structural choices such as a merchant category icon or grouping by date): decide them from the context.
  - Unconfirmed capabilities (an action or feature the category usually has, such as sharing a receipt): convention is not proof, so ask when it materially changes the flow or scope; otherwise you may propose it, listed as unconfirmed, never as a requirement.
  - Users: without research data, describe them as a proto-persona labelled as assumptions, with the questions to ask real users; answers from an AI-simulated user are hypotheses, never research findings.
  - Facts, claims, and policies: take them only from the brief, the repo, or the product's own docs (feature and tool names, commands, integrations, platforms, pages, fees, timings, guarantees). Copy the product already ships is a source: a deadline or limit in its text is the product's claim, not one you invented, even when the code or API does not carry it; keep it, and list it as unconfirmed, rather than delete it.
  - A rule the prototype must behave by but nobody decided (what happens when the customer does not answer, a time limit, a charge): the behavior is yours to assume, but its sentence on screen is a promise. In a design mock, write it with a plausible value and label it on that same screen ("Prototype rule, not decided yet"): a screen with the rule left out reads unfinished and hides the question from the person who has to answer it. In copy that ships, leave the promise out or label it; a label in DESIGN.md, the code, or your reply never reaches the user.
  - On a design-tool canvas (Figma, pen.dev), the label is the tool's annotation on that node or its row instead of visible text, for task UI and marketing surfaces alike, and the handoff lists it: the screen is judged as it would ship, and a chip inside the UI competes with the content. A built prototype or code keeps the visible label, beside the value, since nobody sees its annotations. A missing setup detail (the shop's phone number, an account) is never a notice to visitors: the page works without it (a share link, a channel the brief names) and the reply says what to fill in.
  - Keep a source's precision: a value read from a document or a reply carries only the detail the source gives ("January 2024" stays a month, never 2024-01-01), and a field that needs more stays empty for a person to fill.
- Do not: Invent business rules, policies, guarantees, metrics, user data, permissions, pricing, requirements, or API behavior, or name a tool, command, integration, platform, or page the product does not have. Do not present an unconfirmed capability as a confirmed one. Do not show an undecided rule as a plain sentence on screen because it is listed as an assumption elsewhere; in a design file an undecided policy is annotation only, not UI copy: exports drop annotations. Do not add precision a source does not give (a day to a month, one figure for a range).

### RX-PR-03 [Required] [Hard Gate] One clear goal; one primary action when the task has one
- Do: Give each screen one clear, dominant goal. When the task has a clear next step (a form, checkout, a confirmation), give it one primary action and make secondary actions look secondary.
- Do not: Put two equal-weight calls to action side by side.

### RX-PR-04 [Required] Back decisions with real screens
- Do: Cite at least one real screen_id for each meaningful design decision, or label it a judgment call with no reference.
- Do not: Claim "apps usually do X" without a screen to show it.

### RX-PR-05 [Required] The product's market first
- Do: Start from how users in the product's own market pay, sign in, write addresses, and read money and dates; check a pattern from another market before reusing it.
  - Take the market from the brief or the codebase, and ask when it is unclear. When you ask, propose no market as your default: RYUX's own examples are Indonesian, the product may not be. If you must proceed without an answer, follow the brief's language and its common currency, and list it under Assumptions.
  - When the brief does not name payment methods (or another market-standard capability), show the market's standard set as unconfirmed capabilities, labeled as proposed in Assumptions, rather than leaving them out: a market's table stakes are not "for later" (RX-AS-06). Ask when the set would change the flow.
  - A payment from an e-wallet or bank account hands off to that provider for the PIN or OTP (its app, page, or SDK sheet, with its name and mark); the merchant app never draws its own PIN pad for another company's account.
- Do not: Import one market's checkout, currency, language, or tax rules into a product built for another market.

### RX-PR-09 [Required] Compare patterns before choosing
- Do: For a consequential decision (a new flow, payment, identity, navigation), list two or three candidate patterns with their context, strength, and weakness, then choose the one whose context matches, not the one that looks best.
- Do not: Pick the first familiar pattern, or choose by taste.

### RX-PR-10 [Required] Say when the evidence is not enough
- Do: Rate the evidence for a decision as Strong (two or more comparable screens in the same context), Thin (one, or a different context), or None; when it is None on a consequential choice, present the options and their trade-offs or ask, instead of picking silently.
- Do not: Invent a reference, or present a judgment call as if real products backed it.

### RX-PR-11 [Contextual] An AI feature has a written standard for its output: Before designing it, write what good and bad output look like, per kind of response:
  - Sort the responses the feature gives (a short answer, an open explanation, a list, a draft, a refusal) and write pass criteria for…
### RX-PR-12 [Contextual] A DESIGN.md answers five questions or names what is unknown: Write DESIGN.md so it answers, each from a named source:
  - who the users are and what they need
  - which job they want done, and what done looks like
  - what evidence supports each design decision, with its strength…
### RX-PR-13 [Preferred] Before a direction, learn what makes this product specific: Before any visual direction, read the PRD, the product docs, and the prompt, then ask only what they do not answer, in one message of five questions at most, in this order (business goal, then user and problem, then…
### RX-PR-14 [Required] Every shaping decision carries its reason
- Do: Write the design rationale before the Delivery Gate: the five to seven decisions that shape the result (the direction and concept, the weight carrier, the section order, the palette, the type, where the primary action sits, and what was cut), one line each:
  - **Decision** → **because**: the user, the brief, or the evidence it answers, with its source and strength (Strong, Thin, None) → **principle**: the UX principle it applies, by name, and how it works here (a law of UX, a Nielsen heuristic, a Gestalt principle, or the platform's convention), with where it stops applying when that matters; a RYUX rule ID, name, or title is not a principle, so name the principle behind it; the line on what was cut names one too. A line with a cost trades one value for another: also name the design principle, from DESIGN.md or the brief, that decided it; a cost a decided fact forced names that fact in place of the design principle, and the UX principle stays; else say none is written (a judgment call) → **cost**: what it gives up → **would change if**: the result or fact that would reverse it
  - Name the alternative that lost and why, in the line or right after it.
  - A reason points to a person, a task, or a fact ("first-job savers distrust gold shops, so trust comes second, before how it works"), never to a taste word: modern, clean, premium, elegant, and sleek are not reasons.
  - A choice made on judgment says so (evidence None); a cultural or visual reference names what it means and why it fits.
- Do not: Describe what was made and call it the rationale, give a reason that only restates the choice ("indigo, because indigo feels trustworthy"), cite research, users, or numbers nobody gave (RX-AS-01, RX-PR-02), explain every small choice, name a principle without saying how it applies to this screen, cite one that does not fit the decision, or put rule IDs and evidence codes on the canvas.

### RX-PR-15 [Contextual] The first screen looks worth what it costs: Make what the first screen signals match the product's value proposition, and make the first step look light.
