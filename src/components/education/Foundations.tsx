import { education } from "@/data/content";
import { Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

/** 06 — FOUNDATIONS (Education). A title block standing on its footing: what everything rests on. */
export function Foundations() {
  return (
    <Sheet id="foundations" labelledBy="foundations-title">
      <SheetHeading id="foundations" title="Education" headingId="foundations-title" />

      <dl className="mx-auto grid border border-b-0 border-rule bg-paper md:w-[92%] md:grid-cols-12" data-reveal>
        <div className="border-b border-rule p-6 md:col-span-7 md:row-span-2 md:border-b-0 md:border-r md:p-8">
          <dt className="label text-ink-soft">Degree</dt>
          <dd className="mt-4">
            <span className="display block text-[clamp(3rem,8vw,5.5rem)] text-accent">{education.degree}</span>
            <span className="mt-4 block text-xl md:text-2xl">{education.discipline}</span>
          </dd>
        </div>
        <div className="border-b border-rule p-6 md:col-span-5 md:p-8">
          <dt className="label text-ink-soft">Institution</dt>
          <dd className="mt-2 text-xl">{education.institution}</dd>
        </div>
        <div className="p-6 md:col-span-5 md:p-8">
          <dt className="label text-ink-soft">University</dt>
          <dd className="mt-2 text-xl">{education.university}</dd>
        </div>
      </dl>

      {/* Footing section: ground line, hatched footing, base slab. */}
      <figure aria-hidden>
        <span data-rule className="block h-px w-full origin-left bg-ink/60" />
        <div className="mx-[12%] h-10 border-x border-b border-rule hatch" data-reveal />
        <div className="mx-[8%] h-4 border-x border-b border-rule" data-reveal />
        <p className="label mt-4 text-ink-soft" data-label>
          Section A–A · Foundations
        </p>
      </figure>
    </Sheet>
  );
}
