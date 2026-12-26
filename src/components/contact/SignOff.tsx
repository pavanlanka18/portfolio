import { identity, links, sheetCount } from "@/data/content";
import { resumeHref } from "@/lib/resume";
import { Boundary, RegistrationMarks, Sheet, SheetHeading } from "@/components/drafting/SheetHeading";
import { CopyEmail } from "./CopyEmail";

/** 07 — SIGN-OFF (Contact). The set closes with a signed title block. */
export function SignOff() {
  const signOff: [string, string][] = [
    ["Drawn by", identity.name],
    ["Built with", "Next.js, GSAP, Lenis"],
    ["Sheet", `${sheetCount} / ${sheetCount}`],
    ["Status", `Issued ${new Date().getFullYear()}`],
  ];

  return (
    <Sheet id="contact" labelledBy="contact-title" className="pb-8 md:pb-12">
      <SheetHeading id="contact" title="Contact" headingId="contact-title" />

      <p className="max-w-3xl text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.15]" data-reveal>
        Have an idea on paper? Let&apos;s draw the next line together.
      </p>

      <div className="mt-12 md:mt-16" data-reveal>
        <a
          href={`mailto:${links.email}`}
          className="group inline-block py-2 text-[clamp(1.375rem,5.2vw,4rem)] font-medium leading-tight tracking-tight text-accent [overflow-wrap:anywhere]"
        >
          <span className="draw-underline pb-1">{links.email}</span>
        </a>
        <div className="mt-6 flex flex-wrap gap-4">
          <CopyEmail email={links.email} />
          <a href={links.github} target="_blank" rel="noreferrer" className="control">
            GitHub <span aria-hidden>↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="control">
            LinkedIn <span aria-hidden>↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          {resumeHref && (
            <a href={resumeHref} download className="control">
              Download Resume <span aria-hidden>↓</span>
            </a>
          )}
        </div>
      </div>

      <footer data-draft-group className="relative mt-20 bg-paper md:mt-32">
        <Boundary />
        <RegistrationMarks />
        <div className="flex flex-wrap items-end justify-between gap-6 p-6 md:p-8">
          <p className="display text-[clamp(2.5rem,8vw,6rem)]" data-reveal>
            {identity.name}
          </p>
          <a href="#top" className="control" data-reveal>
            Back to top <span aria-hidden>↑</span>
          </a>
        </div>
        <dl className="grid grid-cols-2 border-t border-rule md:grid-cols-4" data-reveal>
          {signOff.map(([k, v]) => (
            <div
              key={k}
              className="border-rule p-4 even:border-l max-md:nth-[n+3]:border-t md:px-8 md:not-first:border-l"
            >
              <dt className="label text-ink-soft">{k}</dt>
              <dd className="mt-1 font-mono text-[0.8125rem]">{v}</dd>
            </div>
          ))}
        </dl>
      </footer>
    </Sheet>
  );
}
