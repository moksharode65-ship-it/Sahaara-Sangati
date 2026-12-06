import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { SectionHeading } from "@/components/section-heading";
import { FIELD_NOTES } from "@/data/field-notes";

export const metadata: Metadata = {
  title: "News from the field",
  description:
    "Short, dated notes from Sahaara Sangati’s January 2023 Nallasopara field report and the Chandansar 2022–23 year report, with photographs and source references.",
  alternates: {
    canonical: "/news",
  },
};

function NoteIndex({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Notes in this archive" className={className}>
      <ol className="border-t border-rule">
        {FIELD_NOTES.map((note, index) => (
          <li key={note.slug} className="border-b border-rule">
            <a
              href={`#${note.slug}`}
              className="group flex items-start gap-3 py-3"
            >
              <span className="w-5 shrink-0 pt-0.5 text-[10px] font-semibold tabular-nums text-saffron">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                {note.dateTime ? (
                  <time
                    dateTime={note.dateTime}
                    className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-ink-soft"
                  >
                    {note.date}
                  </time>
                ) : (
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-ink-soft">
                    {note.date}
                  </span>
                )}
                <span className="mt-1 block text-[13px] leading-snug text-ink transition-colors group-hover:text-saffron">
                  {note.title}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function NewsPage() {
  return (
    <>
      <PageHero
        index="13"
        label="News"
        title="Notes from the field."
        intro="Dated records from the January 2023 Nallasopara report and the Chandansar 2022–23 year report. This is an archive, not a live feed."
      />

      <div className="border-b-2 border-ink bg-paper-deep/40">
        <div className="container-page flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
            {String(FIELD_NOTES.length).padStart(2, "0")} notes · 2022–23 · Two
            public reports
          </p>
          <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-6">
            <a
              href="/documents/community-report-2023.pdf"
              download
              className="inline-flex min-h-11 w-fit items-center text-[10px] font-semibold uppercase tracking-[0.15em] text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
            >
              Nallasopara report (PDF) ↓
            </a>
            <a
              href="/documents/chandansar-report-2022-23.pdf"
              download
              className="inline-flex min-h-11 w-fit items-center text-[10px] font-semibold uppercase tracking-[0.15em] text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
            >
              Chandansar report (PDF) ↓
            </a>
          </div>
        </div>
      </div>

      <section aria-label="Field notes archive">
        <div className="container-page py-12 md:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:sticky lg:top-32 lg:col-span-3 lg:self-start">
              <div className="lg:hidden">
                <details className="group border-2 border-ink bg-cream p-4 shadow-[4px_4px_0_var(--color-paper-dark)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.16em] [&::-webkit-details-marker]:hidden">
                    Jump to a note
                    <span
                      aria-hidden="true"
                      className="text-lg leading-none transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <NoteIndex className="mt-2" />
                </details>
              </div>

              <div className="hidden lg:block">
                <div className="flex items-baseline justify-between gap-4 pb-3">
                  <p className="eyebrow text-saffron">In this archive</p>
                  <p className="text-[10px] font-semibold tabular-nums text-ink-soft">
                    {String(FIELD_NOTES.length).padStart(2, "0")}
                  </p>
                </div>

                <NoteIndex />

                <div className="mt-7 border-2 border-ink bg-cream p-4 shadow-[4px_4px_0_var(--color-paper-dark)]">
                  <p className="eyebrow">Source documents</p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                    Both reports are public and available in full.
                  </p>
                  <div className="mt-3 flex flex-col gap-1">
                    <a
                      href="/documents/community-report-2023.pdf"
                      download
                      className="inline-flex min-h-11 items-center text-[11px] font-semibold leading-snug text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                    >
                      Nallasopara, January 2023 (PDF)
                    </a>
                    <a
                      href="/documents/chandansar-report-2022-23.pdf"
                      download
                      className="inline-flex min-h-11 items-center text-[11px] font-semibold leading-snug text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                    >
                      Chandansar, 2022–23 (PDF)
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <div className="flex items-baseline justify-between gap-4 border-b-2 border-ink pb-3">
                <p className="eyebrow text-saffron">The notes</p>
                <p className="hidden text-[10px] uppercase tracking-[0.14em] text-ink-soft sm:block">
                  Newest first, where dated
                </p>
              </div>

              {FIELD_NOTES.map((note, index) => (
                <article
                  key={note.slug}
                  id={note.slug}
                  className="scroll-mt-32 border-b border-rule py-9 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="tag">{note.kind}</span>
                    {note.dateTime ? (
                      <time
                        dateTime={note.dateTime}
                        className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft"
                      >
                        {note.date}
                      </time>
                    ) : (
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                        {note.date}
                      </span>
                    )}
                    <span className="ml-auto text-[10px] font-semibold tabular-nums text-saffron">
                      Note {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-3xl leading-[1.02] tracking-[-0.03em] sm:text-4xl">
                    {note.title}
                  </h2>
                  <p className="lede mt-3">{note.summary}</p>

                  {note.image && (
                    <Photo
                      className="mt-6"
                      src={note.image.src}
                      alt={note.image.alt}
                      caption={note.image.caption}
                      aspect={note.image.aspect}
                      sizes="(min-width: 1024px) 58vw, 100vw"
                    />
                  )}

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {note.body.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[15px] leading-relaxed text-ink-soft"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {note.highlight && (
                    <div className="mt-6 border-2 border-ink bg-flame-soft p-5 shadow-[4px_4px_0_var(--color-ink)]">
                      <p className="eyebrow text-ink-soft">The gift</p>
                      <p className="mt-2 font-display text-2xl leading-tight tracking-[-0.02em]">
                        {note.highlight}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 flex flex-col gap-3 border-t border-rule pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-lg text-[11px] leading-relaxed text-ink-soft">
                      Source: {note.source.document} · {note.source.pages}
                    </p>
                    <a
                      href={note.source.href}
                      download
                      className="inline-flex min-h-11 w-fit items-center text-[10px] font-semibold uppercase tracking-[0.16em] text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                    >
                      Open the source (PDF) ↓
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest text-paper">
        <div className="container-page py-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <SectionHeading index="—" label="The source" tone="dark" />
              <h2 className="display-md mt-5">
                Two public reports, in full.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/70">
                Read the source documents, or write to us if something needs
                correcting. Children and families are not named. Donor names
                appear only where the report already names them.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:col-start-9 lg:justify-end">
              <Link href="/resources" className="btn btn-paper">
                All documents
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
