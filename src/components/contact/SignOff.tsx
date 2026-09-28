import { identity, links } from "@/data/content";
import { Sheet, SheetHeading } from "@/components/drafting/SheetHeading";

/** 08 — SIGN-OFF (Contact / links / credits). */
export function SignOff() {
  const year = new Date().getFullYear();
  const channels = [
    { k: "Email", v: links.email, href: `mailto:${links.email}`, external: false },
    { k: "GitHub", v: links.github.replace(/^https?:\/\//, ""), href: links.github, external: true },
    { k: "LinkedIn", v: links.linkedin.replace(/^https?:\/\//, ""), href: links.linkedin, external: true },
  ];

  return (
    <Sheet id="contact" labelledBy="contact-title" className="pb-10 md:pb-12">
      <SheetHeading id="contact" title="Contact" headingId="contact-title" />

      <p className="max-w-3xl text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.15]" data-reveal>
        Have an idea on paper? Let&apos;s draw the next line together.
      </p>

      <ul className="mt-14 border-t border-rule md:mt-20">
        {channels.map((c) => (
          <li key={c.k} className="border-b border-rule" data-reveal>
            <a
              href={c.href}
              {...(c.external && { target: "_blank", rel: "noreferrer" })}
              className="group grid grid-cols-[6rem_1fr_auto] items-baseline gap-4 py-6 transition-colors hover:text-accent md:grid-cols-[10rem_1fr_auto] md:py-8"
            >
              <span className="label text-ink-soft group-hover:text-accent">{c.k}</span>
              <span className="break-all text-xl md:text-3xl">{c.v}</span>
              <span aria-hidden className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
              {c.external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>

      <footer className="mt-24 flex flex-col gap-3 text-ink-soft sm:flex-row sm:justify-between md:mt-36">
        <p className="label" data-label>
          © {year} {identity.name}
        </p>
        <p className="label" data-label>
          Built with Next.js, GSAP &amp; Lenis
        </p>
      </footer>
    </Sheet>
  );
}
