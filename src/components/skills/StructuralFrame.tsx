import { skills } from "@/data/content";
import { Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

/**
 * 05 — STRUCTURAL FRAME (Skills). Each discipline is a column between one
 * beam and one ground line — a system diagram, not a logo wall.
 */
export function StructuralFrame() {
  return (
    <Sheet id="skills" labelledBy="skills-title">
      <SheetHeading id="skills" title="Skills" headingId="skills-title" />

      <p className="mb-12 max-w-xl text-lg text-ink-soft" data-reveal>
        The tools the work stands on, grouped by the load they carry.
      </p>

      <figure>
        {/* Beam */}
        <div aria-hidden className="relative h-4 text-ink/60">
          <span data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-current" />
          <span data-rule className="absolute inset-x-0 bottom-0 h-px origin-left bg-current" />
        </div>

        <ul className="grid gap-y-10 py-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-y-0 lg:py-0">
          {skills.map((col) => (
            <li key={col.code} className="relative pl-5 lg:pb-16 lg:pt-8">
              {/* Column, with a node where it meets the beam */}
              <span aria-hidden data-rule="y" className="absolute inset-y-0 left-0 w-px origin-top bg-ink/60" />
              <span
                aria-hidden
                data-label
                className="absolute -left-1 -top-1 h-[9px] w-[9px] rotate-45 border border-ink/60 bg-paper"
              />
              <div data-reveal>
                <p className="label text-accent">{col.code}</p>
                <h3 className="mt-2 text-2xl font-medium leading-tight lg:max-xl:min-h-[2lh]">{col.group}</h3>
                <ul className="mt-4 space-y-2 font-mono text-[0.9375rem] text-ink-soft lg:text-sm xl:text-[0.9375rem]">
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        {/* Ground line */}
        <div aria-hidden>
          <span data-rule className="block h-px origin-left bg-ink/60" />
          <div className="h-3 hatch" data-label />
        </div>
        <figcaption className="label mt-3 text-ink-soft" data-label>
          Fig. 05 — Structural frame, {skills.length} columns
        </figcaption>
      </figure>
    </Sheet>
  );
}
