# /quotes — copy (DRAFT, for review)

**Page:** `/quotes` (new)
**Status:** draft, refreshed 4 Dec 2026. Not approved.
**Job:** stage 4 of the buyer journey, "can something actually do my quotes?". It is the first
service page on the site, and the research ranks "a dedicated page for each service" as the #1
local organic factor and #2 AI-visibility factor.
**Why this page first:** the one delivered engagement *is* a quoting engagement, so this is the
page that can carry real proof. It also absorbs inquiry handling and follow-up for now.
**Sources:** the EC Blinds project folder in Drive, `docs/REBUILD-HANDOFF.md`, the research
report. Every step describes what we build. One difference from the first client's system:
there the owner sets a price on every quote by choice; the page describes the general case,
priced automatically from the business's own list and margins (Fredrick, 4 Dec 2026).

**How to read this file:** blockquoted text is page copy, verbatim. **Bold labels** name
elements. **Build note:** lines never appear on the page.

### What changed in the 4 Dec refresh

- **No calendar.** Every "Book 20 minutes", "Twenty minutes…", "on the call" and "Before you
  book" is gone. CTAs read "Get in touch" and go to `/contact` (calendar bookings stopped 4 Dec).
- **New hero.** The old H1, "Quotes and inquiries, handled in a chat on your phone", read as "we
  build a chat app". The new one carries the homepage's hook (doing the work twice) in the
  Punchcard voice: a plain instruction with a category label above it.
- **No trade wording outside the proof section.** "Sizes", "in inches", "installation in or out",
  "a measurement", "Make it 1950, install included" became general words. The blinds company
  stays in section 5, where it is the proof.
- **Unchanged:** the five rules, the proof figures, the "where it doesn't work" column, the FAQ
  substance.

### Built 4 Dec 2026, then reworked on Fredrick's read: show, don't tell

`src/pages/quotes.astro` is now the record of what shipped. Departures from this file:

- **Hero visual:** a sample quote document that fills itself in (badged), not the flow diagram,
  which already sits on the homepage.
- **Section 2:** the three blocks became a three-way comparison: by hand (6 steps), with quoting
  software (6 steps), prepared for you (3 steps). The software column names no product and makes
  no claim about price or quality. The H2 and lede are kept, lightly reworded.
- **Section 3:** five drawn screens, one per step (inbox, quote, chat, draft, morning message),
  each badged, alternating left and right. The step text is shortened.
- **Section 4:** the five rules as a compact icon grid with one-line bodies.
- **Section 5:** the four approved figures as tiles beside the heading, each restating one figure
  as written; the half-hour tile keeps both qualifiers. The two paragraphs are not repeated.
- **Section 7:** all nine questions kept (search value). Six "short answers" sit above them, each
  opening its question.

