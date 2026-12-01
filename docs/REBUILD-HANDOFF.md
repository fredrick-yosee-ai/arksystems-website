# Website rebuild — session handoff

**Written 30 November 2026.** Read this first, then `CLAUDE.md`. This file covers the
rebuild decided in November 2026 and what is still to do. `CLAUDE.md` covers the site as
it stands today and loads automatically.

---

## 1. What changed, and why there is a rebuild at all

The site currently live was built in August 2026 against an "AI consulting firm that
assesses where AI pays, quantifies it, and builds it" positioning. That is now one
generation behind.

Fredrick's instruction, November 2026: **the firm is agentic AI for small businesses —
fractional operations.** No auditing stage, no assessment-first framing. People do not
resonate with "AI agent"; the approach now goes straight into the business. A couple of
conversations, then work.

Three things are therefore true at once and this is the core problem the rebuild solves:

1. There are **three generations of positioning stacked up** and the website is on the oldest.
2. **A real client now exists** — a Metro Vancouver blinds installer. The site's hardest
   standing rule ("No invented proof… There are none yet") is partly obsolete. There is one
   delivered engagement and five approved figures from it.
3. The site has **no page for any job the firm actually does.**

### Decisions already made — do not reopen these

- **Keep `/accounting`.** Marketing spend has gone into it. It stays.
- **Accounting is no longer the lead positioning**, but it remains a served vertical.
- **New design system.** Only the brand colours carry over. Everything else is new:
  typography, layout, motion. Dark, amber accent, Archivo display.
- **Interactive and animated**, with load transitions. Not a static page.
- **Flat illustration only.** No miniature-world imagery on the website (that stays in video).
- **The blinds client has agreed to the story being public** — outcome only. No trade
  secrets, no technical detail.
- **No pricing anywhere in this work.** Fredrick's instruction: pricing is not going to work
  as a lever here. (`/accounting` and `/workshop` keep the figures they already publish.)
- **Lead with what we offer, not the case study.** The case study moves to its own page.

---

## 2. Where the research lives

A six-researcher deep-research round was completed. Both folders are **untracked in git** —
they are reference material, not site source.

| Path | What it is |
|---|---|
| `reports/ArkSystems content and SEO strategy.md` | The report. 9,680 words, 53 citations. Title: *"Name the job, not the technology"* |
| `research_notes/ArkSystems content and SEO strategy/` | The six underlying note files (~50k words): keyword_demand, buyer_messaging, site_architecture, competitors, local_seo, ai_search |

**Read the report before writing any copy.** Everything in sections 3–5 below is a summary
of it.

### The design concept

Approved design direction, published as an artifact:
`https://claude.ai/artifact/Rkn3LtNCCJmxWSbW5idFmG`

Dark olive-black background `#0A0D08`, amber accent `#F5A524`, Archivo variable display
face (uses the `wdth` axis), Inter for text. Mobile layout is designed, not inherited —
CSS grid-areas reorder the hero on phone. Local source file was in the previous session's
scratchpad and may be gone; the artifact URL is the record.

---

## 3. The decisive research findings

**Vocabulary.** Retire "AI agent" as a page target. Build on operational nouns — quotes,
bills, receipts, month-end. Low volume, high commercial intent, almost no competition.
Reference figures: `accounting automation` CA 110/mo, competition 0.17, $50 CPC;
`ap automation` $122 CPC; `automate quotes` competition **0.02** (least contested term
found anywhere); `month end close software` $160.92 CPC (highest found).

**The Canada-only advantage.** `gst filing` — CA **2,400/mo at competition 0.01**. Nobody
is bidding on it. `hst return` CA 720 at 0.01. This is why `/month-end` must live on the
main site: `/accounting`'s standing rule bans compliance content, and GST is exactly that.

**Why the label fails.** Asked whether they use AI, 39% of Canadian owners said yes. Asked
the same question with concrete examples instead, 66% said yes. Same people. They do not
recognise themselves under the label; they do recognise themselves under the description.

**The structural finding.** "A dedicated page for each service" is the **#1 local organic
ranking factor and #2 AI-visibility factor** (Whitespark 2026). ArkSystems has none.

**Market state.** Canada: 21% of small businesses have adopted AI at all, 1% across most
operations, 28% not considering it (CFIB, n≈1,550). 37% of 0–4-employee firms are not
considering it. The audience is almost entirely pre-integration — write for a beginner.

**The top objection has changed.** Data security and privacy is now the **#1 barrier at
33%, up from 23% in a year**, ahead of accuracy (31%) and cost (24%) (Bluevine, n=942,
revenue $50k–$5M). This reader never asks — they read and leave.

