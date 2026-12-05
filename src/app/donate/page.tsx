import type { Metadata } from "next";
import Link from "next/link";

import { DonationForm } from "@/components/forms/donation-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Sahaara Sangati's work in the Vasai–Virar region. Request verified bank details and 80G receipt information by email.",
};

const USES = [
  {
    title: "Monthly ration",
    body: "Grocery provisions for a family in crisis, including families living with HIV.",
  },
  {
    title: "Medical support",
    body: "Hospital visits, medicine collection and follow-up for people without support.",
  },
  {
    title: "Balwadi materials",
    body: "Books, notebooks, mats, stationery and the everyday costs of a learning space.",
  },
  {
    title: "School materials",
    body: "Bags, uniforms, books and fees that keep a child in school for another year.",
  },
  {
    title: "Training and stipends",
    body: "Life-skills sessions, adult literacy, vocational training and job placement support.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Write to us",
    body: "Use the form to tell us the amount and what you would like to support.",
  },
  {
    number: "02",
    title: "We reply",
    body: "We send the trust’s verified bank details and the information needed for your receipt.",
  },
  {
    number: "03",
    title: "You transfer",
    body: "Make the transfer through your bank, then share the reference with us by email.",
  },
  {
    number: "04",
    title: "Receipt",
    body: "Ask for an 80G receipt and we will send one for your records.",
  },
];

export default function DonatePage() {
  return (
    <>
      <PageHero
        index="03"
        label="Get involved · Give"
        title="Give."
        intro="The gift that matters most is the unglamorous one: a month of ration, a set of notebooks, a hospital visit someone can actually make."
      />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <SectionHeading index="—" label="What a gift pays for" />

              <div className="mt-8 border-t border-rule">
                {USES.map((use, index) => (
                  <div
                    key={use.title}
                    className="grid gap-2 border-b border-rule py-5 sm:grid-cols-12 sm:gap-5"
                  >
                    <span className="text-[10px] font-semibold tabular-nums text-saffron sm:col-span-1 sm:pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-xl tracking-[-0.02em] sm:col-span-4">
                      {use.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-ink-soft sm:col-span-7">
                      {use.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 bg-forest p-7 text-paper sm:p-9">
                <p className="eyebrow text-saffron-light">Tax exemption</p>
                <p className="mt-4 font-display text-2xl leading-snug tracking-[-0.02em] sm:text-3xl">
                  80G certified since 2016.
                </p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/70">
                  Donations to Sahaara Sangati are eligible for deduction under
                  Section 80G of the Income Tax Act. Ask for a receipt and we
                  will send one for your records.
                </p>
                <p className="mt-5 border-t border-paper/15 pt-4 text-[10px] uppercase tracking-[0.16em] text-paper/70">
                  Registered public trust · Reg. No. {ORG.registration}
                </p>
              </div>

              <div className="mt-12">
                <h2 className="font-display text-2xl tracking-[-0.02em]">
                  How giving works
                </h2>
                <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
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

              <div className="mt-12 border-l-2 border-saffron pl-5">
                <h2 className="font-display text-2xl leading-snug tracking-[-0.02em]">
                  Why we do not publish bank details here.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
                  A public page is easy to copy. To prevent misdirection, we
                  send the trust’s verified transfer details directly in reply
                  to your enquiry. You will always be writing to a real person
                  at {ORG.email}.
                </p>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-6">
                <Link
                  href="/impact"
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                >
                  See the record
                </Link>
                <a
                  href={`mailto:${ORG.email}?subject=Donation%20enquiry%20%E2%80%94%20Sahaara%20Sangati`}
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                >
                  Email the team
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <DonationForm />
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
              <h2 className="display-md mt-3">Time and partnership matter too.</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/get-involved/volunteer" className="btn btn-outline">
                Volunteer
              </Link>
              <Link href="/get-involved/partner" className="btn btn-outline">
                Partner
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
