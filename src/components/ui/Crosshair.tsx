"use client";

import { useEffect, useRef } from "react";

/**
 * A faint CAD-style crosshair with a coordinate readout.
 * Additive only: the native cursor stays, it never takes pointer events, and
 * it is skipped on touch devices and for reduced-motion users.
 */
export function Crosshair() {
  const rootRef = useRef<HTMLDivElement>(null);
  const hRef = useRef<HTMLDivElement>(null);
  const vRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!query.matches) return;

    const root = rootRef.current!;
    let x = 0;
    let y = 0;
    let frame = 0;

    const render = () => {
      frame = 0;
      hRef.current!.style.transform = `translate3d(0, ${y}px, 0)`;
      vRef.current!.style.transform = `translate3d(${x}px, 0, 0)`;
      readoutRef.current!.style.transform = `translate3d(${x + 14}px, ${y + 14}px, 0)`;
      readoutRef.current!.textContent = `X ${String(Math.round(x)).padStart(4, "0")}  Y ${String(Math.round(y)).padStart(4, "0")}`;
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      root.style.opacity = "1";
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onLeave = () => (root.style.opacity = "0");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[70] opacity-0 transition-opacity duration-300"
    >
      <div ref={hRef} className="absolute inset-x-0 top-0 h-px bg-accent/20 will-change-transform" />
      <div ref={vRef} className="absolute inset-y-0 left-0 w-px bg-accent/20 will-change-transform" />
      <span
        ref={readoutRef}
        className="label absolute left-0 top-0 whitespace-pre text-[0.625rem] text-accent/70 will-change-transform"
      />
    </div>
  );
}