**The best-evidenced persuasion lever: human-in-the-loop, described as a mechanism.**
Moving from full delegation to human-in-the-loop raised preference for the algorithmic
recommendation by 7pp (p=0.01) and confidence from 41 to 48 out of 100 (p=0.008)
(PLOS ONE, n=292). 78% of US owners do not fully trust AI without oversight. The approved
FAQ line — *"You determine what runs automatically and what stops for review, and every
step is recorded either way"* — should be promoted out of the FAQ onto **every service
page**.

**Two honesty boundaries that come with it.** In the same experiment, **accuracy fell**
under human-in-the-loop (17.4 vs 18.0 mean absolute error, p=0.04). **Never claim review
makes the system more accurate** — it makes the owner willing to use it and keeps the
decision theirs. Separately, explainability did not improve initial trust but did dampen
the impact of trust violations, so frame the audit trail as what happens when something
goes wrong, not as a feature bullet.

**Customer-facing work is the hesitation point.** Owners trust AI most with growth tasks
and least where errors reach customers directly. Reading inquiry emails and building quotes
*are* customer-facing. Pre-empt this on every page; the hybrid model is the answer.

---

## 4. The buyer journey — seven stages

Roughly **60% of a 10.3-month cycle happens before the buyer contacts anyone**, and the
group buys from the vendor it already favoured about 82% of the time (6sense, n=4,611).
67% prefer a rep-free experience — but specifically want seller input on whether something
fits their business, which is the entire case for keeping the 20-minute call as the one
conversion action.

| Stage | Their question | What serves it |
|---|---|---|
| 1. Trigger | (none — something broke, or they met Fredrick) | Not the website. Referral, video, in person. **No data exists on search triggers for this purchase** |
| 2. Problem-aware | "I do admin every evening. Normal, or fixable?" | Homepage §2. **83% have never calculated what admin costs them**; 38% have no rough figure |
| 3. Solution-aware | "Does this apply to a business my size?" | Homepage, `/fit` |
| 4. Job-specific | "Can something actually do my quotes?" | **The three service pages. This is the gap — nothing exists here today** |
| 5. Comparing vendors | "Who does this, and have they done it?" | `/our-one-build`, `/accounting`, `/workshop`. **44% want an example from their own industry** |
| 6. Diligence | "What happens to my data? Who am I dealing with?" | `/privacy`, `/data-handling`, `/about`. **All three legal pages 404 in production right now** |
| 7. Decide | "Is this worth 20 minutes?" | Homepage close, `/contact` |

Stage 4 is where buying happens and we have nothing. Stage 6 is where the held legal branch
costs real money, because that reader never says anything.

---

## 5. The build plan

### Pages to build, in priority order

| # | Page | Notes |
|---|---|---|
| 1 | **Homepage, rewritten** | Lead with the named job set. Case study comes off it |
| 2 | **`/quotes`** | Build first. The one delivered engagement *is* a quoting engagement, so this page carries the strongest honest proof. Can absorb inquiry-handling and follow-up initially |
| 3 | **`/bills-and-receipts`** | Richest commercial cluster. The existing `ExpenseCapturePanel` moves or mirrors here, **with its "Working system · Sample data" badge intact on the panel, never as a caption** |
| 4 | **`/month-end`** | **Must be on the main site, not `/accounting`.** GST/HST adjacency is the whole reason it is worth building and is exactly what `/accounting` cannot host. The firm files nothing and must say so |
| 5 | **`/our-one-build`** | The blinds story at depth. Challenge / solution / results, with results written as the criteria a prospect would use to judge *any* vendor. All five approved figures here, in one place |
| 6 | **`/fit`** | Move the diagnostic on-site to `arksystems.ca/fit` so links accrue to one domain. Describe what it produces *before* the reader starts. Needs its own privacy disclosure — closes a placeholder open since July |
| 7 | **Nav, rebuilt** | Three of six primary items ("The problem", "Where AI pays", "How we find it") are homepage anchors named after stages of an argument. They are not pages and carry no information scent. They come out. Demote industries to "For accounting firms". **Never build an industries × services matrix** |
| 8 | **Merge `feat/legal-pages`** | Closes the last three footer 404s. See the hold condition below |

**Keep as-is:** `/accounting`, `/workshop`, `/about`, `/contact`.

### Tier 2, after the first set is live and maintained

- **`/when-not-to`** — "When a system like this is not worth building." Negative-intent
  queries nobody answers. Budget it as credibility, not pipeline.
