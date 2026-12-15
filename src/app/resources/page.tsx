import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { LatestFieldNotes } from "@/components/latest-field-notes";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { CHANDANSAR } from "@/data/chandansar";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Download the January 2023 Nallasopara field report, the Chandansar 2022–23 year report and the organisational profile, check Sahaara Sangati's registration and 80G facts, or request a document from the team.",
};

const REPORT_CONTENTS = [
  "Balwadi sessions at Dumping Ground and Ekta Nagar",
  "Life-skills sessions with adolescent girls",
  "Makar Sankranti and Republic Day celebrations",
  "Women’s safety stakeholders’ meeting, Vasai",
  "Grocery support, including Rise Against Hunger India and Seven Islands Shipping Company",
  "Gujarat mission, 5–8 January 2023",
];

const CHANDANSAR_CONTENTS = [
  "Preschool and study class, with 25 and 50 children",
  "Ayushman and eShram camp, 91 and 32 people",
  "Independence Day, Diwali and Republic Day",
  "Parents’ meetings and one-to-one counselling",
  "World AIDS Day rally and street play",
  "Jivdani Pada survey and khichadi distribution",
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
    body: "Find our UPI QR code and bank details on the giving page, or ask for an 80G receipt and the trust’s registration information.",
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
        intro="Two source reports, the registration facts, and how to ask for anything else. We would rather send you the document than describe it from memory."
      />

      <section className="border-b-2 border-ink bg-paper-deep/40">
        <div className="container-page py-14 md:py-20">
          <SectionHeading index="01" label="Source documents" />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="flex flex-col border-2 border-ink bg-cream shadow-[6px_6px_0_var(--color-ink)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-flame px-5 py-3">
                <p className="font-display text-2xl tracking-[-0.03em]">
                  January 2023
                </p>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em]">
                  12 pages · 2.5 MB
                </p>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h2 className="font-display text-2xl leading-tight tracking-[-0.025em] sm:text-3xl">
                  Community Development Program, Nallasopara.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  The organisation’s public report for the month: a balwadi, a
                  kite, a meeting, a bag of ration. The Impact page carries the
                  same record in text.
                </p>

                <ul className="mt-5 grid flex-1 gap-x-6 gap-y-2 border-t border-rule pt-4 sm:grid-cols-2">
                  {REPORT_CONTENTS.map((item) => (
                    <li
                      key={item}
                      className="text-xs leading-relaxed text-ink-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="/documents/community-report-2023.pdf"
                    download
                    className="btn btn-solid"
                  >
                    Download
                  </a>
                  <Link href="/impact#field-record" className="btn btn-outline">
                    Read the record
                  </Link>
                </div>
              </div>
            </article>

            <article className="flex flex-col border-2 border-ink bg-cream shadow-[6px_6px_0_var(--color-ink)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-grass px-5 py-3">
                <p className="font-display text-2xl tracking-[-0.03em]">
                  {CHANDANSAR.year}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em]">
                  15 pages · 3.7 MB
                </p>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h2 className="font-display text-2xl leading-tight tracking-[-0.025em] sm:text-3xl">
                  Chandansar yearly report.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  A full year at the second centre: the preschool and study
                  class, the Ayushman and eShram camp, celebrations, parents’
                  meetings, a World AIDS Day rally, and the survey of Jivdani
                  Pada.
                </p>

                <ul className="mt-5 grid flex-1 gap-x-6 gap-y-2 border-t border-rule pt-4 sm:grid-cols-2">
                  {CHANDANSAR_CONTENTS.map((item) => (
                    <li
                      key={item}
                      className="text-xs leading-relaxed text-ink-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="/documents/chandansar-report-2022-23.pdf"
                    download
                    className="btn btn-solid"
                  >
                    Download
                  </a>
                  <Link href="/impact#chandansar" className="btn btn-outline">
                    Read the record
                  </Link>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-2 border-ink bg-cream px-5 py-4 shadow-[4px_4px_0_var(--color-paper-dark)] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-xl tracking-[-0.02em]">
                Organisational profile
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                A short profile of the trust, its focus and its work. Word
                document · 13 KB.
              </p>
            </div>
            <a
              href="/documents/sahaara-sangati-profile.docx"
              download
              className="btn btn-sm btn-outline self-start sm:self-auto"
            >
              Download the profile
            </a>
          </div>

          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-ink-soft">
            Both PDFs are the source documents. The Impact page carries the same
            records in text, with photographs and captions. The Chandansar web
            edition leaves out the report’s final contact and bank-details page,
            and its figures describe 2022–23 only.
          </p>
        </div>
      </section>

      <LatestFieldNotes index="02" variant="compact" />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SectionHeading index="03" label="Governance" />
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
                  className="btn btn-sm btn-outline"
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
                We do not publish beneficiary names or identifying details,
                and faces in photographs are blurred. Requests for identifying
                details will be declined.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-forest text-paper">
        <div className="container-page py-14 md:py-20">
          <SectionHeading index="04" label="Request a document" tone="dark" />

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
          <div className="flex flex-wrap items-center gap-3 border-t border-rule pt-6">
            <p className="eyebrow mr-1 text-ink-soft">Also useful</p>
            <Link href="/privacy" className="btn btn-sm btn-outline">
              Privacy
            </Link>
            <Link href="/accessibility" className="btn btn-sm btn-outline">
              Accessibility
            </Link>
            <Link href="/faq" className="btn btn-sm btn-outline">
              Questions
            </Link>
            <Link href="/contact" className="btn btn-sm btn-outline">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
