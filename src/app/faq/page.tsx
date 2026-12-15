import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Practical answers about volunteering, giving, 80G receipts, privacy and how the Sahaara Sangati website works.",
};

type FaqItem = {
  question: string;
  answer: ReactNode;
};

type FaqSection = {
  id: string;
  index: string;
  title: string;
  intro: string;
  items: FaqItem[];
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is volunteering free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. There is no fee to volunteer, and we will never ask you to pay to take part.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need a qualification to volunteer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For most roles, no formal qualification is required. Teaching, balwadi support, event days, administration and communications depend more on reliability than credentials. For health and medical support, tell us about your training and we will discuss what is appropriate.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I find the bank details for giving?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The giving page shows the trust's UPI QR code and bank details directly: Sahaara Sangati, A/c 5311569437, Kotak Mahindra Bank, IFSC KKBK0000957, Mumbai - 400001.",
      },
    },
    {
      "@type": "Question",
      name: "Will I get an 80G receipt?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sahaara Sangati has had 80G certification since 2016. After you give, email your transaction reference with the name and address you want the receipt made out to.",
      },
    },
    {
      "@type": "Question",
      name: "Do you collect card, UPI or bank details on this site?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The website shows the trust's UPI QR code and bank details but does not process payments or collect payment details. Your transfer happens in your own UPI or banking app.",
      },
    },
    {
      "@type": "Question",
      name: "Why are there no photographs of the HIV care programme?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Families living with HIV have reason to fear exposure. A photograph can identify a person, a household, a child's school. So we do not publish one.",
      },
    },
    {
      "@type": "Question",
      name: "What happens to the information I type into a form?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The forms do not send data to a server. They open your email app with a pre-filled message. Nothing you type is stored by this website.",
      },
    },
    {
      "@type": "Question",
      name: "Why do the forms open my email app instead of submitting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The site has no backend, database or third-party form service. Opening your own email app means your message goes directly to the team and nothing is stored on the website.",
      },
    },
  ],
};

