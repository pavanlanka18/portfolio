import { projects, type Project } from "@/data/content";
import { DimensionLine, Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

/**
 * 05 — WORKING DRAWINGS (Projects). Each project is its own drawing sheet.
 * v1 display scope: name, short description, GitHub link.
 */
export function WorkingDrawings() {
  return (
    <Sheet id="work" labelledBy="work-title">
      <SheetHeading id="work" title="Work" headingId="work-title" />

      <ol className="border-t border-rule">
        {projects.map((p, i) => (
          <ProjectSheet key={p.sheet} project={p} index={i} />
        ))}
      </ol>
      <p className="label mt-4 text-ink-soft" data-label>
        Set of {String(projects.length).padStart(2, "0")} drawings · more at{" "}
        <a
          href="https://github.com/pavanlanka18"
          className="underline decoration-rule underline-offset-4 hover:text-accent"
          target="_blank"
          rel="noreferrer"
        >
          github.com/pavanlanka18
        </a>
      </p>
    </Sheet>
  );
}

function ProjectSheet({ project, index }: { project: Project; index: number }) {
  const path = project.github.replace(/^https?:\/\//, "");
  const titleId = `project-${index + 1}`;

  return (
    <li data-draft-group className="group relative border-b border-rule">
      <article
        aria-labelledby={titleId}
        className="relative isolate grid gap-6 py-10 transition-colors lg:grid-cols-12 lg:gap-8 md:py-14"
      >
        {/* Hover wash — like laying tracing paper over the sheet */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -inset-x-3 -z-10 bg-paper-2/0 transition-colors duration-300 group-hover:bg-paper-2/70 group-focus-within:bg-paper-2/70 md:-inset-x-6"
        />

        <div className="lg:col-span-2">
          <p className="label text-accent" data-label>
            {project.sheet}
          </p>
        </div>

        <div className="lg:col-span-6">
          <h3 id={titleId} className="display text-[clamp(2.25rem,5.5vw,4.25rem)]" data-reveal>
            {project.name}
          </h3>
          {/* Dimension line — draws to the width of the column */}
          <DimensionLine className="mt-4 text-rule" />
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-4">
          <p className="text-lg leading-relaxed text-ink-soft" data-reveal>
            {project.description}
          </p>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="label inline-flex w-fit items-center gap-3 border border-rule px-4 py-3 text-ink transition-colors hover:border-accent hover:text-accent after:absolute after:inset-0 after:content-['']"
            data-label
          >
            View on GitHub
            <span aria-hidden>↗</span>
            <span className="sr-only">— {project.name} (opens in a new tab)</span>
          </a>
          {/* Annotation that appears on hover */}
          <p
            aria-hidden
            className="label -mt-3 break-all text-ink-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
          >
            ↳ {path}
          </p>
        </div>
      </article>
    </li>
  );
}
