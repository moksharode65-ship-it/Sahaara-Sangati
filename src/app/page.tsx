import Image from "next/image";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { BloomMotif } from "@/components/brand-motif";
import { SectionHeading } from "@/components/section-heading";
import { GALLERY } from "@/data/gallery";
import { ORG, PROGRAMS } from "@/data/site";

const LEDGER = [
  {
    value: "15+",
    label: "years of work",
    note: "Work began in 2002",
  },
  {
    value: "100+",
    label: "people living with HIV",
    note: "Along with their families",
  },
  {
    value: "4",
    label: "service areas",
    note: "Virar, Vasai, Nallasopara, Naigaon",
  },
  {
    value: "5",
    label: "board members",
    note: "Guiding the trust",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-rule">
        <BloomMotif className="pointer-events-none absolute -right-36 -top-40 h-[38rem] w-[38rem] text-flame opacity-[0.1] lg:h-[46rem] lg:w-[46rem]" />
        <div className="container-page relative pb-16 pt-10 md:pb-20 md:pt-14 lg:pb-24">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6 lg:pr-8">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-10 bg-saffron" />
                <p className="eyebrow text-ink-soft">
                  Vasai–Virar · Since 2002
                </p>
              </div>

              <h1 className="display-xl mt-9 uppercase">
                Sahaara <span className="text-leaf">Sangati</span>
              </h1>

              <p className="mt-5 font-display text-2xl leading-snug text-ink-soft sm:text-3xl">
                {ORG.strapline}
              </p>

              <div className="mt-7 border-l-2 border-saffron pl-5">
                <p className="font-display text-xl uppercase leading-tight tracking-[0.04em] text-ink sm:text-2xl">
                  {ORG.taglineEnglish}
                </p>
                <p
                  className="mt-2 font-hindi text-xl leading-relaxed text-saffron sm:text-2xl"
                  lang="hi"
                >
                  {ORG.tagline}
                </p>
              </div>

              <p className="lede mt-5 max-w-xl">
                Sahaara Sangati walks alongside families in Virar, Vasai,
                Nallasopara and Naigaon — through illness, stigma, poverty, and
                the slow work of becoming independent again.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/donate" className="btn btn-solid">
                  Support the work
                </Link>
                <Link href="/about" className="btn btn-outline">
                  Read our story
                </Link>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                Need support for yourself or your family?{" "}
                <Link
                  href="/get-support"
                  className="text-saffron underline decoration-saffron/35 underline-offset-4 transition-colors hover:text-ink"
                >
                  Start here
                </Link>
                .
              </p>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-rule pt-5 text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                <span>Reg. No. {ORG.registration}</span>
                <span>Trust registered 2011</span>
                <span>80G since 2021</span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pt-6">
              <figure>
                <div className="border-2 border-ink bg-cream p-2 shadow-[7px_7px_0_var(--color-ink)]">
                  <div className="relative aspect-[4/3] overflow-hidden border border-ink bg-paper-deep">
                    <Image
                      src={GALLERY.ration4.src}
                      alt={GALLERY.ration4.alt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 flex gap-3 text-[11px] leading-relaxed text-ink-soft">
                  <span className="shrink-0 font-semibold tabular-nums text-saffron">
                    Fig. 01
                  </span>
                  <span>{GALLERY.ration4.caption}</span>
                </figcaption>
              </figure>

              <div className="mt-6 grid grid-cols-[1.08fr_1fr] gap-4 sm:gap-5">
                <figure className="pin self-start border-2 border-ink bg-cream p-2 shadow-[5px_5px_0_var(--color-paper-dark)]">
                  <div className="relative aspect-[4/5] overflow-hidden border border-ink bg-paper-deep">
                    <Image
                      src={GALLERY.ration5.src}
                      alt={GALLERY.ration5.alt}
                      fill
                      sizes="(min-width: 1024px) 23vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-[9px] font-semibold uppercase leading-snug tracking-[0.13em] text-ink-soft">
                    Ration distribution, Sahaara Sangati centre
                  </figcaption>
                </figure>

                <div className="flex flex-col gap-4 sm:gap-5">
                  <figure className="border-2 border-ink bg-grass p-2 shadow-[5px_5px_0_var(--color-ink)]">
                    <div className="relative aspect-[4/3] overflow-hidden border border-ink bg-paper-deep">
                      <Image
                        src="/images/field/balwadi.jpg"
                        alt="Children writing in notebooks on a mat during an outdoor balwadi session"
                        fill
                        sizes="(min-width: 1024px) 22vw, 48vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-[9px] font-semibold uppercase leading-snug tracking-[0.13em] text-ink">
                      Balwadi session · Dumping Ground
                    </figcaption>
                  </figure>

                  <div className="flex flex-1 flex-col justify-between border-2 border-ink bg-berry p-4 text-paper shadow-[5px_5px_0_var(--color-flame)] sm:p-5">
                    <div>
                      <p className="eyebrow text-flame-soft">The record</p>
                      <p className="mt-3 font-display text-3xl leading-none tracking-[-0.04em]">
                        100+
                      </p>
                      <p className="mt-1 text-[10px] font-semibold uppercase leading-snug tracking-[0.13em] text-paper/80">
                        People living with HIV, along with their families
                      </p>
                    </div>
                    <Link
                      href="/impact"
                      className="btn btn-sm btn-paper mt-4 w-full"
                    >
                      The field record
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="motif-strip" />
      </section>

      {/* ── LEDGER ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b-2 border-ink bg-flame text-ink">
        <BloomMotif className="pointer-events-none absolute -bottom-36 -right-24 h-96 w-96 text-ink opacity-[0.08]" />
        <div className="container-page relative py-8 md:py-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="eyebrow">The record, in brief</p>
            <p className="text-[10px] uppercase tracking-[0.13em] text-ink/80">
              Taken from the organisation’s own account
            </p>
          </div>

          <dl className="mt-6 grid grid-cols-2 border-t-2 border-ink md:grid-cols-4">
            {LEDGER.map((item, index) => (
              <div
                key={item.label}
                className={`py-5 md:px-7 md:py-6 ${
                  index % 2 === 0 ? "pr-4" : "pl-4"
                } ${
                  index < 2 ? "border-b border-ink/35 md:border-b-0" : ""
                } ${
                  index !== 3 ? "md:border-r md:border-ink/35" : ""
                } ${index === 0 ? "md:pl-0" : ""}`}
              >
                <dt className="font-display text-5xl leading-none tracking-[-0.04em]">
                  {item.value}
                </dt>
                <dd className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em]">
                  {item.label}
                </dd>
                <dd className="mt-1 text-[11px] leading-snug text-ink/80">
                  {item.note}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── WHO WE ARE ───────────────────────────────────────── */}
      <section className="border-b border-rule">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <SectionHeading index="01" label="Who we are" />
              <div className="mt-10 hidden lg:block">
                <p className="font-display text-7xl leading-none tracking-[-0.05em] text-saffron/75">
                  2002
                </p>
                <p className="mt-3 max-w-[10rem] text-[10px] uppercase leading-relaxed tracking-[0.14em] text-ink-soft">
                  The year two neighbours began visiting families in the slums
                  nearby
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 lg:col-start-5">
              <h2 className="display-md">
                We began with hospital visits. We stayed for the long recovery.
              </h2>

              <div className="mt-8 grid gap-7 sm:grid-cols-2">
                <p className="text-[15px] leading-relaxed text-ink-soft">
                  In 2002, Vinny and Mini Varghese began visiting people in
                  nearby slums who were ill, abandoned by their families, and
                  living without food or medicine. They took them to government
                  hospitals, collected prescriptions, and delivered monthly
                  ration.
                </p>
                <p className="text-[15px] leading-relaxed text-ink-soft">
                  More than fifteen years later, the organisation supports
                  around 100 people living with HIV, along with their families,
                  through continuous care. Many who first came for help now sit
                  on the organisation’s board.
                </p>
              </div>

              <div className="mt-9">
                <ArrowLink href="/about">The full story</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS INDEX ───────────────────────────────────── */}
      <section className="border-b border-rule">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4 lg:pr-8">
              <SectionHeading index="02" label="What we do" />
              <h2 className="display-md mt-6">
                Four ways we stay alongside.
              </h2>
              <p className="lede mt-4 max-w-sm">
                Each programme answers a different part of the same problem:
                health, learning, confidence and income.
              </p>
              <div className="mt-7">
                <ArrowLink href="/programs">See the programmes</ArrowLink>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="border-t border-rule">
                {PROGRAMS.map((program) => (
                  <li key={program.slug} className="border-b border-rule">
                    <Link
                      href={`/programs/${program.slug}`}
                      className="group grid gap-2 py-6 transition-colors hover:text-saffron sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:py-7"
                    >
                      <span className="text-[11px] font-semibold tabular-nums text-saffron sm:col-span-1">
                        {program.number}
                      </span>
                      <div className="sm:col-span-5">
                        <h3 className="font-display text-2xl tracking-[-0.02em] transition-colors group-hover:text-saffron sm:text-[1.7rem]">
                          {program.name}
                        </h3>
                        <p className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                          {program.location}
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-soft sm:col-span-5">
                        {program.subtitle}. {program.description}
                      </p>
                      <span
                        aria-hidden="true"
                        className="hidden text-right text-lg text-ink-soft transition-transform group-hover:translate-x-1 group-hover:text-saffron sm:col-span-1 sm:block"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── GET INVOLVED ─────────────────────────────────────── */}
      <section>
        <div className="container-page py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-6">
            <div>
              <SectionHeading index="03" label="Take part" />
              <h2 className="display-md mt-5">
                There is a place for you here.
              </h2>
            </div>
            <ArrowLink href="/get-involved">All ways to help</ArrowLink>
          </div>

          <div className="grid md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Volunteer",
                body: "Teach, tutor, help at a balwadi, or bring a professional skill to the office.",
                href: "/get-involved/volunteer",
                cta: "Apply to volunteer",
              },
              {
                number: "02",
                title: "Partner",
                body: "Support a programme through CSR, sponsor a balwadi, or organise employee volunteering.",
                href: "/get-involved/partner",
                cta: "Start a partnership",
              },
              {
                number: "03",
                title: "Give",
                body: "Fund the ordinary costs: ration, medicine and school materials.",
                href: "/donate",
                cta: "See giving details",
              },
            ].map((item, index) => (
              <Link
                key={item.number}
                href={item.href}
                className={`group border-b border-rule py-7 transition-colors hover:bg-paper-deep/50 md:border-b-0 md:px-7 md:py-8 ${
                  index < 2 ? "md:border-r" : ""
                } ${index === 0 ? "md:pl-0" : ""} ${
                  index === 2 ? "md:pr-0" : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[10px] font-semibold tabular-nums text-saffron">
                    {item.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-ink-soft transition-transform group-hover:translate-x-1 group-hover:text-saffron"
                  >
                    →
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl tracking-[-0.02em] group-hover:text-saffron">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.body}
                </p>
                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-soft">
                  {item.cta}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
