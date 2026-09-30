import { identity, sheets } from "@/data/content";

/**
 * 01 — COVER SHEET. Built from grid, linework and type only.
 * Draft order: construction lines → title block frame → name → annotations.
 */
export function CoverSheet() {
  const year = new Date().getFullYear();
  const [first, last] = identity.name.split(" ");

  return (
    <section
      id="top"
      data-hero
      data-sheet="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-8 pt-20 sm:px-8 md:px-12 md:pb-10 md:pt-24"
    >
      <ConstructionLines />
      <CompassMark />

      <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-4 text-ink-soft">
          <p className="label" data-hero-reveal="label">
            01 — Cover Sheet
          </p>
          <p className="label hidden sm:block" data-hero-reveal="label">
            Sheet 01 of {String(sheets.length).padStart(2, "0")}
          </p>
        </div>

        <div className="flex flex-1 flex-col justify-center py-10 md:py-8">
          <p className="label mb-4 text-accent" data-hero-reveal="label">
            {identity.role} · {identity.secondary}
          </p>

          <h1 id="hero-title" className="display text-[clamp(3.5rem,min(18vw,20svh),13rem)]">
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
          <div className="mt-5 flex items-center gap-3 text-ink-soft" data-hero-reveal="structure">
            <span className="label shrink-0">A</span>
            <span className="relative h-3 flex-1">
              <span data-rule className="absolute inset-x-0 top-1/2 h-px origin-left bg-rule" />
              <span className="absolute left-0 top-0 h-3 w-px bg-rule" />
              <span className="absolute right-0 top-0 h-3 w-px bg-rule" />
            </span>
            <span className="label max-w-[60%] text-right sm:max-w-none">{identity.tagline}</span>
          </div>

          <div className="mt-8 max-w-[40rem] space-y-1 text-lg leading-relaxed text-ink-soft md:text-xl">
            {identity.intro.map((line) => (
              <p key={line} data-hero-reveal="label">
                {line}
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-end">
          <a
            href="#about"
            className="label group inline-flex items-center gap-3 text-ink-soft transition-colors hover:text-ink"
            data-hero-reveal="label"
          >
            <span aria-hidden className="inline-block h-8 w-px bg-current transition-transform group-hover:scale-y-125" />
            Scroll to draft
          </a>
          <TitleBlock year={year} />
        </div>
      </div>
    </section>
  );
}

function TitleBlock({ year }: { year: number }) {
  const rows: [string, string][] = [
    ["Project", "Portfolio"],
    ["Drawn by", identity.name],
    ["Discipline", identity.role],
    ["Sheet", `01 / ${String(sheets.length).padStart(2, "0")}`],
    ["Scale", "1 : 1"],
    ["Date", String(year)],
  ];
  return (
    <dl
      className="grid w-full grid-cols-2 border border-rule bg-paper/80 text-ink backdrop-blur-[2px] sm:grid-cols-3 md:w-[26rem]"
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

/** Faint construction lines behind the cover — purely decorative, 1px at any size. */
function ConstructionLines() {
  const x = "absolute h-px origin-left bg-current";
  const y = "absolute w-px origin-top bg-current";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 text-rule">
      <span data-rule className={`${x} inset-x-0 top-[18%]`} />
      <span data-rule className={`${x} inset-x-0 top-[78%]`} />
      <span data-rule="y" className={`${y} inset-y-0 left-[6%]`} />
      <span data-rule="y" className={`${y} inset-y-0 left-[64%] hidden md:block`} />
    </div>
  );
}

/** Compass mark, kept in its own square viewBox so circles stay circular. */
function CompassMark() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute right-[4%] top-[8%] h-[clamp(10rem,28vw,24rem)] w-[clamp(10rem,28vw,24rem)] text-rule"
      viewBox="0 0 200 200"
    >
      <circle className="draft-line" pathLength={1} cx="100" cy="100" r="96" strokeWidth={0.6} />
      <circle className="draft-line" pathLength={1} cx="100" cy="100" r="3" strokeWidth={0.6} />
      <line className="draft-line" pathLength={1} x1="100" y1="0" x2="100" y2="200" strokeWidth={0.6} />
      <line className="draft-line" pathLength={1} x1="0" y1="100" x2="200" y2="100" strokeWidth={0.6} />
    </svg>
  );
}
