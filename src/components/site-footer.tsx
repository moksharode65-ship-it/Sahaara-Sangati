import Image from "next/image";
import Link from "next/link";

import { NAV_LINKS, ORG, PROGRAMS } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest text-paper">
      <div className="h-1.5 bg-flame" aria-hidden="true" />
      <div className="container-page">
        <div className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-5">
            <div className="flex items-start gap-4">
              <Image
                src="/images/logo-mark.png"
                alt=""
                width={640}
                height={665}
                sizes="64px"
                className="h-16 w-auto border-2 border-paper/25 bg-cream object-contain"
              />
              <div>
                <p className="font-display text-3xl tracking-[-0.03em] sm:text-4xl">
                  Sahaara{" "}
                  <span className="text-saffron-light">Sangati</span>
                </p>
                <p className="mt-2 font-hindi text-base text-paper/80" lang="hi">
                  {ORG.tagline}
                </p>
              </div>
            </div>
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-paper/80">
              A secular, non-governmental organisation working alongside
              families in the Vasai–Virar region since 2002. We dream. We care.
              We share.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/donate" className="btn btn-paper">
                Give
              </Link>
              <Link
                href="/get-support"
                className="inline-flex min-h-12 items-center border-b-2 border-paper/40 px-1 text-[10px] font-bold uppercase tracking-[0.16em] text-paper transition-colors hover:border-saffron-light hover:text-saffron-light"
              >
                Get support
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {ORG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/70 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-saffron-light hover:decoration-saffron-light"
                >
                  {social.label} ↗
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-7">
            <p className="eyebrow text-saffron-light">Explore</p>
            <ul className="mt-5 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/get-support"
                  className="text-sm text-paper/70 transition-colors hover:text-paper"
                >
                  Get support
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-paper/70 transition-colors hover:text-paper"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-saffron-light">Programs</p>
            <ul className="mt-5 space-y-2.5">
              {PROGRAMS.map((program) => (
                <li key={program.slug}>
                  <Link
                    href={`/programs/${program.slug}`}
                    className="text-sm leading-snug text-paper/70 transition-colors hover:text-paper"
                  >
                    {program.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-saffron-light">Write to us</p>
            <a
              href={`mailto:${ORG.email}`}
              className="mt-5 block break-words font-display text-xl tracking-[-0.01em] text-paper transition-colors hover:text-saffron-light"
            >
              {ORG.email}
            </a>
            <p className="mt-5 text-sm leading-relaxed text-paper/70">
              Naigaon, Vasai, Nallasopara, Chandansar and Virar.
              <br />
              Maharashtra, India.
            </p>
            <p className="mt-5 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-paper/70">
              Trust registered 2011
              <br />
              80G certified since 2016
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-paper/15 py-6 text-[10px] uppercase tracking-[0.14em] text-paper/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Sahaara Sangati · Reg. No. {ORG.registration}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-paper">
              Privacy
            </Link>
            <Link
              href="/accessibility"
              className="transition-colors hover:text-paper"
            >
              Accessibility
            </Link>
            <Link href="/faq" className="transition-colors hover:text-paper">
              Questions
            </Link>
            <Link
              href="/resources"
              className="transition-colors hover:text-paper"
            >
              Resources
            </Link>
            <a
              href={`mailto:${ORG.email}?subject=Photo%20or%20privacy%20concern`}
              className="transition-colors hover:text-paper"
            >
              Photo concern
            </a>
            <Link
              href="/site-index"
              className="transition-colors hover:text-paper"
            >
              Site index
            </Link>
            <a href="#main" className="transition-colors hover:text-paper">
              Back to top ↑
            </a>
            <span>Vasai–Virar, Maharashtra</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
