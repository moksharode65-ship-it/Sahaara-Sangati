import Image from "next/image";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { SectionHeading } from "@/components/section-heading";
import { FIELD_NOTES, type FieldNote } from "@/data/field-notes";

const FEATURED_SLUG = "republic-day-chandansar";

type LatestFieldNotesProps = {
  index: string;
  variant?: "feature" | "compact";
  className?: string;
};

function NoteDate({
  note,
  className = "",
}: {
  note: FieldNote;
  className?: string;
}) {
  if (note.dateTime) {
    return (
      <time dateTime={note.dateTime} className={className}>
        {note.date}
      </time>
    );
  }

  return <span className={className}>{note.date}</span>;
}

export function LatestFieldNotes({
  index,
  variant = "feature",
  className = "",
}: LatestFieldNotesProps) {
  const latest = FIELD_NOTES.slice(0, 3);
  const lead =
    latest.find((note) => note.slug === FEATURED_SLUG) ?? latest[0];
  const secondary = latest.filter((note) => note.slug !== lead.slug);
  const headingId = `field-notes-${variant}-${index}`;

  if (variant === "compact") {
    return (
      <section
        aria-labelledby={headingId}
        className={`border-b border-rule bg-cream ${className}`}
      >
        <div className="container-page py-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHeading index={index} label="Field notes" />
              <h2 id={headingId} className="display-md mt-5">
                Notes from the reports.
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
                Short records from the Nallasopara field report and the
                Chandansar year report. Archive notes, not a live feed.
              </p>
              <div className="mt-5">
                <ArrowLink href="/news">All field notes</ArrowLink>
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <ol className="border-t-2 border-ink">
                {latest.map((note, noteIndex) => (
                  <li key={note.slug} className="border-b border-rule">
                    <Link
                      href={`/news#${note.slug}`}
                      className="group grid gap-2 py-4 transition-colors hover:text-saffron sm:grid-cols-12 sm:items-start sm:gap-4"
                    >
                      <span className="text-[10px] font-semibold tabular-nums text-saffron sm:col-span-1 sm:pt-1">
                        {String(noteIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:col-span-3 sm:block sm:pt-0.5">
                        <NoteDate
                          note={note}
                          className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft"
                        />
                        <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-ink-soft sm:mt-1 sm:block">
                          {note.kind}
                        </span>
                      </span>
                      <span className="sm:col-span-7">
                        <span className="block font-display text-xl tracking-[-0.02em] transition-colors group-hover:text-saffron">
                          {note.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                          {note.summary}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="hidden text-right text-ink-soft transition-transform group-hover:translate-x-1 group-hover:text-saffron sm:col-span-1 sm:block sm:pt-1"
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
    );
  }

  return (
    <section
      aria-labelledby={headingId}
      className={`border-b border-rule bg-cream ${className}`}
    >
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <SectionHeading index={index} label="Field notes" />
            <h2 id={headingId} className="display-md mt-5">
              Notes from the reports.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm leading-relaxed text-ink-soft">
              Short records from the Nallasopara field report and the
              Chandansar year report. Archive notes, not a live feed.
            </p>
            <div className="mt-5">
              <ArrowLink href="/news">All field notes</ArrowLink>
            </div>
          </div>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Link
            href={`/news#${lead.slug}`}
            className="group block border-2 border-ink bg-paper shadow-[6px_6px_0_var(--color-ink)] transition-transform hover:-translate-y-0.5 lg:col-span-7"
          >
            {lead.image && (
              <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-ink">
                <Image
                  src={lead.image.src}
                  alt={lead.image.alt}
                  fill
                  sizes="(min-width: 1024px) 54vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            )}
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="tag">{lead.kind}</span>
                <NoteDate
                  note={lead}
                  className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft"
                />
              </div>
              <h3 className="mt-4 font-display text-2xl leading-tight tracking-[-0.025em] transition-colors group-hover:text-saffron sm:text-3xl">
                {lead.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
                {lead.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-saffron">
                Read the note
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </div>
          </Link>

          <div className="flex flex-col border-2 border-ink bg-paper lg:col-span-5">
            {secondary.map((note, noteIndex) => (
              <Link
                key={note.slug}
                href={`/news#${note.slug}`}
                className={`group flex flex-1 flex-col justify-between p-5 transition-colors hover:bg-paper-deep/40 sm:p-6 ${
                  noteIndex < secondary.length - 1
                    ? "border-b-2 border-ink"
                    : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="tag">{note.kind}</span>
                  <NoteDate
                    note={note}
                    className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-xl leading-tight tracking-[-0.02em] transition-colors group-hover:text-saffron sm:text-2xl">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {note.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-saffron">
                  Read the note
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
