# Homepage — copy (DRAFT, for review)

> **Revised 1 Dec 2026 — read this first.** After testing the first build, Fredrick found the
> page read as three products, and "handled in one chat on your phone" read as "we build a
> chat app". The built page on `feat/redesign-home` now differs from this file as follows, and
> **the build is the current record** until this file is rewritten to match:
>
> - **H1:** "Your business runs on routine work. We build the systems that handle it." The
>   subhead is one paragraph of examples (inquiries, pricing jobs, chasing payments, filing
>   receipts, following up, the spreadsheet), not a three-job list. "One chat" is gone from
>   the hero and every heading; the chat appears only in "How it works", as how the system
>   checks with you.
> - **New section, "Where the time goes":** eight problems we start from. They are where we
>   start, never claimed as built.
> - **"What we build" became "Already built":** the three jobs, framed as proof, with the
>   blinds-company card folded in.
> - **Generic, not one trade:** "sizes, quantities" is gone; the hero demo runs four stories
>   from different kinds of business, including a follow-up.
> - **The close** gained a fourth option, "Something else".
> - **CTA label** `jobs` became `problems`.

**Page:** `/`
**Status:** draft, 30 Nov 2026. Not approved. When approved, it replaces `docs/homepage-copy.md`
(Aug 25 2026), which describes the assessment-first page that is live today.
**Audience:** warm traffic: referrals, people who have met Fredrick, people sent by an existing
client. Cold outbound still goes to `/accounting`.
**Positioning:** ArkSystems builds an assistant that takes over the office work of a small
business (quotes, bookkeeping, payment tracking) and then stays on to run it with the owner.
**Described in plain words only: office work handled, routine work automated.** The phrase
"fractional operations" never appears on the page (Fredrick, 30 Nov 2026: a small business owner
would not understand it).
**Sources:** `docs/REBUILD-HANDOFF.md`, `reports/ArkSystems content and SEO strategy.md`, and the
EC Blinds project folder in Drive (five call transcripts, the decisions log, and the owner's guide
"Your Jobs, Start to Finish"). Every mechanism described on this page is one that system actually
has. Where it is not yet confirmed as how *every* build works, it is marked `[CONFIRM]`.

**How to read this file** (same convention as the other copy files)

- **Blockquoted text is page copy.** Use it verbatim.
- **Bold labels** name the element and are not page content.
- **Build note:** lines are instructions and never appear on the page.
- `[CONFIRM n]` points to the numbered list at the end. It never appears on the page.

---

## SEO

**Title tag** (55 chars)
> Quotes, Bookkeeping and Payments | ArkSystems Vancouver

**Meta description** (152 chars)
> We build an assistant that handles your quotes, bookkeeping and payments in one chat on your phone. You set every price and send every quote. Book 20 minutes.

**Target queries:** `ArkSystems`, `ArkSystems Vancouver` (brand defence) · `ai consultant` /
`ai consulting` (the only "who does this" term with Canadian volume) · `workflow automation`,
`process automation`. The job-specific terms belong to the service pages, not here.

**Schema:** `Organization` only, as now. **No `LocalBusiness`** (it needs a street address),
**no `FAQPage` markup** (Google stopped showing FAQ rich results on 7 May 2026). Keep the
FAQ section itself, because it does objection work for people.

**Build note:** one `h1`. Section headings `h2`, blocks `h3`. **The words "agent" and "agentic"
appear nowhere on this page**, including headings, alt text and meta. The research found ~1% of
that search volume has buying intent, and owners do not see themselves in the label. The built
thing is called **"the assistant"**, which is the word the EC Blinds owner's own guide uses.

---

## Section 1 — Hero

**Eyebrow**
> Office work, handled

**H1**
> Your quotes, bookkeeping and payments, handled in one chat on your phone.

**Subhead — paragraph 1**
> We build an assistant that takes the routine office work off your evenings. It reads your inquiries, works out your quotes, keeps your books up to date and tracks who has paid you.

