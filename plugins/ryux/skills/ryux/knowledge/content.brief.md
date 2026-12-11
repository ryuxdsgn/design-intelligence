# Content design

Writes interface copy that is specific and human: action labels, error messages, terminology, and money and dates in the right locale.

> Brief of `knowledge/content.md` for the Quick and Standard paths: Required rules with their Do and Do not in full; every other rule as one line. For the reason, the exceptions, or the full text of a rule, open `knowledge/content.md` and search its ID.

### RX-CD-01 [Contextual] Natural Bahasa Indonesia: Write the way Indonesian users speak;
### RX-CD-02 [Contextual] Rupiah as Rp1.250.000: Write money with Rp directly before the number, dots for thousands, and no decimals for whole Rupiah, in English copy too.
### RX-CD-03 [Preferred] Specific, plain copy: Lead with the point and cut words that add length without meaning;
### RX-CD-04 [Required] Errors: what, why, how to recover
- Do: Say what happened, why when it helps the user act, and how to recover, next to where it happened, without blaming the user.
  - Keep what the user entered, even when it is wrong, and point to it; never clear the field or the form.
  - Say what is needed, not that the user was wrong: "Nomor HP diawali 08 atau +62", not "Nomor HP tidak valid"; words that judge the input (tidak valid, salah, ilegal, invalid, incorrect) name no fix.
  - Size the message to the problem: beside the field for one field, a banner at the top for the page or the form, a dialog only when the work stops or data would be lost; never a dialog for one field.
  - Show a field's error after the user has finished with it (on leaving the field or on submit), not while they are still typing; check as they type only an input they are likely to get wrong, and then with guidance, not an error.
  - Name the real cause: when the fault is the service (it is down, out of quota or credit, or its key was refused), say so and do not point at the user's input or file; offer a retry only when one can succeed (a timeout, a rate limit), otherwise the manual path or who can fix it.
  - When the product does not know the cause (why an order is late, why a transfer is held), say what is known and what happens next; never supply a cause it cannot see (a busy restaurant, traffic, the bank), which is an invented fact (RX-PR-02).
- Do not: Show codes like TXN_0x8004 or "Something went wrong" on their own, write an error that only judges the input ("Format tidak valid"), open a dialog for one field's error, clear the user's input after an error, mark a field wrong before the user has finished typing, blame the user's input for a failure of the service, give a cause the product does not know ("the restaurant is busier than usual"), or offer "try again" when a retry cannot succeed.

### RX-CD-05 [Required] [Quality Lock] One name per thing
- Do: Use one term for each concept across screens, buttons, and messages.
  - Use one label for each intent too: the same action is "Start" everywhere, not "Start" here and "Let's start" there.
  - Write product and brand names exactly as the brief or brand guide gives them, including the wordmark; when an older design in the file disagrees with the brief, follow the brief and say so.
  - One form of address across the flow: "Anda", or "kamu" with "-mu", never both. For a general public that includes people past 50, "Anda".
- Do not: Call the same thing "pesanan", "order", and "transaksi" on different screens, or restyle a brand name (RYUX as "ryux") because an older frame did.

### RX-CD-09 [Contextual] Dates, times, and numbers in Indonesian form: Write dates as 2 Okt 2026 or Jumat, 2 Oktober 2026;
### RX-CD-10 [Contextual] A FAQ answers questions people ask: Take the questions from support data, sales calls, the brief, or the product's docs, and answer them with the product's real policies;
### RX-CD-11 [Preferred] Tone fits the moment, voice stays: Set a tone profile once, from the brand and the users, on four scales: formal to casual, serious to funny, respectful to irreverent, matter-of-fact to enthusiastic;
### RX-CD-12 [Required] Labels say what happens
- Do: Start a button with a verb and name the result ("Bayar Rp45.000", "Simpan alamat", "Lanjut ke pembayaran"), in about four words or fewer.
  - Make a link meaningful on its own, as if it is the only thing read: specific ("Lihat syarat promo", not "Selengkapnya"), front-loaded, and sincere: the screen it opens is the one it promised.
  - Labels on a scale, axis, or slider name what its control moves along, nothing else.
  - Front-load headings, list items, and notification titles too: the first two words (about 11 characters) carry the meaning, so a scanning eye that reads only them still knows what the line is about; no stock openers ("Selamat datang di", "Yuk", "Ayo", "Introducing", "Welcome to").
  - Keep a label and the title of the screen or dialog it opens the same words (RX-CD-05).
