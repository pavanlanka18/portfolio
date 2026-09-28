import { sheet, sheets, type SheetId } from "@/data/content";

/**
 * The opening mark for every sheet: a ruled line that drafts in, the sheet
 * number / name as an annotation, then the section title.
 */
export function SheetHeading({
  id,
  title,
  headingId,
}: {
  id: SheetId;
  title: string;
  headingId: string;
}) {
  const s = sheet(id);
  return (
    <header className="mb-14 md:mb-20">
      <DimensionLine className="text-rule" />
      <div className="mt-3 flex items-baseline justify-between gap-4 text-ink-soft">
        <p className="label" data-label>
          {s.no} — {s.name}
        </p>
        <p className="label hidden sm:block" data-label>
          Sheet {s.no} of {String(sheets.length).padStart(2, "0")}
        </p>
      </div>
      <h2
        id={headingId}
        data-reveal
        className="display mt-6 text-[clamp(2.75rem,8vw,6.5rem)]"
      >
        {title}
      </h2>
    </header>
  );
}

/**
 * A dimension line with end ticks. Drawn with CSS rather than a stretched
 * SVG so it stays exactly 1px at any width; [data-rule] lines scale in.
 */
export function DimensionLine({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`relative h-3 w-full ${className}`}>
      <span data-rule className="absolute inset-x-0 top-1/2 h-px origin-left bg-current" />
      <span data-label className="absolute left-0 top-0 h-3 w-px bg-current" />
      <span data-label className="absolute right-0 top-0 h-3 w-px bg-current" />
    </div>
  );
}

/** Consistent sheet container: gutters, max width, vertical rhythm. */
export function Sheet({
  id,
  labelledBy,
  children,
  className = "",
}: {
  id: string;
  labelledBy: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-sheet={id}
      data-draft-group
      className={`relative mx-auto w-full max-w-[1320px] scroll-mt-16 px-5 py-24 sm:px-8 md:px-12 md:py-36 ${className}`}
    >
      {children}
    </section>
  );
}

export function ContentRequired({ note }: { note: string }) {
  return (
    <p className="content-required" data-reveal>
      [CONTENT REQUIRED] — {note}
    </p>
  );
}