**Subhead — paragraph 2**
> You set every price and send every quote yourself. Once it's running, we stay on to look after it and add the next job.

**CTA**
> Book 20 minutes

**Line under CTA**
> Twenty minutes. Bring the job you'd most like to stop doing yourself.

**Build note — alternates for the H1, if the recommended one does not land on the built page.**
Ranked. All three name the jobs, which is the point: when Canadian owners were asked about AI
with concrete examples instead of the label, the share who recognised themselves went from 39%
to 66%.

1. *(recommended, above)* "Your quotes, bookkeeping and payments, handled in one chat on your phone."
2. "The office work that comes with every job. We build the system that does it."
3. "Quotes, bookkeeping and payments, handled. Every price is still yours."

**Build note:** the subhead is two paragraphs for the same reason as the current hero: the CTA
has to sit above the fold at 390×844. Re-measure it once the new design system sets the type.

**Build note — "evenings".** The Aug 25 rebuild retired "we give you your hours back", and the
share card dropped "That is your evenings back." This line brings the word back on purpose: it is
the owner's own vocabulary in every trade forum the research sampled, and figure 4 from the one
delivered build is literally "evenings to about half an hour a day". It describes when the work
happens, not a promise about hours. If Fredrick wants the old rule kept, the fallback is "takes
the office work off your desk".

**Build note — the hero carries no figures.** The illustration is flat (per the new design
system) and shows no numbers. A number in an unlabelled graphic is a claim.

---

## Section 2 — The problem

**No call to action here.** Same reasoning as the current section 2: it does recognition work.

**H2**
> Every job you win brings paperwork with it.

**Body**
> A customer asks for a price, and somebody has to work it out. A supplier sends a bill, and somebody has to file it. At the end of the month, somebody has to put it all together for your accountant. In a business your size, that person is usually you, and the work usually happens in the evening.

**Closing line, stronger weight**
> That isn't a sign of a badly run business. It's what a busy one looks like.

**Three blocks**

> **The arithmetic is the slow part.** Sizes, quantities, your price list, tax. Getting the numbers right takes longer than deciding the price.

> **It arrives from everywhere.** Emails, texts, screenshots, a receipt in the truck, a spreadsheet you update by hand. None of it is in one place.

> **Nobody else can do it.** It needs your prices and your judgement, so it waits until you have time.

**Build note:** "blame the work, never the owner" is this section's whole job. The closing line
says it outright. Do not soften it into "you're not alone".

---

## Section 3 — What we build

**H2**
> Three jobs we build for, and you keep the decisions in all three.

**Three cards** (each links to its service page)

> **Quotes and inquiries**
> An inquiry comes in by email or text. The assistant works out your cost from your price list, asks what you want to charge, and has the quote ready for you to send.
> *Link:* See how quoting works →

> **Bookkeeping**
> Receipts and supplier bills are read and filed as they arrive, so your books stay up to date. When the category is clear, it files it. When it isn't, it asks you. Your accountant still does the filing. They just get a complete month.
> *Link:* See how bookkeeping works →

> **Payment tracking**
> Every payment matched to the right job, so you always know who has paid and who still owes you. When a job is finished and money is still due, it reminds you.
> *Link:* See how payment tracking works →

**Closing line**
> We start with the one that takes the most of your time, and add the others once it's working.

**CTA**
> Book 20 minutes — tell us which one it is

**Build note — links.** Only `/quotes` exists in this round. **The other two cards ship with no
link until their pages exist.** A link to a 404 breaks the standing "every link resolves" gate.
Do not point them at the homepage or at `/contact` as a placeholder.

**Build note — the receipts card states the hybrid rule.** "When the category is clear, it files
it. When it isn't, it asks you." That is the Aug 24 decision and it is how the EC Blinds system
works ("when it isn't sure of a category it asks with two guesses"). Any edit that says every
receipt goes past a person is inaccurate.

