import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Site index",
  description:
    "Every page on the Sahaara Sangati website, grouped by purpose, including programme pages, forms and policies.",
};

const SECTIONS = [
  {
    title: "Start here",
    items: [
      {
        label: "Home",
        href: "/",
        description:
          "The organisation at a glance, the four programmes and the first step.",
      },
      {
        label: "About",
        href: "/about",
        description:
          "The story, the founders, the mission and how the work began in 2002.",
      },
      {
        label: "Programmes",
        href: "/programs",
        description:
          "Community development, HIV care, awareness and training.",
      },
      {
        label: "Impact",
        href: "/impact",
        description:
          "Verified numbers, the transparency note and the January 2023 field record.",
      },
      {
        label: "News",
        href: "/news",
        description:
          "Dated field notes from the Nallasopara and Chandansar reports.",
      },
      {
        label: "Board",
        href: "/board",
        description: "The ten board members and the governance facts.",
      },
      {
        label: "Contact",
        href: "/contact",
        description:
          "Email, the contact form and the route to support for families.",
      },
    ],
  },
  {
    title: "The four programmes",
    items: [
      {
        label: "Community Development",
        href: "/programs/community",
        description:
          "Balwadis, tuition and family support in Nallasopara and Chandansar.",
      },
      {
        label: "Sahaara Gaurav",
        href: "/programs/gaurav",
        description:
          "HIV counselling, medical support and privacy-first care.",
      },
      {
        label: "Sahaara Jagruti",
        href: "/programs/jagruti",
        description: "Health, rights and community awareness programmes.",
      },
      {
        label: "Sahaara Kushal",
        href: "/programs/kushal",
        description: "Training, literacy and livelihood support.",
      },
    ],
  },
  {
    title: "Get involved",
    items: [
      {
        label: "Get involved",
        href: "/get-involved",
        description: "Volunteer, partner or give.",
      },
      {
        label: "Volunteer",
        href: "/get-involved/volunteer",
        description: "Roles, expectations and the volunteer application.",
      },
      {
        label: "Partner",
        href: "/get-involved/partner",
        description:
          "CSR, sponsorship, employee volunteering and in-kind support.",
      },
      {
        label: "Donate",
        href: "/donate",
        description:
          "How to request verified transfer details and an 80G receipt.",
      },
    ],
  },
  {
    title: "Support and questions",
    items: [
      {
        label: "Get support",
        href: "/get-support",
        description:
          "How families can ask for counselling, medical help, ration or school support.",
      },
      {
        label: "Questions",
        href: "/faq",
        description:
          "Practical answers about volunteering, giving, privacy and the website.",
      },
    ],
  },
  {
    title: "Trust and policies",
    items: [
      {
        label: "Resources",
        href: "/resources",
        description:
          "Both source reports, governance facts and document requests.",
      },
      {
        label: "Accessibility",
        href: "/accessibility",
        description:
          "What is in place, known limitations and how to report a barrier.",
      },
      {
        label: "Privacy",
        href: "/privacy",
        description:
          "What the site does with information, and what it does not do.",
      },
    ],
  },
];

export default function SiteIndexPage() {
  return (
    <>
      <PageHero
        index="12"
        label="Site index"
        title="Every page, in one place."
        intro="A plain index of the site, including the pages that are usually only reachable from the footer."
        breadcrumbs={[{ label: "Site index", href: "/site-index" }]}
      />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="space-y-14">
            {SECTIONS.map((section) => (
              <div
                key={section.title}
                className="grid gap-6 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-3">
                  <h2 className="font-display text-2xl tracking-[-0.02em]">
                    {section.title}
                  </h2>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                    {String(section.items.length).padStart(2, "0")} pages
                  </p>
                </div>

                <ul className="border-t border-rule lg:col-span-8 lg:col-start-5">
                  {section.items.map((item, index) => (
                    <li key={item.href} className="border-b border-rule">
                      <Link
                        href={item.href}
                        className="group grid gap-2 py-5 sm:grid-cols-12 sm:gap-5"
                      >
                        <span className="text-[10px] font-semibold tabular-nums text-saffron sm:col-span-1 sm:pt-1">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-xl tracking-[-0.02em] transition-colors group-hover:text-saffron sm:col-span-4">
                          {item.label}
                        </span>
                        <span className="text-sm leading-relaxed text-ink-soft sm:col-span-6">
                          {item.description}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-sm text-ink-soft transition-transform group-hover:translate-x-1 sm:col-span-1 sm:text-right"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-page flex flex-wrap items-center justify-between gap-5 py-10">
          <p className="text-sm text-ink-soft">
            Not sure where to start?{" "}
            <Link
              href="/contact"
              className="text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-saffron"
            >
              Write to us
            </Link>
            .
          </p>
          <a href="#main" className="link-line">
            Back to top ↑
          </a>
        </div>
      </section>
    </>
  );
}
