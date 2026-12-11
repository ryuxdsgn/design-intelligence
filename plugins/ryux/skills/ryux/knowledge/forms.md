# Forms

Builds forms people finish: clear labels, kind validation, input that is kept, and local fields such as OTP, addresses, and e-KYC.

> Group UX · Delivery Gate area UX · RYUX 2.25.13. Levels are defined in `SKILL.md`.

A form is a conversation. Design it field by field, then as a whole.

- **Grouping**: related fields together, with a group label when there are more than a few.
- **Labels**: visible and tied to the field; placeholders are examples, not labels.
- **Layout**: one column for sequential input is the default; put short related fields side by
  side when people read them as one unit. Decide by relationship, not by filling width.
- **Fewest fields**: ask only what the task needs; mark whichever of required or optional is less
  common.
- **Validation timing**: validate a field after the user leaves it or when the format is clear;
  never erase what they typed.
- **Defaults and autofill**: prefill what you know; set autocomplete and inputmode.
- **Multi-step**: show the step, allow going back without losing data.
- **Unsaved changes**: autosave with a visible status, or warn before discarding.
- **Submission**: prevent double submits, show progress, then success with what happens next, or
  failure with input kept and a retry.

Does not cover: general interaction states (see `knowledge/interaction.md`) or error copy wording (see
`knowledge/content.md`).

## Evidence from RYUX Knowledge

Real Indonesian forms for the same data (address, OTP, e-KYC): `search_screens`, `get_local_pattern` (otp, address, e-kyc). Without the ryux MCP, say the evidence comes from the design and standards alone.

> Hard Gates always apply, whichever skills are loaded: no invented numbers, people, urgency, business
> rules, or terms; no placeholder shipped as final; no missing critical states. Labeled sample data is
> not an invented number; an unconfirmed capability is never presented as confirmed. See `SKILL.md`.

## Rules

### RX-FM-01 [Required] Visible labels tied to fields

- Do: Give each field a label tied to it, visible unless the context already names it (a lone search box beside a labeled button).
- Do not: Use placeholder text as the only label.
- Why: Placeholder labels vanish while typing and are often not announced. (NNGroup form-design research; WCAG 2.2 SC 1.3.1 and 3.3.2)
- Not when: a lone search field beside a labeled button, where context names it; still give it an accessible name
- Trade-off: labels above fields make the form taller
- Check: review
- Machine check: `ryux scan` flags in .jsx, .tsx, and .html: a field (input, select, textarea; not type hidden, submit, button, reset, or image) on screen (not hidden, display none, a hidden or invisible class with no variant that shows it again, or aria-hidden with tabindex -1 or disabled) with no label tied to it: not inside a <label>, and no <label> or wrapper component with htmlFor equal to its id, no aria-label, aria-labelledby, or title; a placeholder is not a label; not with spread props or an id the parser cannot read; once per field (warn)

### RX-FM-03 [Required] Validate near the field, keep the input

- Do: Validate close to the field when it helps, and keep everything the user typed when something fails.
  - Show an error after the person acts: on leaving a field they filled, or on pressing the action. A required field or choice nobody has touched is neutral, never red on first load ("Pilih metode pembayaran dulu" in red before any tap).
- Do not: Clear the form, only report errors after a full submit, or show an error before the person has done anything.
- Why: Re-entering data is the most frustrating part of a failed form. (NNGroup inline-validation research; NNGroup hostile error messages (an error before the user could have erred reads as scolding); owner blind rating 2026-11-21 of a checkout that showed the missing-method warning in red on load)
- Not when: while the user is still typing; validate after they leave the field or the format is complete
- Trade-off: early validation can nag; late validation can surprise
- Check: render the first load: no error styling before input; review

### RX-FM-05 [Preferred] The right keyboard and autofill

- Do: Match the keyboard to the input (numeric for amounts, phone numbers, and OTP) and support autofill and paste. Accept the formats people type or paste (spaces, dashes, a country code or a leading zero) and normalize them in the product. An answer in the person's own words (a problem, a note, a reason) goes in a textarea that grows with its text: field-sizing: content, with a script that sets the height from scrollHeight where it is not supported.
- Do not: Show a text keyboard for numbers, block pasting codes, or put a written answer in a fixed box that hides what was typed past its edge.
- Why: The right keyboard removes taps and typos on phones; a person rereads what they wrote before sending, and a fixed box makes them scroll inside a scrolling page to do it. (HTML inputmode and autocomplete (one-time-code); CSS field-sizing (CSS Basic User Interface Level 4); platform input guidance; robustness principle (Postel, RFC 761, 1980): be liberal in what you accept; Parkinson's law (Parkinson 1955): work expands to the time it is given, so defaults and autofill shrink a task; ryux rule check 2026-11-13: a run that read RX-EC-03 still built a fixed five-row help field)
- Not when: free-text fields where a restricted keyboard blocks valid input (names with punctuation)
- Trade-off: inputmode varies across browsers; test on real devices
- Check: review; ryux scan: a textarea with nothing that makes it grow (static), or one that hides 8 lines past its edge (rendered)
- Machine check: `ryux scan` flags in .jsx, .tsx, and .html: a phone, OTP, or amount field by its name, id, or autocomplete (phone, tel, hp, whatsapp, otp, nominal, amount, one-time-code) with type text or none and no inputmode; once per file (warn); in .jsx, .tsx, and .html: autocomplete="off" on a field whose name, id, or type names the person's email, phone, name, or address, unless the field or its form is named for someone else (invite, recipient, member, contact); once per file (warn); a textarea in a folder where nothing makes a textarea grow with its text (warn)
- Measured: `ryux scan <url>` flags a shown textarea that, filled with 8 lines for a moment, keeps its height and hides the text past its edge (warn)

### RX-FM-06 [Required] Submission states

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

### RX-FM-08 [Contextual] OTP: channel choice and paste

- When: the flow sends a one-time code
- Do: Offer SMS or WhatsApp, allow paste and autofill, and allow a resend after a short countdown.
- Do not: Lock users to one channel with a long, punishing countdown.
- Why: SMS delivery is unreliable for some users; WhatsApp is often the faster channel. (ryux reference screens)
- Not when: the channel is fixed by the provider or by regulation
- Trade-off: more channels mean more delivery paths to maintain
- Check: search_screens otp

### RX-FM-09 [Contextual] Addresses with landmarks

- When: the form collects a delivery address
- Do: Support landmarks, block or RT/RW, and courier notes alongside the map pin.
  - With saved addresses, the change control opens the saved addresses to pick from, the current one marked; adding or editing is a second action inside it ("Tambah alamat", "Ubah"), not the only form.
- Do not: Rely on a map pin alone, or make changing the address mean retyping it.
- Why: Many Indonesian addresses are found by landmark rather than by street number. (ryux reference screens; NNGroup recognition over recall (pick from saved items); owner blind rating 2026-11-21: an address dialog that was only an edit form)
- Not when: delivery uses precise coordinates only (a pickup locker)
- Trade-off: more fields to fill
- Check: review

### RX-FM-10 [Contextual] e-KYC: reason and guidance first

- When: the flow asks for an ID card or selfie
- Do: Explain why the data is needed and show framing guidance before opening the camera.
- Do not: Open the camera with no reason and no guidance.
- Why: People share identity data more willingly, and with fewer retakes, when they know why and how. (UU PDP No. 27/2022 (transparency); ryux reference screens)
- Not when: a returning user who has already been verified
- Trade-off: an extra screen before the camera
- Check: review

### RX-FM-11 [Contextual] Names as people write them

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