- **`/works-with`** — "What it runs inside: your chat, your email, your spreadsheets."
  Describe categories, not brands — naming a product the reader already pays for is why
  the Dext/Karbon FAQ came off `/accounting`.
- **One explainer** — "What 'agentic AI' actually means for a ten-person business."
  `what is agentic ai` runs CA 1,300 / US 14,800. It attracts researchers, not buyers.
  Soft CTA. Must be on the main site because `/accounting` bans the word.
- **`/what-it-costs-to-run`** — **flagged, not recommended.** Not one of ten competitor
  homepages states ongoing model/API/platform spend; it is the category's one systematic
  omission. But it is pricing-adjacent and pricing is out of scope. **Fredrick's call.**

### The five approved figures from the blinds engagement

Use these and only these. They are enough to carry one page properly and **should not be
spread thin across six.**

1. A quote that took 20–30 minutes by hand now takes minutes
2. 5–10 inquiries a day
3. Five disconnected apps and a tablet replaced by one chat on a phone
4. Admin down from evenings to about half an hour a day
5. (The engagement itself — one Metro Vancouver blinds installer)

### The design system

Separate track from content; can run in parallel. Apply the approved concept (artifact URL
in section 2) to the pages as they are written. Keep only the brand colours from the current
system.

---

## 6. SEO work — the priority list

Technical SEO is already near the documented optimum (static Astro, canonicals, one `h1`
per page, self-hosted fonts, 37KB over the wire, real 404, git-derived `lastmod`). Google's
own documentation says AI features need only an indexed page eligible for a snippet, with
no additional technical requirements and no special schema. **There is very little
technical work left. The work is elsewhere.**

### Do, in this order

1. **Google Business Profile, as a service-area business.** Highest-leverage single action
   available and it needs **no website change**. Google *instructs* firms that do not serve
   customers at their address to remove the address from the profile — so the no-address
   decision is the compliant configuration, not a deviation. Verification runs against an
   operating address (video verification); that address is private data held by Google, not
   website content. Service areas by city or postal code, up to 20, no radius, within about
   two hours' drive. **Primary category is the #1 local pack factor (227), ahead of
   proximity (225).** No AI or automation category exists — use the most specific accurate
   completion of "This person is a ___", put the specialism in Services, description and
   posts. Read the live BC picker rather than any published list. **No keywords in the
   business title** — it is a naming-guideline violation.
2. **The three service pages.**
3. **The case-study page, and link the fit tool into the site.** It is linked from nowhere today.
4. **Earn third-party mentions. This is PR, not content marketing.** Expert-curated "best
   of" lists rank #1 for AI visibility (179); prominence on industry-relevant domains #3
   (167); unstructured citations #4 (160). An Ahrefs study of ~75,000 brands found branded
   web mentions correlating 0.664 with AI Overview visibility against 0.218 for backlinks
   (correlational, vendor-published, brand strength is a plausible common cause — direction
   firm, magnitude loose). Concretely: BC industry associations, accounting-profession
   communities, BC tech bodies, local business press, "best AI consultants in Vancouver"
   roundups. **A LinkedIn company page does two jobs at once** — presence, and it closes the
   missing `sameAs` in the schema.
5. **Ask the blinds client for one Google review.** Once, plainly, no incentive, no
   screening. A Google review is third-party content on Google's property, not site copy —
   it carries none of the invented-proof exposure a site testimonial would. **Easy to
   over-apply the no-proof rule here and end up with no reviews by accident.** Review
   signals are ~20% of local pack weighting, second only to profile signals at 32%.
6. **Maintain the small page set rather than publish more.** Of pages cited three or more
   times in non-branded LLM answers, 75% were updated within the last year and 88% within
   two — but only 42% were *published* within the last year. Publish-and-maintain wins.
7. **Reply fast.** Probably higher-leverage than any copy change, and free. Average B2B
   response is 47 hours; under 8% of companies reply within five minutes. Ignore the "21×
   at five minutes" multiplier in circulation — it traces to a single 2007 vendor dataset
   and is widely misattributed to MIT.

### Skip these, with reasons

- **`llms.txt`** — no search engine or major AI product consumes it.
- **`LocalBusiness` / `ProfessionalService` schema** — needs a real postal address and real
  hours. Google says no special schema is needed for AI features.
- **FAQ rich-result markup** — Google restricted FAQ rich results to authoritative
  government and health sites.
- **City pages** — treated as doorway pages.
- **Pillar pages / word-count targets** — length is not a ranking factor.
- **Rewriting prose into short "AI-friendly" chunks** — one study found these rewrites can
  actively *hurt* retrieval. The site's existing plain-language rule (read it once at speed,
  see whether anything has to be re-read) is already a chunk-independence test, which is
  what AI retrieval rewards.

