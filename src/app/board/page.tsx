import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { BloomMotif } from "@/components/brand-motif";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { SectionHeading } from "@/components/section-heading";
import { BOARD_MEMBERS, type BoardMember } from "@/data/boardMembers";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Board",
  description:
    "The five members who guide Sahaara Sangati, a registered public trust working in the Vasai–Virar region since 2002.",
};

const TAG_TONES = [
  "bg-flame",
  "bg-grass",
  "bg-flame-soft",
  "bg-paper-dark",
  "bg-saffron-light",
];

function BoardPortrait({
  member,
  index,
}: {
  member: BoardMember;
  index: number;
}) {
  return (
    <figure className="group">
      <div className="relative border-2 border-ink bg-cream p-1.5 shadow-[5px_5px_0_var(--color-paper-dark)] transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-[7px_7px_0_var(--color-ink)]">
        <div className="portrait-warm relative aspect-[4/5] overflow-hidden border border-ink bg-paper-deep">
          <Image
            src={member.img}
            alt={`Portrait of ${member.name}`}
            fill
            sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span
            className={`absolute left-0 top-0 border-b-2 border-r-2 border-ink px-2 py-1 text-[9px] font-bold tabular-nums text-ink ${
              TAG_TONES[index % TAG_TONES.length]
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <figcaption className="mt-1.5 border-t-2 border-ink pt-2">
          <span className="block font-display text-base leading-tight tracking-[-0.02em] sm:text-[1.05rem]">
            {member.name}
          </span>
          <span className="mt-0.5 block text-[8px] font-semibold uppercase tracking-[0.15em] text-ink-soft">
            {member.role}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

const GOVERNANCE_FACTS = [
  { label: "Registered trust", value: "2011" },
  { label: "80G certified", value: "2016" },
  { label: "Registration", value: ORG.registration },
  { label: "Board members", value: "5" },
];

export default function BoardPage() {
  return (
    <>
      <PageHero
        index="06"
        label="Governance"
        title="The people who hold the trust."
        intro="Sahaara Sangati is guided by a five-member board. Some members first came to the organisation as beneficiaries — the trust was built with the people it serves."
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <div className="flex items-baseline gap-2 border-2 border-ink bg-flame px-4 py-3 shadow-[4px_4px_0_var(--color-ink)]">
            <span className="font-display text-4xl leading-none">5</span>
            <span className="max-w-[5.5rem] text-[9px] font-bold uppercase leading-snug tracking-[0.13em]">
              Members on the board
            </span>
          </div>
          <div className="flex items-center border-2 border-ink bg-cream px-4 py-3 shadow-[4px_4px_0_var(--color-grass)]">
            <span className="text-[9px] font-bold uppercase leading-snug tracking-[0.13em]">
              A public trust
              <br />
              registered in 2011
            </span>
          </div>
        </div>
      </PageHero>

      <section className="relative overflow-hidden border-b border-rule bg-cream">
        <BloomMotif className="pointer-events-none absolute -right-32 top-24 h-96 w-96 text-grass opacity-[0.1]" />

        <div className="container-page relative py-14 md:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-4">
            <SectionHeading
              index="—"
              label="The board"
              className="flex-1"
            />
            <p className="text-[10px] uppercase tracking-[0.14em] text-ink-soft">
              Five members · One trust
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="relative">
                <Photo
                  src="/images/founders.jpg"
                  alt="Vinny and Mini Varghese standing together beside a lake and green hills"
                  caption="Vinny and Mini Varghese, who began the work in 2002. Mini now serves on the board."
                  index="Fig. 01"
                  aspect="aspect-[4/5]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  priority
                />
                <div className="mt-5 max-w-[15rem] border-2 border-ink bg-flame p-4 shadow-[5px_5px_0_var(--color-ink)] sm:absolute sm:-right-5 sm:top-8 sm:mt-0 sm:rotate-2">
                  <p className="eyebrow">Since 2002</p>
                  <p className="mt-2 font-display text-2xl leading-tight tracking-[-0.02em]">
                    Two neighbours, one long walk.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
              <p className="eyebrow text-saffron">
                Where the board comes from
              </p>
              <h2 className="display-md mt-4">
                The trust was built with the people it serves.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
                The work began in 2002 with Vinny and Mini Varghese visiting
                families in nearby slums who were ill, abandoned or living
                without food and medicine. Many of the people the organisation
                walked with later took on responsibility for governing it.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                That is not a marketing line. Some board members first came to
                Sahaara Sangati as beneficiaries, and the organisation remains
                accountable to the communities it serves.
              </p>

              <div className="mt-8 border-l-2 border-flame pl-5">
                <p className="font-display text-2xl leading-snug tracking-[-0.02em]">
                  “Many who first came for help now sit on the board.”
                </p>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  Paraphrased from the founding story
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t-2 border-ink pt-6 md:mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-saffron">Portraits</p>
                <h2 className="display-md mt-2">Five people, five faces.</h2>
              </div>
              <p className="max-w-xs text-xs leading-relaxed text-ink-soft">
                The board meets to guide the trust, review the work and keep the
                organisation accountable to the families it walks alongside.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
              {BOARD_MEMBERS.map((member, index) => (
                <BoardPortrait
                  key={member.name}
                  member={member}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b-2 border-ink bg-berry text-paper">
        <BloomMotif className="pointer-events-none absolute -right-28 -top-24 h-[28rem] w-[28rem] text-paper opacity-[0.1] sm:h-[36rem] sm:w-[36rem]" />

        <div className="container-page relative py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4 text-paper/80">
                <span className="text-[11px] font-semibold text-flame-soft">
                  —
                </span>
                <span className="eyebrow">Governance</span>
                <span aria-hidden="true" className="h-px flex-1 bg-paper/20" />
              </div>
              <h2 className="mt-6 font-display text-3xl leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                A registered trust, with a public record.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/85">
                Sahaara Sangati was registered as a public trust in 2011 and
                received 80G certification in 2016. The January 2023 field
                report is available to read or download.
              </p>
              <a
                href="/documents/community-report-2023.pdf"
                download
                className="btn btn-paper mt-7"
              >
                Download the field report (PDF)
              </a>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <dl className="grid grid-cols-2 border-t border-paper/25">
                {GOVERNANCE_FACTS.map((fact, index) => (
                  <div
                    key={fact.label}
                    className={`py-5 ${
                      index % 2 === 0
                        ? "border-r border-paper/20 pr-5"
                        : "pl-5"
                    } ${
                      index < 2 ? "border-b border-paper/20" : ""
                    }`}
                  >
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-paper/80">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-display text-3xl tracking-[-0.03em] sm:text-4xl">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 border-t border-paper/25 pt-5">
                <p className="eyebrow text-flame-soft">A note on the board</p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/85">
                  The organisation’s founding story records that many
                  beneficiaries grew in wisdom and stature and now hold
                  positions as trustees. That is not a marketing line; it is how
                  the trust was built.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="motif-strip" />
      </section>

      <section className="relative overflow-hidden bg-flame text-ink">
        <BloomMotif className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 text-ink opacity-[0.08]" />
        <div className="container-page relative py-12 md:py-16">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Questions</p>
              <h2 className="display-md mt-3">Write to the team.</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/80">
                For governance documents or a question about the board, write
                to us directly. We will point you to the right record.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-dark">
                Contact
              </Link>
              <Link href="/resources" className="btn btn-outline">
                Resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
