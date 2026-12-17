import type { Metadata } from "next";
import Link from "next/link";

import { LatestFieldNotes } from "@/components/latest-field-notes";
import { PageHero } from "@/components/page-hero";
import { PhotoGroup } from "@/components/photo-group";
import { SectionHeading } from "@/components/section-heading";
import { CHANDANSAR } from "@/data/chandansar";
import { GALLERY } from "@/data/gallery";
import { FIELD_RECORD } from "@/data/site";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "The verified record of Sahaara Sangati's work: 20+ years, around 150 people living with HIV, the NGO established in 2012, the January 2023 Nallasopara field report, and the Chandansar 2022–23 year report.",
};

const NUMBERS = [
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
    value: "2012",
    label: "NGO established",
    note: "Registered as an NGO",
  },
  {
    value: "5",
    label: "service areas",
    note: "Naigaon to Virar",
  },
  {
    value: "5",
    label: "board members",
    note: "Guiding the trust",
  },
  {
    value: "2011",
    label: "trust registered",
    note: "80G since 2016",
  },
];

const ARC = [
  {
    number: "01",
    title: "Emergency",
    body: "A hospital visit, medicine, food, and someone who does not disappear after the first week.",
  },
  {
    number: "02",
    title: "Stability",
    body: "Monthly ration and counselling while a family finds work, treats illness, and keeps children in school.",
  },
  {
    number: "03",
    title: "Independence",
    body: "The household can plan again. Support moves on to another family who needs it more.",
  },
  {
    number: "04",
    title: "Leadership",
    body: "Some of the people we walked with now serve as trustees of the trust that once helped them.",
  },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        index="03"
        label="Impact"
        title="The record."
        intro="We would rather report a small number accurately than a large number loosely. These are the figures the organisation can explain."
      />

      <section className="border-b border-rule">
        <div className="container-page py-12 md:py-16">
          <dl className="grid grid-cols-2 border-t border-rule md:grid-cols-3 lg:grid-cols-6">
            {NUMBERS.map((item, index) => (
              <div
                key={item.label}
                className={`border-b border-rule py-6 md:px-5 md:py-7 lg:border-b-0 ${
                  index % 2 === 0 ? "pr-4" : "pl-4"
                } ${index % 2 === 0 ? "md:border-r md:border-rule" : ""} ${
                  index % 3 !== 2 ? "md:border-r md:border-rule" : ""
                } ${index !== 5 ? "lg:border-r lg:border-rule" : ""} ${
                  index === 0 ? "md:pl-0 lg:pl-0" : ""
                } ${index === 5 ? "lg:pr-0" : ""}`}
              >
                <dt className="sr-only">{item.label}</dt>
                <dd className="font-display text-4xl leading-none tracking-[-0.04em] sm:text-5xl">
                  {item.value}
                </dd>
                <dd className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em]">
                  {item.label}
                </dd>
                <dd className="mt-1 text-[11px] text-ink-soft">{item.note}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 max-w-2xl text-xs leading-relaxed text-ink-soft">
            The 150 figure refers to people living with HIV supported along with
            their families, as described in the organisation’s current profile.
            The work began in 2002, the trust was registered in 2011, and the
            NGO was established in 2012.
          </p>
        </div>
      </section>

      <section className="bg-forest text-paper">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <SectionHeading
                index="—"
                label="What we count"
                tone="dark"
              />
              <h2 className="mt-6 font-display text-3xl leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                A number should survive a question.
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="space-y-5 text-sm leading-relaxed text-paper/65">
                <p>
                  The organisation-wide figures at the top of this page use
                  definitions we can explain: years of work, people living with
                  HIV, establishment and registration dates, service areas,
                  board members and governance milestones.
                </p>
                <p>
                  The Chandansar year report below is different. It records one
                  centre, one year, including event participation — so we
                  publish it as a separate 2022–23 record and do not add it to
                  the organisation-wide totals. A precise small number is more
                  useful than an impressive vague one.
                </p>
              </div>
              <div className="mt-8 border-t border-paper/15 pt-5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-paper/70">
                  Registration {`E-7295`} · Trust registered 2011 · 80G since
                  2016
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="field-record"
        className="scroll-mt-32 border-b border-rule bg-paper-deep/35"
      >
        <div className="container-page py-16 md:py-24">
          <SectionHeading index="04" label="Field record" />

          <PhotoGroup
            className="mt-10"
            index="Fig. 01"
            caption={GALLERY.ration4.caption}
            photos={[
              {
                src: GALLERY.ration4.src,
                alt: GALLERY.ration4.alt,
                aspect: "aspect-[16/9]",
                className: "col-span-2 sm:col-span-6",
                sizes: "(min-width: 1280px) 1200px, 100vw",
              },
              {
                src: GALLERY.ration2.src,
                alt: GALLERY.ration2.alt,
                aspect: "aspect-[4/3]",
                className: "col-span-1 sm:col-span-3",
                sizes: "(min-width: 640px) 45vw, 50vw",
              },
              {
                src: GALLERY.ration3.src,
                alt: GALLERY.ration3.alt,
                aspect: "aspect-[4/3]",
                className: "col-span-1 sm:col-span-3",
                sizes: "(min-width: 640px) 45vw, 50vw",
              },
              {
                src: GALLERY.ration1.src,
                alt: GALLERY.ration1.alt,
                aspect: "aspect-[3/4]",
                className: "col-span-1 sm:col-span-2",
                sizes: "(min-width: 640px) 30vw, 50vw",
              },
              {
                src: GALLERY.ration5.src,
                alt: GALLERY.ration5.alt,
                aspect: "aspect-[3/4]",
                className: "col-span-1 sm:col-span-2",
                sizes: "(min-width: 640px) 30vw, 50vw",
              },
              {
                src: GALLERY.ration6.src,
                alt: GALLERY.ration6.alt,
                aspect: "aspect-[3/4]",
                className: "col-span-1 sm:col-span-2",
                sizes: "(min-width: 640px) 30vw, 50vw",
              },
              {
                src: GALLERY.ration7.src,
                alt: GALLERY.ration7.alt,
                aspect: "aspect-[16/7]",
                className: "col-span-2 sm:col-span-6",
                sizes: "(min-width: 1280px) 1200px, 100vw",
              },
            ]}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="eyebrow text-saffron">January 2023</p>
              <h2 className="display-md mt-4">
                Community Development Program, Nallasopara.
              </h2>
              <p className="lede mt-4">
                A month from the organisation’s field report. The work is
                ordinary and specific: a class on a mat, a kite, a meeting, a
                bag of ration.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <ol className="border-t border-rule">
                {FIELD_RECORD.map((item) => (
                  <li
                    key={item.number}
                    className="border-b border-rule py-4"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="shrink-0 text-[10px] font-semibold tabular-nums text-saffron">
                        {item.number}
                      </span>
                      <div>
                        <h3 className="font-display text-lg tracking-[-0.015em]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-rule pt-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-ink-soft">Source document</p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
                Community Development Program, Nallasopara — report for January
                2023. The photographs on this page are from Sahaara Sangati’s
                own archive.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/documents/community-report-2023.pdf"
                download
                className="btn btn-outline"
              >
                Download the report (PDF)
              </a>
              <Link href="/resources" className="btn btn-outline">
                Governance and documents
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="world-aids-day"
        className="scroll-mt-32 border-b border-rule bg-cream"
      >
        <div className="container-page py-16 md:py-20">
          <SectionHeading index="—" label="World AIDS Day" />

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display-md lg:col-span-7">
              A rally and a street play, 1 December 2022.
            </h2>
            <p className="text-sm leading-relaxed text-ink-soft lg:col-span-5">
              On World AIDS Day, the team walked through Virar and Nalasopara
              with placards and performed a street play. The photographs below
              are from the day.
            </p>
          </div>

          <PhotoGroup
            className="mt-10"
            index="Fig. 02"
            caption={GALLERY.rally1.caption}
            photos={[
              {
                src: GALLERY.rally1.src,
                alt: GALLERY.rally1.alt,
                aspect: "aspect-[16/9]",
                className: "col-span-2 sm:col-span-6",
                sizes: "(min-width: 1280px) 1200px, 100vw",
              },
              {
                src: GALLERY.rally2.src,
                alt: GALLERY.rally2.alt,
                aspect: "aspect-[4/3]",
                className: "col-span-1 sm:col-span-2",
                sizes: "(min-width: 640px) 30vw, 50vw",
              },
              {
                src: GALLERY.rally3.src,
                alt: GALLERY.rally3.alt,
                aspect: "aspect-[4/3]",
                className: "col-span-1 sm:col-span-2",
                sizes: "(min-width: 640px) 30vw, 50vw",
              },
              {
                src: GALLERY.rally4.src,
                alt: GALLERY.rally4.alt,
                aspect: "aspect-[4/3]",
                className: "col-span-1 sm:col-span-2",
                sizes: "(min-width: 640px) 30vw, 50vw",
              },
              {
                src: GALLERY.rally5.src,
                alt: GALLERY.rally5.alt,
                aspect: "aspect-[16/7]",
                className: "col-span-2 sm:col-span-6",
                sizes: "(min-width: 1280px) 1200px, 100vw",
              },
            ]}
          />
        </div>
      </section>

      <section
        id="chandansar"
        className="on-color scroll-mt-32 border-b-2 border-ink bg-grass text-ink"
      >
        <div className="container-page py-16 md:py-24">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">Programme report</p>
            <span className="tag">2022–23</span>
            <span className="tag">Chandansar</span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display-lg lg:col-span-7">
              A full year at the second centre.
            </h2>
            <p className="text-[15px] leading-relaxed text-ink lg:col-span-5">
              {CHANDANSAR.standfirst}
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CHANDANSAR.facts.map((fact) => (
              <div
                key={fact.label}
                className="border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_var(--color-ink)] sm:p-5"
              >
                <dt className="sr-only">{fact.label}</dt>
                <dd className="font-display text-3xl leading-none tracking-[-0.04em] sm:text-5xl">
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

          <p className="mt-5 max-w-3xl text-xs leading-relaxed text-ink">
            Every figure above describes the 2022–23 year at Chandansar, as
            recorded by the centre. These are not current counts and are not
            added to the organisation-wide figures at the top of this page.
          </p>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <h3 className="font-display text-3xl tracking-[-0.03em]">
                What the year contained.
              </h3>
              <ol className="mt-6 border-t-2 border-ink">
                {CHANDANSAR.story.map((item, index) => (
                  <li
                    key={item.title}
                    className="border-b border-ink/30 py-4"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-[10px] font-bold tabular-nums text-ink">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h4 className="font-display text-xl tracking-[-0.02em]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-2 pl-7 text-[13px] leading-relaxed text-ink">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t-2 border-ink pt-6 sm:flex-row sm:items-end">
            <p className="max-w-xl text-xs leading-relaxed text-ink">
              Source:{" "}
              <cite className="not-italic">
                Sahaara Sangati — Chandansar yearly report, 2022–2023
              </cite>
              . The web edition excludes the report’s final contact and bank
              details page.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/documents/chandansar-report-2022-23.pdf"
                download
                className="btn btn-dark"
              >
                Download the report
              </a>
              <Link href="/resources" className="btn btn-outline">
                Documents
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FIELD NOTES ──────────────────────────────────────── */}
      <LatestFieldNotes index="05" variant="compact" />

      <section className="border-b border-rule">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4 lg:pr-8">
              <SectionHeading index="06" label="The long arc" />
              <h2 className="display-md mt-6">
                From emergency to independence.
              </h2>
              <p className="lede mt-4">
                The monthly ration was never meant to be permanent. As families
                became independent, it moved to other families who needed it.
              </p>
            </div>

            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
              {ARC.map((stage) => (
                <div
                  key={stage.number}
                  className="border-t border-rule pt-5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl tracking-[-0.02em]">
                      {stage.title}
                    </h3>
                    <span className="text-[10px] font-semibold tabular-nums text-saffron">
                      {stage.number}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {stage.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-16 md:py-20">
          <div className="flex flex-col items-start justify-between gap-6 border-t border-rule pt-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-ink-soft">Next</p>
              <h2 className="display-md mt-3">The work continues.</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
                You can support a programme directly, or write to us with a
                question about any figure on this page.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/donate" className="btn btn-solid">
                Give
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Ask a question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
