/*
 * The homepage's behaviour. Plain DOM, no framework: the site is static and adding one is
 * not an improvement.
 *
 * Four jobs:
 *  1. The hero demo: plays one job's story, cycles the three, restarts on a tab.
 *  2. Focus: one shared "your job" across the hero tabs, job cards, the "How it
 *     connects" chips and the close's nodes. Setting it dims the flow's unused nodes,
 *     switches the flow's story and rewrites the close's button label.
 *  3. The "How it connects" flow: draws its lines and plays one item at a time through
 *     ① comes in, ② asks you, ③ gets done.
 *  4. The phone menu.
 *
 * Everything degrades: without this script the hero shows the Quotes story complete,
 * the flow shows its zones with the Quotes steps written out, and the close reads
 * "Get in touch". With reduced motion nothing travels or cycles.
 */
import { SCENES, LIT, STORIES, CLOSE, type JobKey, type CloseKey } from "../lib/home-demo";

const SCENE_MS = 8500;
const root = document.querySelector<HTMLElement>(".ark");

if (root) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel);
  const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel));

  /* ---------- focus ---------- */

  const orbit = $("[data-orbit]");
  /* "x" is the close's "Something else": it changes the close only. The flow describes
   * the three built jobs, so for "x" it shows everything. */
  function setFocus(pick: CloseKey | null) {
    const k: JobKey | null = pick && pick !== "x" ? pick : null;
    const lit = k ? LIT[k] : [];
    orbit?.classList.toggle("is-focused", !!k);
    $$("[data-node]").forEach((n) => n.classList.toggle("is-on", lit.includes(n.dataset.node!)));
    root!.dispatchEvent(new CustomEvent<JobKey | null>("ark:focus", { detail: k }));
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
  const onlyKey = $("[data-panel-only]")?.dataset.panelOnly;
  const onlyIdx = onlyKey ? SCENES.findIndex((s) => s.key === onlyKey) : -1;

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
    if (autoplay) later(SCENE_MS, () => playScene(onlyIdx >= 0 ? current : (current + 1) % SCENES.length, true));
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

  /* A panel locked to one job (a job page): replay that story while it is on screen. */
  const onlyPanel = $("[data-panel-only]");
  if (onlyPanel && onlyIdx >= 0) {
    if (reduced) playScene(onlyIdx, false);
    else
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) playScene(onlyIdx, true);
        else {
          timers.forEach(clearTimeout);
          timers = [];
        }
      }, { threshold: 0.35 }).observe(onlyPanel);
  }

  /* ---------- how it connects: the flow ---------- */

  const flow = $("[data-flow]");
  const svg = $<SVGSVGElement>("[data-flow-lines]");
  const fhub = $("[data-flow-hub]");
  const packet = $("[data-flow-packet]");
  const bub = $("[data-flow-bub]");
  const steps3 = $$("[data-flow-narr] li");

  if (flow && svg && fhub && packet) {
    const NS = "http://www.w3.org/2000/svg";
    const paths = new Map<string, SVGPathElement>();
    const nodeEl = (k: string) => flow.querySelector<HTMLElement>(`[data-node="${k}"]`);
    /* A job page locks the diagram to its own story with data-flow-job. */
    let focusKey: JobKey | null = (flow.dataset.flowJob as JobKey | undefined) ?? null;
    let token = 0;
    let visible = false;

    const centre = (el: Element) => {
      const f = flow.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      return { x: r.left - f.left + r.width / 2, y: r.top - f.top + r.height / 2 };
    };
    /* An S-curve that leaves and arrives level when the run is mostly sideways (desktop),
     * and upright when it is mostly vertical (phone). */
    const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      if (Math.abs(dx) >= Math.abs(dy)) {
        const mx = a.x + dx / 2;
        return `M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
      }
      const my = a.y + dy / 2;
      return `M${a.x} ${a.y} C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
    };

    /* Lines run node to centre for zones 1 and 2, centre to node for zone 3, so every
     * path points the way the work moves. Redrawn whenever the layout changes. */
    function draw() {
      const f = flow!.getBoundingClientRect();
      svg!.setAttribute("viewBox", `0 0 ${f.width} ${f.height}`);
      const on = new Set([...paths].filter(([, p]) => p.classList.contains("is-on")).map(([k]) => k));
      svg!.replaceChildren();
      paths.clear();
      const h = centre(fhub!);
      flow!.querySelectorAll<HTMLElement>("[data-node]").forEach((n) => {
        const k = n.dataset.node!;
        const c = centre(n);
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", n.closest(".fz-out") ? curve(h, c) : curve(c, h));
        if (on.has(k)) p.classList.add("is-on");
        if (focusKey && !LIT[focusKey].includes(k)) p.classList.add("is-off");
        svg!.appendChild(p);
        paths.set(k, p);
      });
    }

    function setNarr(k: JobKey, step: number) {
      const s = STORIES[k];
      (["1", "2", "3"] as const).forEach((n) => {
        const el = flow!.parentElement!.querySelector(`[data-n="${n}"]`);
        if (el) el.textContent = s[`n${n}` as "n1"];
      });
      steps3.forEach((li, i) => {
        li.classList.toggle("is-now", step === i + 1);
        li.classList.toggle("is-dim", step > 0 && step !== i + 1);
      });
    }
    function clearStory() {
      flow!.querySelectorAll(".is-live").forEach((n) => n.classList.remove("is-live", "is-done"));
      paths.forEach((p) => p.classList.remove("is-on"));
      packet!.classList.remove("on");
      bub?.classList.remove("on", "me");
      fhub!.classList.remove("ping");
    }
    const live = (k: string, done = false) => {
      const n = nodeEl(k);
      n?.classList.add("is-live");
      if (done) n?.classList.add("is-done");
    };

    const wait = (ms: number, my: number) =>
      new Promise<boolean>((res) => window.setTimeout(() => res(my === token), ms));

    /* Move the dot along one line. Resolves false the moment the story is cancelled. */
    function travel(k: string, reverse: boolean, ms: number, my: number) {
      const p = paths.get(k);
      if (!p) return Promise.resolve(my === token);
      p.classList.add("is-on");
      const len = p.getTotalLength();
      packet!.classList.add("on");
      return new Promise<boolean>((res) => {
        const t0 = performance.now();
        const step = (now: number) => {
          if (my !== token) return res(false);
          const t = Math.min(1, (now - t0) / ms);
          const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          const pt = p.getPointAtLength(len * (reverse ? 1 - e : e));
          packet!.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
          if (t < 1) requestAnimationFrame(step);
          else res(true);
        };
        requestAnimationFrame(step);
      });
    }

    async function story(k: JobKey, my: number) {
      const s = STORIES[k];
      clearStory();
      setNarr(k, 1);
      live(s.from);
      if (!(await travel(s.from, false, 1100, my))) return;
      fhub!.classList.add("ping");
      setNarr(k, 2);
      if (!(await travel("you", true, 700, my))) return;
      live("you");
      if (bub) {
        bub.textContent = s.ask;
        bub.classList.remove("me");
        bub.classList.add("on");
      }
      if (!(await wait(1700, my))) return;
      if (bub) {
        bub.textContent = s.reply;
        bub.classList.add("me");
      }
      if (!(await wait(1100, my))) return;
      if (!(await travel("you", false, 600, my))) return;
      setNarr(k, 3);
      for (const o of s.to) {
        if (!(await travel(o, false, 850, my))) return;
        live(o, true);
      }
      packet!.classList.remove("on");
      await wait(2400, my);
    }

    async function play() {
      const my = ++token;
      const order: JobKey[] = ["q", "b", "p"];
      let i = 0;
      while (my === token) {
        const k = focusKey ?? order[i++ % order.length];
        await story(k, my);
        if (my === token) {
          clearStory();
          await wait(450, my);
        }
      }
    }
    function stop() {
      token += 1;
      clearStory();
    }

    draw();
    new ResizeObserver(() => draw()).observe(flow);

    if (reduced) {
      setNarr("q", 0);
    } else {
      new IntersectionObserver(
        ([e]) => {
          visible = e.isIntersecting;
          if (visible) play();
          else stop();
        },
        { threshold: 0.3 },
      ).observe(flow);
    }

    root.addEventListener("ark:focus", (e) => {
      focusKey = (e as CustomEvent<JobKey | null>).detail;
      /* Lines to nodes the picked job doesn't use are hidden, not just faded. */
      draw();
      if (reduced) setNarr(focusKey ?? "q", 0);
      else if (visible) play();
    });
  }

  /* ---------- "how it works" tabs (job pages) ---------- */
  /* Choosing a step shows its screen. While the section is on screen the tabs advance by
   * themselves; any click stops that for good, leaving the reader in control. Without
   * this script every step and screen shows, stacked. */
  $$("[data-stabs]").forEach((box) => {
    const tabs = Array.from(box.querySelectorAll<HTMLButtonElement>("[data-stab]"));
    const panels = Array.from(box.querySelectorAll<HTMLElement>("[data-spanel]"));
    const TAB_MS = 7000;
    let cur = 0;
    let timer = 0;
    let user = false;
    box.classList.add("is-js");
    box.style.setProperty("--tab-ms", `${TAB_MS / 1000}s`);
    const pick = (i: number, auto: boolean) => {
      cur = i;
      tabs.forEach((t, n) => {
        t.setAttribute("aria-selected", String(n === i));
        t.tabIndex = n === i ? 0 : -1;
        t.classList.remove("run");
        if (n === i && auto && !reduced) {
          void t.offsetWidth;
          t.classList.add("run");
        }
      });
      panels.forEach((p, n) => (p.hidden = n !== i));
    };
    const loop = () => {
      window.clearTimeout(timer);
      if (user || reduced) return;
      timer = window.setTimeout(() => {
        pick((cur + 1) % tabs.length, true);
        loop();
      }, TAB_MS);
    };
    tabs.forEach((t, i) =>
      t.addEventListener("click", () => {
        user = true;
        window.clearTimeout(timer);
        pick(i, false);
      }),
    );
    /* Arrow keys move between tabs, as the tab pattern expects. */
    box.addEventListener("keydown", (e) => {
      const k = (e as KeyboardEvent).key;
      if (k !== "ArrowDown" && k !== "ArrowUp" && k !== "ArrowRight" && k !== "ArrowLeft") return;
      e.preventDefault();
      user = true;
      window.clearTimeout(timer);
      const next = (cur + (k === "ArrowDown" || k === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
      pick(next, false);
      tabs[next].focus();
    });
    pick(0, false);
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !user) {
        pick(cur, true);
        loop();
      } else window.clearTimeout(timer);
    }, { threshold: 0.3 }).observe(box);
  });

  /* ---------- FAQ short answers ---------- */
  /* A job page's "short answers" link to #faq-n; open that question as the page jumps to
   * it, so the answer is showing when the reader lands. Also on arrival with a hash. */
  const openFaq = (hash: string) => {
    const d = hash.startsWith("#faq-") ? root.querySelector<HTMLDetailsElement>(hash) : null;
    if (d) d.open = true;
  };
  root.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#faq-"]');
    if (a) openFaq(a.getAttribute("href")!);
  });
  openFaq(location.hash);

  /* ---------- "What we build" menu (desktop header) ---------- */
  /* Opens on click, closes on Escape, on a click outside, and when focus leaves it. */
  const dd = $("[data-navdd]");
  const ddBtn = $<HTMLButtonElement>("[data-navdd-btn]");
  const ddPanel = $("[data-navdd-panel]");
  if (dd && ddBtn && ddPanel) {
    const setDd = (open: boolean) => {
      ddBtn.setAttribute("aria-expanded", String(open));
      ddPanel.hidden = !open;
    };
    ddBtn.addEventListener("click", () => setDd(ddPanel.hidden));
    document.addEventListener("click", (e) => {
      if (!dd.contains(e.target as Node)) setDd(false);
    });
    dd.addEventListener("keydown", (e) => {
      if ((e as KeyboardEvent).key === "Escape" && !ddPanel.hidden) {
        setDd(false);
        ddBtn.focus();
      }
    });
    dd.addEventListener("focusout", (e) => {
      if (!dd.contains((e as FocusEvent).relatedTarget as Node)) setDd(false);
    });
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