const SECTIONS: FaqSection[] = [
  {
    id: "volunteering",
    index: "01",
    title: "Volunteering",
    intro: "Time is useful, but only when it fits the work.",
    items: [
      {
        question: "Is volunteering free?",
        answer: (
          <>
            Yes. There is no fee to volunteer, and we will never ask you to pay
            to take part. If a request ever feels wrong, write to us directly
            and tell us. Read more on the{" "}
            <Link
              href="/get-involved/volunteer"
              className="text-saffron underline decoration-saffron/35 underline-offset-4"
            >
              volunteer page
            </Link>
            .
          </>
        ),
      },
      {
        question: "Do I need a qualification to volunteer?",
        answer: (
          <>
            For most roles, no formal qualification is required. Teaching,
            balwadi support, event days, administration and communications
            depend more on reliability than credentials. For health and medical
            support, tell us about your training and we will discuss what is
            appropriate.
          </>
        ),
      },
      {
        question: "Can I visit the projects?",
        answer: (
          <>
            Write to us before planning a visit. Much of the work happens in
            community spaces and people&rsquo;s homes, not at a public office.
            We will confirm whether a visit is possible and what is
            appropriate.{" "}
            <Link
              href="/contact"
              className="text-saffron underline decoration-saffron/35 underline-offset-4"
            >
              Contact the team
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    id: "giving",
    index: "02",
    title: "Giving",
    intro: "The practical questions that come before a transfer.",
    items: [
      {
        question: "Where can I find the bank details for giving?",
        answer: (
          <>
            The{" "}
            <Link
              href="/donate"
              className="text-saffron underline decoration-saffron/35 underline-offset-4"
            >
              giving page
            </Link>{" "}
            shows our UPI QR code and bank details directly: Sahaara Sangati,
            A/c 5311569437, Kotak Mahindra Bank, IFSC KKBK0000957, Mumbai -
            400001. You pay through your own UPI or banking app and can email{" "}
            <a
              href={`mailto:${ORG.email}`}
              className="text-saffron underline decoration-saffron/35 underline-offset-4"
            >
              {ORG.email}
            </a>{" "}
            with any questions.
          </>
        ),
      },
      {
        question: "Will I get an 80G receipt?",
        answer: (
          <>
            Sahaara Sangati has had 80G certification since 2016. After you
            give, email your transaction reference and include the name and
            address you want the receipt made out to. We will confirm what we
            need. See the{" "}
            <Link
              href="/donate"
              className="text-saffron underline decoration-saffron/35 underline-offset-4"
            >
              giving page
            </Link>{" "}
            for the full process.
          </>
        ),
      },
      {
        question: "Do you collect card, UPI or bank details on this site?",
        answer:
          "No. The website shows the trust's UPI QR code and bank details but does not process payments or collect payment details. Your transfer happens in your own UPI or banking app.",
      },
      {
        question: "Where does the money go?",
        answer: (
          <>
            Giving supports the work described on the giving page: monthly
            ration, medical support, balwadi materials, school materials,
            training and stipends. If you want to know what a particular gift
            will cover, say so in your donation email and we will reply.
          </>
        ),
      },
      {
        question: "Can I donate materials instead of money?",
        answer:
          "Write to us before sending anything. We will confirm what is currently needed rather than have you send something the team cannot store or use. Books, stationery, learning materials and ration are the most likely to be useful, but the answer changes with the work.",
      },
    ],
  },
  {
    id: "privacy",
    index: "03",
    title: "Privacy and photographs",
    intro: "Why some things are deliberately absent.",
    items: [
      {
        question: "What happens to the information I type into a form?",
        answer: (
          <>
            The forms do not send data to a server. They open your email app
            with a pre-filled message. Nothing you type is stored by this
            website. Read the{" "}
            <Link
              href="/privacy"
              className="text-saffron underline decoration-saffron/35 underline-offset-4"
            >
              privacy page
            </Link>{" "}
            for the details.
          </>
        ),
      },
      {
        question: "Why are there no photographs of the HIV care programme?",
        answer: (
          <>
            Families living with HIV have reason to fear exposure. A photograph
            can identify a person, a household, a child&rsquo;s school. So we do
            not publish one. Their dignity comes before our documentation. Read
            more about{" "}
            <Link
              href="/programs/gaurav"
              className="text-saffron underline decoration-saffron/35 underline-offset-4"
            >
              Sahaara Gaurav
            </Link>
            .
          </>
        ),
      },
      {
        question: "Can I reuse a photograph from this site?",
        answer:
          "Write to us with the page, the image and where it will appear. We will reply about permission and credit. Photographs of children are not available for reuse.",
      },
      {
        question: "How do I raise a privacy or photo concern?",
        answer: (
          <>
            Write to{" "}
            <a
              href={`mailto:${ORG.email}?subject=Photo%20or%20privacy%20concern`}
              className="text-saffron underline decoration-saffron/35 underline-offset-4"
            >
              {ORG.email}
            </a>{" "}
            with the page and a description of the image or information. We will
            remove it or explain what we can do.
          </>
        ),
      },
    ],
  },
  {
    id: "website",
    index: "04",
    title: "This website",
    intro: "How the site is built, and what it does not do.",
    items: [
      {
        question: "Why do the forms open my email app instead of submitting?",
        answer:
          "The site has no backend, database or third-party form service. Opening your own email app means your message goes directly to the team and nothing is stored on the website.",
      },
      {
        question: "Where do the figures on the site come from?",
        answer: (
          <>
            The 150 figure refers to people living with HIV supported along
            with their families, as described in the organisation&rsquo;s
            current profile. The work began in 2002, the trust was registered
            in 2011, and the NGO was established in 2012. These figures and
            dates are explained on the{" "}
            <Link
              href="/impact"
              className="text-saffron underline decoration-saffron/35 underline-offset-4"
            >
              Impact page
            </Link>
            .
          </>
        ),
      },
      {
        question: "Is the website accessible?",
        answer: (
          <>
            The site is built with keyboard navigation, a skip link, visible
            focus states, reduced-motion support and text alternatives for
            images. If something does not work for you, tell us what happened.
            Read the{" "}
            <Link
              href="/accessibility"
              className="text-saffron underline decoration-saffron/35 underline-offset-4"
            >
              accessibility statement
            </Link>
            .
          </>
        ),
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        index="08"
        label="Questions"
        title="The things people ask."
        intro="Practical answers about volunteering, giving, privacy and the website. If your question is not here, write to us and a person will reply."
      />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow text-ink-soft">On this page</p>
                <ul className="mt-4 border-t border-rule">
                  {SECTIONS.map((section) => (
                    <li
                      key={section.id}
                      className="border-b border-rule py-2.5"
                    >
                      <a
                        href={`#${section.id}`}
                        className="text-sm text-ink-soft transition-colors hover:text-saffron"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-rule pt-5">
                  <p className="eyebrow text-ink-soft">Still stuck?</p>
                  <a
                    href={`mailto:${ORG.email}?subject=Question%20%E2%80%94%20Sahaara%20Sangati`}
                    className="mt-3 block break-words font-display text-xl tracking-[-0.02em] transition-colors hover:text-saffron"
                  >
                    {ORG.email}
                  </a>
                  <Link
                    href="/contact"
                    className="btn btn-sm btn-outline mt-4 w-fit"
                  >
                    Use the contact form
                  </Link>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <div className="space-y-14">
                {SECTIONS.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-32"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-[10px] font-semibold tabular-nums text-saffron">
                        {section.index}
                      </span>
                      <h2 className="font-display text-3xl tracking-[-0.025em] sm:text-4xl">
                        {section.title}
                      </h2>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-rule"
                      />
                    </div>
                    <p className="mt-2 text-sm text-ink-soft">
                      {section.intro}
                    </p>

                    <div className="mt-5 border-t border-rule">
                      {section.items.map((item, index) => (
                        <details
                          key={item.question}
                          className="group border-b border-rule"
                        >
                          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                            <span className="flex items-baseline gap-4">
                              <span className="shrink-0 text-[10px] font-semibold tabular-nums text-saffron">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="font-display text-xl leading-snug tracking-[-0.02em] transition-colors group-hover:text-saffron">
                                {item.question}
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-lg leading-none text-saffron transition-transform duration-200 group-open:rotate-45"
                            >
                              +
                            </span>
                          </summary>
                          <div className="pb-6 pl-9 pr-6 text-sm leading-relaxed text-ink-soft">
                            {item.answer}
                          </div>
                        </details>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-14 md:py-16">
          <div className="flex flex-col items-start justify-between gap-6 border-t border-rule pt-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-ink-soft">No answer here?</p>
              <h2 className="display-md mt-3">Ask a person.</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${ORG.email}?subject=Question%20%E2%80%94%20Sahaara%20Sangati`}
                className="btn btn-solid"
              >
                Email the team
              </a>
              <Link href="/contact" className="btn btn-outline">
                Contact page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
