# /bookkeeping — copy (DRAFT, for review)

**Page:** `/bookkeeping` (new). Replaces the `/bills-and-receipts` and `/month-end` pages in the
handoff's build plan (Fredrick, 30 Nov 2026: name jobs the way an owner names them).
**Status:** draft, 30 Nov 2026. Not approved.
**Job:** stage 4 of the buyer journey, "can something actually keep my books up to date?". The
second service page.
**Sources:** the EC Blinds project folder in Drive (architecture, build plan, and the owner's
guide "Your Jobs, Start to Finish"), the existing homepage expense panel, the research report.
Every step on this page is something the EC Blinds system does, or the expense system already
shown on the homepage does.

**How to read this file:** blockquoted text is page copy, verbatim. **Bold labels** name
elements. **Build note:** lines never appear on the page. `[CONFIRM n]` points to the list at the
end.

### Refreshed and built 4 Dec 2026, in the /quotes layout

`src/pages/bookkeeping.astro` is the record of what shipped. Changes from the copy below:

- **No calendar.** Every "Book 20 minutes", "Twenty minutes…", "on the call" and "Before you book"
  is gone; CTAs read "Get in touch" and go to `/contact`.
- **H1: "Bookkeeping you don't have to catch up on."** It pairs with /quotes' "Quotes you don't
  have to prepare." Subhead paragraph 2 (we don't replace the accountant) stays in the first
  screen, as the rule at the top of this file requires.
- **Hero visual:** a sample supplier bill being read and filed (badged), matching the homepage
  demo: Northside Wholesale, invoice 22871, four lines, GST $31.40, filed under Supplies.
- **Section 2 became a three-way comparison:** by hand (6 steps), with an expense app (6 steps),
  filed for you (3 steps). The app column names no product and makes no claim about price or
  quality. The old H2 and blocks are dropped; "Every receipt takes six steps. Yours can take
  three." is the heading; "blame the work" holds in the lede. No trade wording ("a fuel receipt
  in the truck" is gone).
- **Section 3:** four drawn screens (inbox, the bill read line by line, the question with two
  suggestions, the finished month), each badged. Replaces the ExpenseCapturePanel.
- **Sections 4 and 5:** compact icon grids. Section 5's closing line, "We don't file anything
  with the CRA", is unchanged and must survive being quoted alone.
- **Section 6:** a strip, no figures, linking to /quotes.
- **Section 7 ("Where this works") removed,** as on /quotes.
- **Section 8:** all seven questions kept, with six short answers above them.

- **Reworked the same day so the job pages don't repeat one layout** (Fredrick): section 2 is a
  month drawn as three rows of 30 days (by hand: the pile grows, then a catch-up; expense app: a
  task every day, then an export; filed for you: filed daily, closed on day 30), with no figures.
  Section 3 is tabs that swap the screen. Section 5 is the month's folder.

---

## The rule this page lives or dies by

**The first screen must say we do not replace the accountant or bookkeeper.** Someone searching
"bookkeeping" is often looking to hire a bookkeeper. If the page reads as a bookkeeping service,
it is misleading that reader, and it is making a claim the firm can't stand behind: the system
keeps the records, and a person still does the accounting and files the returns. The hero says it
in its second paragraph. The bookkeeping card on the homepage says it too.

---

## SEO

**Title tag** (51 chars)
> Bookkeeping, Kept Up to Date | ArkSystems Vancouver

**Meta description** (152 chars)
> Receipts and supplier bills read and filed as they arrive, and a complete month for your accountant. Your accountant still files. Book a 20-minute call.

**Target queries**

| Query | CA volume | Advertiser competition | Why |
|---|---|---|---|
| `accounting automation` | 110 | **0.17** | $50 CPC. Highest intent per dollar with low contest |
| `expense management software` | 140 | 0.23 | The demonstration panel's subject |
| `accounts payable automation` / `ap automation` | 210 / 260 | 0.36 | $71 / $122 CPC, the highest in the Canadian set |
| `invoice automation` | 70 | 0.36 | Supplier bills |
| `gst filing` / `hst return` | **2,400 / 720** | **0.01** | Adjacent, not targeted head-on: the page answers "do you file my GST?" honestly in the FAQ and section 5 |

