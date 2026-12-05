import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { BOARD_MEMBERS } from "@/data/boardMembers";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Board",
  description:
    "The ten members who guide Sahaara Sangati, a registered public trust working in the Vasai–Virar region since 2002.",
};

export default function BoardPage() {
  return (
    <>
      <PageHero
        index="06"
        label="Governance"
        title="The people who hold the trust."
        intro="Sahaara Sangati is guided by a ten-member board. Some members first came to the organisation as beneficiaries — the trust was built with the people it serves."
      />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-4">
            <SectionHeading
              index="—"
              label="Board members"
              className="flex-1"
            />
            <p className="text-[10px] uppercase tracking-[0.14em] text-ink-soft">
              Ten members
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {BOARD_MEMBERS.map((member, index) => (
              <figure key={member.name}>
                <div className="plate">
                  <div className="portrait-warm relative aspect-[4/5] overflow-hidden bg-paper-deep">
                    <Image
                      src={member.img}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="font-display text-lg leading-tight tracking-[-0.02em]">
                    {member.name}
                  </span>
                  <span className="shrink-0 text-[10px] font-semibold tabular-nums text-saffron">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-forest text-paper">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <SectionHeading index="—" label="Governance" tone="dark" />
              <h2 className="mt-6 font-display text-3xl leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                A registered trust, with a public record.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/70">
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
              <dl className="grid grid-cols-2 border-t border-paper/20">
                {[
                  { label: "Registered trust", value: "2011" },
                  { label: "80G certified", value: "2016" },
                  { label: "Registration", value: ORG.registration },
                  { label: "Board members", value: "10" },
                ].map((fact, index) => (
                  <div
                    key={fact.label}
                    className={`py-5 ${
                      index % 2 === 0
                        ? "border-r border-paper/20 pr-5"
                        : "pl-5"
                    } ${index < 2 ? "border-b border-paper/20" : ""}`}
                  >
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-paper/70">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-display text-3xl tracking-[-0.03em] sm:text-4xl">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 border-t border-paper/20 pt-5">
                <p className="eyebrow text-saffron-light">
                  A note on the board
                </p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/70">
                  The organisation’s founding story records that many
                  beneficiaries grew in wisdom and stature and now hold
                  positions as trustees. That is not a marketing line; it is how
                  the trust was built.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-14 md:py-16">
          <div className="flex flex-col items-start justify-between gap-6 border-t border-rule pt-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-ink-soft">Questions</p>
              <h2 className="display-md mt-3">
                Write to the team.
              </h2>
            </div>
            <Link href="/contact" className="btn btn-outline">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
