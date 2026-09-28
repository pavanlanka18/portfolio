import { experience } from "@/data/content";
import { Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

/** 06 — SPECIFICATIONS (Experience). Written like a spec-book section, not a timeline. */
export function Specifications() {
  return (
    <Sheet id="experience" labelledBy="experience-title">
      <SheetHeading id="experience" title="Experience" headingId="experience-title" />

      {experience.map((e, i) => (
        <article
          key={e.code}
          aria-labelledby={`spec-${i}`}
          className="grid gap-10 border border-rule bg-paper/70 p-6 md:grid-cols-12 md:p-10"
          data-reveal
        >
          <div className="md:col-span-4">
            <p className="label text-accent">Section {e.code}</p>
            <p className="label mt-2 text-ink-soft">{e.period}</p>
          </div>

          <div className="md:col-span-8">
            <h3 id={`spec-${i}`} className="text-3xl font-medium leading-tight md:text-4xl">
              {e.role}
            </h3>

            <div className="mt-10 space-y-8">
              <SpecPart part="Part 1" title="General">
                <SpecRow k="1.1 Engagement" v={e.type} />
                <SpecRow k="1.2 Period" v={e.period} />
              </SpecPart>
              <SpecPart part="Part 2" title="Scope of work">
                {e.scope.map((s, n) => (
                  <SpecRow key={s} k={`2.${n + 1}`} v={s} />
                ))}
              </SpecPart>
            </div>
          </div>
        </article>
      ))}

      <p className="label mt-4 text-ink-soft" data-label>
        End of section
      </p>
    </Sheet>
  );
}

function SpecPart({ part, title, children }: { part: string; title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="label border-b border-rule pb-2 text-ink-soft">
        {part} — {title}
      </p>
      <dl className="divide-y divide-rule">{children}</dl>
    </div>
  );
}

function SpecRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-4 py-3">
      <dt className="font-mono text-[0.8125rem] text-ink-soft">{k}</dt>
      <dd className="text-lg">{v}</dd>
    </div>
  );
}
