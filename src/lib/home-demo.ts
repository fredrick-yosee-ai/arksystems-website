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
    what: "Could I get a price to retile a 60 sq ft bathroom floor?",
    bot: "60 sq ft, porcelain, from your price list. Your cost is $1,140.00.",
    ask: "What do you want to charge?",
    reply: "make it 2100, materials included",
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

/* Which orbit nodes each built job uses. The orbit lights these and dims the rest. */
export const LIT: Record<JobKey, readonly string[]> = {
  q: ["inbox", "texts", "you", "drafts", "files"],
  b: ["inbox", "receipts", "you", "files", "accountant"],
  p: ["inbox", "pay", "you", "files"],
};

export const HUB: Record<JobKey | "none", string> = {
  none: "Your tools",
  q: "Quotes",
  b: "Bookkeeping",
  p: "Payments",
};

/* The three lines beside the orbit, per job. */
export const LEGEND: Record<JobKey | "none", { a: string; b: string; c: string }> = {
  none: {
    a: "Inquiries, bills, receipts, payments and messages, as they arrive.",
    b: "Your prices, and anything it isn't sure of. You answer in a line.",
    c: "The routine part, done and recorded in your own accounts.",
  },
  q: {
    a: "An inquiry by email, or the details you forward from a text.",
    b: "What you want to charge. You answer in a line.",
    c: "The quote filed in the customer’s folder, and the reply waiting in your drafts for you to send.",
  },
  b: {
    a: "Supplier bills in your inbox, and a photo of each paper receipt.",
    b: "Only when the category isn’t clear.",
    c: "Filed by month with the original attached, ready for your accountant.",
  },
  p: {
    a: "E-transfer notices from your email. Cash and cheques, you tell it.",
    b: "When a payment could belong to more than one job.",
    c: "Every payment on its job, and one message each morning on who still owes you.",
  },
};

/* The close: the booking button's label and the line under it, per pick. */
export const CLOSE: Record<CloseKey | "none", { cta: string; bring: string }> = {
  none: { cta: "Book 20 minutes", bring: "Pick one on the ring, or just book." },
  q: { cta: "Book 20 minutes about quotes", bring: "Bring a recent inquiry, and tell us how you price it." },
  b: { cta: "Book 20 minutes about bookkeeping", bring: "Tell us how bills and receipts reach you now." },
  p: { cta: "Book 20 minutes about payments", bring: "Tell us how customers pay you, and how you keep track." },
  x: { cta: "Book 20 minutes", bring: "Tell us where your time goes. Most of what we build starts there." },
};