**Build note:** the accountant's vocabulary in that table ("accounts payable", "invoice
automation") goes in the meta and in body copy where it reads naturally, **never in a heading.**
Headings use the owner's words: receipts, bills, books, your accountant. `bookkeeping
automation` is below Google's reporting floor; it is the honest description, so it sits in body
copy, never as the target.

**Schema:** inherits `Organization`. A `Service` node (`serviceType: "Bookkeeping records and
expense filing"`), as on `/quotes`. No `FAQPage` markup.

**Build note:** one `h1`. No "agent" or "agentic". The built thing is **"the assistant"**.

---

## Section 1 — Hero

**Eyebrow**
> Bookkeeping

**H1**
> Your books, kept up to date as the receipts come in.

**Subhead — paragraph 1**
> Receipts and supplier bills are read and filed as they arrive, each one kept beside its entry. When the category is clear, it files it. When it isn't, it asks you.

**Subhead — paragraph 2**
> We don't replace your accountant or bookkeeper. We make sure they get a complete month.

**CTA**
> Book 20 minutes

**Line under CTA**
> Twenty minutes. Tell us how receipts get handled now, and see it running in a business that already uses it.

**Build note:** paragraph 2 is the rule at the top of this file. **It stays in the first screen
at every breakpoint**, so re-measure at 390×844 once the design system sets the type. If
something has to give, the line under the CTA goes first, not this.

**Build note:** the hero illustration is flat and carries **no figures**.

---

## Section 2 — Why it piles up

**No call to action here.** Recognition work.

**H2**
> Receipts pile up because filing them is never the urgent job.

**Body**
> A customer is waiting, a job needs finishing, a quote needs to go out. The receipt from this morning can wait until tonight, and tonight becomes the end of the month.

**Three blocks**

> **It arrives from everywhere.** A supplier bill by email, a fuel receipt in the truck, a subscription that renews by itself. None of it lands in one place.

> **Every one needs a small decision.** Which category, how much tax, which job it belongs to. Small decisions, but there are a lot of them.

> **It all comes due at once.** At the end of the month, or when your accountant asks, everything that waited has to be found and sorted together.

**Closing line, stronger weight**
> That isn't disorganised. It's what happens when the work comes first.

**Build note:** "blame the work, never the owner". The closing line does the job outright.
Never "messy", "behind", "a shoebox of receipts", or anything that reads as a judgement on how
the reader runs their books. ("Shoebox" is also an idiom.)

---

## Section 3 — How it works

**H2**
> From the receipt to a finished month.

**Demonstration panel** — the existing expense panel (`ExpenseCapturePanel`), moved here from the
homepage. Several sources arriving in one place and coming out as a categorised month.

**Persistent badge on the panel**
> Working system · Sample data

**Step 1 — It picks up what already arrives**
> Supplier bills, subscription receipts and order confirmations that come to your inbox are picked up by themselves. A paper receipt is one photo, sent in the chat.

**Step 2 — It reads each one**
> The supplier, the date, each line and the tax. The original stays attached to the entry, so nothing is retyped and nothing is lost.

**Step 3 — It files what's clear, and asks about the rest**
> When the category is obvious, it's filed. When it isn't, you get a short question with two suggestions, and you answer in a word.

**Step 4 — The month closes complete**
> Every entry categorised, every receipt filed in that month's folder, and the totals worked out. Ready for your accountant.

**Build note — the panel moves, the badge moves with it, and the badge goes ON the panel.** It
is what licenses the sample figures inside it ($482.10 and the rest). Without it the panel
carries no figures at all. **"Working system · Sample data" is the one wording across the site**
(Fredrick, 30 Nov 2026). The homepage component was changed to match the same day.

**Build note — step 3 is the hybrid rule, and this page must never contradict it.** Posts
automatically when the category is clear, asks when it isn't (the Aug 24 decision; the EC Blinds
guide: "when it isn't sure of a category it asks with two guesses"). Any line implying every
receipt goes past the owner is inaccurate. So is the old homepage line "You do nothing", which
this page does not use: the owner answers the questions the system can't settle.