**Second pass, same day (Fredrick's read):**

- **Section 2's H2 is now "Most quotes take six steps. Yours can take three."** The old one took
  a few seconds to parse. "Quoting software" stays in the lede for search. Every step in the
  three cards carries an icon; on a phone the six-step lists run in two columns.
- **Section 5's tiles are plain sentences, and figure 3 is off them.** "20–30 min → minutes" did
  not read, and "5 apps + a tablet → 1 chat", shown big, read as "you need five apps and a tablet
  for this". Three tiles: "5 to 10" inquiries a day; "Minutes" for a quote that used to take 20 to
  30 minutes by hand; "About half an hour a day" of office work, down from the evenings, across
  quotes, payments and receipts, spread through the day.
- **Section 6 ("Where this works, and where it doesn't") is removed** at Fredrick's instruction.
- **Section 5 is now Now against Before** (Fredrick: result first, then the problem, and the
  problem must look like one). Now (dark card, green ticks): Minutes to prepare each quote; About
  half an hour a day of office work, across quotes, payments and receipts, spread through the day;
  One chat on a phone. Before (muted red card, crosses, struck through): 20 to 30 minutes per quote
  by hand; the evenings; five separate apps and a tablet. Rows pair across. Figure 3 returns, on
  the Before side only, where it reads as the problem the business had. The 5–10 inquiries figure
  is the context line under the heading. Design: warm (light amber Now, pale grey Before),
  chosen from three softer options after the dark/red first version read as too strong.

---

## SEO

**Title tag** (52 chars)
> Automate Quotes and Inquiries | ArkSystems Vancouver

**Meta description** (151 chars)
> Quotes you don't have to prepare. Every inquiry priced from your own price list and margins, and ready for you to send. Built around the tools you use.

**Target queries**

| Query | Volume | Advertiser competition | Why |
|---|---|---|---|
| `automate quotes` | US 320 | **0.02** | The least contested term found anywhere in the research |
| `quoting software` | CA 170 | 0.57 | $46 CPC. Caught by section 2's H2, which says what this is *not* |
| `quotation automation` | US 320 | — | Same intent |

**Build note:** `[vertical] + automation` constructions all returned zero. Do not target them,
and **do not build a page per trade.**

**Schema:** inherits `Organization`. A `Service` node (`serviceType: "Quoting and inquiry
handling"`, `provider` → the Organization). No `LocalBusiness`, no `FAQPage`, no `aggregateRating`.

**Build note:** one `h1`. No "agent" or "agentic" anywhere. The built thing is **"the assistant"**
in running text; the homepage diagram calls the centre "Your system", and both are fine.

---

## Section 1 — Hero

**Eyebrow**
> Quotes and inquiries

**H1**
> Quotes you don't have to prepare.

**Subhead**
> When an inquiry comes in, the quote is prepared for you: priced from your own price list and the margins you've set, written the way you write it, and waiting for you to send. It checks with you only when something falls outside your rules.

**CTA**
> Get in touch

**Line under CTA**
> Tell us how you quote now. We'll show you how it runs in a business that already uses it.

**Build note — the H1 is Fredrick's (4 Dec 2026).** The feeling is that the quote gets prepared
for you; you never sit down to make it. Pricing is automatic, from the business's own price list
and configured margins. **Do not bring back "what do you want to charge?"** anywhere on the page:
that was the first client's habit (he sets a price on every quote), not how the product works.
The owner is asked only about exceptions.

**Build note:** the hero carries **no figures**. The worked example with numbers is the panel in
section 3, which carries the badge.

---

## Section 2 — Why quoting

**H2**
> It isn't quoting software. It's your quoting, done in the tools you already use.

**Body**
> Quoting software asks you to move your prices, your customers and your habits into it. This works the other way round. It reads the inbox you already have, keeps your records in your own files, and asks you when it needs a decision. Your customers get the same emails, from the same address, sent by you.

**Three blocks**

> **A quote is the first thing a customer sees from you.** So it's priced the way you'd price it: from your price list, with your margins, your minimums and your extras, every time.

> **The slow part is putting it together.** The details arrive in an email, a text or a screenshot, in whatever form the customer used. Turning that into a priced, tidy quote takes longer than it should.

> **The quote looks the way you want it.** One total or line by line, extras in or out, your payment terms, your wording. The details you need to do the work stay with you, and the customer only sees what you choose to show.

**Build note — the first block is the page's core rule:** prices come from the business's own
list and margins, and the system **never makes up a price of its own**.

**Build note — the third block stays generic on purpose.** What the client keeps off the
customer's copy, and why, is the client's trade knowledge. Describe the capability only.

---

## Section 3 — How it works

**H2**
> From the first message to a quote you can send.

**Demonstration panel** — a phone-shaped chat, readable at the width it renders.

**Persistent badge on the panel**
> Working system · Sample data

**Step 1 — The inquiry comes in**
> Emails are picked up as they arrive, and the assistant tells you. For a call or a text, send it the details yourself, typed or as a screenshot.

**Step 2 — It prices the quote**
> From your price list, with your margins and your own rules for rounding, minimums and extras. The quote is written the way you write yours.

**Step 3 — It checks with you when something doesn't fit**
> An item that isn't on your list, a rush request, an order bigger than usual: it asks you, the way you'd ask a colleague. "They need it by Friday. Add your rush fee?" Anything it learns from your answer goes into your price list, where you can see it.

**Step 4 — It's ready to send**
> For an email, a reply waits in your drafts, in the same thread, with the quote attached. For a text, you get the quote and a message ready to copy. The quote is also filed in that customer's folder.

**Step 5 — It keeps track for you**
> When the customer replies, it passes the reply to you. When a quote has gone a week with no answer, or reaches its expiry date, it asks you what to do. Every morning, one message lists the quotes still out.

**Build note — the panel.** One sample inquiry through steps 1 to 4 as messages. **The badge
sits on the panel itself at every breakpoint, never as a caption.** Sample names and figures only;
**nothing from the EC Blinds system**: no real customer, price, quote numbering or logo. Use a
non-trade sample (the homepage uses printed welcome packs).

**Build note — readability.** If the chat cannot be read at the width it renders, it is not
illustrating anything.

**Build note — mobile order.** Head, panel, steps. On a phone the demonstration comes first.

**Build note — step 3's last sentence.** An answer is written to the price list where the owner
can see and change it. Do not rewrite it as "it learns your prices", and do not explain the
mechanism.

**Build note — step 3's example carries no figure**, because only the panel carries the badge.

**CTA**
> Get in touch — tell us how you quote now

---

## Section 4 — What it will and won't do

**H2**
> You stay in charge of every quote.

**Five blocks**

> **Prices follow your rules.** Your price list, your margins, your minimums. It never makes up a price of its own, and you can change any price before you send.

> **Nothing reaches a customer unless you send it.** Email replies wait as drafts. Texted quotes come to you to forward. There is no setting that sends a quote for you.

> **Your numbers come from your price list.** Your cost, the tax and the total are worked out from your own prices, the same way every time.

> **It asks instead of guessing.** A number in a format it doesn't expect, an item that isn't on your list, a quantity outside your range: it stops and checks with you.

> **Nothing is overwritten.** Change a quote after it's sent and you get a new version, with the first one kept. You always have what the customer actually saw.

**Closing line, stronger weight** (the approved line from the homepage)
> You determine what runs automatically and what stops for review, and every step is recorded either way.

**Build note — honesty limits, standing:**

- **Never say review makes quotes more accurate.**
- **No technical explanation on the page** (Fredrick, 30 Nov 2026).
- **"There is no setting that sends a quote for you"** is true because every quote stops for the
  owner. If a build ever adds auto-send, this sentence is false that day.

---

## Section 5 — One we've built

**Eyebrow**
> One we've built

**H2**
> We built this first for a blinds company in Metro Vancouver.

**Body**
> Inquiries come in five to ten a day, by email, text and photo. Each quote used to take 20 to 30 minutes by hand. Now it takes minutes.

> The business used to run on five separate apps and a tablet. Now it runs on one chat on a phone. Across quotes, payments and receipts, the owner's office work went from the evenings to about half an hour a day, spread through the day.

**Repositioning line**
> That's one business, in one trade. Your price list and your rules will be different, and the system is built around them.

**Build note — four of the five approved figures, the only real-engagement figures on the site.**
Use them as written; do not round, combine or compute (no hours-saved figure); do not add a sixth;
no owner quotes, no name. "In Metro Vancouver" is allowed only in sentences about the client.

**Build note — "one chat on a phone" stays here** because it is approved figure 3, describing
what the client's business runs on. It is a result, not the page's headline idea, which is why
the hero no longer uses it.

**Build note — no badge on this section.** Real figures; the gold badge means sample data and
must never sit beside them. Plain text on its band, visually separate from the section 3 panel.

**Build note — both clauses of the last sentence are load-bearing** ("across quotes, payments and
receipts" and "spread through the day").

**CTA**
> Get in touch

---

## Section 6 — Where this works, and where it doesn't

**H2**
> Where this works, and where it doesn't.

**It works well when**

> You price from a list: quantities, rates, parts or packages.

> You get several inquiries a week, by email or text.

> Putting quotes together takes time you'd rather spend on the work.

**It's probably not worth it when**

> Every job is priced from scratch, with no list to start from.

> You send a couple of quotes a month.

> Your quoting already happens inside software you're happy with.

**Closing line**
> If it isn't worth building for you, we'll tell you when we reply.

**Build note:** the page arguing against its own sale. **Do not trim the right-hand column.**

---

## Section 7 — Before you write

**Can it send quotes without me?**
> No. Email replies wait as drafts in your inbox, and quotes for texted inquiries come to you ready to forward. Nothing reaches a customer until you send it.

**What if a customer's numbers don't make sense?**
> It asks you instead of guessing. A number in a format it doesn't expect, an item that isn't on your price list, a quantity outside your range: it stops and checks with you before working anything out.

**My customers call and text more than they email.**
> Send the details to the assistant yourself, typed or as a screenshot. From there it works the same way, and you get the quote back with a message ready to forward.

**Can I still change the price?**
> Yes. Tell it in plain words before you send, and it updates the quote. If you change your margins or your price list, every quote after that follows the new numbers.

**What if I need to change a quote?**
> Tell it, in plain words. Before you've sent it, it fixes the same quote. After you've sent it, it makes a new version and keeps the first one, so you always have what the customer saw.

**Where is my price list kept?**
> In a spreadsheet in your own account. You can change it there, or just tell the assistant.

**I already use invoicing software. Do I have to give it up?**
> No. That's your decision, and we build around it. Some businesses keep the software they have and want the routine work around it done for them. Some would rather stop paying for it and have the system produce their quotes and invoices. Either way works.

**Is it the same system you built for the blinds company?**
> No. That system was built around one business's prices, rules and tools. Yours is built around yours: the software you want to keep, the steps you want automated, and the ones you want to keep doing yourself.

**What happens to my inbox?**
> It looks the same as before. The assistant adds a label to the emails it has dealt with, and never deletes, archives or marks anything as read.

**Build note:** "your own account", not "your own Google account". No product names in any answer.
Order: customer-facing control first, then practical, then data.

---

## Section 8 — Close

**H2**
> Tell us how you quote today.

**Body**
> Tell us how inquiries reach you and how a quote gets made. We'll show you how the system handles the same work in a business that already uses it, and tell you plainly whether it's worth building for you.

**CTA**
> Get in touch

**Tagline**
> Think AI, Think Ark.

**Build note:** describes what happens after someone writes: a reply, then a practical look at the
existing build. It is **not** a live walkthrough of the reader's own inquiry; do not promise one.

---

## CTAs

Four, plus nav. Every one goes to `/contact` through `BOOKING_URL`.

| Position | Label |
|---|---|
| §1 Hero | `quotes-hero` |
| §3 How it works | `quotes-how` |
| §5 One we've built | `quotes-proof` |
| §8 Close | `quotes-closing` |

Sections 2, 4, 6 and 7 carry none.

---

## Links

- **In:** homepage "Already built" card, homepage "Where the time goes" quote row, nav under
  "What we build", footer.
- **Out:** `/bookkeeping` and `/payment-tracking` (once built), `/contact`. `/data-handling` from
  the inbox FAQ answer when the legal branch is merged. **No link ships before its page does.**
- **Not linked:** `/workshop`.

---

## Claims

**Allowed:** the five steps and five rules, as descriptions of what we build (automatic pricing
from the business's own list and margins is the general case; the first client chooses to set a
price on every quote); the four approved figures in §5, as written; sample figures inside the
badged panel only.

**Never claimed:** hours saved, response-time effects, win rates, accuracy, any figure not in the
approved five, client name, owner quotes, delivery timelines, prices, partnership with or
compatibility with any named software product.

---

## Settled by Fredrick

**30 Nov 2026:** existing software is the client's call; the client is anonymous ("a blinds
company in Metro Vancouver"); no technical explanation; no pricing anywhere; figure 4 scoped to
the whole operation; the platform follows the client ("your own account"); data rules standard
for every build; never claim "no new app".

**4 Dec 2026:** no calendar bookings, every CTA goes to the contact form; no trade-specific
wording outside the proof; `/payment-tracking` keeps its name. **H1 "Quotes you don't have to
prepare."** **Quotes are priced automatically from the business's own price list and configured
margins; the owner is asked only about exceptions.** The first client sets a price on every
quote, but that is his use case, not the product, so "what do you want to charge?" is gone from
this page and from the homepage. **Still true:** nothing is sent without the owner.
