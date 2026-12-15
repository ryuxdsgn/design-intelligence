# Accessibility

Makes the interface work for everyone: semantics, keyboard, focus, contrast, target size, and reduced motion, checked against WCAG 2.2.

> Brief of `knowledge/accessibility.md` for the Quick and Standard paths: Required rules with their Do and Do not in full; every other rule as one line. For the reason, the exceptions, or the full text of a rule, open `knowledge/accessibility.md` and search its ID.

### RX-A11Y-01 [Required] [Hard Gate] Readable contrast
- Do: Keep text contrast at least 4.5:1, and at least 3:1 for large text and component boundaries.
  - Over a photo, illustration, or gradient (a status bar on a full-bleed hero, a caption on an image), measure against the worst pixel behind the text or icon, not the average; fix it with a scrim or the bar's light or dark appearance.
  - Every state keeps it, not only the default: a selected chip or slot differs from its unselected neighbours by a full fill or by a fill or border at 3:1 against them (WCAG 1.4.11), not by a similar tint, and carries a mark (a check or an icon) so colour is not the only cue, and an unavailable option stays readable at 4.5:1 and says why it is unavailable (taken, closed) instead of fading out.
- Do not: Put light grey text on white or white text on a pale accent.

### RX-A11Y-02 [Required] [Hard Gate] Readable text, reachable targets
- Do: Keep body text around 14 to 16px on mobile, and touch targets at least 24×24px, preferably 44×44px. The target is the hit area, not the glyph: a 20 to 24px icon sits inside a 44×44 button, and a text link ("Remove", "Change") gets the same padded hit area as a button. Measure it on the element or node; a name or comment that states a size is not a measurement.
- Do not: Shrink body text or crowd small targets together.

### RX-A11Y-03 [Required] [Hard Gate] Keyboard and visible focus
- Do: Make actions operable from the keyboard, show a visible focus indicator, and keep focus order the same as the visual order. Only input whose path is the content (a signature, freehand drawing) is exempt; a box drawn by dragging, a before-and-after slider, or a sheet dragged open still needs a keyboard way, such as arrow keys to move and resize, or a button to expand. Give every drag a single-pointer alternative too: a tap, or buttons that step the value. Show the focus indicator for keyboard focus (CSS :focus-visible), not after a tap or click; when a screen change moves focus to its heading for screen readers, give the heading tabindex="-1" and no outline on pointer input. When an inline confirmation (role="alertdialog" in a row or bar, not modal) opens, move focus to one of its buttons, since a screen reader announces it only when focus moves inside. While a dialog or sheet is open, Esc closes it and Tab stays inside it; a click on its scrim may close it too, as a mouse shortcut beside its own close control. When a dialog, menu, or popover closes, put focus back on the element that opened it, or on the nearest sensible element if that one is gone.
- Do not: Build pointer-only or drag-only actions, or remove focus outlines without an accessible replacement.

### RX-A11Y-04 [Required] [Hard Gate] Semantic structure, native controls, and names
- Do: Use real headings, landmarks, lists, buttons, links, and the right input types before custom elements, and give icon-only buttons and meaningful images an accessible name or alt text. Hide decorative icons and images from assistive technology (aria-hidden, or an empty alt), animated ones included: a logo animation beside the wordmark is decoration, so the page names the brand once. A label a script fills in still starts with default text in the markup, so the control has a name if the script fails or is late. A button in a form that does not submit it says type="button". An aria-label starts with the visible label ("Tandai dikirim ORD-10241"), so voice control finds it. Radio buttons or checkboxes that answer one question sit in a <fieldset> with a <legend>, or a role="radiogroup" or "group" with aria-labelledby, so the question is read with each option; a choice with one option is a checkbox or plain text, not a lone radio button. Set the page language on <html lang> so a screen reader reads it in the right voice.
- Do not: Build structure or controls from styled divs, ship unlabeled icon buttons, or give a decorative graphic the same name as the text beside it.

### RX-A11Y-06 [Required] Not color alone
- Do: Pair color with text or an icon when it carries meaning (errors, status, selection).
- Do not: Signal an error or a selected state with color only.

### RX-A11Y-07 [Required] Errors announced and tied to fields
- Do: Link error messages to their fields and announce them to assistive technology. After a failed submit, move focus to where the fix starts: the first field in error, or for an error on the whole form (a wrong password) the field to retype, with its text selected; a submit button disabled while sending otherwise drops focus to the page.
- Do not: Show errors only as red borders or as text that is not associated with the field, or leave focus on the page after a failed submit.

### RX-A11Y-08 [Required] Respect reduced motion
- Do: When reduced motion is requested, replace large movement with a fade or a cut, and turn off parallax, scroll-jacking, and carousels that advance on their own.
  - Anything that moves, blinks, or scrolls on its own for more than 5 seconds beside other content (a carousel, a ticker, a looping animation) can be paused, stopped, or hidden by a control that is visible and works without the reduced-motion setting; a loading indicator is exempt while the wait lasts.
  - A long intro or onboarding animation can be skipped, and nothing repeats to win attention.
  - Nothing flashes more than three times in one second.
- Do not: Ignore the system reduced-motion setting, loop an animation with no way to stop it, or make people sit through an animation to reach the content.

### RX-A11Y-10 [Contextual] Older users read, tap, and understand without effort: Body text 18 px or more, and the layout survives the system text size at 200%;
