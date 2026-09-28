import { skills } from "@/data/content";
import { Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

/**
 * 04 — STRUCTURAL FRAME (Skills). Each discipline is a column on a shared
 * beam — a system diagram, not a logo wall.
 */
export function StructuralFrame() {
  return (
    <Sheet id="skills" labelledBy="skills-title">
      <SheetHeading id="skills" title="Skills" headingId="skills-title" />

      <p className="mb-12 max-w-xl text-lg text-ink-soft md:mb-16" data-reveal>
        The tools the work stands on, grouped by the load they carry.
      </p>

      <div className="relative">
        {/* Primary beam */}
        <div aria-hidden className="relative mb-0 hidden h-6 border-x border-t border-ink/60 lg:block" data-reveal>
          <span className="label absolute -top-6 left-0 text-ink-soft">Beam B-1</span>
        </div>

        <ul className="grid grid-cols-1 border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((col) => (
            <li
              key={col.code}
              className="group relative border-b border-r border-rule p-5 transition-colors hover:bg-paper-2/60 md:p-6"
              data-reveal
            >
              {/* Column node */}
              <span
                aria-hidden
                className="absolute -top-[5px] left-5 hidden h-[9px] w-[9px] rotate-45 border border-ink/60 bg-paper group-hover:bg-accent lg:block md:left-6"
              />
              <p className="label text-ink-soft group-hover:text-accent">{col.code}</p>
              <h3 className="mt-2 text-xl font-medium leading-tight">{col.group}</h3>
              <ul className="mt-6 space-y-2">
                {col.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 font-mono text-[0.875rem]">
                    <span aria-hidden className="h-px w-4 bg-rule" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="label mt-3 text-ink-soft" data-label>
          Fig. 04 — Structural frame · {skills.length} columns
        </p>
      </div>
    </Sheet>
  );
}