---

## 7. Competitors

Two Metro Vancouver firms already occupy parts of this position. **Klyr AI (klyr.ai) was
not readable** by the research agents — it is client-side rendered. Open it in a browser
and read it before writing competing copy. It is the closest-named local competitor.

Broader sweep finding: every rival without clients substitutes something for proof —
unlabelled hour counts, initialled testimonials, audience size. **ArkSystems is the only
firm in the sweep able to say plainly that there are no results yet and show a working
system on labelled sample data instead.** The no-invented-proof rule is a competitive
position, not a constraint.

Two positions found weakly gestured at and **never argued** by anyone: "no new app to
learn", and stating what a system costs to run monthly.

---

## 8. Open items

### Needed from Fredrick — this is the one real blocker

**His own sales-call notes.** Reddit was blocked to the researchers, so owner vocabulary is
the thinnest section of the report, and **nothing exists anywhere** on what triggers this
search or how long owners consider. The report states plainly that his notes
*"should be treated as outranking every survey quoted above"* and that they
*"would directly determine the hero copy, the order of the FAQ, and which of the three
service pages gets built first."*

Specifically: what words they use for the problem, what they ask first, what made them
hesitate.

### Decisions outstanding

- Whether `/what-it-costs-to-run` gets built (section 5, tier 2).
- Whether a free fit diagnostic cannibalises the paid workshop. **The research cannot answer
  this and found nothing testing it.** It is a live commercial risk. `/workshop` section 2's
  argument — that the workshop ranks candidates against each other rather than producing a
  general read — is the available defence.
- Whether `research_notes/` and `reports/` stay in the repo (currently untracked).
- LinkedIn URL for the schema `sameAs`. Still not in the repo; **do not guess one** — a
  made-up profile URL is a claim about identity.

### Still blocked by the privacy review

`feat/legal-pages` holds `/privacy`, `/data-handling` and `/terms`, built and complete.
**A Canadian privacy practitioner has to see them before they go live** — that rule is
unchanged. Every fact inside the copy is now confirmed; the review is the only thing
outstanding. Merging is the single change that closes the last three footer 404s, and the
cost of the hold lands on stage 6, the one stage where security is the top-ranked objection.

### Parked — the fit tool (`fit-arksystems`, separate repo)

Deferred by Fredrick, listed so none of it is lost: privacy-practitioner review of the
published notice; set `ALLOW_INDEXING=true` at launch; GA4 14-month retention setting; mark
`callback_requested` and `booking_clicked` as key events; delete the "Production check" test
lead; check Google Cloud billing for real cost per result.

---

## 9. Standing rules a new session must know

`CLAUDE.md` loads automatically and is long. These are the ones this work will collide with:

- **Always branch, never main.** `main` deploys to Netlify, so a direct commit ships.
- **No invented proof** — now partly obsolete. One real client exists and five figures are
  approved. **Everything beyond those five is still invented.** No testimonials, no
  "trusted by", no metric implying an engagement that has not happened.
- **Make no claim that requires a disclaimer.** If a line needs a caveat to be true, delete
  the line rather than adding the caveat.
- **Blame the work, never the owner.** Admin load is what success creates, not evidence of
  bad management.
- **Plain language.** The risk is idiom and construction, not vocabulary. Test: read it once,
  at speed, and see whether anything has to be re-read.
- **Banned permanently:** "AI transformation", "revolutionary AI", "replace your staff",
  "fully autonomous agents", "one-click automation", "guaranteed ROI", "case study",
  "our clients", "Recent work has included…" followed by a list.
- **No location lines in any sentence on any page.** Titles and meta descriptions keep
  "Vancouver". `/contact`'s location paragraph is a scoped exception — do not restore the
  others on the strength of it.
- **The receipt/expense system is hybrid** — posts automatically when the category is clear,
  asks when it is not. It does *not* route everything past a person. Any copy saying
  otherwise is inaccurate on any page.
- **`BOOKING_URL` in `src/consts.ts` is the one constant.** Every CTA points there. Every
  CTA needs a `CtaLocation` label, which is how it gets counted.
- **The "Working system · Sample data" badge** sits on the panel itself at every breakpoint,
  never as a caption. It is what licenses sample figures inside a panel. A panel without it
  carries **no figures at all**.
- **Analytics is locked on** and loads before any interaction. Tags and consent banner ship
  in the same deploy, or neither ships.
- **Verify visual work against `astro preview` on the built output**, not the dev server —
  Vite has served stale component CSS after an edit.
