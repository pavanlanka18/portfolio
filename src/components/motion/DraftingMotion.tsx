"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * One place that drives all motion on the page, so every section can stay a
 * server component and simply mark itself up with data attributes:
 *
 *   [data-hero]              the cover sheet (plays on load)
 *   [data-draft-group]       a unit that drafts in when scrolled into view
 *     .draft-line            SVG strokes (pathLength="1") — the LINE
 *     [data-rule]            1px CSS rules that scale in  — the LINE
 *                            (data-rule="y" for vertical ones)
 *     [data-reveal]          blocks that resolve in      — STRUCTURE / FILL
 *     [data-label]           annotations that appear last — LABEL
 *   [data-project]           a draft group whose [data-wire] sketch gives way to its [data-shot]
 *   [data-depth]             hero layers that drift this many px with the pointer
 *
 * Without JS, or with prefers-reduced-motion, everything is simply rendered
 * in its resolved state.
 */
export function DraftingMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 768px)",
      },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) {
          root.classList.remove("motion");
          return;
        }

        const lenis = new Lenis({ anchors: true });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const ac = new AbortController();
        const { signal } = ac;
        draftHero();
        if (matchMedia("(pointer: fine)").matches) parallax(signal);
        document
          .querySelectorAll<HTMLElement>("[data-draft-group]")
          .forEach((group) => draftGroup(group, desktop, signal));

        // Opening case notes changes the page height, so re-measure every trigger below.
        document.addEventListener("toggle", () => ScrollTrigger.refresh(), { capture: true, signal });

        root.classList.add("motion-ready");

        return () => {
          ac.abort();
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );

    return () => mm.revert();
  }, []);

  return null;
}

/** Elements that belong to `group` and not to a nested group or project wireframe. */
function own<T extends Element>(group: Element, selector: string): T[] {
  return Array.from(group.querySelectorAll<T>(selector)).filter(
    (el) =>
      el.parentElement?.closest("[data-draft-group], [data-hero]") === group &&
      !el.closest("[data-wire]"),
  );
}

/** Adds the LINE step — SVG strokes and CSS rules drawing in together. */
function drawLines(tl: gsap.core.Timeline, scope: Element, duration: number) {
  const strokes = own<SVGElement>(scope, ".draft-line");
  const rules = own<HTMLElement>(scope, "[data-rule]");
  const across = rules.filter((r) => r.dataset.rule !== "y");
  const down = rules.filter((r) => r.dataset.rule === "y");
  const opts = { duration, ease: "power2.inOut", stagger: 0.05 };
  if (strokes.length) tl.fromTo(strokes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ...opts }, 0);
  if (across.length) tl.fromTo(across, { scaleX: 0 }, { scaleX: 1, ...opts }, 0);
  if (down.length) tl.fromTo(down, { scaleY: 0 }, { scaleY: 1, ...opts }, 0);
  return strokes.length + rules.length > 0;
}

/** Everything readable is in place within about a second; only linework runs longer. */
function draftHero() {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;

  const step = (name: string) => hero.querySelectorAll(`[data-hero-reveal="${name}"]`);

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  drawLines(tl, hero, 1.1);
  tl.fromTo(step("structure"), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.05 }, 0.2)
    .fromTo(
      step("fill"),
      { opacity: 0, yPercent: 105 },
      { opacity: 1, yPercent: 0, duration: 0.7, stagger: 0.08 },
      0.1,
    )
    .fromTo(step("label"), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.03 }, 0.3);
}

function parallax(signal: AbortSignal) {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;
  const layers = Array.from(hero.querySelectorAll<SVGElement>("[data-depth]"), (el) => ({
    depth: Number(el.dataset.depth),
    x: gsap.quickTo(el, "x", { duration: 0.6, ease: "power2.out" }),
    y: gsap.quickTo(el, "y", { duration: 0.6, ease: "power2.out" }),
  }));
  hero.addEventListener(
    "pointermove",
    (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      for (const l of layers) {
        l.x(nx * l.depth);
        l.y(ny * l.depth);
      }
    },
    { passive: true, signal },
  );
}

function draftGroup(group: HTMLElement, desktop: boolean, signal: AbortSignal) {
  const reveals = own<HTMLElement>(group, "[data-reveal]");
  const labels = own<HTMLElement>(group, "[data-label]");

  const trigger = { trigger: group, start: "top 78%", once: true };

  if (group.hasAttribute("data-project")) {
    draftProject(group, trigger, reveals, labels, signal);
    return;
  }

  if (!desktop) {
    const targets = [...reveals, ...labels];
    if (targets.length) {
      const tween = gsap.fromTo(
        targets,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power1.out", scrollTrigger: trigger },
      );
      resolveOnFocus(group, tween, signal);
    }
    return;
  }

  const tl = gsap.timeline({ scrollTrigger: trigger, defaults: { ease: "power3.out" } });
  const hasLines = drawLines(tl, group, 1);
  if (!hasLines && !reveals.length && !labels.length) {
    tl.kill();
    return;
  }
  if (reveals.length) {
    tl.fromTo(
      reveals,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.05 },
      hasLines ? 0.35 : 0,
    );
  }
  if (labels.length) {
    tl.fromTo(labels, { opacity: 0 }, { opacity: 1, duration: 0.45, stagger: 0.03 }, "-=0.45");
  }
  resolveOnFocus(group, tl, signal);
}

/** Boundary → marks → wireframe → real screen, with the text settling in alongside. */
function draftProject(
  group: HTMLElement,
  trigger: ScrollTrigger.Vars,
  reveals: HTMLElement[],
  labels: HTMLElement[],
  signal: AbortSignal,
) {
  const wire = group.querySelector("[data-wire]");
  const shot = group.querySelector("[data-shot]");
  if (!wire || !shot) return;

  const tl = gsap.timeline({ scrollTrigger: trigger, defaults: { ease: "power3.out" } });
  drawLines(tl, group, 0.6);
  tl.fromTo(labels, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.03 }, 0.3)
    .fromTo(
      wire.querySelectorAll(".draft-line"),
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut", stagger: 0.03 },
      0.2,
    )
    .fromTo(
      shot,
      { clipPath: "inset(0% 100% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power2.inOut" },
      0.9,
    )
    .fromTo(reveals, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05 }, 0.4);
  resolveOnFocus(group, tl, signal);
}

/** Keyboard focus must never land on something still waiting to draft in. */
function resolveOnFocus(group: HTMLElement, anim: gsap.core.Animation, signal: AbortSignal) {
  group.addEventListener("focusin", () => anim.progress(1), { once: true, signal });
}
