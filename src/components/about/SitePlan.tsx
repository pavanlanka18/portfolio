import { about } from "@/data/content";
import { ContentRequired, Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

// Plot layout on a 6-column plan; the last plot spans the full frontage.
const plotSpans = ["md:col-span-3", "md:col-span-3", "md:col-span-2", "md:col-span-4", "col-span-2 md:col-span-6"];

/** 02 — SITE PLAN (About). The person laid out as plots on a plan. */
export function SitePlan() {
  return (
    <Sheet id="about" labelledBy="about-title">
      <SheetHeading id="about" title="About" headingId="about-title" />

      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <p className="text-2xl leading-snug md:text-[2rem] md:leading-[1.2]" data-reveal>
            {about.statement}
          </p>
          <div className="mt-10">
            <ContentRequired note="Longer About copy — background, motivation and what's next, in Pavan's own words." />
          </div>
        </div>

        <figure className="md:col-span-7" aria-label="Site plan">
          <div className="relative border border-rule p-3" data-reveal>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
              {about.plots.map((plot, i) => (
                <div
                  key={plot.code}
                  className={`group relative flex min-h-32 flex-col justify-between border border-rule bg-paper/70 p-4 transition-colors hover:border-accent md:min-h-40 ${plotSpans[i] ?? ""}`}
                >
                  <span className="label text-ink-soft group-hover:text-accent">Plot {plot.code}</span>
                  <span className="text-lg leading-tight md:text-xl">{plot.title}</span>
                </div>
              ))}
            </div>
            {/* North arrow */}
            <span aria-hidden className="label absolute -top-7 right-0 flex items-center gap-2 text-ink-soft">
              N <span className="inline-block h-4 w-px bg-current" />
            </span>
          </div>
          <figcaption className="label mt-3 text-ink-soft" data-label>
            Fig. 02 — Site plan, not to scale
          </figcaption>
        </figure>
      </div>
    </Sheet>
  );
}