**Build note — step 1 says "that come to your inbox".** A receipt sent to a different address,
or kept in a supplier's website, is not picked up by itself. The wording is precise on purpose.
Do not widen it to "every receipt, wherever it comes from".

**CTA**
> Book 20 minutes — tell us how your receipts arrive

---

## Section 4 — You stay in charge of it

**H2**
> It files on its own only where you've said it can.

**Four blocks**

> **It files by your rules.** We set the rules up with you: which suppliers and categories go straight through. Anything that doesn't fit a rule, it asks you about. When you want a rule changed, it's changed.

> **It asks instead of guessing.** A receipt it can't read, a supplier it hasn't seen, a purchase that could be two things: it checks with you first.

> **Nothing is thrown away.** Every original receipt and bill is kept in that month's folder, beside the entry it belongs to.

> **Every entry can be put right.** Tell it in plain words, "that one was personal", and it fixes the entry and tells you what changed.

**Closing line, stronger weight** (the approved line, as on the homepage and `/quotes`)
> You determine what runs automatically and what stops for review, and every step is recorded either way.

**Build note — honesty limits, standing:** never say the system's filing is more accurate than a
person's, and never say review makes it more accurate. The claim is that the owner decides where
the line sits, and every entry can be traced and corrected.

**Build note — "It files by your rules"** is how the hybrid design works in practice (Fredrick,
30 Nov 2026): the rules are set up with the owner, receipts that fit them file on their own, and
anything outside them always becomes a question. It does not say the owner edits the rules
themselves, and it must not.

---

## Section 5 — What your accountant gets

**H2**
> Your accountant gets a finished month.

**List**

> Every receipt and bill for the month, in one folder.

> Each entry with its category, its tax, and the original beside it.

> Totals by category, and money in and money out for the month.

> GST you charged and GST you paid, added up and ready for your return.

**Closing line, stronger weight**
> Your accountant still does the accounting and files your returns. We don't file anything with the CRA.

**Build note — this section is where the GST demand is answered honestly.** `gst filing` runs
2,400 a month in Canada with almost no advertiser competition, and this page is allowed to talk
about GST because it is not `/accounting` (whose no-compliance rule still stands). **The firm
files nothing and the closing line says so in a sentence that survives being quoted alone.** Do
not soften "we don't file anything" into "we help with your filing".

**Build note — "money in"** comes from payment tracking (e-transfers matched to jobs, cash and
cheques the owner reports). On this page it is one line in the monthly totals. The detail lives
on `/payment-tracking`, which this section links to once it exists.

**Build note:** this is a list, not a stepper. Four things the accountant receives, no order.

---

## Section 6 — One we've built

**A strip, not a section.** No figures.

**Line**
> The blinds company in Metro Vancouver from our quoting page files its receipts and supplier bills this way too.

**Link**
> See how its quoting works →

**Build note — no figures on this page from the engagement.** The five approved figures carry
`/quotes` and later `/our-one-build`. None of them is a bookkeeping figure, and figure 4
("evenings to about half an hour a day") covers the whole operation. Do not borrow it here.

**Build note — "in Metro Vancouver"** is the scoped exception: location is allowed in sentences
about the client only. The client is never named. The link points at `/quotes` until
`/our-one-build` exists. **Present tense is accurate:** the client's bookkeeping is running
(confirmed 30 Nov 2026).

---

## Section 7 — Where this works, and where it doesn't

**H2**
> Where this works, and where it doesn't.

**It works well when**

> Receipts and bills are handled by hand, by you or someone on your team.

> Most of your bills and receipts come by email.

> Your accountant regularly asks you for things that are missing.

**It's probably not worth it when**

> You have a handful of expenses a month.

> Your bookkeeper already collects and sorts everything, and you never touch a receipt.

> Your accounting software already does this, and you're happy with it.

**Closing line**
> If it isn't worth building for you, we'll say so on the call.

**Build note:** the page arguing against its own sale, as on `/quotes` and `/workshop`. Do not
trim the right-hand column.

---

## Section 8 — Before you book

**Do you file my GST, or my taxes?**
> No. We don't file anything with the CRA. Your accountant or bookkeeper still does that. What changes is what they start from: a complete month, with every receipt in place.