- Do not: Use "Submit", "OK", "Klik di sini", "Selengkapnya", or "Get started" when a specific action exists, or a label that promises one thing and opens another ("Lihat detail & pesan" that opens a contact form).

### RX-CD-13 [Required] Empty states teach and lead
- Do: Show an empty state only after loading has finished, and say plainly that nothing is here yet.
  - Tell the user what will appear here and how to fill it, in brief, explicit steps ("Simpan tempat favorit dengan ikon hati, nanti muncul di sini").
  - Give one direct action that starts that task, and keep a no-results state apart from a first-use state: name the active filters and offer to clear them.
  - A panel that fills only after a choice holds one prompt line until then, not the height of its filled state.
- Do not: Leave the area blank, show "Belum ada data" alone, flash an empty state while data is still loading, or describe what to do without how.

### RX-CD-14 [Contextual] Notifications and permission requests earn their place: Make each notification self-sufficient: what happened, what the user needs to do, and when ("Paketmu tiba besok, 10.00–12.00"), understandable without opening the app.
### RX-CD-15 [Required] The user's words and order
- Do: Use the words, phrases, and concepts your users use, taken from the brief, support tickets, research, or the market's own apps, not the team's internal or system terms ("Saldo", not "Wallet balance ledger"; "Pesanan", not "Order entity").
  - Put information in the order people expect from the real world: an Indonesian address from street to province, a receipt from items to total, a schedule from date to place.
  - Explain a term that cannot be avoided where it first appears, in one line.
  - A brand concept or metaphor stays in the visuals and the headline at most; labels, step names, and calls to action use the plain word for the action ("Step 1", "Download the app", not "Row 1", "Start your first row").
- Do not: Show database field names, status codes, internal feature names, or a translation of the team's English jargon ("Disbursement pending", "Status: PROCESSING_2").

### RX-CD-16 [Contextual] Help where the question comes up: First make the step clear enough to need no help;
### RX-CD-17 [Required] Choices are framed honestly
- Do: Write each option as the person's own intent in plain words ("Lewati", "Tidak, terima kasih"), say what each one costs or gives, and leave paid add-ons unchecked: insurance, protection, a tip, a donation, or a subscription is opted into, not out of.
  - Show the options with equal clarity; the option the business prefers is primary only when it is also the user's likely goal (RX-PR-03).
  - Make the copy match what the interface does: "Gratis" is free, and "Batalkan kapan saja" is a tap away.
- Do not: Shame the decline ("Tidak, saya tidak mau hemat"), push with a loss ("Kamu akan kehilangan semua keuntungan") when nothing real is lost, pre-check a paid add-on, or hide the decline as a faint link.

### RX-CD-18 [Preferred] Every line earns its words: Give each line one job (inform, influence, or interact) and cut the line that has none;
### RX-CD-19 [Preferred] Claims the page can prove: Describe the product with facts, not praise: each adjective about the product or the company is backed by a fact on the same screen ("cepat" by "teknisi datang dalam 2 jam" only when that is promised), or it is cut.
### RX-CD-20 [Contextual] An unfamiliar unit comes with its everyday value: Show the unit's value in money the reader knows beside it ("2,418 g (Rp4.836.000)" as sample data), in the copy's number form (RX-CD-09).
### RX-CD-21 [Preferred] The point first, in sentences people read at a glance: Put the point first and keep each sentence easy to read on the first pass.
