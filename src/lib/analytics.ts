/**
 * The two things this site actually measures: which block gets someone to click, and
 * whether a booking completed.
 *
 * THE RULE THAT GOVERNS EVERY LINE HERE: no personal information ever enters an event
 * parameter. No email address, no name, no company name, no booking title. Not hashed,
 * not truncated, not "just the first name". There is no legitimate reason for any of it
 * to be in an analytics event, and putting it there would breach Google's terms as well
 * as this project's own standing rule.
 *
 * Everything below sends either no parameters at all or one value chosen from a fixed
 * list written in `consts.ts`. Nothing is read from a page, a form, a URL or a payload.
 */
import { hasConsent } from "./consent-gate";

/**
 * GA4 event name for a CTA click. ONE event name, with the position as a parameter.
 *
 * The alternative — fifteen event names — was considered and is worse for the question
 * being asked. The repo's CTA labels contain hyphens (`acc-hero`, `ws-cost`) and GA4
 * event names cannot, so fifteen event names would mean fifteen NEW names invented here
 * that do not match the ones in `consts.ts`; two vocabularies for one thing, and the
 * page would stop being the record of what its own buttons are called. As a parameter
 * the labels travel exactly as written.
 *
 * IT COSTS ONE PIECE OF ACCOUNT SETUP: `cta_location` must be registered as a custom
 * dimension in GA4 (Admin → Custom definitions) before it appears in reports. It shows
 * in DebugView and the realtime view immediately, without that step. Nothing in the
 * repository can do it.
 */
const CTA_EVENT = "cta_click";

/**
 * GA4 event for a contact-form enquiry that reached us. `generate_lead` is Google's own
 * recommended name, so GA4 reports understand it; mark it as a key event in GA4 (account
 * configuration, not code). Replaced the calendar's `booking_completed` on 4 Dec 2026,
 * when calendar bookings stopped and every CTA moved to the contact form.
 */
const LEAD_EVENT = "generate_lead";

/**
 * Meta's standard event for an enquiry. Standard rather than custom because Meta's
 * optimisation understands it. Sent with NO parameters.
 */
const META_LEAD_EVENT = "Lead";

/**
 * Count a CTA click.
 *
 * Analytics consent only. Advertising is not consulted, because this event goes to GA4
 * and nowhere else — a CTA click is not sent to Meta, and a visitor who allowed
 * advertising but not analytics has not agreed to be counted here.
 */
function trackCta(location: string): void {
  if (!hasConsent("analytics")) return;

  window.gtag?.("event", CTA_EVENT, { cta_location: location });
}

/**
 * Bind CTA counting to every booking button on the page.
 *
 * Delegated on the document rather than bound per element, because the markup already
 * carries the label: `BookingButton.astro` renders `data-cta` on every instance, typed
 * as `CtaLocation`. That means a new CTA is counted the moment it is added, with no
 * corresponding edit here — and, more usefully, that a CTA CANNOT be added without a
 * label, because the component requires the prop.
 *
 * The value is read from our own markup and from nowhere else. It is one of a fixed set
 * of fifteen strings written in `consts.ts`; nothing derived from the visitor, the page
 * they came from, or anything they typed can reach it.
 *
 * Bubble phase on purpose. The Cal.com handler in BaseLayout runs in the capture phase
 * and calls preventDefault to keep the booker on the page — it does not stop
 * propagation, so this still runs, and it runs for the fallback navigation too.
 */
export function initCtaTracking(): void {
  document.addEventListener("click", (event) => {
    const target = event.target as Element | null;
    const trigger = target?.closest?.("[data-cta]");
    if (!trigger) return;

    const location = trigger.getAttribute("data-cta");
    if (location) trackCta(location);
  });
}

/**
 * Count a contact-form enquiry that reached us. Called by the form only after Netlify
 * accepted the submission, never on a click and never on a failed post.
 *
 * TAKES NO ARGUMENT, AND THAT IS THE POINT. The form holds a person's name, email and
 * message; none of it may reach GA4 or Meta. This forwards the FACT of an enquiry and
 * nothing else: both events carry no parameters at all.
 *
 * Gated like everything else: GA4 on analytics consent (locked on since 27 Aug 2026),
 * Meta on advertising consent. Netlify's form inbox remains the source of truth for how
 * many enquiries arrived; GA4 and Meta answer which traffic produced them, and will
 * undercount (no advertising consent, script blocked), which is the safe direction.
 */
export function trackLead(): void {
  if (hasConsent("analytics")) window.gtag?.("event", LEAD_EVENT);
  if (hasConsent("advertising")) window.fbq?.("track", META_LEAD_EVENT);
}