**Do I still need my accountant or bookkeeper?**
> Yes. The assistant keeps your records up to date. The accounting, the advice and the filing stay with the person who does them now. They just spend less time chasing you for receipts.

**I already use accounting software. Do I have to change it?**
> No. That's your decision, and we build around it. Some businesses keep the software they have and want the receipts and bills fed into it for them. Some prefer a set of records they own in a spreadsheet. Either way works.

**Does it need my bank login?**
> No. We don't touch bank logins. It works from the receipts, bills and payment emails you already get, and from what you tell it.

**Build note:** a standing rule for every build, not just the first (Fredrick, 30 Nov 2026). The
answer on `/payment-tracking` must say the same thing.

**What about paper receipts?**
> Take a photo and send it in the chat. That's the only step left for paper.

**What if it puts something in the wrong category?**
> Tell it in plain words and it fixes the entry. When it isn't sure in the first place, it asks before filing.

**Where are my receipts kept?**
> In your own accounts, in a folder for each month, never on our systems. The assistant adds a label to the emails it has dealt with, and never deletes, archives or marks anything as read.

**Build note — order.** The two "does this replace my accountant" questions go first, because
they are what the word "bookkeeping" makes the reader wonder. Data comes last here only because
the homepage and `/quotes` lead with it; on this page the bank question does that job early.

**Build note — no product names.** "Accounting software", never a brand. Naming a product the
reader pays for is what took the Dext/Karbon question off `/accounting`.

---

## Section 9 — Close

**H2**
> Tell us how your receipts get handled today.

**Body**
> Twenty minutes. You tell us how bills and receipts reach you and what your accountant asks for. We show you how the system handles the same work in a business that already uses it, and tell you plainly whether it's worth building for you.

**CTA**
> Book 20 minutes

**Tagline**
> Think AI, Think Ark.

**Build note:** the close describes the call as it runs: discovery, plus a look at the existing
build. Not a walkthrough of the reader's own receipts.

---

## CTAs

Three, plus nav. Every one books the same 20-minute call through `BOOKING_URL`.

| Position | Label |
|---|---|
| §1 Hero | `bk-hero` |
| §3 How it works | `bk-how` |
| §9 Close | `bk-closing` |

Sections 2, 4, 5, 6, 7 and 8 carry none. Three, not four as on `/quotes`, because this page has
no proof section with figures to end on.

---

## Links

- **In:** homepage §3 Bookkeeping card. Nav, under "What we build", once the nav is rebuilt.
- **Out:** `/quotes` from §6. `/payment-tracking` from §5 once it exists. `/data-handling` from the
  "where are my receipts kept" answer once the legal branch is merged. **No link ships before its
  page does.**
- **Not linked:** `/workshop`, `/accounting`. This page is for any small business; `/accounting`
  is for accounting firms, and linking it here suggests this page is about them.

---

## Consequences elsewhere

- **The homepage's current section 5 (the expense panel) comes off the homepage** when the new
  homepage ships, and the panel lives here. Until both ship, it stays where it is.
- **`/accounting`'s rules do not apply here and must not be imported.** That page bans the word
  "agent" (this one avoids it too, for a different reason) and bans compliance content. This page
  is allowed to say "GST", and needs to.

---

## Claims

**Allowed:** the four steps and four rules, each a real behaviour of the EC Blinds system or the
existing expense demo; sample figures inside the badged panel only; that the blinds company files
its receipts this way (§6), with no figures.

**Never claimed:** hours saved, accuracy, that we file anything, that we do accounting, that we
replace a bookkeeper or accountant, compliance with any tax rule, any figure from the engagement,
client name, compatibility with any named accounting product, bank connections.

---

## [CONFIRM] — Fredrick's to answer before this is approved

**None open on this page.**

### Settled by Fredrick, 30 Nov 2026

- **"Working system · Sample data" everywhere.** The homepage panel component was changed to match.
- **Filing follows rules set up with the owner.** What fits a rule files on its own; anything that
  doesn't always becomes a question. Section 4's first block says so.
- **The client's bookkeeping is live**, so §6's present tense stands.
- **No bank logins, on any build.**
