import type { Metadata } from "next";
import Link from "next/link";

import { PartnerForm } from "@/components/forms/partner-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Partner",
  description:
    "Partner with Sahaara Sangati through CSR, programme sponsorship, monthly ration, employee volunteering or in-kind support.",
};

const OPTIONS = [
  {
    title: "CSR programme support",
    body: "Fund a defined programme — community development, HIV care, awareness or training — with a scope and budget agreed in advance.",
  },
  {
    title: "Sponsor a balwadi",
    body: "Cover the running costs of a balwadi: learning materials, a teacher’s time, and the everyday things a classroom needs.",
  },
  {
    title: "Sponsor monthly ration",
    body: "Support a month of grocery provisions for families in crisis, including those living with HIV.",
  },
  {
    title: "Employee volunteering",
    body: "Bring a team for a structured day of service, or support a recurring skills-based volunteering arrangement.",
  },
  {
    title: "In-kind support",
    body: "Books, stationery, learning materials, equipment or professional services that a programme can actually use.",
  },
  {
    title: "Institutional collaboration",
    body: "Referrals, shared programmes, research or long-term collaboration with another organisation working in the region.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "You write",
    body: "Use the form with a short outline of your organisation and what you have in mind.",
  },
  {
    number: "02",
    title: "We reply",
    body: "We respond by email to understand fit, scope and any constraints on either side.",
  },
  {
    number: "03",
    title: "We agree the work",
    body: "Programme, budget, timeline and reporting are put in writing before anything begins.",
  },
];

export default function PartnerPage() {
  return (
    <>
      <PageHero
        index="02"
        label="Get involved · Partner"
        title="Partner."
        intro="A good partnership is specific. Not a logo on a banner, but a programme with a scope, a budget and a report at the end."
        breadcrumbs={[
          { label: "Get involved", href: "/get-involved" },
          { label: "Partner", href: "/get-involved/partner" },
        ]}
      />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <SectionHeading index="—" label="Ways to partner" />

              <div className="mt-8 border-t border-rule">
                {OPTIONS.map((option, index) => (
                  <div
                    key={option.title}
                    className="grid gap-3 border-b border-rule py-5 sm:grid-cols-12 sm:gap-5"
                  >
                    <span className="text-[10px] font-semibold tabular-nums text-saffron sm:col-span-1 sm:pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-xl tracking-[-0.02em] sm:col-span-4">
                      {option.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-ink-soft sm:col-span-7">
                      {option.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 grid gap-10 sm:grid-cols-2">
                <div>
                  <h2 className="font-display text-2xl tracking-[-0.02em]">
                    What you can expect
                  </h2>
                  <ul className="mt-4 border-t border-rule">
                    {[
                      "A registered public trust, Reg. No. E-7295",
                      "80G certification since 2016",
                      "A named programme and budget",
                      "A report on what was spent",
                      "A named contact for the partnership",
                    ].map((item) => (
                      <li
                        key={item}
                        className="border-b border-rule py-3 text-sm leading-relaxed text-ink-soft"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-display text-2xl tracking-[-0.02em]">
                    What we will not do
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    We will not use a photograph of a beneficiary to sell a
                    partnership, and we will not accept support that compromises
                    the privacy or dignity of the people we work with.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    If that matters to your organisation, we will probably work
                    well together.
                  </p>
                </div>
              </div>

              <div className="mt-12">
                <h2 className="font-display text-2xl tracking-[-0.02em]">
                  What happens next
                </h2>
                <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-3">
                  {STEPS.map((step) => (
                    <div key={step.number} className="border-t border-rule pt-4">
                      <span className="text-[10px] font-semibold tabular-nums text-saffron">
                        {step.number}
                      </span>
                      <h3 className="mt-2 font-display text-lg tracking-[-0.015em]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                        {step.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-6">
                <Link
                  href="/impact#field-record"
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                >
                  Read a field report
                </Link>
                <a
                  href={`mailto:${ORG.email}?subject=Partnership%20enquiry%20%E2%80%94%20Sahaara%20Sangati`}
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                >
                  Email the team
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <PartnerForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-14 md:py-16">
          <div className="flex flex-col items-start justify-between gap-6 border-t border-rule pt-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-ink-soft">Other ways to help</p>
              <h2 className="display-md mt-3">Give time, or give directly.</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/get-involved/volunteer" className="btn btn-outline">
                Volunteer
              </Link>
              <Link href="/donate" className="btn btn-solid">
                Give
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
