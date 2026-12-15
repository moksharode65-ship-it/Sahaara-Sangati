import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { BANK_DETAILS, ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Sahaara Sangati's work in the Vasai–Virar region. Give by UPI QR code or bank transfer, and ask for an 80G receipt.",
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
    title: "Scan or transfer",
    body: "Use the UPI QR code or the bank details on this page to send your gift.",
  },
  {
    number: "02",
    title: "Send the screenshot",
    body: "Email us a screenshot or image of your payment, along with the transaction reference, so we can thank you and prepare your receipt.",
  },
  {
    number: "03",
    title: "Receipt",
    body: "Ask for an 80G receipt with the name and address it should be made out to.",
  },
];

const BANK_LINES = [
  BANK_DETAILS.accountName,
  `A/c - ${BANK_DETAILS.accountNumber}`,
  BANK_DETAILS.bank,
  `IFSC: ${BANK_DETAILS.ifsc}`,
  BANK_DETAILS.branch,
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

              <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-rule pt-6">
                <Link href="/impact" className="btn btn-sm btn-outline">
                  See the record
                </Link>
                <a
                  href={`mailto:${ORG.email}?subject=Donation%20receipt%20%E2%80%94%20Sahaara%20Sangati`}
                  className="btn btn-sm btn-outline"
                >
                  Email the team
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <div className="border border-rule border-l-4 border-l-saffron bg-paper-deep p-6 sm:p-8">
                  <p className="eyebrow text-saffron">Give directly</p>
                  <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] sm:text-4xl">
                    Payment details.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    Scan the UPI QR code or use the bank details below. After
                    you give, email us a screenshot or image of the payment
                    along with the transaction reference so we can send your
                    80G receipt.
                  </p>

                  <div className="mx-auto mt-6 max-w-[18rem] border-2 border-ink bg-paper p-2 shadow-[5px_5px_0_var(--color-paper-dark)]">
                    <Image
                      src={BANK_DETAILS.qr}
                      alt="Kotak Mahindra Bank UPI QR code to pay Sahaara Sangati"
                      width={1080}
                      height={1600}
                      sizes="(min-width: 1024px) 18rem, 70vw"
                      className="h-auto w-full"
                    />
                  </div>

                  <ul className="mt-7 border-t border-rule">
                    {BANK_LINES.map((line) => (
                      <li
                        key={line}
                        className="border-b border-rule py-2.5 text-sm font-medium text-ink"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`mailto:${ORG.email}?subject=Donation%20receipt%20%E2%80%94%20Sahaara%20Sangati`}
                    className="btn btn-solid mt-6 w-full"
                  >
                    Email payment screenshot
                  </a>

                  <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                    Please attach the screenshot or image of your payment to the
                    email.
                  </p>

                  <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                    Prefer email?{" "}
                    <a
                      href={`mailto:${ORG.email}`}
                      className="break-words text-saffron underline decoration-saffron/35 underline-offset-4"
                    >
                      {ORG.email}
                    </a>
                  </p>
                </div>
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
              <Link href="/" className="btn btn-outline">
                Back to home page
              </Link>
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
