import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Download the January 2023 field report, check Sahaara Sangati's registration and 80G facts, or request a document from the team.",
};

const REPORT_CONTENTS = [
  "Balwadi sessions at Dumping Ground and Ekta Nagar",
  "Life-skills sessions with adolescent girls",
  "Makar Sankranti and Republic Day celebrations",
  "Women’s safety stakeholders’ meeting, Vasai",
  "Grocery support, including Rise Against Hunger India",
  "Gujarat mission, 5–8 January 2023",
];

const GOVERNANCE = [
  { label: "Legal form", value: "Registered public trust" },
  { label: "Registration", value: ORG.registration },
  { label: "Trust registered", value: "2011" },
  { label: "80G certified", value: "Since 2016" },
  { label: "Board", value: "10 members" },
  { label: "Service area", value: "5 areas, Vasai–Virar" },
];

const REQUESTS = [
  {
    title: "For donors",
    body: "Ask for verified transfer details, an 80G receipt, or the trust’s registration information.",
    subject: "Donor document request",
    action: "Request donor information",
  },
  {
    title: "For partners and media",
    body: "Ask for a programme note, a budget format, background about the work, or a photograph for a story.",
    subject: "Partnership or media request",
    action: "Request background",
  },
  {
    title: "Privacy and corrections",
    body: "Ask what information we hold, raise a photo concern, or point out something that needs correcting.",
    subject: "Privacy or correction request",
    action: "Write to the team",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        index="09"
        label="Resources"
        title="The paper trail."
        intro="The field report, the registration facts, and how to ask for anything else. We would rather send you the document than describe it from memory."
      />

      <section className="border-b border-rule bg-paper-deep/40">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHeading index="01" label="Source document" />
              <p className="mt-6 font-display text-5xl leading-none tracking-[-0.04em] text-saffron sm:text-6xl">
                January
                <br />
                2023
              </p>
              <h2 className="display-md mt-5">
                Community Development Program, Nallasopara.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
                The organisation&rsquo;s public report for the month: a balwadi,
                a kite, a meeting, a bag of ration. The photographs on this site
                come from it.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border border-rule bg-cream p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-5">
                  <p className="font-display text-4xl tracking-[-0.03em]">
                    PDF
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                    12 pages · 2.5 MB · English
                  </p>
                </div>

                <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {REPORT_CONTENTS.map((item) => (
                    <li
                      key={item}
                      className="border-t border-rule pt-3 text-sm leading-relaxed text-ink-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="/documents/community-report-2023.pdf"
                    download
                    className="btn btn-solid"
                  >
                    Download the report
                  </a>
                  <Link href="/impact#field-record" className="btn btn-outline">
                    Read the web record
                  </Link>
                </div>
              </div>

              <p className="mt-4 max-w-2xl text-xs leading-relaxed text-ink-soft">
                The PDF is the source document. The{" "}
                <Link
                  href="/impact#field-record"
                  className="text-saffron underline decoration-saffron/35 underline-offset-4"
                >
                  Impact page
                </Link>{" "}
                carries the same record in text, with the photographs and
                captions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SectionHeading index="02" label="Governance" />
              <h2 className="display-md mt-6">
                The facts we can put in writing.
              </h2>
              <p className="lede mt-4 max-w-md">
                Sahaara Sangati is a registered public trust. These are the
                details we can confirm without asking you to take our word for
                it.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <ArrowLink href="/board">Board and governance</ArrowLink>
                <Link
                  href="/impact"
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                >
                  The verified record
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <dl className="grid grid-cols-2 border-t border-rule">
                {GOVERNANCE.map((fact, index) => (
                  <div
                    key={fact.label}
                    className={`border-b border-rule py-5 ${
                      index % 2 === 0
                        ? "border-r border-rule pr-4"
                        : "pl-4 sm:pl-6"
                    }`}
                  >
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 font-display text-xl tracking-[-0.02em] sm:text-2xl">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                We do not publish beneficiary names, faces or identifying
                details. Requests for those will be declined.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-forest text-paper">
        <div className="container-page py-14 md:py-20">
          <SectionHeading index="03" label="Request a document" tone="dark" />

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <h2 className="display-md">Ask for the paper you need.</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/65">
                One email address reaches the team. Tell us who you are and what
                you need; we will reply with the document or explain what we can
                share.
              </p>
              <a
                href={`mailto:${ORG.email}?subject=Document%20request%20%E2%80%94%20Sahaara%20Sangati`}
                className="mt-6 inline-block break-words font-display text-xl tracking-[-0.02em] text-paper transition-colors hover:text-saffron-light sm:text-2xl"
              >
                {ORG.email}
              </a>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-paper/20">
                {REQUESTS.map((request, index) => (
                  <a
                    key={request.title}
                    href={`mailto:${ORG.email}?subject=${encodeURIComponent(
                      `${request.subject} — Sahaara Sangati`,
                    )}`}
                    className="group grid gap-2 border-b border-paper/20 py-5 sm:grid-cols-12 sm:gap-5"
                  >
                    <span className="text-[10px] font-semibold tabular-nums text-saffron-light sm:col-span-1 sm:pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-xl tracking-[-0.02em] transition-colors group-hover:text-saffron-light sm:col-span-4">
                      {request.title}
                    </span>
                    <span className="text-sm leading-relaxed text-paper/65 sm:col-span-6">
                      {request.body}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-paper/70 transition-transform group-hover:translate-x-1 sm:col-span-1 sm:text-right"
                    >
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-6">
            <p className="eyebrow text-ink-soft">Also useful</p>
            <Link
              href="/privacy"
              className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
            >
              Privacy
            </Link>
            <Link
              href="/accessibility"
              className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
            >
              Accessibility
            </Link>
            <Link
              href="/faq"
              className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
            >
              Questions
            </Link>
            <Link
              href="/contact"
              className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
