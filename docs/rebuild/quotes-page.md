# /quotes — copy (DRAFT, for review)

**Page:** `/quotes` (new)
**Status:** draft, 30 Nov 2026. Not approved.
**Job:** stage 4 of the buyer journey, "can something actually do my quotes?". It is the first
service page on the site, and the research ranks "a dedicated page for each service" as the #1
local organic factor and #2 AI-visibility factor. ArkSystems has none today.
**Why this page first:** the one delivered engagement *is* a quoting engagement, so this is the
page that can carry real proof. It also absorbs inquiry handling and follow-up for now; split
them out later only if Search Console shows the queries diverging.
**Sources:** the EC Blinds project folder in Drive (transcripts of five calls with the owner,
the decisions log, the owner's guide "Your Jobs, Start to Finish"), `docs/REBUILD-HANDOFF.md`,
and the research report. Every step on this page is something that system does.

**How to read this file:** blockquoted text is page copy, verbatim. **Bold labels** name
elements. **Build note:** lines never appear on the page. `[CONFIRM n]` points to the list at the
end.

---

## SEO

**Title tag** (52 chars)
> Automate Quotes and Inquiries | ArkSystems Vancouver

**Meta description** (157 chars)
> An assistant that reads your inquiries, works out your cost from your own price list and drafts the quote. You set the price and press send. Book 20 minutes.

**Target queries**

| Query | Volume | Advertiser competition | Why |
|---|---|---|---|
| `automate quotes` | US 320 | **0.02** | The least contested term found anywhere in the research |
| `quoting software` | CA 170 | 0.57 | $46 CPC. Caught by section 2's H2, which says what this is *not* |
| `quotation automation` | US 320 | — | Same intent |
| `construction estimating software` | CA 480 | 0.71 | The trade side searches "[my trade] software", never "[trade] automation" |

**Build note:** `[vertical] + automation` constructions all returned zero, including `trades
quoting software` and `blinds business software`. Do not target them, and **do not build a page
per trade.**

**Schema:** inherits `Organization`. A `Service` node is reasonable here (`serviceType: "Quoting
and inquiry handling"`, `provider` → the Organization, `areaServed` → the Metro Vancouver
municipalities). No `LocalBusiness`, no `FAQPage` markup, no `aggregateRating`.

**Build note:** one `h1`. No "agent" or "agentic" anywhere on the page. The built thing is
**"the assistant"**.

---

## Section 1 — Hero

**Eyebrow**
> Quotes and inquiries

**H1**
> Quotes and inquiries, handled in a chat on your phone.

**Subhead**
> An inquiry comes in. The assistant reads it, works out your cost from your own price list, and asks you one thing: what do you want to charge? You answer in your own words. It writes the quote, files it, and has it ready for you to send.

**CTA**
> Book 20 minutes

**Line under CTA**
> Twenty minutes. Tell us how you quote now, and see it running in a business that already uses it.

**Build note:** the hero illustration is flat and carries **no figures**. The worked example with
numbers is the panel in section 3, which carries the badge.

---

## Section 2 — Why quoting

**H2**
> It isn't quoting software. It's your quoting, done in the tools you already use.

**Body**
> Quoting software asks you to move your prices, your customers and your habits into it. This works the other way round. It reads the inbox you already have, keeps your records in your own files, and talks to you in a chat. Your customers get the same emails, from the same address, sent by you.

**Three blocks**

> **A quote is the first thing a customer sees from you.** You set every price on it, because the price depends on things only you know: the customer, the job, the distance, whether you want the work.

> **The slow part is the arithmetic.** Sizes arrive in an email, a text or a screenshot, in inches or whatever the customer used. Working out the cost takes longer than deciding the price.

> **The quote looks the way you want it.** One total or line by line, installation in or out, your deposit terms, your wording. The details you need to do the job stay with you, and the customer only sees what you choose to show.

**Build note — the first block is the page's core rule, and it is true of the one build:** the
owner's selling price varies by customer, distance and difficulty, and was once set deliberately
high to turn away a job he didn't want. The system was designed around that: it works out cost
and asks, and **never invents a markup**. Do not let an edit turn this into "it prices your
quotes".

**Build note — the third block stays generic on purpose.** The specific practice behind it
(what this client keeps off the customer's copy, and why) is the client's trade knowledge, and
the agreement covers the outcome only. Describe the capability, not the client's reasons.

---

## Section 3 — How it works

**H2**
> From the first message to a quote you can send.

**Demonstration panel** — a phone-shaped chat, readable at the width it renders. See the build
notes below the steps.

**Persistent badge on the panel**
> Working system · Sample data

**Step 1 — The inquiry comes in**
> Emails are picked up as they arrive, and the assistant tells you. For a call or a text, send it the sizes yourself, typed or as a screenshot.

**Step 2 — It works out your cost**
> From your price list, with your own rules for rounding and minimums. If something isn't on your list, it asks you for the price, and adds your answer to the list.

**Step 3 — You set the price**
> Tell it the way you'd tell a person. A rate, an amount on top of your cost, or a final total. "Make it 1950, install included."

**Step 4 — It's ready to send**
> For an email, a reply waits in your drafts, in the same thread, with the quote attached. For a text, you get the quote and a message ready to copy. The quote is also filed in that customer's folder.

**Step 5 — It keeps track for you**
> When the customer replies, it passes the reply to you. When a quote has gone a week with no answer, or reaches its expiry date, it asks you what to do. Every morning, one message lists the quotes still out.

**Build note — the panel.** It shows one sample inquiry going through steps 1 to 4 as messages:
a new-inquiry notice, the cost worked out, the owner's one-line price, the quote ready. **The
badge sits on the panel itself at every breakpoint, never as a caption.** It is what licenses the
sample figures inside the panel; without it the panel carries no figures at all. Sample names and
figures only. **Nothing in the panel is taken from the EC Blinds system**: no real customer, no
real price, none of its quote numbering, no logo.

**Build note — the readability rule applies.** If the chat cannot be read at the width it
renders, it is not illustrating anything. The 6px receipt from an earlier build is the cautionary
case.

**Build note — mobile order.** Head, panel, steps, as the homepage's old section 5 did. On a
phone the demonstration comes before the five steps.

**Build note — step 2's last clause.** "Adds your answer to the list" is precise and matters: the
system does not learn on its own. A price the owner gives is written to the price list as data,
by a script, where the owner can see and change it. Do not rewrite this as "it learns your
prices", and do not explain the mechanism on the page either.

**CTA**
> Book 20 minutes — show us how you quote now

---

## Section 4 — What it will and won't do

**H2**
> You stay in charge of every quote.

**Five blocks**

> **You set every price.** It works out your cost and asks. It never adds a markup of its own.

> **Nothing reaches a customer unless you send it.** Email replies wait as drafts. Texted quotes come to you to forward. There is no setting that sends a quote for you.

> **Your numbers come from your price list.** Your cost, the tax and the total are worked out from your own prices, the same way every time.

> **It asks instead of guessing.** A measurement in a format it doesn't expect, an item that isn't on your list, a size outside your range: it stops and checks with you.

> **Nothing is overwritten.** Change a quote after it's sent and you get a new version, with the first one kept. You always have what the customer actually saw.

**Closing line, stronger weight** (the approved line, promoted from the homepage FAQ)
> You determine what runs automatically and what stops for review, and every step is recorded either way.

**Build note — this section answers the research's clearest hesitation signal.** Owners trust AI
least where errors reach customers directly, and a quote is the first document a customer ever
sees. So the rules are stated as mechanism, not reassurance.

**Build note — honesty limits, standing:**

- **Never say review makes quotes more accurate.** It makes the owner willing to use the system
  and keeps the price theirs. That is the claim.
- **No technical explanation on the page** (Fredrick, 30 Nov 2026). How the system is built
  (which part the AI does, which part is ordinary calculation, that it does not learn on its own)
  is true and stays out: a business owner reads it as jargon. "Your numbers come from your price
  list" is the plain version of the same fact. Do not put the mechanism back.
- **"There is no setting that sends a quote for you"** is true today because Fredrick has decided
  every quote stops for the owner. If a future build ever adds auto-send for any case, this
  sentence is false that day.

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

**Link** (when `/our-one-build` exists)
> Read how the whole system runs →

**Build note — these are four of the five approved figures, and they are the only figures on
the site from a real engagement.** Rules for every edit:

- **Use them as written.** Do not round, combine or compute from them. "5–10 a day × 20–30
  minutes" is an hours-saved figure nobody approved, and producing it would be an invented claim.
- **Do not add a sixth.** Nothing else from the transcripts is approved for publication.
- **No quotes from the owner, no name, no testimonial.** The agreement covers the outcome only.
- **"In Metro Vancouver" is allowed here and only in sentences about the client** (Fredrick,
  30 Nov 2026). It is not a licence for location lines about ArkSystems. The client is never named.
- **"The owner's office work"**, not "his". The page does not need a pronoun for the owner.

**Build note — no badge on this section.** These are real figures from a real business. The
gold "Working system · Sample data" badge means sample data, so it must never sit beside them.
This section is plain text on its band, visually separate from the section 3 panel, so the reader
cannot confuse real figures with sample ones.

**Build note — the repositioning line carries the 44% finding.** Buyers want an example from
*their own* industry, and this one is a trade. The line says so plainly instead of implying the
example transfers.

**Build note — "evenings to about half an hour a day" covers the whole operation, not quoting**
(Fredrick, 30 Nov 2026). Quoting is done on the spot, as inquiries come in. The half hour is all
the office work added together, done in small pieces through the day, not a half-hour sitting
in the evening. The sentence therefore names its scope ("across quotes, payments and receipts")
and says "spread through the day". **Both clauses are load-bearing.** Without the first, the
figure reads as a quoting result. Without the second, it reads as "you still work evenings, just
less".

**CTA**
> Book 20 minutes

---

## Section 6 — Where this works, and where it doesn't

**H2**
> Where this works, and where it doesn't.

**Two columns**

**It works well when**

> You price from a list: sizes, quantities, rates or parts.

> You get several inquiries a week, by email or text.

> Working out the numbers takes you longer than deciding the price.

**It's probably not worth it when**

> Every job is priced from scratch, with no list to start from.

> You send a couple of quotes a month.

> Your quoting already happens inside software you're happy with.

**Closing line**
> If it isn't worth building for you, we'll say so on the call.

**Build note:** this is the page arguing against its own sale, the same move `/workshop` makes in
four places. It is the evidence that the "worth it" column is honest. **Do not trim the right-hand
column to make the page more persuasive.** That would make it less persuasive.

---

## Section 7 — Before you book

**Can it send quotes without me?**
> No. Email replies wait as drafts in your inbox, and quotes for texted inquiries come to you ready to forward. Nothing reaches a customer until you send it.

**What if a customer's numbers don't make sense?**
> It asks you instead of guessing. A measurement in a format it doesn't expect, an item that isn't on your price list, a size outside your range: it stops and checks with you before working anything out.

**My customers call and text more than they email.**
> Send the sizes to the assistant yourself, typed or as a screenshot. From there it works the same way, and you get the quote back with a message ready to forward.

**What if I need to change a quote?**
> Tell it, in plain words. Before you've sent it, it fixes the same quote. After you've sent it, it makes a new version and keeps the first one, so you always have what the customer saw.

**Where is my price list kept?**
> In a spreadsheet in your own account. You can change it there, or just tell the assistant.

**Build note:** "your own account", not "your own Google account". The platform follows what the
business already uses (settled 30 Nov 2026), and naming Google tells a Microsoft business the page
isn't for them.

**I already use invoicing software. Do I have to give it up?**
> No. That's your decision, and we build around it. Some businesses keep the software they have and want the routine work around it done for them. Some would rather stop paying for it and have the system produce their quotes and invoices. Either way works.

**Is it the same system you built for the blinds company?**
> No. That system was built around one business's prices, rules and tools. Yours is built around yours: the software you want to keep, the steps you want automated, and the ones you want to keep doing yourself.

**Build note — no product names in either answer.** Describe categories ("invoicing software"),
never brands. Naming a product the reader pays for is what took the Dext/Karbon question off
`/accounting`.

**What happens to my inbox?**
> It looks the same as before. The assistant adds a label to the emails it has dealt with, and never deletes, archives or marks anything as read.

**Build note — order.** Customer-facing control first (it is quoting's specific fear), then
practical, then data. The homepage FAQ leads with data because it serves every reader; this page
serves a reader already asking about quotes.

---

## Section 8 — Close

**H2**
> Tell us how you quote today.

**Body**
> Twenty minutes. You tell us how inquiries reach you and how a quote gets made. We show you how the system handles the same work in a business that already uses it, and tell you plainly whether it's worth building for you.

**CTA**
> Book 20 minutes

**Tagline**
> Think AI, Think Ark.

**Build note — the close describes the call as it actually runs** (Fredrick, 30 Nov 2026): the
20 minutes is discovery, plus a practical look at the existing build. It is **not** a live
walkthrough of the reader's own inquiry. Do not reword this into "bring an inquiry and we'll run
it", which promises work the call does not do.

---

## CTAs

Four, plus nav. Every one books the same 20-minute call through `BOOKING_URL`.

| Position | Label |
|---|---|
| §1 Hero | `quotes-hero` |
| §3 How it works | `quotes-how` |
| §5 One we've built | `quotes-proof` |
| §8 Close | `quotes-closing` |

Sections 2, 4, 6 and 7 carry none. 2 and 4 do recognition and trust work, 6 argues against the
sale, and 7 removes objections.

**Build note:** four new values in `CtaLocation`, prefixed for the same reason `/accounting`'s
are: "hero" meaning two different heroes would merge two numbers into one.

---

## Links

- **In:** homepage §3 card, homepage §6 strip. Nav, under "What we build" once the nav is rebuilt.
- **Out:** `/our-one-build` from §5 when it exists. `/data-handling` from the inbox FAQ answer when
  the legal branch is merged. **Neither link ships before its page does.**
- **Not linked:** `/workshop`, by the Aug 26 instruction (not from the homepage or service pages).

---

## Claims

**Allowed:** the five steps and five rules, each a real behaviour of the EC Blinds system; the
four approved figures in §5, as written, and nowhere else on the page; sample figures inside the
badged panel only.

**Never claimed:** hours saved, response-time effects ("customers buy from whoever replies
first"), win rates, accuracy, any figure not in the approved five, client name, owner quotes,
delivery timelines, prices, partnership with any software vendor, compatibility with any named
invoicing or accounting product.

---

## [CONFIRM] — Fredrick's to answer before this is approved

**None open on this page.**

### Settled by Fredrick, 30 Nov 2026

- **Existing software is the client's call.** We automate around it, replace it with the system,
  or help move off it, whichever they choose. The blinds build is one example, not the product.
  Two FAQ answers carry this.

- **The 20-minute call is discovery plus a look at the existing build**, not a walkthrough of the
  reader's own inquiry. The hero's line under the CTA and the close both say so.

- **The client is anonymous: "a blinds company in Metro Vancouver".** Location allowed in
  sentences about the client only. Testimonials may name them later, as a separate decision.
- **No technical explanation.** "Every number is calculated by code" and "it never learns on its
  own" came off the page. Section 4's rule is now "Your numbers come from your price list".
- **No pricing anywhere on the website.**

- **Figure 4 stays on this page**, scoped as the whole operation: "across quotes, payments and
  receipts… about half an hour a day, spread through the day". Quoting itself happens on the spot.
- **The platform follows the client.** Records and the system live in the client's own accounts
  and cloud, whatever they already use. The price-list answer says "your own account", not Google.
- **Data rules are standard for every build.**
- **Never claim "no new app".** This page doesn't; it says "one chat on your phone".
