import { elevation } from "@/data/content";
import { ContentRequired, Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

const windows = Array.from({ length: 3 }, (_, row) =>
  Array.from({ length: 6 }, (_, col) => ({ x: 158 + col * 88, y: 172 + row * 64 })),
)
  .flat()
  // leave room for the entrance
  .filter((w) => !(w.y > 290 && w.x > 330 && w.x < 430));

/**
 * 07 — ELEVATION. The payoff of the concept: the lines drafted across every
 * previous sheet resolve into a finished building, drawn as you scroll.
 */
export function Elevation() {
  return (
    <Sheet id="elevation" labelledBy="elevation-title">
      <SheetHeading id="elevation" title="Elevation" headingId="elevation-title" />

      <blockquote className="max-w-4xl text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.15]" data-reveal>
        “{elevation.statement}”
      </blockquote>

      <figure className="mt-16 md:mt-24">
        <svg
          data-scrub
          role="img"
          aria-label="Line drawing of a building elevation"
          className="h-auto w-full text-ink [&_.draft-line]:[stroke-width:0.8]"
          viewBox="0 0 800 420"
        >
          <g className="text-ink-soft">
            <line className="draft-line" pathLength={1} x1="120" y1="40" x2="680" y2="40" />
            <line className="draft-line" pathLength={1} x1="120" y1="32" x2="120" y2="48" />
            <line className="draft-line" pathLength={1} x1="680" y1="32" x2="680" y2="48" />
          </g>
          <line className="draft-line" pathLength={1} x1="0" y1="380" x2="800" y2="380" />
          <rect className="draft-line" pathLength={1} x="120" y="140" width="560" height="240" />
          <rect className="draft-line" pathLength={1} x="100" y="128" width="600" height="12" />
          <rect className="draft-line" pathLength={1} x="500" y="64" width="130" height="64" />
          <rect className="draft-line" pathLength={1} x="516" y="80" width="98" height="32" />
          {windows.map((w) => (
            <rect
              key={`${w.x}-${w.y}`}
              className="draft-line"
              pathLength={1}
              x={w.x}
              y={w.y}
              width="46"
              height="40"
            />
          ))}
          <rect className="draft-line" pathLength={1} x="366" y="300" width="68" height="80" />
          <line className="draft-line" pathLength={1} x1="400" y1="300" x2="400" y2="380" />
          <rect className="draft-line" pathLength={1} x="340" y="380" width="120" height="12" />
        </svg>
        <figcaption className="mt-4 flex justify-between gap-4 text-ink-soft">
          <span className="label">Front elevation</span>
          <span className="label">Scale 1 : 100</span>
        </figcaption>
      </figure>

      <div className="mt-16 max-w-2xl">
        <ContentRequired note="A personal reflection — who Pavan is beyond the work, in Pavan's own words." />
      </div>
    </Sheet>
  );
}
