import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLink } from "@/components/arrow-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Photo } from "@/components/photo";
import { SectionHeading } from "@/components/section-heading";
import { PROGRAM_CONTENT } from "@/data/programContent";
import { PROGRAMS } from "@/data/site";

type ProgramPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PROGRAMS.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = PROGRAMS.find((item) => item.slug === slug);

  if (!program) return {};

  return {
    title: program.name,
    description: `${program.subtitle} — ${program.description}`,
  };
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = PROGRAMS.find((item) => item.slug === slug);
  const content = PROGRAM_CONTENT[slug];

  if (!program || !content) notFound();

  const programIndex = PROGRAMS.findIndex((item) => item.slug === slug);
  const nextProgram = PROGRAMS[(programIndex + 1) % PROGRAMS.length];
  const isDark = Boolean(content.privacy);

  return (
    <>
      <section className="border-b border-rule">
        <div className="container-page py-12 md:py-16 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Programmes", href: "/programs" },
              {
                label: program.name,
                href: `/programs/${program.slug}`,
              },
            ]}
            className="mb-6"
          />
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="eyebrow text-saffron">
              Programme {program.number}
            </p>
            <Link
              href="/programs"
              className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
            >
              All programmes ↗
            </Link>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {program.location}
              </p>
              <h1 className="display-xl mt-3">{program.name}</h1>
              <p className="mt-3 font-display text-2xl leading-snug tracking-[-0.02em] text-saffron">
                {program.subtitle}
              </p>
              <p className="lede mt-6 max-w-2xl">{content.standfirst}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/donate" className="btn btn-solid">
                  Support this programme
                </Link>
                <Link
                  href="/get-involved/volunteer"
                  className="btn btn-outline"
                >
                  Volunteer
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              {content.heroImage ? (
                <Photo
                  src={content.heroImage.src}
                  alt={content.heroImage.alt}
                  caption={content.heroImage.caption}
                  index="Fig. 01"
                  aspect={content.heroImage.aspect}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  priority
                />
              ) : content.privacy ? (
                <div className="flex h-full min-h-[420px] flex-col justify-between bg-forest p-7 text-paper sm:p-9">
                  <div className="flex items-start justify-between gap-6">
                    <p className="eyebrow text-saffron-light">Privacy first</p>
                    <span className="flex h-12 w-12 items-center justify-center border border-paper/25 font-display text-lg text-paper/80">
                      SS
                    </span>
                  </div>

                  <div className="my-10">
                    <p className="font-display text-7xl leading-none tracking-[-0.05em] sm:text-8xl">
                      {content.privacy.stat}
                    </p>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/65">
                      {content.privacy.statLabel}
                    </p>
                  </div>

                  <p className="border-t border-paper/15 pt-4 text-[10px] uppercase leading-relaxed tracking-[0.15em] text-paper/70">
                    {content.privacy.note}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow text-ink-soft">At a glance</p>
                <dl className="mt-5 border-t border-rule">
                  <div className="border-b border-rule py-4">
                    <dt className="eyebrow text-ink-soft">Location</dt>
                    <dd className="mt-2 text-sm leading-relaxed">
                      {program.location}
                    </dd>
                  </div>
                  <div className="border-b border-rule py-4">
                    <dt className="eyebrow text-ink-soft">Who it serves</dt>
                    <dd className="mt-2">
                      <ul className="space-y-2 text-sm leading-relaxed text-ink-soft">
                        {content.serves.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div className="border-b border-rule py-4">
                    <dt className="eyebrow text-ink-soft">Part of</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink-soft">
                      One of four programmes working across the Vasai–Virar
                      region.
                    </dd>
                  </div>
                </dl>
                <Link
                  href="/programs"
                  className="mt-6 inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                >
                  All programmes ↗
                </Link>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <SectionHeading index="01" label="Why it exists" />
              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-ink-soft">
                {content.need.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-12">
                <SectionHeading index="02" label="What happens" />
                <ol className="mt-6 border-t border-rule">
                  {content.work.map((item, index) => (
                    <li
                      key={item.title}
                      className="grid gap-2 border-b border-rule py-5 sm:grid-cols-12 sm:gap-5"
                    >
                      <span className="text-[10px] font-semibold tabular-nums text-saffron sm:col-span-1 sm:pt-1">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-xl tracking-[-0.02em] sm:col-span-4">
                        {item.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-ink-soft sm:col-span-7">
                        {item.body}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`border-b border-rule ${
          isDark ? "bg-forest text-paper" : "bg-paper-deep/40"
        }`}
      >
        <div className="container-page py-14 md:py-20">
          {content.fieldNote.photo ? (
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-6">
                <Photo
                  src={content.fieldNote.photo.src}
                  alt={content.fieldNote.photo.alt}
                  caption={content.fieldNote.photo.caption}
                  index="Fig. 02"
                  aspect={content.fieldNote.photo.aspect}
                  sizes="(min-width: 1024px) 48vw, 100vw"
                />
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <p className="eyebrow text-saffron">
                  {content.fieldNote.label}
                </p>
                <h2 className="mt-4 font-display text-3xl leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                  {content.fieldNote.title}
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                  {content.fieldNote.body}
                </p>
                <div className="mt-7">
                  <ArrowLink href="/impact#field-record">
                    The field record
                  </ArrowLink>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-8">
                <p
                  className={`eyebrow ${
                    isDark ? "text-saffron-light" : "text-saffron"
                  }`}
                >
                  {content.fieldNote.label}
                </p>
                <h2
                  className={`mt-4 font-display text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl ${
                    isDark ? "text-paper" : ""
                  }`}
                >
                  {content.fieldNote.title}
                </h2>
                <p
                  className={`mt-5 max-w-2xl text-sm leading-relaxed ${
                    isDark ? "text-paper/65" : "text-ink-soft"
                  }`}
                >
                  {content.fieldNote.body}
                </p>
              </div>
              <div className="lg:col-span-3 lg:col-start-10 lg:text-right">
                <ArrowLink
                  href="/impact#field-record"
                  tone={isDark ? "dark" : "light"}
                >
                  The field record
                </ArrowLink>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <SectionHeading index="03" label="How to help" />
          <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="display-md">Keep this programme running.</h2>
            <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
              Time, money and institutional support do different things. All
              three keep the work going.
            </p>
          </div>

          <div className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-3">
            {content.help.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex flex-col bg-paper p-6 transition-colors hover:bg-cream sm:p-7 print:no-underline"
              >
                <span className="text-[10px] font-semibold tabular-nums text-saffron">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-4 font-display text-2xl tracking-[-0.02em] transition-colors group-hover:text-saffron">
                  {item.label}
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                  {item.note}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-6 text-sm text-ink-soft transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="print:hidden">
        <div className="container-page py-12 md:py-16">
          <Link
            href={`/programs/${nextProgram.slug}`}
            className="group grid gap-5 border-t border-rule pt-8 sm:grid-cols-12 sm:items-end"
          >
            <div className="sm:col-span-9">
              <p className="eyebrow text-ink-soft">Next programme</p>
              <p className="mt-3 font-display text-4xl tracking-[-0.03em] transition-colors group-hover:text-saffron sm:text-5xl">
                {nextProgram.name}
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                {nextProgram.subtitle}
              </p>
            </div>
            <p
              aria-hidden="true"
              className="text-2xl text-saffron sm:col-span-3 sm:text-right"
            >
              →
            </p>
          </Link>
        </div>
      </section>
    </>
  );
}
