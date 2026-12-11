# Interaction design

Designs what happens when people act: feedback, confirmation, undo, navigation, gestures, states, and local payments such as QRIS and virtual accounts.

> Brief of `knowledge/interaction.md` for the Quick and Standard paths: Required rules with their Do and Do not in full; every other rule as one line. For the reason, the exceptions, or the full text of a rule, open `knowledge/interaction.md` and search its ID.

### RX-IX-01 [Required] [Hard Gate] Before, during, result, recovery
- Do: For each meaningful action, decide what the user sees before acting, while it runs, when it finishes, and how they recover if it fails. Make the result the clearest moment of the flow: what happened, the detail the user will check, and the next step.
  - A screen that tells the person their moment has come (their turn is near, their order is ready, their report needs more) carries the action for that moment as its primary button ("Saya sudah tiba di poli", "Ambil foto baru"), not only a link back to the status screen.
- Do not: Ship an action whose in-progress, result, or failure behavior is undefined.

### RX-IX-02 [Required] Feedback that matches the wait
- Do: Give an immediate pressed state; past about 1 second show a loading indicator; past about 10 seconds show progress with an estimate or let the user leave and come back. A loading skeleton has the shape of the layout it stands in for: the same blocks in the same places, so nothing jumps when the content arrives.
  - When an action changes a value outside the element that was touched (a total in a bottom bar, a cart count, a badge), mark the change where it lands: a short highlight or a number transition, or keep the value next to the control.
  - The in-progress label ("Booking…") stays on the button until the result replaces the screen: keep the button's width and fade the label in place, rather than morphing the button into a spinner that cuts its label, and never show the idle label again on the way out.
  - Say the wait to assistive technology too, not only with a spinner hidden by aria-hidden: aria-busy on the region that is loading, or the in-progress label read by a polite live region.
  - A toast confirms on the screen where the action happened and then leaves; the next screen does not repeat it as a fixed banner.
- Do not: Let a payment or save run with no visible status, or change a total away from where the user is looking with no sign that it changed.

### RX-IX-03 [Required] Cancel, back, and undo
- Do: Let users cancel, go back, or undo without losing their work; where a step is genuinely irreversible, say so before it. A finished flow is the exception: back leaves it instead of reopening it (RX-IX-14).
- Do not: Trap users in a flow with no exit.

### RX-IX-04 [Required] Protect high-impact actions by reasoning
- Do: Weigh each destructive or costly action: is it reversible, how big is the impact, how easy is recovery? Prefer undo for reversible actions; confirm with the specifics (amount, recipient, item) when it is irreversible and costly; skip confirmation when it only adds friction.
  - A confirmation restates the request and its effect ("Hapus 3 foto dari album Liburan? Foto tidak bisa dikembalikan."), and its buttons name the outcomes ("Hapus foto" and "Batal"), never Ya/Tidak or OK.
  - While a confirmation is open it is the only control for that action: the button that opened it steps aside, and the confirming button repeats the trigger's label ("Publish changes", not "Publish now").
  - Give a destructive confirmation no default button; ask for typing a word only for the rarest, most dangerous actions.
  - A destructive action is never the screen's primary button. When an item is gone (sold, expired, removed by someone else), the primary action leads on (similar items, back to browsing), removing it is secondary, and counts and badges already show the change.
- Do not: Confirm every action by reflex, use a bare "Are you sure?" before a payment, or leave the trigger beside its confirmation under another name.

### RX-IX-05 [Required] Full cost before commitment
- Do: Show items, shipping, admin fees, and tax as a breakdown and total before the user commits.
  - From the step where the user first holds a choice (a seat held, an item in the bag), the price shown includes its fees, or names the fee as a line to confirm; the pay step only repeats it.
  - The confirmation repeats the total and says how it is paid, so the person knows whether it is settled or what to have ready ("Bayar ke terapis setelah sesi"). When the brief does not set the method, show a neutral, likely one as sample data instead of leaving the line out (a gap ships; a marked sample gets decided): no brand the brief did not name, and the same sample marker the file uses for every other sample value (one component or style, findable before release), as RX-PR-05 does for payment methods the brief does not name.
- Do not: Reveal fees for the first time on the final step, show a held choice's price without its fees until the pay step, or confirm an order without saying how it is paid.

### RX-IX-09 [Contextual] QRIS: amount and merchant first: Show the amount and the merchant name before the user scans or confirms, and the paid status afterwards.
### RX-IX-10 [Contextual] Virtual account: copy, deadline, steps: Give a copy button for the VA number, the payment deadline, and per-bank steps.
### RX-IX-11 [Contextual] Paylater and installments in full: Show the limit, the tenor options, and the total cost including interest and fees before commitment.
### RX-IX-12 [Required] Every control leads somewhere real
- Do: Give every link, button, tab, menu item, and form a destination or an effect that exists: a page or section that is there, an action that runs. A control whose target is not built yet is removed, or shown disabled with the reason.
  - An option that promises what comes next ("Isi data kartu di halaman ini") shows it in place when chosen.
  - A control that acts on an object sits on it or right beside it, or the object itself is the control (tap the record to spin it), not a separate button elsewhere on the page.
- Do not: Ship navigation to sections that do not exist, buttons that do nothing, or forms that pretend to submit.

### RX-IX-13 [Required] Each transition means one thing
- Do: Choose how a screen arrives by what it means, and keep that meaning across the product:
  - push to go one level deeper (back returns)
  - replace to move to a new stage (back does not return to the old one)
  - a modal for a self-contained task the user finishes or cancels
  - a sheet for a short interruption that keeps the screen behind it in view
  - Follow the platform's back gesture and button.
- Do not: Open the same kind of screen as a push in one place and a modal in another, push a step the user can never usefully go back to, or put a long multi-step task in a sheet.

### RX-IX-14 [Required] One-way doors
- Do: Once a payment, submission, or onboarding is complete, the result screen replaces the flow: back goes to where the user started, never into the finished steps. Block back only in two cases, while a request is in flight and while there is unsaved work, and say why on the screen ("Processing payment, please wait", or a discard confirmation).
- Do not: Let back reopen a paid checkout or a submitted form, or block back for any other reason.

### RX-IX-15 [Contextual] Gestures follow the finger: Track the finger from where the element is, keep the release velocity when the user lets go, let the user catch it again mid-animation, resist with a rubber band at the edges, and use one set of spring values across the…
### RX-IX-16 [Contextual] Haptics as punctuation: Use at most one haptic per action, at the same moment as its visual change, for meaningful moments (a payment confirmed, a toggle set, an error), and follow the system setting.
### RX-IX-17 [Preferred] Choices that change the price sit with the price: Show each price-changing choice with its current value and its cost inline on the screen that shows the total, so the user sees what they pay for before they confirm.