**Build note — the bookkeeping card carries "your accountant still does the filing".** The
system keeps the records; it files nothing with the CRA and does no accounting. `/bookkeeping`
has to say so plainly, and the card says it first. Do not cut it to save a line.

**Build note — business language, not finance language** (Fredrick, 30 Nov 2026). The jobs are
named the way an owner names them: quotes, bookkeeping, payment tracking. "Bills and receipts",
"month-end" and "accounts payable / receivable" are an accountant's words. Month-end is not a
job of its own: the accountant's monthly pack sits inside bookkeeping, and the morning summary
of who owes what sits inside payment tracking.

---

## Section 4 — How it works

**H2**
> It works in one chat on your phone, and you stay in charge of it.

**Body**
> There's no dashboard to log into. The assistant messages you when it needs a decision, and you answer the way you'd answer a person.

**Example line, set as a chat bubble, not as body copy**
> Make it 1950, install included.

**Four blocks**

> **You set every price.** It works out your cost and asks you. It never adds a markup of its own.

> **Nothing goes to a customer unless you send it.** Email replies wait as drafts in your inbox. Quotes for texted inquiries come to you ready to forward.

> **It asks instead of guessing.** A size that doesn't make sense, an item that isn't on your price list, a receipt it can't place: it stops and checks with you.

> **Every step is recorded.** When something looks wrong, you can see what it did, and put it right in one message.

**Closing line, stronger weight** (promoted from the old FAQ, word for word)
> You determine what runs automatically and what stops for review, and every step is recorded either way.

**Build note — this is the best-evidenced persuasion lever in the research**, and it works as a
*described step*, not a tone: moving from full delegation to human-in-the-loop raised preference
for the system's recommendation by 7 points and confidence from 41 to 48 out of 100 (PLOS ONE,
n=292). Two honesty limits come with it and both apply to every edit of this section:

- **Never say that review makes the system more accurate.** In the same experiment accuracy
  fell slightly. Review makes the owner willing to use it and keeps the decision theirs.
- **The record is framed as what happens when something goes wrong**, which is the fourth
  block's second sentence. Not "full audit trail" as a feature bullet.

**Build note:** "Make it 1950, install included" is the example from the owner's guide. It is an
illustration of how you talk to it, set inside a chat bubble so it reads as an example. It is not
a figure from the engagement and must not appear next to the approved figures.

---

## Section 5 — How we work with you

**H2**
> A couple of conversations, then we build.

**Four steps**

> **We talk for 20 minutes.** You tell us which job takes the most of your time. We tell you plainly whether it's worth building.

> **We learn how you do it now.** Your price list, your spreadsheets, the way you write a quote. The system is built around how you already work, not the other way round.

> **You use it on real work.** We build the one job first, and you run real inquiries through it with us.

> **We stay on.** When something doesn't fit the way you work, send us a message and we change it. When the first job is running well, we add the next one.

**Closing line**
> We would rather tell you something isn't worth building than build it.

**Build note — this section replaces "How we find it".** There is no assessment stage any more
(Nov 2026 instruction), so there is no "we map, we quantify, we recommend". Do not let the old
section's language back in.

**Build note — no timeline anywhere in this section.** The EC Blinds build went from first
interview to a working system within days. That is true and it is still a delivery timeline,
which the claims standard treats like a result. "A couple of conversations" describes the number
of meetings, not a duration.

**Build note — "We stay on" is the ongoing-support claim, stated as what happens.** It is
evidenced by the build itself: the owner was told to send any new case straight away, and the
system was revised several times as real work exposed rules nobody had mentioned. **No fee,
retainer or plan is named.** The commercial terms of ongoing support are not homepage copy.

---

## Section 6 — One we've built

**A strip, not a section.** Short padding, like the founder strip. No figures.

**Eyebrow**
> One we've built

**Line**
> A blinds company in Metro Vancouver runs its quotes, payments and receipts this way today.

