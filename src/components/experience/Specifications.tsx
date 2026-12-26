import { experience } from "@/data/content";
import { Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

/** 04 — SPECIFICATIONS (Experience). Written like a spec-book section, not a timeline. */
export function Specifications() {
  return (
    <Sheet id="experience" labelledBy="experience-title">
      <SheetHeading id="experience" title="Experience" headingId="experience-title" />

      {experience.map((e, i) => (
        <article key={e.role} aria-labelledby={`spec-${i}`} className="border border-rule bg-paper" data-reveal>
          <header className="grid gap-6 border-b border-rule p-6 md:grid-cols-12 md:gap-8 md:p-10">
            <h3 id={`spec-${i}`} className="text-3xl font-medium leading-tight md:col-span-8 md:text-4xl">
              {e.role}
            </h3>
            <dl className="grid grid-cols-2 gap-4 md:col-span-4">
              <div>
                <dt className="label text-ink-soft">Type</dt>
                <dd className="mt-1 text-lg">{e.type}</dd>
              </div>
              <div>
                <dt className="label text-ink-soft">Timeline</dt>
                <dd className="mt-1 text-lg">{e.period}</dd>
              </div>
            </dl>
          </header>

          <Clause no={`${i + 1}.1`} title="Responsibilities">
            <ul className="space-y-2">
              {e.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Clause>
          <Clause no={`${i + 1}.2`} title="Deliverables">
            <ul className="space-y-4">
              {e.deliverables.map((d) => (
                <li key={d.name}>
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 font-medium underline decoration-ink/40 underline-offset-4 transition-colors hover:text-accent"
                  >
                    {d.name} <span aria-hidden>↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  <p className="text-ink-soft">{d.note}</p>
                </li>
              ))}
            </ul>
          </Clause>
          <Clause no={`${i + 1}.3`} title="Technologies">
            <p className="font-mono text-base">{e.technologies.join(", ")}</p>
          </Clause>
        </article>
      ))}
    </Sheet>
  );
}

function Clause({ no, title, children }: { no: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-b border-rule p-6 last:border-b-0 md:grid-cols-12 md:gap-8 md:px-10 md:py-8">
      <h4 className="flex gap-4 md:col-span-4">
        <span className="font-mono text-sm leading-7 text-accent">{no}</span>
        <span className="text-lg font-medium">{title}</span>
      </h4>
      <div className="text-lg leading-relaxed md:col-span-8">{children}</div>
    </section>
  );
}
