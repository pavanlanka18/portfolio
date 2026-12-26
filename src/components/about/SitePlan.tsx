import { about } from "@/data/content";
import { Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

// Plot layout on a 6-column plan; the last plot spans the full frontage.
const plotSpans = ["md:col-span-3", "md:col-span-3", "md:col-span-2", "md:col-span-4", "col-span-2 md:col-span-6"];

/** 02 — SITE PLAN (About). The person laid out as plots on a plan. */
export function SitePlan() {
  return (
    <Sheet id="about" labelledBy="about-title">
      <SheetHeading id="about" title="About" headingId="about-title" />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-2xl leading-snug md:text-[2rem] md:leading-[1.2]" data-reveal>
            {about.statement}
          </p>
          <div className="mt-8 max-w-[60ch] space-y-4 text-lg leading-relaxed text-ink-soft">
            {about.story.map((p) => (
              <p key={p} data-reveal>
                {p}
              </p>
            ))}
          </div>
        </div>

        <figure className="lg:col-span-7">
          <div className="relative border border-rule bg-paper p-3" data-reveal>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-6">
              {about.plots.map((plot, i) => (
                <li
                  key={plot.code}
                  className={`flex min-h-36 flex-col justify-between gap-6 border border-rule p-3 sm:p-4 md:min-h-40 ${plotSpans[i] ?? ""}`}
                >
                  <span className="label text-accent">Plot {plot.code}</span>
                  <span>
                    <span className="block text-[0.9375rem] font-medium leading-tight sm:text-lg md:text-xl">{plot.title}</span>
                    <span className="mt-1 block text-sm leading-snug text-ink-soft">{plot.note}</span>
                  </span>
                </li>
              ))}
            </ul>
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