**Link**
> See how its quoting works →

**Build note — destination.** Points at `/quotes` until `/our-one-build` exists, then moves
there. The handoff says the case study comes off the homepage; this keeps a route to it from the
place where the reader has just been told how the system behaves, which the research found the
current section 5 lacks.

**Build note — why no figures here.** The five approved figures carry one page properly and
should not be spread thin. They live on `/quotes` now and on `/our-one-build` later. A single
figure on the homepage, without the context around it, reads as a headline claim.

**Build note — "in Metro Vancouver" is a scoped exception to the no-location rule.** Fredrick's
instruction of 30 Nov 2026: the proof may say where the client is. It applies **only to sentences
describing the client**, here and on `/quotes` and `/our-one-build`. It does not license location
lines about ArkSystems itself, and the five places removed on Aug 25 stay removed. The client is
**never named** on the site for now. Testimonials may name them later, as a separate decision.

---

## Founder strip

**Unchanged.** Heading, paragraph and chips stay word for word, and stay in sync with `/about`
section 3. Nothing in it describes the assessment-first positioning, so the rebuild does not
touch it.

---

## Section 7 — Before you book

**Build note:** order follows the research. Data security is now the #1 barrier for small
business owners (33%, up from 23% in a year), and this reader does not ask, they read and leave.
So it goes first. Mistakes reaching customers is second, because quoting is customer-facing work
and that is where owners trust AI least.

**What happens to my data?**
> Your records, files and price list are kept in your own accounts, not on our systems. The assistant reads your inbox, adds a label to what it has dealt with, and never deletes, archives or marks anything as read. We take access to what the work needs and nothing beyond it.

**Build note — settled 30 Nov 2026:** these data rules are standard for every build, not
specific to the first one. "Your own accounts" rather than "your own Google Drive and Sheets",
because the platform follows what the client already uses. **The full version belongs on
`/data-handling`:** inquiry text is read by an AI model provider, and that page has to name it.
It is still held for privacy review.

**What if it gets something wrong?**
> Sometimes it will, the way anyone new to your business would. That's why it asks when it isn't sure, why nothing reaches a customer without you, and why every step is recorded. When you spot a mistake, say so in plain words, "no, make it 1900", and it puts it right and tells you what changed.

**Will I have to learn a new system?**
> Very little. We build around what you already use: your inbox, your spreadsheets, your price list. You talk to the assistant in one chat on your phone, and it works like the messaging apps you already know. Your customers see nothing new.

**Build note — never "no new app to learn".** The chat may be an app the owner hasn't used
before. The honest claim, and the one Fredrick wants made (30 Nov 2026), is that it is easy and
built around what the business already has. Do not tighten this into "no new app".

**What if I already use software for this?**
> Then we can build around it. Keep the software you have and let the routine work around it run by itself, replace it with the system, or move off it. That's your decision, not ours. Every system we build is shaped around the business it's for.

**Will this replace anyone on my team?**
> That isn't what we build it for. It takes the arithmetic and the filing, and leaves the decisions with the people who make them now.

**Build note — optional second sentence for that answer**, if Fredrick wants a third-party fact
rather than our own assurance: *"In a 2026 survey of Canadian small businesses, 72% of those
using AI reported no change to staffing, responsibilities or hours."* Source: CFIB, n≈1,550,
Aug 2026. **Check it against the CFIB original before it ships**, and link the source.

**Who owns it?**
> You do. The system runs in your own accounts, and your records, files and price list are yours from the first day. If we stop working together, all of it stays with you.

**Build note — settled 30 Nov 2026:** the client owns everything, and the system runs in the
client's own cloud account. The first build is temporarily hosted on an ArkSystems cloud project
as a personal arrangement with that owner, until they are ready to take it over. That is an
exception, not the model, and the page describes the model. **No mention of a subscription or
fee either way:** ongoing support exists and is optional, and its terms are not homepage copy.

