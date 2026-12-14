# UX architecture

Structures screens and flows so people find their way: information architecture, navigation, grouping, and progressive disclosure.

> Brief of `knowledge/ux.md` for the Quick and Standard paths: Required rules with their Do and Do not in full; every other rule as one line. For the reason, the exceptions, or the full text of a rule, open `knowledge/ux.md` and search its ID.

### RX-UX-01 [Required] Structure from the user's goal
- Do: Choose the information architecture and pattern from what users come to do and how they look for it: job map first (knowledge/product.md), a group per step. Keep together what the user checks together, and show each fact once.
- Do not: Apply a stock SaaS layout (sidebar, KPI cards, table) because it is familiar, or show the same fact twice on one screen (the merchant or the amount in the summary and again in a row, the balance in the header and in a card).

### RX-UX-02 [Preferred] Where am I, what's left, how do I leave: Give each screen a clear title and keep a back or cancel path visible;
### RX-UX-06 [Contextual] Search, filter, and sort that match the hunt: Offer search, filters, or sorting that match how users look for items, show active filters, and give a one-step way to clear them.
### RX-UX-07 [Contextual] Ask for sign-in when it is needed: Let users browse and build a cart first, then offer fast sign-in (OTP, WhatsApp, Google) or a guest path at the point it is needed.
### RX-UX-08 [Preferred] Recognition over recall; the product carries the load: Show options and context (recent items, saved addresses, visible choices) instead of asking users to remember them.
### RX-UX-10 [Required] Change what is broken, keep what works
- Do: Before changing an existing screen or flow, list what works today (from Analyze, the user, or analytics) and keep it. Every significant change names the problem it fixes and its evidence (a Critique finding, a user report, a metric); a pattern with no named problem stays as it is. Report what was kept as well as what changed.
- Do not: Replace a working layout, component, or interaction for novelty; restyle parts the brief did not ask to change; or treat "more modern" as a problem by itself.

### RX-UX-11 [Contextual] Accelerators for frequent users: Give frequent users faster paths that novices can ignore: recent and saved items, repeat order or transfer, defaults from the last choice, search that jumps to an action, and keyboard shortcuts or gestures where the…
### RX-UX-12 [Contextual] A test plan travels with the design: Close the design or build with a usability test plan a person can run;
### RX-UX-13 [Preferred] A page's sections answer the visitor's questions, in their order: Before the layout, write the questions this visitor has, in the order they have them, from the audience and the page goal (RX-PR-13): for a first-time saver, "what is this?", "is it for someone like me?", "what do I get…
### RX-UX-14 [Preferred] Options show what sets them apart: Put the attributes that differ first and make them visible at a glance (price, what is included, time, the one limit);
### RX-UX-15 [Preferred] A running total sits with the action it pays for: Show the total in the bar that holds the primary action, pinned to the bottom on a phone, and update it as the user picks;
### RX-UX-16 [Preferred] What decides is shown; details open on demand: Show what most users need to decide on the first level: the option's price, the total before commitment (RX-IX-05), and the one limit that changes the choice.
### RX-UX-17 [Preferred] The dominant usability quality follows the usage cadence: Name how often one person repeats this task, and let that pick the usability quality the design optimizes and the criteria test: learnability for a task done once or rarely (onboarding, e-KYC, a mortgage application),…
### RX-UX-18 [Required] A user flow shows every path, not only the happy one
- Do: Read the screens or routes first when the product exists, then draw the flow for one task in one product:
  - The entry point: where the user arrives from and what they came to do.
  - The steps, each a user action and the system's response.
  - The decisions, each with every answer it can take.
  - Every failure branch the brief or the product can produce (a payment that fails, a slot that is taken, data that does not match), each with its way back to the task.
  - The end point: what done looks like to the user, and what they see there.
  - Write it as a Mermaid flowchart with a list of the failure branches and their ways back (knowledge/ux.md, User flows and journey maps); draw it in Figma or FigJam only when it is connected and asked for.
- Do not: Draw only the happy path, leave a failure branch without a way back, or end the flow at the last button instead of at what the user sees when it is done.

### RX-UX-19 [Required] A journey map says where every row comes from
- Do: Before making it, ask what the brief and the repo do not answer: the actor, the scenario and its goal, where the journey starts and ends, and what data exists (interviews, analytics, support tickets, research).
  - Its parts follow NNGroup: the actor; the scenario and expectations; the phases; per phase the actions, thoughts (mindsets), and emotions; and the opportunities. The touchpoints and an owner per opportunity are RYUX additions.
  - With research from the user or the ryux MCP (search_research), each cell cites its source (a study with its page and sample, an analytics report, a ticket set) as in the core evidence model. When research covers only some cells, it is a mixed map: cited cells and asumsi cells side by side, and the title says mixed.
  - With none, the map is titled assumption-based (a hypothesis map): every thought, emotion, and pain point is marked as a guess, and the map ends with how to test the riskiest guesses (RX-UX-12).
  - Use the table in knowledge/ux.md, User flows and journey maps.
- Do not: Write emotions, quotes, or pain points as if users said them when no one asked them, invent percentages or scores, or leave out the source row.

### RX-UX-20 [Required] Name the size of the change: polish, revamp, or redesign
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

### RX-UX-21 [Required] [Hard Gate] A synthesis stands on its raw data
- Do: Go from data to themes to findings to design implications in that order, each layer naming the one below it (capabilities/analyze-research.md).
  - The Data table lists every participant (P1, P2, ...) with their kind of data and file; nobody is quoted or counted who is not in it.
  - A theme says how many back it, as n of N with their IDs, keeps the voices against it, and quotes word for word, with who said it.
  - Observation and interpretation stay apart: what someone said or did, then what it may mean, marked as such.
  - An implication is a design decision with its trade-off (business, technical, other users), not the request a participant made: what people say they want is data about their need.
  - Run `ryux synthesize check` before handing it over; a person decides which findings and recommendations stand.
- Do not: Quote from memory or tidy a quote into what they should have said; count a theme by impression; turn one participant into users want X; drop the small cluster or the outlier because it does not fit; write findings or a designer's note the person did not review as if they were decided.

### RX-UX-22 [Required] Discovery frames the problem before any solution
- Do: Follow capabilities/analyze-discovery.md: a problem statement first (one problem, no solution), questions, assumptions, and facts kept apart, the job map (RX-PR-01), a map only for what is still unknown, with its trigger, and pain points ranked by level on job steps.
  - No data means research questions, not findings.
  - End with the problem statement rewritten with its evidence and one to three How Might We that name no solution, or a reason not to go on.
- Do not: Start from the solution in the brief; run every map by habit; write an assumption as a finding.

