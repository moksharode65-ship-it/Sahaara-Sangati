import Image from "next/image";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { BloomMotif } from "@/components/brand-motif";
import { LatestFieldNotes } from "@/components/latest-field-notes";
import { Photo } from "@/components/photo";
import { SectionHeading } from "@/components/section-heading";
import { CHANDANSAR } from "@/data/chandansar";
import { ORG, PROGRAMS } from "@/data/site";

const LEDGER = [
  {
    value: "20+",
    label: "years of work",
    note: "Work began in 2002",
  },
  {
    value: "150",
    label: "people living with HIV",
    note: "Along with their families",
  },
  {
    value: "5",
    label: "service areas",
    note: "Naigaon to Virar",
  },
  {
    value: "10",
    label: "board members",
    note: "Guiding the trust",
  },
];

const MOVEMENTS = [
  {
    number: "01",
    title: "Listen",
    body: "We start with what a family says it needs — not with a programme we have already decided to run.",
  },
  {
    number: "02",
    title: "Walk alongside",
    body: "Hospital visits, medicine, monthly ration, school materials: the ordinary costs that keep a household steady.",
  },
  {
    number: "03",
    title: "Equip",
    body: "Balwadis, tuition, adult literacy, life-skills and training, so that the next step does not depend on us.",
  },
  {
    number: "04",
    title: "Step back",
    body: "The aim is independence. When a family is ready, the support moves to someone else who needs it.",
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
                Sahaara Sangati walks alongside families in Naigaon, Vasai,
                Nallasopara, Chandansar and Virar — through illness, stigma,
                poverty, and the slow work of becoming independent again.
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
                <span>80G since 2016</span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pt-6">
              <figure>
                <div className="border-2 border-ink bg-cream p-2 shadow-[7px_7px_0_var(--color-ink)]">
                  <div className="relative aspect-[4/3] overflow-hidden border border-ink bg-paper-deep">
                    <Image
                      src="/images/school-bags.jpg"
                      alt="Children and volunteers holding new school bags distributed by Sahaara Sangati in Nallasopara"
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
                  <span>
                    School bags for children at Nallasopara, before the academic
                    year. From the organisation’s archive.
                  </span>
                </figcaption>
              </figure>

              <div className="mt-6 grid grid-cols-[1.08fr_1fr] gap-4 sm:gap-5">
                <figure className="pin self-start border-2 border-ink bg-cream p-2 shadow-[5px_5px_0_var(--color-paper-dark)]">
                  <div className="relative aspect-[4/5] overflow-hidden border border-ink bg-paper-deep">
                    <Image
                      src="/images/field/community-circle.jpg"
                      alt="Women and children seated in a circle on mats during a community session"
                      fill
                      sizes="(min-width: 1024px) 23vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-[9px] font-semibold uppercase leading-snug tracking-[0.13em] text-ink-soft">
                    A community circle, Nallasopara
                  </figcaption>
                </figure>

                <div className="flex flex-col gap-4 sm:gap-5">
                  <figure className="border-2 border-ink bg-grass p-2 shadow-[5px_5px_0_var(--color-ink)]">
                    <div className="relative aspect-[4/3] overflow-hidden border border-ink bg-paper-deep">
                      <Image
                        src="/images/field/kites.jpg"
                        alt="Children holding up coloured paper kites made for Makar Sankranti"
                        fill
                        sizes="(min-width: 1024px) 22vw, 48vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-[9px] font-semibold uppercase leading-snug tracking-[0.13em] text-ink">
                      Makar Sankranti · 2023
                    </figcaption>
                  </figure>

                  <div className="flex flex-1 flex-col justify-between border-2 border-ink bg-berry p-4 text-paper shadow-[5px_5px_0_var(--color-flame)] sm:p-5">
                    <div>
                      <p className="eyebrow text-flame-soft">The record</p>
                      <p className="mt-3 font-display text-3xl leading-none tracking-[-0.04em]">
                        150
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
                  More than two decades later, the organisation supports
                  around 150 people living with HIV, along with their families,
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

          <div className="mt-14 grid gap-6 sm:grid-cols-12">
            <Photo
              className="sm:col-span-5"
              src="/images/field/balwadi.jpg"
              alt="Children writing in notebooks during an outdoor balwadi session"
              caption="A balwadi session on a mat beside the community, with the Sahaara Sangati banner behind."
              index="Fig. 02"
              aspect="aspect-[4/3]"
              sizes="(min-width: 640px) 40vw, 100vw"
            />
            <Photo
              className="sm:col-span-4 sm:mt-12"
              src="/images/field/kites.jpg"
              alt="Children holding up coloured paper kites made for Makar Sankranti"
              caption="Makar Sankranti kites made by children, January 2023."
              index="Fig. 03"
              aspect="aspect-[4/3]"
              sizes="(min-width: 640px) 30vw, 100vw"
            />
            <Photo
              className="sm:col-span-3 sm:mt-24"
              src="/images/field/ration.jpg"
              alt="Women holding ration packets at a distribution supported by Rise Against Hunger India"
              caption="Monthly ration distribution, supported by Rise Against Hunger India."
              index="Fig. 04"
              aspect="aspect-[4/3]"
              sizes="(min-width: 640px) 24vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* ── PULL QUOTE ───────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-forest text-paper">
        <BloomMotif className="pointer-events-none absolute -right-24 -top-24 h-[26rem] w-[26rem] text-flame opacity-[0.16] sm:h-[34rem] sm:w-[34rem]" />
        <div className="container-page relative py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <SectionHeading
                index="—"
                label="From the founding story"
                tone="dark"
              />
              <p className="mt-6 max-w-[11rem] text-xs leading-relaxed text-paper/70">
                Paraphrased from the organisation’s own account of its history.
              </p>
            </div>

            <div className="lg:col-span-8 lg:col-start-5">
              <p className="font-display text-3xl leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                Many who first came for help now sit on the board.
              </p>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-paper/70">
                Families once supported with ration and medicine became
                independent, educated their children, and in some cases took on
                the responsibility of governing the trust that helped them.
              </p>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="motif-strip" />
      </section>

      {/* ── APPROACH ─────────────────────────────────────────── */}
      <section className="border-b border-rule">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4 lg:pr-10">
              <SectionHeading index="03" label="How change happens" />
              <h2 className="display-md mt-6">
                Four movements, repeated for as long as it takes.
              </h2>
            </div>

            <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:col-span-8 lg:pl-4">
              {MOVEMENTS.map((movement) => (
                <div
                  key={movement.number}
                  className="border-t border-rule pt-5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl tracking-[-0.02em]">
                      {movement.title}
                    </h3>
                    <span className="text-[10px] font-semibold tabular-nums text-saffron">
                      {movement.number}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {movement.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FIELD RECORD ─────────────────────────────────────── */}
      <section className="border-b border-rule bg-paper-deep/45">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-8">
            <div className="lg:col-span-6">
              <Photo
                src="/images/field/women-safety.jpg"
                alt="Participants at a women's safety stakeholders' meeting in Vasai, January 2023"
                caption="Stakeholders’ meeting on women’s safety, Vasai, 31 January 2023."
                index="Fig. 05"
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 48vw, 100vw"
              />
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <SectionHeading index="04" label="From the field" />
              <h2 className="display-md mt-6">
                January 2023, Nallasopara.
              </h2>
              <p className="lede mt-4">
                A month from the Community Development Program report: classes
                under a tarpaulin, kites on the ground, a meeting about safety,
                and ration for families who needed it.
              </p>

              <ul className="mt-7 border-t border-rule">
                {[
                  "Balwadi sessions at Dumping Ground and Ekta Nagar",
                  "Life-skills sessions with adolescent girls",
                  "Women’s safety stakeholders’ meeting, Vasai",
                  "Republic Day, Makar Sankranti and the Gujarat mission",
                ].map((item) => (
                  <li
                    key={item}
                    className="border-b border-rule py-3 text-sm text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <ArrowLink href="/impact#field-record">
                  Read the field record
                </ArrowLink>
                <a
                  href="/documents/community-report-2023.pdf"
                  download
                  className="btn btn-sm btn-outline btn-download"
                >
                  Download the report (PDF)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CHANDANSAR 2022–23 ───────────────────────────────── */}
      <section id="chandansar" className="on-color scroll-mt-32 bg-flame text-ink">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow">Second centre</p>
                <span className="tag">2022–23</span>
              </div>
              <h2 className="display-lg mt-5">
                A year at Chandansar.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/90">
                Twenty-five preschool children and fifty study-class children.
                A health camp that helped ninety-one people apply for Ayushman
                cards and thirty-two for eShram cards. One year, recorded in the
                centre’s own report.
              </p>
              <p className="mt-4 max-w-md text-[13px] leading-relaxed text-ink/90">
                These are 2022–23 figures, not current counts. The report is
                published here without its final contact and bank-details page.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/impact#chandansar" className="btn btn-dark">
                  Read the year record
                </Link>
                <a
                  href="/documents/chandansar-report-2022-23.pdf"
                  download
                  className="btn btn-outline"
                >
                  Download the report
                </a>
              </div>
              <p className="mt-4 text-[10px] uppercase tracking-[0.14em] text-ink/90">
                PDF · 15 pages · 3.7 MB · English
              </p>
            </div>

            <div className="lg:col-span-8">
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {CHANDANSAR.facts.slice(0, 4).map((fact) => (
                  <div
                    key={fact.label}
                    className="border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_var(--color-ink)]"
                  >
                    <dt className="sr-only">{fact.label}</dt>
                    <dd className="font-display text-4xl leading-none tracking-[-0.04em]">
                      {fact.value}
                    </dd>
                    <dd className="mt-2 text-[10px] font-bold uppercase leading-snug tracking-[0.12em]">
                      {fact.label}
                    </dd>
                    <dd className="mt-1 text-[11px] leading-snug text-ink-soft">
                      {fact.note}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 grid grid-cols-12 gap-5 sm:gap-7">
                <Photo
                  className="col-span-12 sm:col-span-7"
                  src={CHANDANSAR.images.preschool.src}
                  alt={CHANDANSAR.images.preschool.alt}
                  caption={CHANDANSAR.images.preschool.caption}
                  index="Fig. 06"
                  aspect="aspect-[3/2]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <Photo
                  className="col-span-12 sm:col-span-5"
                  src={CHANDANSAR.images.republic.src}
                  alt={CHANDANSAR.images.republic.alt}
                  caption={CHANDANSAR.images.republic.caption}
                  index="Fig. 07"
                  aspect="aspect-[4/3]"
                  sizes="(min-width: 1024px) 26vw, 100vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FIELD NOTES ──────────────────────────────────────── */}
      <LatestFieldNotes index="05" />

      {/* ── GET INVOLVED ─────────────────────────────────────── */}
      <section>
        <div className="container-page py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-6">
            <div>
              <SectionHeading index="06" label="Take part" />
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
                body: "Fund the ordinary costs: ration, medicine, school materials and training.",
                href: "/donate",
                cta: "Request giving details",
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
