# Responsive design

Makes layouts hold up at every width: what to prioritize, simplify, reorganize, and stack.

> Brief of `knowledge/responsive.md` for the Quick and Standard paths: Required rules with their Do and Do not in full; every other rule as one line. For the reason, the exceptions, or the full text of a rule, open `knowledge/responsive.md` and search its ID.

### RX-RD-01 [Required] [Hard Gate] Stated viewport plus the smallest
- Do: Check the stated viewport and the smallest supported width, with no horizontal page scroll at either.
  - Take the smallest width from the brief, then DESIGN.md or the code, then the platform default: web 320 CSS px, iOS 375 pt, Android 360 dp. Write the width you used in Assumptions; ask only when the platform itself is unclear (a product that may be desktop-only).
  - On a native app, also check the largest system text size (Dynamic Type, Android font scale): it breaks layouts more often than width does.
  - The check is a test, not a deliverable: fix what broke in the main frames and report it in the Delivery Gate. Add frames for another width only when asked, or when the structure changes there (a table becomes cards).
  - A brief that fixes the frame size ("390x844") has set the viewport for this job: check that width and the largest text size, and name the smallest width in the final message as not checked, in one line.
- Do not: Design for one width only when the brief leaves the widths open, test a native iOS app at 320, or hand off a set of frames that only prove the layout did not break.

### RX-RD-02 [Required] Prioritize, simplify, reorganize
- Do: As space shrinks, decide what matters most, simplify what remains, then reorganize: stack, collapse, or move secondary content behind a control. Keep text size.
  - On a phone a row's name keeps its line: a side value (a fee, a badge) moves under the name before the name wraps ("BCA Virtual / Account" beside "+Rp4.000").
  - A row that scrolls sideways shows that it does: the next item is cut at the edge, or arrows or a count sit beside it.
- Do not: Squeeze the desktop layout into a smaller viewport.

### RX-RD-03 [Required] Safe areas and thumb reach
- Do: Keep content inside the safe areas and the primary action within thumb reach on phones.
  - On a phone page whose goal is one contact action (chat, call, book), that action stays in a bottom bar once the first button has scrolled out of view, with bottom padding the height of the bar.
- Do not: Put the main action under the notch or the home indicator.

### RX-RD-04 [Contextual] Tables and overlays on small screens: Pick a table's priority columns, then stack rows into labeled blocks or scroll the table inside its own container with the key column fixed;
### RX-RD-06 [Preferred] [Quality Lock] Consistent responsive behavior: Make the same component adapt the same way wherever it appears.