**Is my business too small for this?**
> If you're doing the office work yourself, in the evening, you're the size we build for. If you send two quotes a month, it probably isn't worth building, and we'll tell you that.

**Build note — "What does this cost?" is gone, and no price appears anywhere.** Fredrick's
instruction of 30 Nov 2026: pricing is variable and does not belong on the website. It depends
mostly on how many systems a build has to connect to: the first build connects to email, files and
one chat; another business may also need accounting software, a CRM, a mailing tool. A published
figure would be wrong for most readers. **The research's counter-point is recorded, not followed:**
NN/g ranks price as the buyer's #1 information need. The call is where that question gets answered.

---

## Section 8 — Close

**H2**
> Pick the job you'd most like to stop doing.

**Body**
> Twenty minutes. Tell us how it works today, and we'll tell you whether a system would do it well and what building it would involve.

**CTA**
> Book 20 minutes

**Tagline**
> Think AI, Think Ark.

**Build note:** no location line under the CTA. Standing rule.

---

## CTAs

Four, down from five: nav, hero (§1), what we build (§3), close (§8). The old section 5 CTA
went with the case study. **Add one to §5 only if the built page shows a long gap between §3 and
§8**, and label it `how`.

| Position | Label | Note |
|---|---|---|
| Nav | `nav` | Unchanged |
| §1 Hero | `hero` | Unchanged |
| §3 What we build | `jobs` | **New label.** `where` named "Where AI actually pays", which no longer exists |
| §8 Close | `closing` | Unchanged |

**Build note:** `where` and `proof` come out of `CtaLocation` when this ships, and `jobs` goes in.
The list in `consts.ts` is the record of what the site's buttons are called. GA4 history under
the old labels stays where it is; the dimension value simply stops appearing.

---

## Claims

**Allowed, and only these:**

- What the assistant does, described as mechanism. Every one is a real behaviour of the EC Blinds
  system, and the ones not yet confirmed as standard for every build are flagged.
- That one business runs this way today (§6), with no figures on this page.

**Never claimed on this page:** hours saved, any figure from the engagement, client names,
testimonials, "trusted by", delivery timelines, prices or fees, guarantees, accuracy claims of any
kind, partnership with any software vendor.

**Banned constructions** (standing, permanent): "AI transformation", "revolutionary AI",
"replace your staff", "fully autonomous agents", "one-click automation", "guaranteed ROI",
"case study", "our clients", "Recent work has included…" followed by a list.

---

## [CONFIRM] — Fredrick's to answer before this is approved

**None open on this page.** One sitewide question, raised by the pricing decision below: `/accounting`
("from CAD $4,000") and `/workshop` ("from CAD $1,000" and "from CAD $4,000") publish prices
today, and `/terms` section 3 exists to cover them. Does "no pricing anywhere on the website"
include removing those? Not changed in this round.

### Settled by Fredrick, 30 Nov 2026

- **The client is anonymous, and described as "a blinds company in Metro Vancouver".** A scoped
  exception to the no-location rule, for sentences about the client only.
- **No pricing anywhere on the website.** Price varies with how many systems a build connects to.
- **"Evenings" stays.** Evening language ("your evenings are free") is fine as a hook in short,
  tag-like places. Body copy keeps it to describing when the work happens today.

- **Data rules are standard for every build**: records in the client's own accounts, nothing kept
  on our systems, inbox labelled but never altered. The FAQ says "your own accounts", not
  "Google", because the platform follows what the client already uses.
- **The client owns everything, and the system runs in the client's own cloud.** The first build
  is temporarily hosted by ArkSystems as a personal arrangement with that owner. The page
  describes the standard model.
- **Never claim "no new app".** Claim that it is easy and built around what the business already
  has. The chat works like the messaging apps people already know.
- **No "fractional operations", anywhere.** Eyebrow stays "Office work, handled"; the subhead
  says "routine office work".
