import Image from "next/image";
import { archive, featured, links, type FeaturedProject, type Project } from "@/data/content";
import { Boundary, RegistrationMarks, Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

/**
 * 03 — WORKING DRAWINGS (Projects). Three presentation sheets, then a compact
 * archive. Each featured preview drafts as a wireframe before the real screen
 * is laid over it (see draftProject in DraftingMotion).
 */
export function WorkingDrawings() {
  return (
    <Sheet id="work" labelledBy="work-title">
      <SheetHeading id="work" title="Selected Work" headingId="work-title" />

      <ol className="space-y-20 md:space-y-32">
        {featured.map((p, i) => (
          <PresentationSheet key={p.sheet} project={p} flip={i % 2 === 1} />
        ))}
      </ol>

      <div data-draft-group className="mt-20 md:mt-32">
        <h3 className="text-2xl font-medium" data-reveal>
          Drawing archive
        </h3>
        <ul className="mt-6 border-t border-rule">
          {archive.map((p) => (
            <ArchiveRow key={p.sheet} project={p} />
          ))}
        </ul>
        <a href={links.github} target="_blank" rel="noreferrer" className="control mt-8" data-reveal>
          More on GitHub <span aria-hidden>↗</span>
          <NewTab />
        </a>
      </div>
    </Sheet>
  );
}

function PresentationSheet({ project: p, flip }: { project: FeaturedProject; flip: boolean }) {
  const titleId = `project-${p.sheet}`;
  return (
    <li data-draft-group data-project>
      <article aria-labelledby={titleId} className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
        <figure className={`lg:col-span-3 ${flip ? "lg:order-2" : ""}`}>
          <div className="relative aspect-[16/10] bg-paper-2">
            <svg
              aria-hidden
              data-wire
              viewBox="0 0 160 100"
              className="absolute inset-0 h-full w-full text-accent [--stroke:0.25]"
            >
              {p.wire.map(([x, y, w, h]) => (
                <rect key={`${x}-${y}`} className="draft-line" pathLength={1} x={x} y={y} width={w} height={h} />
              ))}
            </svg>
            <Image
              data-shot
              // Not lazy: the reveal mask would hide it from the browser's lazy-load check.
              loading="eager"
              fetchPriority="low"
              src={p.image}
              alt={p.imageAlt}
              sizes="(min-width: 1320px) 734px, (min-width: 1024px) 58vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <Boundary />
            <RegistrationMarks />
          </div>
          <figcaption className="label mt-4 flex flex-wrap justify-between gap-x-4 gap-y-1 text-ink-soft" data-label>
            <span>{p.source}</span>
            <span aria-hidden>1440 × 900</span>
          </figcaption>
        </figure>

        <div className="lg:col-span-2">
          <p className="label flex flex-wrap gap-x-4 gap-y-1" data-reveal>
            <span className="text-accent">{p.sheet}</span>
            <span className="text-ink-soft">{p.category}</span>
          </p>
          <h3 id={titleId} className="display mt-4 text-[clamp(2.5rem,5vw,4rem)]" data-reveal>
            {p.name}
          </h3>
          <p className="mt-6 text-lg leading-relaxed" data-reveal>
            {p.description}
          </p>

          <dl className="mt-6 border-t border-rule" data-reveal>
            <div className="border-b border-rule py-3">
              <dt className="label text-ink-soft">My part</dt>
              <dd className="mt-1 leading-relaxed">{p.contribution}</dd>
            </div>
            <div className="border-b border-rule py-3">
              <dt className="label text-ink-soft">Built with</dt>
              <dd className="mt-1 font-mono text-sm leading-relaxed">{p.stack.join(", ")}</dd>
            </div>
          </dl>

          <details className="group border-b border-rule" data-reveal>
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-2 font-mono text-sm transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
              <span>
                Case notes<span className="sr-only"> for {p.name}</span>
              </span>
              <span aria-hidden className="transition-transform duration-200 group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="space-y-4 pb-6 pt-2 leading-relaxed text-ink-soft">
              <p>{p.notes.approach}</p>
              <ul className="list-disc space-y-1 pl-5 marker:text-accent">
                {p.notes.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </details>

          <div className="mt-6 flex flex-wrap gap-4" data-reveal>
            <ProjectLinks project={p} />
          </div>
        </div>
      </article>
    </li>
  );
}

function ArchiveRow({ project: p }: { project: Project }) {
  return (
    <li
      className="grid gap-x-8 gap-y-4 border-b border-rule py-8 sm:grid-cols-[10rem_1fr] lg:grid-cols-[12rem_1fr_auto] lg:items-center"
      data-reveal
    >
      <Image
        src={p.image}
        alt={p.imageAlt}
        sizes="(min-width: 640px) 192px, 100vw"
        className="h-auto w-full max-w-xs self-start border border-rule"
      />
      <div>
        <p className="label flex flex-wrap gap-x-4 gap-y-1">
          <span className="text-accent">{p.sheet}</span>
          <span className="text-ink-soft">{p.category}</span>
        </p>
        <h4 className="mt-2 text-2xl font-medium">{p.name}</h4>
        <p className="mt-2 max-w-[60ch] leading-relaxed">{p.description}</p>
        {p.contribution && <p className="mt-2 max-w-[60ch] leading-relaxed text-ink-soft">{p.contribution}</p>}
        <p className="mt-2 font-mono text-sm text-ink-soft">{p.stack.join(", ")}</p>
      </div>
      <div className="flex flex-wrap gap-4 sm:col-start-2 lg:col-start-3">
        <ProjectLinks project={p} />
      </div>
    </li>
  );
}

function ProjectLinks({ project: p }: { project: Project }) {
  const all = [
    { label: "Live Demo", href: p.live },
    { label: "GitHub", href: p.github },
  ];
  return all.map(
    ({ label, href }) =>
      href && (
        <a key={label} href={href} target="_blank" rel="noreferrer" className="control">
          {label} <span aria-hidden>↗</span>
          <NewTab name={p.name} />
        </a>
      ),
  );
}

function NewTab({ name }: { name?: string }) {
  return <span className="sr-only">{name && `— ${name} `}(opens in a new tab)</span>;
}
