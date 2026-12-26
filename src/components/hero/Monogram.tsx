// Outer ring graduations every 10°, longer every 30°. Rounded so server and client markup match.
const ticks = Array.from({ length: 36 }, (_, i) => {
  const a = (i * Math.PI) / 18;
  const inner = i % 3 === 0 ? 172 : 178;
  const at = (r: number) => [200 + r * Math.cos(a), 200 + r * Math.sin(a)].map((n) => n.toFixed(2));
  const [x1, y1] = at(inner);
  const [x2, y2] = at(184);
  return `M${x1} ${y1}L${x2} ${y2}`;
}).join("");

/**
 * A PL monogram set out with compass and straightedge inside the cover's
 * technical circle. No portrait asset exists, so none is implied.
 * `data-depth` layers drift by that many pixels with the pointer.
 */
export function Monogram({ className = "" }: { className?: string }) {
  const line = { className: "draft-line", pathLength: 1 };
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={`overflow-visible ${className}`}>
      <defs>
        <pattern id="pl-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="var(--accent)" strokeWidth="1" opacity="0.4" />
        </pattern>
      </defs>

      {/* Technical circle and axes */}
      <g className="text-ink-soft" data-depth="3">
        <circle {...line} cx="200" cy="200" r="184" />
        <path {...line} d="M200 4V396" opacity="0.4" />
        <path {...line} d="M4 200H396" opacity="0.4" />
        <path d={ticks} fill="none" stroke="currentColor" data-hero-reveal="label" />
      </g>

      {/* Construction guides: cap height, baseline, stems and bowl circles */}
      <g className="hidden text-accent opacity-50 sm:block" data-depth="6">
        <path {...line} d="M48 110H352" />
        <path {...line} d="M48 290H352" />
        <path {...line} d="M100 64V336" />
        <path {...line} d="M130 64V336" />
        <path {...line} d="M216 64V336" />
        <path {...line} d="M246 64V336" />
        <path {...line} d="M300 64V336" />
        <circle {...line} cx="153" cy="160" r="50" />
        <circle {...line} cx="153" cy="160" r="22" />
        <path {...line} d="M216 206L300 290" />
      </g>

      {/* The letters */}
      <g className="text-ink [--stroke:2]" data-depth="10">
        <g data-hero-reveal="label" fill="url(#pl-hatch)" fillRule="evenodd">
          <path d="M100 290V110H153a50 50 0 0 1 0 100H130V290ZM130 138V182H153a22 22 0 0 0 0-44Z" />
          <path d="M216 110H246V262H300V290H216Z" />
        </g>
        <path {...line} d="M100 290V110H153a50 50 0 0 1 0 100H130V290Z" />
        <path {...line} d="M130 138H153a22 22 0 0 1 0 44H130Z" />
        <path {...line} d="M216 110H246V262H300V290H216Z" />
      </g>

      {/* Dimensions, coordinates and registration marks */}
      <g className="hidden text-ink-soft sm:block" data-depth="6">
        <path {...line} d="M100 322H300M100 317V327M300 317V327" />
        <path {...line} d="M72 110V290M67 110H77M67 290H77" />
        <g data-hero-reveal="label" fill="currentColor" className="font-mono text-[9px]">
          <text x="200" y="338" textAnchor="middle">200</text>
          <text x="62" y="200" textAnchor="middle" transform="rotate(-90 62 200)">180</text>
          <text x="176" y="98">R 50</text>
          <text x="308" y="104">CAP</text>
          <text x="308" y="302">BASE</text>
          <text x="206" y="48">X 200  Y 016</text>
        </g>
      </g>
      <path
        data-hero-reveal="label"
        d="M16 16h16M24 8v16M368 16h16M376 8v16M16 384h16M24 376v16M368 384h16M376 376v16"
        fill="none"
        stroke="var(--accent)"
      />
    </svg>
  );
}
