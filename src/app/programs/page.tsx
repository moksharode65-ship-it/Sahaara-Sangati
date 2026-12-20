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
    "HIV care and counselling, and awareness programmes across the Vasai–Virar region.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        index="02"
        label="Programs"
        title="What we do, and how."
        intro="Two programmes, one approach: meet the family where it is, provide what is missing, and keep walking until the support is no longer needed."
      />

      <nav aria-label="Programmes" className="border-b border-rule">
        <div className="container-page grid sm:grid-cols-2">
          {PROGRAMS.map((program, index) => (
            <a
              key={program.slug}
              href={`#${program.slug}`}
              className={`group flex items-baseline justify-between gap-3 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-saffron sm:px-5 sm:first:pl-0 sm:last:pr-0 lg:py-5 ${
                index === 0 ? "sm:border-r sm:border-rule" : ""
              }`}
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
                        className="btn btn-sm btn-outline"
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
                            Why no photo
                          </p>
                          <span className="flex h-14 w-14 items-center justify-center border border-paper/25 font-display text-xl text-paper/80">
                            SS
                          </span>
                        </div>

                        <div className="my-10">
                          <p className="font-display text-3xl leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                            No photo here — to protect people’s privacy.
                          </p>
                          <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/70">
                            People living with HIV can face stigma and harm if
                            they are identified. So we do not show their faces
                            or publish their names. In all our photographs,
                            faces are blurred.
                          </p>
                        </div>

                        <p className="border-t border-paper/15 pt-4 text-[10px] uppercase tracking-[0.15em] text-paper/70">
                          Privacy comes first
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
