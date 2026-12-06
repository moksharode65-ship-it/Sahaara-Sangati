import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Volunteer your time, partner with Sahaara Sangati through CSR or sponsorship, or give towards ration, medicine, education and training.",
};

const PATHWAYS = [
  {
    number: "01",
    title: "Volunteer",
    subtitle: "Give time and skill",
    description:
      "Teach a subject, help at a balwadi, organise an event day, or bring a professional skill to the team. We will find a use for what you are good at.",
    details: [
      "Teaching and tuition",
      "Balwadi support",
      "Event days",
      "Communications and design",
    ],
    href: "/get-involved/volunteer",
    cta: "See volunteer roles",
  },
  {
    number: "02",
    title: "Partner",
    subtitle: "Bring your organisation",
    description:
      "Support a programme through CSR, sponsor a balwadi or a month of ration, or organise employee volunteering with a clear scope.",
    details: [
      "CSR programme support",
      "Sponsor a balwadi",
      "Monthly ration",
      "Employee volunteering",
    ],
    href: "/get-involved/partner",
    cta: "Start a partnership",
  },
  {
    number: "03",
    title: "Give",
    subtitle: "Fund the ordinary costs",
    description:
      "Ration, medicine, school materials and training are not glamorous. They are what keeps a family steady long enough to become independent.",
    details: [
      "Monthly ration",
      "Medical support",
      "School materials",
      "Training and stipends",
    ],
    href: "/donate",
    cta: "Request giving details",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        index="04"
        label="Get involved"
        title="There is a place for you here."
        intro="Time, skills, resources, or a relationship with an institution — each one has a use. Choose the route that fits, and we will take it from there."
      />

      <section className="border-b border-rule bg-cream">
        <div className="container-page py-10 md:py-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="eyebrow text-saffron">The work you would join</p>
            <p className="text-[10px] uppercase tracking-[0.14em] text-ink-soft">
              From the field reports
            </p>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <Photo
              src="/images/field/teaching.jpg"
              alt="A Sahaara Sangati teacher speaking to a large group of children seated on mats in the community"
              caption="A community session with children and families, held beside the settlement where they live."
              index="Fig. 01"
              aspect="aspect-[4/3]"
              sizes="(min-width: 640px) 30vw, 100vw"
            />
            <Photo
              src="/images/field/ration.jpg"
              alt="Women holding ration packets at a distribution supported by Rise Against Hunger India"
              caption="Monthly ration distribution, supported by Rise Against Hunger India."
              index="Fig. 02"
              aspect="aspect-[4/3]"
              sizes="(min-width: 640px) 30vw, 100vw"
            />
            <Photo
              src="/images/field/skills.jpg"
              alt="A circle of adolescent girls in a life-skills session, looking at a phone together"
              caption="A life-skills session with adolescent girls from the community."
              index="Fig. 03"
              aspect="aspect-[4/3]"
              sizes="(min-width: 640px) 30vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="container-page">
          {PATHWAYS.map((pathway, index) => (
            <article
              key={pathway.number}
              className={`grid gap-6 border-rule py-9 md:py-11 lg:grid-cols-12 lg:gap-8 ${
                index > 0 ? "border-t" : ""
              }`}
            >
              <div className="lg:col-span-1">
                <span className="text-[11px] font-semibold tabular-nums text-saffron">
                  {pathway.number}
                </span>
              </div>

              <div className="lg:col-span-5">
                <p className="eyebrow text-ink-soft">{pathway.subtitle}</p>
                <h2 className="mt-3 font-display text-4xl tracking-[-0.03em] sm:text-5xl">
                  {pathway.title}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
                  {pathway.description}
                </p>
              </div>

              <div className="lg:col-span-4 lg:pt-1">
                <ul className="border-t border-rule">
                  {pathway.details.map((detail) => (
                    <li
                      key={detail}
                      className="border-b border-rule py-2.5 text-sm text-ink-soft"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start justify-start lg:col-span-2 lg:justify-end lg:pt-1">
                <Link href={pathway.href} className="btn btn-outline">
                  {pathway.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-rule bg-paper-deep/40">
        <div className="container-page py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <SectionHeading index="—" label="Before you begin" />
              <h2 className="display-md mt-6">
                We work with people, not case studies.
              </h2>
            </div>

            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              {[
                {
                  title: "Privacy is part of the work",
                  body: "Our programmes include families living with HIV and children. Volunteers are asked not to photograph beneficiaries or share names without consent.",
                },
                {
                  title: "Reliability matters more than scale",
                  body: "A weekly tuition hour kept for a year is worth more than a one-off event. Tell us what you can sustain.",
                },
                {
                  title: "Local knowledge is welcome",
                  body: "If you live in Naigaon, Vasai, Nallasopara, Chandansar or Virar, you already know something useful about the place.",
                },
                {
                  title: "There is no fee to help",
                  body: "Volunteering is free. If a request ever feels wrong, write to us directly and tell us.",
                },
              ].map((item, index) => (
                <div key={item.title} className="border-t border-rule pt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <span className="text-[10px] font-semibold tabular-nums text-saffron">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-16 md:py-20">
          <div className="flex flex-col items-start justify-between gap-6 border-t border-rule pt-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-ink-soft">Not sure where you fit?</p>
              <h2 className="display-md mt-3">Write to us anyway.</h2>
            </div>
            <ArrowLink href="/contact">Contact the team</ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
