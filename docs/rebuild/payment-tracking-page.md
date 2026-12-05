# /payment-tracking — copy (DRAFT, for review)

**Page:** `/payment-tracking` (new). The third service page. Together with `/bookkeeping` it
replaces the `/bills-and-receipts` and `/month-end` pages in the handoff's build plan.
**Status:** draft, 30 Nov 2026. Not approved.
**Job:** stage 4 of the buyer journey, "can something keep track of who has paid me?".
**Sources:** the EC Blinds project folder in Drive (the payment-tracker call with the owner, the
architecture doc, and the owner's guide "Your Jobs, Start to Finish"). Every step on this page is
something that system does.

**How to read this file:** blockquoted text is page copy, verbatim. **Bold labels** name
elements. **Build note:** lines never appear on the page. `[CONFIRM n]` points to the list at the
end.

### Refreshed and built 4 Dec 2026, in the /quotes layout

`src/pages/payment-tracking.astro` is the record of what shipped. Changes from the copy below:

- **No calendar.** CTAs read "Get in touch" and go to `/contact`; "Before you book" is now
  "Before you write"; nothing mentions twenty minutes or the call.
- **H1: "Payments you don't have to keep track of."** The third of the set with "Quotes you
  don't have to prepare." and "Bookkeeping you don't have to catch up on."
- **"Invoice" more than "job".** Payments are matched to the right invoice, so the page reads
  for any business; "job" stays where it is natural (a finished job with money owed).
- **Hero visual:** a sample list of invoices, with an e-transfer arriving and being matched
  (badged). It matches the homepage demo: Ben Okafor, $980.00 by e-transfer, $3,420.00 still owed.
- **Section 2 became a three-way comparison:** by hand (6 steps), with invoicing software (6
  steps), tracked for you (3 steps). The software column names no product and makes no claim
  about price or quality.
- **Section 3:** four drawn screens (the customer says yes; an e-transfer matched; two things
  that don't add up; the morning message), each badged.
- **Section 4:** a compact icon grid. "Nothing goes to a customer without you" stays word for
  word in substance: reminders are drafted, never sent by the system.
- **Section 5:** the two blocks ("ask in the chat", "or open the sheet") drawn as two small
  screens, with the per-job closing line kept, no figure.
- **Section 6:** a strip, no figures, linking to /quotes.
- **Section 7 ("Where this works") removed,** as on the other two pages.
- **Section 8:** all six questions kept, with short answers above them.

- **Reworked the same day so the job pages don't repeat one layout** (Fredrick): section 2 is
  scattered against one board (notices, a cheque photo, a cash note and a stale spreadsheet, then
  Owed / Part paid / Paid), section 3 is one customer's timeline with "when" labels, and section
  4's rules are a numbered list. H2 for section 2: "Payments arrive in five places. You see them
  in one."

---

## The rule this page lives or dies by

**Nothing reaches a customer unless the owner sends it.** In the EC Blinds build, when a job is
finished with money still owed, the assistant reminds the owner and puts it at the top of the
list. A build can also draft a payment reminder for the customer (Fredrick, 30 Nov 2026), but the
owner checks it and sends it, exactly as with quotes. That is the first thing an owner worries
about when software touches money and customers at once. **Any line implying the system contacts
customers by itself is inaccurate.**

---

## SEO

**Title tag** (60 chars)
> Payment Tracking for Small Businesses | ArkSystems Vancouver

**Meta description** (141 chars)
> Payments matched to the right job as they arrive, and one message each morning on who has paid and who still owes you. Book a 20-minute call.

**Target queries:** the research measured none for this job. `accounts receivable automation`
and `invoice tracking` are the accountant's words for it and can sit in the meta or body; the
owner's words are "who's paid", "who owes", "chasing payments". **This page is built on the job,
not on search demand**, and that was Fredrick's call. It earns its place through the homepage card
and the nav, not organic traffic, until Search Console shows otherwise.

**Schema:** inherits `Organization`. A `Service` node (`serviceType: "Payment tracking"`). No
`FAQPage` markup.

**Build note:** one `h1`. No "agent" or "agentic". The built thing is **"the assistant"**.

---

## Section 1 — Hero

**Eyebrow**
> Payment tracking

**H1**
> Know who has paid you and who still owes, without opening a spreadsheet.

**Subhead — paragraph 1**
> Payments are matched to the right job as they come in. Cash and cheques take one line in the chat.

**Subhead — paragraph 2**
> Every morning, one message tells you what came in, what's still owed, and anything that looks stuck.

**CTA**
> Book 20 minutes

**Line under CTA**
> Twenty minutes. Tell us how you get paid now, and see it running in a business that already uses it.

**Build note:** the hero illustration is flat and carries **no figures and no amounts**. The
worked example with numbers is the panel in section 3, which carries the badge.

---

## Section 2 — Why it slips

**No call to action here.** Recognition work.

**H2**
> The money comes in. Keeping track of it is the part nobody has time for.

**Three blocks**

> **It arrives in different ways.** An e-transfer from one customer, a cheque from a builder at the end of the month, cash from another. Each one has to be matched to a job by hand.

> **A name isn't always enough.** Two customers with the same first name, or a payment from a company when the quote went to a person. Working out who paid for what takes longer than it should.

> **Finished isn't the same as paid.** The job is done, you've moved on to the next one, and the balance is still sitting there.

**Closing line, stronger weight**
> Losing track of a balance isn't careless. It's what happens when the next job is already waiting.

**Build note:** all three blocks come from the payment-tracker call (payments by e-transfer,
cheque and cash; builders who pay by cheque; customers who share a name). They are described as
common situations, not as the client's. **No detail of the client's suppliers, partners or tax
arrangements appears on this page**, by the outcome-only agreement.

---

## Section 3 — How it works

**H2**
> From "yes, go ahead" to paid in full.

**Demonstration panel** — a phone-shaped chat showing the morning message: yesterday at a glance,
what's owed, and two numbered questions answered in one line. See the build notes below.

**Persistent badge on the panel**
> Working system · Sample data

**Step 1 — The customer says yes**
> Tell the assistant, in your own words: "Sarah's going ahead." The job opens, and any deposit she has already sent goes on it.

**Step 2 — Payments land on the job**
> E-transfers are matched to the right job as they arrive. For cash or a cheque, one line is enough: "Sarah paid 500 cash."

**Step 3 — It notices what doesn't add up**
> Money from a customer whose job isn't open yet. A job paid in full but not marked done. A finished job with money still owed. It asks you about each one, in a way you can answer in a word.

**Step 4 — Every morning, one message**
> What came in yesterday, what customers still owe you, and anything that looks stuck. Answer by number, "1 yes, 2 not yet", whenever you have a minute.

**Build note — the panel.** It shows one morning message: a short "yesterday" line (money in,
jobs won), "owed to you", and two numbered items needing a word, followed by the owner's one-line
reply and the assistant's confirmation. **The badge sits on the panel itself at every breakpoint,
never as a caption.** It licenses the sample amounts inside the panel; without it the panel
carries no amounts at all. **Sample names and amounts only. Nothing is taken from the EC Blinds
system or from the owner's guide**: not its customer names, its job numbers, its amounts or its
quote numbering.

**Build note — readability.** A morning message is the densest panel on the site. If the lines
cannot be read at the width the panel renders, cut items from the message; do not shrink the type.

**Build note — mobile order.** Head, panel, steps, as on `/quotes`.

**Build note — "e-transfers are matched as they arrive"** is true because e-transfer
notifications arrive by email, and the assistant reads the inbox. A cheque deposited on a phone
produces no email, which is why cheques and cash are told to it. The wording keeps that
distinction. **Do not widen step 2 to "every payment is matched automatically".**

**CTA**
> Book 20 minutes — tell us how you get paid

---

## Section 4 — You stay in charge of it

**H2**
> It keeps track. You decide what happens next.

**Four blocks**

> **It never changes anything on a guess.** When a payment could belong to more than one job, or a customer it doesn't know, it asks you first.

> **Nothing goes to a customer without you.** When money is still owed on a finished job, it goes to the top of your list. If you want, it can draft a reminder for the customer, which you check and send yourself.

> **Every payment is on a job.** Nothing floats unmatched. If it can't tell where a payment belongs, it says so instead of leaving it.

> **Mistakes take one message to fix.** "That payment was for Daniel's job." It moves it and tells you what changed.

**Closing line, stronger weight** (the approved line, as on every service page)
> You determine what runs automatically and what stops for review, and every step is recorded either way.

**Build note:** "Every payment is on a job" is true of e-transfers the system reads and payments
the owner reports. It cannot know about a payment nobody told it about and that produced no
email. The second sentence ("if it can't tell where a payment belongs, it says so") is the honest
limit and must stay with the first.

---

## Section 5 — What you can see, any time

**H2**
> Ask it, or look it up.

**Two blocks**

> **Ask in the chat.** "What's owed?" "How much came in this month?" "Where's Sarah's job?" You get the answer back in the same chat.

> **Or open the sheet.** A spreadsheet in your own account, kept up to date for you: every job, what's been paid, what's owed, and the month at a glance.

**Closing line**
> When a job is paid and you've paid your supplier for it, you can see what that job made.

**Build note — the closing line** is the per-job profit the EC Blinds system works out (supplier
payments recorded against the job). It is described as something the owner can see, with no
figure. Keep it plain: no "margin analysis", no "profitability insights".

**Build note — "a spreadsheet in your own account"**, not "your Google Sheet". The platform
follows what the business already uses.

---

## Section 6 — One we've built

**A strip, not a section.** No figures.

**Line**
> The blinds company in Metro Vancouver from our quoting page tracks its payments this way too.

**Link**
> See how its quoting works →

**Build note:** no figures from the engagement on this page. None of the five approved figures is
a payment figure. "In Metro Vancouver" is the scoped exception for sentences about the client. The
client is never named. Points at `/quotes` until `/our-one-build` exists. **Present tense is
accurate:** the client's payment tracking is running (confirmed 30 Nov 2026).

---

## Section 7 — Where this works, and where it doesn't

**H2**
> Where this works, and where it doesn't.

**It works well when**

> Customers pay you in more than one way: e-transfer, cheque, cash.

> You have several jobs open at once, and some are paid in parts.

> You've found a balance you forgot to collect.

**It's probably not worth it when**

> Every customer pays in full, up front, by card.

> You only have a few jobs a month.

> Your invoicing software already tracks this, and you're happy with it.

**Closing line**
> If it isn't worth building for you, we'll say so on the call.

**Build note:** the page arguing against its own sale. Do not trim the right-hand column.

---

## Section 8 — Before you book

**Does it chase my customers for me?**
> Only if you want it to, and never on its own. It tells you who owes what, and reminds you when a finished job still has money owing. If you'd like, it can draft a reminder for the customer, which you check and send yourself.

**Does it need my bank login?**
> No. We don't touch bank logins. E-transfer notices already come to your email, and that's what it reads. Cash and cheques, you tell it.

**Build note:** a standing rule for every build (Fredrick, 30 Nov 2026), worded the same as on
`/bookkeeping`.

**What if two customers have the same name?**
> It tells them apart by phone number or email. When it still isn't sure, it asks you.

**What if it puts a payment on the wrong job?**
> Tell it, "that was for Daniel's job", and it moves the payment and tells you what changed.

**I already send invoices from software. Do I have to stop?**
> No. That's your decision, and we build around it. Keep the software you have and let the tracking work alongside it, or have the system handle the invoices too. Either way works.

**Where is all of this kept?**
> In your own accounts, never on our systems. The assistant adds a label to the emails it has dealt with, and never deletes, archives or marks anything as read.

**Build note — order.** The customer question first: it is this page's version of quoting's
"can it send without me?", and the fear is the same. The bank question second, because money is
this page's subject.

**Build note — no product names.** "Invoicing software", never a brand.

---

## Section 9 — Close

**H2**
> Tell us how you get paid today.

**Body**
> Twenty minutes. You tell us how payments reach you and how you keep track of them now. We show you how the system handles the same work in a business that already uses it, and tell you plainly whether it's worth building for you.

**CTA**
> Book 20 minutes

**Tagline**
> Think AI, Think Ark.

**Build note:** the close describes the call as it runs: discovery, plus a look at the existing
build.

---

## CTAs

Three, plus nav. Every one books the same 20-minute call through `BOOKING_URL`.

| Position | Label |
|---|---|
| §1 Hero | `pt-hero` |
| §3 How it works | `pt-how` |
| §9 Close | `pt-closing` |

Sections 2, 4, 5, 6, 7 and 8 carry none.

---

## Links

- **In:** homepage §3 Payment tracking card. `/bookkeeping` §5, from the "money in" line. Nav,
  under "What we build", once the nav is rebuilt.
- **Out:** `/quotes` from §6 (and from step 1, where a job starts from an approved quote, if the
  built page wants it). `/bookkeeping` from §5. `/data-handling` from the "where is this kept"
  answer once the legal branch is merged. **No link ships before its page does.**
- **Not linked:** `/workshop`, `/accounting`.

---

## Claims

**Allowed:** the four steps and four rules, each a real behaviour of the EC Blinds system; sample
names and amounts inside the badged panel only; that the blinds company tracks its payments this
way (§6), with no figures.

**Never claimed:** money recovered, faster payment, fewer late payers, hours saved, any figure
from the engagement, that it contacts customers by itself, bank connections, compatibility with any named
invoicing or accounting product, client name, any detail of the client's suppliers or payment
arrangements.

---

## [CONFIRM] — Fredrick's to answer before this is approved

**None open on this page.**

### Settled by Fredrick, 30 Nov 2026

- **Payment reminders to customers can be drafted, never sent by the system.** The owner checks and
  sends, as with quotes. The rule, section 4 and the first FAQ answer all say so.
- **The client's payment tracking is live**, so §6's present tense stands.
- **No bank logins, on any build.** Same wording as `/bookkeeping`.
