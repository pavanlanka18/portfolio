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
 *   [data-scrub]             an SVG whose lines draw as you scroll through it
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

        draftHero(desktop);
        document
          .querySelectorAll<HTMLElement>("[data-draft-group]")
          .forEach((group) => draftGroup(group, desktop));
        document.querySelectorAll<SVGElement>("[data-scrub]").forEach(scrubDrawing);

        root.classList.add("motion-ready");

        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );

    return () => mm.revert();
  }, []);

  return null;
}

/** Elements that belong to `group` and not to a nested group or scrub drawing. */
function own<T extends Element>(group: Element, selector: string): T[] {
  return Array.from(group.querySelectorAll<T>(selector)).filter(
    (el) =>
      el.parentElement?.closest("[data-draft-group], [data-hero]") === group &&
      !el.closest("[data-scrub]"),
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

function draftHero(desktop: boolean) {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;

  const structure = hero.querySelectorAll('[data-hero-reveal="structure"]');
  const fill = hero.querySelectorAll('[data-hero-reveal="fill"]');
  const labels = hero.querySelectorAll('[data-hero-reveal="label"]');

  if (!desktop) {
    // Single resolve step on small screens.
    gsap.fromTo(
      [structure, fill, labels],
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power1.out" },
    );
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  // line
  drawLines(tl, hero, 1.3);
  tl
    // structure
    .fromTo(structure, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.08 }, "-=0.7")
    // fill
    .fromTo(
      fill,
      { opacity: 0, yPercent: 105 },
      { opacity: 1, yPercent: 0, duration: 1, stagger: 0.1 },
      "-=0.4",
    )
    // label
    .fromTo(labels, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.05 }, "-=0.5");
}

function draftGroup(group: HTMLElement, desktop: boolean) {
  const reveals = own<HTMLElement>(group, "[data-reveal]");
  const labels = own<HTMLElement>(group, "[data-label]");

  const trigger = { trigger: group, start: "top 78%", once: true };

  if (!desktop) {
    const targets = [...reveals, ...labels];
    if (targets.length) {
      const tween = gsap.fromTo(
        targets,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power1.out", scrollTrigger: trigger },
      );
      resolveOnFocus(group, tween);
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
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
      hasLines ? 0.35 : 0,
    );
  }
  if (labels.length) {
    tl.fromTo(labels, { opacity: 0 }, { opacity: 1, duration: 0.45, stagger: 0.03 }, "-=0.45");
  }
  resolveOnFocus(group, tl);
}

/** Keyboard focus must never land on something still waiting to draft in. */
function resolveOnFocus(group: HTMLElement, anim: gsap.core.Animation) {
  group.addEventListener("focusin", () => anim.progress(1), { once: true });
}

function scrubDrawing(svg: SVGElement) {
  const lines = svg.querySelectorAll(".draft-line");
  gsap.fromTo(
    lines,
    { strokeDashoffset: 1 },
    {
      strokeDashoffset: 0,
      ease: "none",
      stagger: 0.08,
      scrollTrigger: { trigger: svg, start: "top 85%", end: "bottom 55%", scrub: 0.6 },
    },
  );
}
