"use client";

import { useEffect, useRef, useState } from "react";
import { identity, primaryNav, sheets } from "@/data/content";

/**
 * Navigation styled as a drawing's legend: a small corner
 * mark, four links, a full sheet index on mobile, and a live "current sheet"
 * readout on desktop.
 */
export function Legend() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>(sheets[0].id);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Track which sheet is under the middle of the viewport.
  useEffect(() => {
    const els = sheets
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Escape closes the mobile index and returns focus to its toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = sheets.find((s) => s.id === current) ?? sheets[0];

  return (
    <>
      <a
        href="#main"
        className="label fixed left-4 top-4 z-[60] -translate-y-24 bg-ink px-3 py-2 text-paper focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-4 sm:px-8 md:px-12 md:py-5">
          <a
            href="#top"
            className="label pointer-events-auto flex items-center gap-2 border border-rule bg-paper/85 px-3 py-2 backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
          >
            <span aria-hidden className="relative inline-block h-3 w-3">
              <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-px bg-current" />
            </span>
            {identity.name}
          </a>

          <nav aria-label="Primary" className="pointer-events-auto hidden md:block">
            <ul className="flex border border-rule bg-paper/85 backdrop-blur-sm">
              {primaryNav.map((item) => {
                const isActive = `#${current}` === item.href;
                return (
                  <li key={item.href} className="border-r border-rule last:border-r-0">
                    <a
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={`label block px-4 py-2 transition-colors hover:text-accent ${isActive ? "text-accent" : ""}`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="label pointer-events-auto border border-rule bg-paper/85 px-3 py-2 backdrop-blur-sm md:hidden"
            aria-expanded={open}
            aria-controls="sheet-index"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Index"}
          </button>
        </div>
      </header>

      {/* Mobile sheet index */}
      <div
        id="sheet-index"
        hidden={!open}
        className="fixed inset-0 z-40 bg-paper px-5 pb-10 pt-24 md:hidden"
      >
        <nav aria-label="Sheet index">
          <p className="label mb-6 text-ink-soft">Index of drawings</p>
          <ol className="border-t border-rule">
            {sheets.map((s) => (
              <li key={s.id} className="border-b border-rule">
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4"
                  aria-current={s.id === current ? "true" : undefined}
                >
                  <span className="label w-8 text-ink-soft">{s.no}</span>
                  <span className={`text-2xl ${s.id === current ? "text-accent" : ""}`}>{s.label}</span>
                  <span className="label ml-auto text-ink-soft">{s.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {/* Current sheet readout */}
      <p
        aria-hidden
        className={`label pointer-events-none fixed bottom-5 left-5 z-30 hidden border border-rule bg-paper/85 px-3 py-2 text-ink-soft backdrop-blur-sm transition-opacity duration-300 md:block lg:left-8 ${current === "top" ? "opacity-0" : "opacity-100"}`}
      >
        Sheet {active.no} / {String(sheets.length).padStart(2, "0")} — {active.name}
      </p>
    </>
  );
}
