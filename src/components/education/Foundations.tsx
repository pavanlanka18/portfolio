import { education } from "@/data/content";
import { Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

/** 03 — FOUNDATIONS (Education). Drawn as a footing section: what everything rests on. */
export function Foundations() {
  const rows: [string, string][] = [
    ["Degree", education.degree],
    ["Discipline", education.discipline],
    ["Institution", education.institution],
    ["University", education.university],
  ];

  return (
    <Sheet id="foundations" labelledBy="foundations-title">
      <SheetHeading id="foundations" title="Education" headingId="foundations-title" />

      <div className="grid items-end gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="display text-[clamp(3.5rem,12vw,9rem)] text-accent" data-reveal>
            {education.degree}
          </p>
          <p className="mt-4 text-2xl md:text-3xl" data-reveal>
            {education.discipline}
          </p>
        </div>

        <dl className="border-t border-rule md:col-span-5">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-rule py-4" data-reveal>
              <dt className="label pt-1 text-ink-soft">{k}</dt>
              <dd className="text-lg">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Footing section: ground line, hatched footing, base slab. */}
      <figure aria-hidden className="mt-16 md:mt-24">
        <span data-rule className="block h-px w-full origin-left bg-ink/60" />
        <div className="mx-[12%] h-12 border-x border-b border-rule hatch md:h-16" data-reveal />
        <div className="mx-[4%] h-5 border-x border-b border-rule" data-reveal />
        <p className="label mt-6 text-ink-soft" data-label>
          Section A–A · Foundations
        </p>
      </figure>
    </Sheet>
  );
}
