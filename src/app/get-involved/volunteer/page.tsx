import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { VolunteerForm } from "@/components/forms/volunteer-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Volunteer with Sahaara Sangati in the Vasai–Virar region: teaching, tuition, balwadi support, event days, communications and more.",
};

const ROLES = [
  {
    title: "Teaching and tuition",
    body: "Support school subjects, homework or spoken English with small groups of children.",
  },
  {
    title: "Balwadi support",
    body: "Help with learning activities, reading, play and the daily rhythm of a balwadi session.",
  },
  {
    title: "Event days",
    body: "Help plan and run celebrations, awareness days, sports or distribution days.",
  },
  {
    title: "Communications and design",
    body: "Photography (with consent), writing, design, translation or documentation.",
  },
  {
    title: "Administration",
    body: "Records, coordination, scheduling and the unglamorous work that keeps a programme running.",
  },
  {
    title: "Professional skills",
    body: "Health, law, finance, counselling or another skill that could strengthen the organisation.",
  },
];

const ASKS = [
  "Reliability: arrive when you say you will.",
  "Patience: change here is measured in years, not weeks.",
  "Privacy: no names or photographs of beneficiaries without consent.",
  "Respect: the community is not a backdrop for your experience.",
];

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        index="01"
        label="Get involved · Volunteer"
        title="Volunteer."
        intro="The most useful volunteers are not the ones with the most free time. They are the ones who keep coming back."
        breadcrumbs={[
          { label: "Get involved", href: "/get-involved" },
          { label: "Volunteer", href: "/get-involved/volunteer" },
        ]}
      />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <SectionHeading index="—" label="What volunteers do" />

              <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {ROLES.map((role, index) => (
                  <div key={role.title} className="border-t border-rule pt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-xl tracking-[-0.02em]">
                        {role.title}
                      </h2>
                      <span className="text-[10px] font-semibold tabular-nums text-saffron">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {role.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 grid gap-10 sm:grid-cols-2">
                <div>
                  <h2 className="font-display text-2xl tracking-[-0.02em]">
                    What we ask
                  </h2>
                  <ul className="mt-4 border-t border-rule">
                    {ASKS.map((ask) => (
                      <li
                        key={ask}
                        className="border-b border-rule py-3 text-sm leading-relaxed text-ink-soft"
                      >
                        {ask}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-display text-2xl tracking-[-0.02em]">
                    Where
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    Our work takes place across {ORG.areas.join(", ")}. Tell us
                    where you are based and how far you can travel.
                  </p>
                  <div className="mt-5">
                    <ArrowLink href="/contact">Ask about a location</ArrowLink>
                  </div>
                </div>
              </div>

              <div className="mt-12 border-l-2 border-saffron pl-5">
                <p className="font-display text-2xl leading-snug tracking-[-0.02em]">
                  A weekly hour kept for a year is worth more than a one-off
                  event.
                </p>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
                  If you are unsure how much time you can give, say so in the
                  form. We would rather plan around a realistic commitment.
                </p>
              </div>

              <div className="mt-12 flex flex-wrap gap-3 border-t border-rule pt-6">
                <Link href="/get-involved/partner" className="btn btn-outline">
                  Partner instead
                </Link>
                <Link href="/donate" className="btn btn-outline">
                  Give instead
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <VolunteerForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
