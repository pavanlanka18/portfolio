import { identity, sheetCount } from "@/data/content";
import { resumeHref } from "@/lib/resume";
import { Monogram } from "./Monogram";

/**
 * 01 — COVER SHEET. Built from grid, linework and type only.
 * The monogram drafts itself while the name and actions settle in.
 */
export function CoverSheet() {
  const [first, last] = identity.name.split(" ");

  return (
    <section
      id="top"
      data-hero
      data-sheet="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-8 pt-20 sm:px-8 md:px-12 md:pb-10 md:pt-24"
    >
      <div className="relative mx-auto flex w-full max-w-[1224px] flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-4 text-ink-soft">
          <p className="label" data-hero-reveal="label">
            01 — Cover Sheet
          </p>
          <p className="label hidden sm:block" data-hero-reveal="label">
            Sheet 01 of {sheetCount}
          </p>
        </div>

        <div className="grid flex-1 items-center gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="label mb-4 text-accent" data-hero-reveal="label">
              {identity.role}
            </p>

            <h1 id="hero-title" className="display text-[clamp(3.5rem,min(18vw,20svh),13rem)] lg:text-[clamp(6rem,min(14vw,20svh),13rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block" data-hero-reveal="fill">
                  {first}
                </span>
              </span>{" "}
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block pl-[0.6em] md:pl-[1.2em]" data-hero-reveal="fill">
                  {last}
                </span>
              </span>
            </h1>

            {/* Dimension line under the name */}
            <div className="mt-4 flex items-center gap-3 text-ink-soft" data-hero-reveal="structure">
              <span className="relative h-3 min-w-6 flex-1">
                <span data-rule className="absolute inset-x-0 top-1/2 h-px origin-left bg-rule" />
                <span className="absolute left-0 top-0 h-3 w-px bg-rule" />
                <span className="absolute right-0 top-0 h-3 w-px bg-rule" />
              </span>
              <span className="label max-w-[80%] text-right sm:max-w-none">{identity.tagline}</span>
            </div>

            <p className="mt-6 max-w-[36rem] text-lg leading-relaxed md:text-xl" data-hero-reveal="label">
              {identity.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-4" data-hero-reveal="label">
              <a href="#work" className="control">
                View Selected Work <span aria-hidden>↗</span>
              </a>
              {resumeHref && (
                <a href={resumeHref} download className="control">
                  Download Resume <span aria-hidden>↓</span>
                </a>
              )}
            </div>
          </div>

          <Monogram className="mx-auto w-[min(64vw,16rem)] md:w-80 lg:w-[clamp(20rem,min(32vw,48svh),30rem)]" />
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-end">
          <a
            href="#about"
            className="label group inline-flex min-h-11 items-center gap-3 text-ink-soft transition-colors hover:text-ink"
            data-hero-reveal="label"
          >
            <span aria-hidden className="inline-block h-8 w-px bg-current transition-transform group-hover:scale-y-125" />
            Scroll to draft
          </a>
          <TitleBlock />
        </div>
      </div>
    </section>
  );
}

function TitleBlock() {
  const rows: [string, string][] = [
    ["Project", "Portfolio"],
    ["Drawn by", identity.name],
    ["Discipline", "Full-Stack"],
    ["Sheet", `01 / ${sheetCount}`],
    ["Scale", "1 : 1"],
    ["Date", String(new Date().getFullYear())],
  ];
  return (
    <dl
      className="grid w-full grid-cols-2 border border-rule bg-paper text-ink sm:grid-cols-3 md:w-[26rem]"
      data-hero-reveal="structure"
    >
      {rows.map(([k, v]) => (
        <div key={k} className="-mb-px -mr-px border-b border-r border-rule px-3 py-2.5">
          <dt className="label text-ink-soft">{k}</dt>
          <dd className="mt-1 font-mono text-[0.8125rem]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
