import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Get support",
  description:
    "How to ask Sahaara Sangati for support in the Vasai–Virar region: counselling and HIV care, medical help, monthly ration, children’s education and training.",
};

const SUPPORT = [
  {
    title: "HIV counselling and care",
    body: "Space to speak about a diagnosis, treatment, disclosure and the decisions that follow — without being asked to explain yourself twice.",
  },
  {
    title: "Medical support",
    body: "Help with hospital visits, prescriptions and follow-up when there is no one else to go with you.",
  },
  {
    title: "Monthly ration",
    body: "Food support for a household in crisis, including families living with HIV.",
  },
  {
    title: "Children’s education",
    body: "Balwadi, school materials and tuition for children who would otherwise lose the year.",
  },
  {
    title: "Training and work",
    body: "Skill-building, adult literacy and job placement support for women and young people.",
  },
  {
    title: "Information and rights",
    body: "Awareness of health, rights and the local services that are supposed to respond.",
  },
];

const STEPS = [
  {
    title: "Write one email",
    body: "Use the address below. A short message is enough to begin. You do not need to tell your whole story in the first line.",
  },
  {
    title: "Say where you are",
    body: "Tell us your name, the area you live in — Naigaon, Vasai, Nallasopara, Chandansar or Virar — and what kind of support you need.",
  },
  {
    title: "Leave out documents for now",
    body: "Please do not send medical reports, identity documents or other sensitive records in the first email. If they are needed, the team will tell you how to share them.",
  },
  {
    title: "Wait for a reply",
    body: "The team will reply by email to discuss what is possible. If you are writing for someone else, ask their permission before sharing their details.",
  },
];

export default function GetSupportPage() {
  return (
    <>
      <PageHero
        index="11"
        label="Get support"
        title="If you need someone to walk with."
        intro="Sahaara Sangati works alongside families in Naigaon, Vasai, Nallasopara, Chandansar and Virar. If you are living with HIV, caring for a child, or holding a household together after a crisis, write to the team."
      />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <SectionHeading index="01" label="What we can talk about" />
              <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                The work is practical. It starts with what is missing and stays
                long enough for the household to find its feet.
              </p>
            </div>

            <div className="lg:col-span-8 lg:col-start-5">
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {SUPPORT.map((item, index) => (
                  <div key={item.title} className="border-t border-rule pt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-xl tracking-[-0.02em]">
                        {item.title}
                      </h2>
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
        </div>
      </section>

      <section className="border-b border-rule bg-paper-deep/40">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHeading index="02" label="How to write" />
              <h2 className="display-md mt-6">Start with one message.</h2>
              <p className="lede mt-4 max-w-sm">
                There is no form to fill in and no account to create. The
                message goes to the team’s email inbox.
              </p>

              <a
                href={`mailto:${ORG.email}?subject=Support%20%E2%80%94%20Sahaara%20Sangati`}
                className="mt-7 block break-words font-display text-[clamp(1.15rem,5.8vw,1.5rem)] tracking-[-0.02em] text-saffron transition-colors hover:text-ink"
              >
                {ORG.email}
              </a>
              <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                Subject: Support — Sahaara Sangati
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                If the link does not open a mail app, copy the address into your
                email service.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <ol className="border-t border-rule">
                {STEPS.map((step, index) => (
                  <li
                    key={step.title}
                    className="grid gap-2 border-b border-rule py-5 sm:grid-cols-12 sm:gap-5"
                  >
                    <span className="text-[10px] font-semibold tabular-nums text-saffron sm:col-span-1 sm:pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-xl tracking-[-0.02em] sm:col-span-4">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-soft sm:col-span-7">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-forest text-paper">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHeading index="03" label="Privacy" tone="dark" />
              <h2 className="mt-6 font-display text-3xl leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                Your name is not content.
              </h2>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="space-y-5 text-sm leading-relaxed text-paper/65">
                <p>
                  Nothing you type on this website is stored. There is no
                  database behind the site and no third-party form service. The
                  email goes from your own mail app to the team’s inbox.
                </p>
                <p>
                  We do not publish names, faces or identifying details of the
                  people we walk with. A photograph can identify a person, a
                  household, a child’s school. Their dignity comes before our
                  documentation.
                </p>
                <p>
                  If you are writing about someone else, ask their permission
                  first. Do not share another person’s diagnosis, address or
                  documents without their consent.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-paper/15 pt-5">
                <Link
                  href="/privacy"
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/70 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-saffron-light"
                >
                  Privacy page
                </Link>
                <Link
                  href="/programs/gaurav"
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/70 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-saffron-light"
                >
                  Sahaara Gaurav
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-saffron">If this is urgent</p>
              <h2 className="display-md mt-4">
                This website is not a crisis service.
              </h2>
              <p className="lede mt-4 max-w-xl">
                If you or someone else is in immediate danger, contact local
                emergency services or the nearest hospital. Email is read by the
                team, but it cannot respond instantly.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/contact" className="btn btn-outline">
                  Contact the team
                </Link>
                <Link
                  href="/faq"
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                >
                  Questions
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 lg:text-right">
              <p className="text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ink-soft">
                Naigaon · Vasai · Nallasopara
                <br />
                Chandansar · Virar
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
