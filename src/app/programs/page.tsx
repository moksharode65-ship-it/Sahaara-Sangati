import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { SectionHeading } from "@/components/section-heading";
import { PROGRAMS } from "@/data/site";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Community development, HIV care and counselling, awareness programmes, and training for self-reliance across the Vasai–Virar region.",
};

const EVERYDAY_WORK = [
  "Balwadis",
  "Tuition classes",
  "Adult literacy",
  "Women’s empowerment",
  "Teenager’s life-skills sessions",
  "Job placements",
  "Medical support",
  "Awareness programmes",
];

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        index="02"
        label="Programs"
        title="What we do, and how."
        intro="Four programmes, one approach: meet the family where it is, provide what is missing, and keep walking until the support is no longer needed."
      />

      <nav aria-label="Programmes" className="border-b border-rule">
        <div className="container-page grid sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((program, index) => (
            <a
              key={program.slug}
              href={`#${program.slug}`}
              className={`group flex items-baseline justify-between gap-3 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-saffron sm:px-5 lg:py-5 ${
                index < 2 ? "border-b border-rule lg:border-b-0" : ""
              } ${
                index % 2 === 0 ? "sm:border-r sm:border-rule" : ""
              } ${index < 3 ? "lg:border-r lg:border-rule" : ""} ${
                index === 0 ? "sm:pl-0 lg:pl-0" : ""
              } ${index === 3 ? "lg:pr-0" : ""}`}
            >
              <span className="flex items-baseline gap-3">
                <span className="text-saffron">{program.number}</span>
                {program.name}
              </span>
              <span
                aria-hidden="true"
                className="text-ink-soft transition-transform group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          ))}
        </div>
      </nav>

      <div>
        {PROGRAMS.map((program, index) => {
          const reversed = index % 2 === 1;

          return (
            <section
              key={program.slug}
              id={program.slug}
              className="relative scroll-mt-32 overflow-hidden border-b border-rule"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 right-3 select-none font-display text-[10rem] leading-none tracking-[-0.06em] text-flame opacity-[0.12] sm:right-8 lg:text-[14rem]"
              >
                {program.number}
              </span>
              <div className="container-page relative py-14 md:py-20 lg:py-24">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
                  <div
                    className={`lg:col-span-7 ${
                      reversed ? "lg:order-2 lg:col-start-6" : ""
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <SectionHeading
                        index={program.number}
                        label={program.location}
                        className="flex-1"
                      />
                    </div>

                    <h2 className="display-md mt-6">{program.name}</h2>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-saffron">
                      {program.subtitle}
                    </p>

                    <p className="lede mt-5 max-w-2xl">
                      {program.description}
                    </p>

                    <ul className="mt-8 grid gap-x-8 border-t border-rule sm:grid-cols-2">
                      {program.points.map((point) => (
                        <li
                          key={point}
                          className="border-b border-rule py-3 text-sm text-ink-soft"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <ArrowLink href={`/programs/${program.slug}`}>
                        Read the full programme
                      </ArrowLink>
                      <Link
                        href="/get-involved"
                        className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                      >
                        Support this programme
                      </Link>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      reversed ? "lg:order-1 lg:col-start-1" : ""
                    }`}
                  >
                    {program.image ? (
                      <Photo
                        src={program.image.src}
                        alt={program.image.alt}
                        caption={program.image.caption}
                        index={`Fig. 0${index + 1}`}
                        aspect={program.image.aspect ?? "aspect-[4/3]"}
                        sizes="(min-width: 1024px) 40vw, 100vw"
                      />
                    ) : (
                      <div className="flex min-h-[420px] flex-col justify-between bg-forest p-8 text-paper sm:p-10">
                        <div className="flex items-start justify-between gap-6">
                          <p className="eyebrow text-saffron-light">
                            Privacy first
                          </p>
                          <span className="flex h-14 w-14 items-center justify-center border border-paper/25 font-display text-xl text-paper/80">
                            SS
                          </span>
                        </div>

                        <div className="my-10">
                          <p className="font-display text-3xl leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                            No photograph here, by design.
                          </p>
                          <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/70">
                            Families living with HIV have reason to fear
                            exposure. A photograph can identify a person,
                            a household, a child’s school. So we do not publish
                            one. Their dignity comes before our documentation.
                          </p>
                        </div>

                        <p className="border-t border-paper/15 pt-4 text-[10px] uppercase tracking-[0.15em] text-paper/70">
                          Dignity before documentation
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="border-b border-rule bg-paper-deep/40">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <SectionHeading index="05" label="Also part of the week" />
              <h2 className="display-md mt-6">
                The work between the programmes.
              </h2>
              <p className="lede mt-4 max-w-sm">
                These are not side projects. They are the daily texture of the
                four programmes above.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="border-t border-rule">
                {EVERYDAY_WORK.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-baseline justify-between gap-4 border-b border-rule py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[10px] font-semibold tabular-nums text-saffron">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-xl tracking-[-0.02em] sm:text-2xl">
                        {item}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-16 md:py-20">
          <div className="flex flex-col items-start justify-between gap-6 border-t border-rule pt-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-ink-soft">Next</p>
              <h2 className="display-md mt-3">
                Help keep a programme running.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/donate" className="btn btn-solid">
                Give
              </Link>
              <Link href="/get-involved/volunteer" className="btn btn-outline">
                Volunteer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
