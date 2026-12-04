/*
 * The homepage's behaviour. Plain DOM, no framework: the site is static and adding one is
 * not an improvement.
 *
 * Three jobs:
 *  1. The hero demo: plays one job's story, cycles the three, restarts on a tab.
 *  2. Focus: one shared "your job" across the hero tabs, job cards, proof rows, orbit
 *     chips and close nodes. Setting it lights the orbit, rewrites the legend and the
 *     close's button label.
 *  3. The phone menu.
 *
 * Everything degrades: without this script the hero shows the Quotes story complete,
 * the orbit shows everything lit, and the close reads "Get in touch".
 * With reduced motion, the demo shows each story complete and never cycles.
 */
import { SCENES, LIT, HUB, LEGEND, CLOSE, type JobKey, type CloseKey } from "../lib/home-demo";

const SCENE_MS = 8500;
const root = document.querySelector<HTMLElement>(".ark");

if (root) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel);
  const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel));

  /* ---------- focus ---------- */

  const orbit = $("[data-orbit]");
  /* "x" is the close's "Something else": it changes the close only. The orbit and the
   * legend describe the three built jobs, so for "x" they show everything. */
  function setFocus(pick: CloseKey | null) {
    const k: JobKey | null = pick && pick !== "x" ? pick : null;
    const lit = k ? LIT[k] : [];
    orbit?.classList.toggle("is-focused", !!k);
    $$("[data-node]").forEach((n) => n.classList.toggle("is-on", lit.includes(n.dataset.node!)));
    $$("[data-spoke]").forEach((s) => s.classList.toggle("is-on", lit.includes(s.dataset.spoke!)));
    const hub = $("[data-hub]");
    if (hub) hub.textContent = HUB[k ?? "none"];
    const lg = LEGEND[k ?? "none"];
    (["a", "b", "c"] as const).forEach((key) => {
      const el = $(`[data-lg="${key}"]`);
      if (el) el.textContent = lg[key];
    });
    $$<HTMLButtonElement>("[data-focus]").forEach((b) =>
      b.setAttribute("aria-pressed", String((b.dataset.focus || null) === pick)),
    );
    $$(".job[data-job]").forEach((j) => j.classList.toggle("is-on", j.dataset.job === k));
    const close = CLOSE[pick ?? "none"];
    const cta = $("[data-close-cta]");
    const bring = $("[data-close-bring]");
    if (cta) cta.textContent = close.cta;
    if (bring) bring.textContent = close.bring;
  }

  $$("[data-job]").forEach((el) =>
    el.addEventListener("click", () => setFocus(el.dataset.job as JobKey)),
  );
  $$("[data-focus]").forEach((el) =>
    el.addEventListener("click", () => setFocus((el.dataset.focus || null) as CloseKey | null)),
  );

  /* ---------- hero demo ---------- */

  const steps = {
    note: $("[data-step='note']"),
    bot: $("[data-step='bot']"),
    me: $("[data-step='me']"),
    done: $("[data-step='done']"),
  };
  const field = (f: string) => $(`[data-f="${f}"]`);
  const caret = $("[data-caret]");
  const tabs = $$<HTMLButtonElement>("[data-scene]");
  let timers: number[] = [];
  let current = 0;

  const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
  function show(el: HTMLElement | null) {
    if (!el) return;
    el.hidden = false;
    el.classList.remove("pop");
    void el.offsetWidth; /* restart the entrance animation */
    el.classList.add("pop");
  }

  function playScene(i: number, autoplay: boolean) {
    timers.forEach(clearTimeout);
    timers = [];
    current = i;
    const s = SCENES[i];

    (["head", "who", "what", "bot", "ask", "done"] as const).forEach((f) => {
      const el = field(f);
      if (el) el.textContent = s[f];
    });
    $$("[data-ico]").forEach((el) => (el.hidden = el.dataset.ico !== s.icon));
    $$("[data-mini]").forEach((el) => el.classList.toggle("is-on", el.dataset.mini === s.mini));
    tabs.forEach((t, n) => {
      t.setAttribute("aria-pressed", String(n === i));
      const bar = t.querySelector(".bar");
      bar?.classList.remove("run");
      if (n === i && autoplay && !reduced) {
        void (bar as HTMLElement | null)?.offsetWidth;
        bar?.classList.add("run");
      }
    });

    const reply = field("reply");
    if (reduced) {
      Object.values(steps).forEach((el) => el && (el.hidden = false));
      if (reply) reply.textContent = s.reply;
      if (caret) caret.hidden = true;
      return;
    }

    Object.values(steps).forEach((el) => el && (el.hidden = true));
    if (reply) reply.textContent = "";
    later(50, () => show(steps.note));
    later(450, () => show(steps.bot));
    later(1100, () => {
      show(steps.me);
      if (caret) caret.hidden = false;
      let n = 0;
      const type = () => {
        n += 1;
        if (reply) reply.textContent = s.reply.slice(0, n);
        if (n < s.reply.length) later(30, type);
        else {
          if (caret) caret.hidden = true;
          later(300, () => show(steps.done));
        }
      };
      later(200, type);
    });
    if (autoplay) later(SCENE_MS, () => playScene((current + 1) % SCENES.length, true));
  }

  tabs.forEach((t) =>
    t.addEventListener("click", () => {
      const i = Number(t.dataset.scene);
      playScene(i, true);
      setFocus(SCENES[i].key);
    }),
  );

  root.style.setProperty("--scene", `${SCENE_MS / 1000}s`);
  if (!reduced && tabs.length) playScene(0, true);

  /* ---------- headline comparison (temporary) ---------- */
  /* ?h=2 shows the second candidate headline. Drop with the markup once one is chosen. */
  if (new URLSearchParams(location.search).get("h") === "2") {
    $$("[data-hv]").forEach((el) => (el.hidden = el.dataset.hv !== "2"));
  }

  /* ---------- phone menu ---------- */

  const burger = $<HTMLButtonElement>("[data-burger]");
  const drop = $("#mdrop");
  function setMenu(open: boolean) {
    if (!burger || !drop) return;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    drop.hidden = !open;
  }
  burger?.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  drop?.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) setMenu(false);
  });
}
