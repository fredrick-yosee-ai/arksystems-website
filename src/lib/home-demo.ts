/*
 * Data for the homepage's interactive pieces, shared by the components that render it
 * server-side and by scripts/home.ts, which animates it. One source, so the no-JS render
 * and the animated one can never disagree.
 *
 * EVERY NAME AND AMOUNT IN SCENES IS SAMPLE DATA, licensed by the "Working system ·
 * Sample data" badge on the panel. None is taken from the first client's system: not its
 * customer names, amounts, job numbers or quote numbering.
 *
 * The four stories are deliberately from different kinds of business (Fredrick, 1 Dec
 * 2026): the page must not read as built for one trade. Every behaviour shown is one the
 * first system has, including asking about a quote with no reply.
 */

export type JobKey = "q" | "b" | "p";
export type CloseKey = JobKey | "x";

export interface Scene {
  key: JobKey | null;
  label: string;
  icon: "mail" | "doc" | "pay" | "chat";
  mini: "mail" | "rec" | "card" | "chat";
  head: string;
  who: string;
  what: string;
  bot: string;
  ask: string;
  reply: string;
  done: string;
}

export const SCENES: Scene[] = [
  {
    key: "q",
    label: "Quotes",
    icon: "mail",
    mini: "mail",
    head: "New inquiry · email",
    who: "Dana Lee",
    /* Was a bathroom retile until 4 Dec 2026; Fredrick asked for no trade jobs. */
    what: "Could I get a price for 40 printed welcome packs for our new staff?",
    /* 4 Dec 2026: the quote is priced from the business's own list and margins. The owner
     * is asked only about an exception, never "what do you want to charge?" (that was the
     * first client's habit, not the product). */
    bot: "40 packs, priced from your list with your usual margin: $2,100.00.",
    ask: "They need it by Friday. Add your rush fee?",
    reply: "yes, add it",
    done: "Quote Q-0418 is ready. The reply is waiting in your drafts, for you to send.",
  },
  {
    key: "b",
    label: "Bookkeeping",
    icon: "doc",
    mini: "rec",
    head: "New supplier bill · email",
    who: "Northside Wholesale",
    what: "Invoice 22871. Four lines, GST included.",
    bot: "Read and split into four lines. GST is $31.40.",
    ask: "Supplies or equipment?",
    reply: "supplies",
    done: "Filed under Supplies, with the original attached. November is complete for your accountant.",
  },
  {
    key: "p",
    label: "Payments",
    icon: "pay",
    mini: "card",
    head: "E-transfer received",
    who: "Ben Okafor",
    what: "Interac e-Transfer of $980.00",
    bot: "Matched to Ben’s job. That pays it in full.",
    ask: "Is the work finished?",
    reply: "yes, done today",
    done: "Job closed. Still owed to you: $3,420.00 across 4 jobs.",
  },
  {
    key: null,
    label: "Follow-ups",
    icon: "chat",
    mini: "chat",
    head: "No reply · 7 days",
    who: "Sam Ortiz",
    what: "Quote Q-0402 went out last Tuesday. No answer yet.",
    bot: "Sam hasn’t replied to his quote in a week.",
    ask: "Draft a follow-up for you to send?",
    reply: "yes, keep it short",
    done: "A short check-in is waiting in your drafts. Nothing goes until you send it.",
  },
];

/*
 * "How it connects" — one story per built job, played through the three zones:
 * ① comes in, ② asks you, ③ gets done. `from` and `to` are node keys in
 * HomeConnect.astro. The diagram carries no badge, so no story may carry a name, an
 * amount or any figure: the replies are words, never numbers.
 */
export interface FlowStory {
  label: string;
  from: string;
  to: readonly string[];
  ask: string;
  reply: string;
  n1: string;
  n2: string;
  n3: string;
}
export const STORIES: Record<JobKey, FlowStory> = {
  q: {
    label: "Quotes",
    from: "inbox",
    to: ["drafts", "files"],
    ask: "They need it by Friday. Add your rush fee?",
    reply: "Yes, add it.",
    n1: "A customer emails asking for a price.",
    n2: "It prices the quote from your price list and margins, and asks only when something falls outside your rules.",
    n3: "The quote is filed, and the reply waits in your drafts for you to send.",
  },
  b: {
    label: "Bookkeeping",
    from: "receipts",
    to: ["files", "accountant"],
    ask: "Supplies or equipment?",
    reply: "Supplies.",
    n1: "A supplier bill arrives, or you snap a paper receipt.",
    n2: "If your rules don’t say where it belongs, it asks you.",
    n3: "Filed in your sheet with the original attached, ready for your accountant.",
  },
  p: {
    label: "Payments",
    from: "pay",
    to: ["files"],
    ask: "This matches two open invoices. Which one?",
    reply: "The older one.",
    n1: "A payment lands in your account.",
    n2: "It matches the payment to the right invoice, and asks only when it can’t tell.",
    n3: "Your sheet shows who has paid, and who still owes you.",
  },
};

/* Which nodes each job uses: lit while that job is picked, the rest dimmed. */
export const LIT: Record<JobKey, readonly string[]> = {
  q: ["inbox", "you", "drafts", "files"],
  b: ["receipts", "you", "files", "accountant"],
  p: ["pay", "you", "files"],
};

/* The close: the contact button's label and the line under it, per pick. */
export const CLOSE: Record<CloseKey | "none", { cta: string; bring: string }> = {
  none: { cta: "Get in touch", bring: "Pick one on the ring, or just write to us." },
  q: { cta: "Ask us about quotes", bring: "Tell us how inquiries reach you, and how you price a job." },
  b: { cta: "Ask us about bookkeeping", bring: "Tell us how bills and receipts reach you now." },
  p: { cta: "Ask us about payments", bring: "Tell us how customers pay you, and how you keep track." },
  x: { cta: "Get in touch", bring: "Tell us where your time goes. Most of what we build starts there." },
};
