import type { Metadata } from "next";
import Link from "next/link";

import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to Sahaara Sangati about programmes, volunteering, partnerships, donations or a privacy concern. Based in the Vasai–Virar region, Maharashtra.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="05"
        label="Contact"
        title="Write to us."
        intro="One email address reaches the team. Use the form for a general message, or the dedicated pages if you already know what you need."
      />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SectionHeading index="—" label="The fastest way" />

              <a
                href={`mailto:${ORG.email}`}
                className="mt-6 block break-words font-display text-[clamp(1.35rem,6.2vw,2.25rem)] tracking-[-0.03em] transition-colors hover:text-saffron"
              >
                {ORG.email}
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
                We reply by email. Please include enough detail for us to
                understand your question, and tell us if it is time-sensitive.
              </p>

              <div className="mt-9 border-t border-rule pt-5">
                <p className="eyebrow text-ink-soft">Where we work</p>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
                  {ORG.areas.map((area) => (
                    <li
                      key={area}
                      className="border-b border-rule py-2 text-sm text-ink-soft"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                  We do not publish a street address because much of the work
                  happens in community spaces and people’s homes. Write before
                  planning a visit.
                </p>
                <a
                  href="https://www.openstreetmap.org/search?query=Vasai-Virar%2C%20Maharashtra"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                >
                  Vasai–Virar on OpenStreetMap ↗
                </a>
              </div>

              <div className="mt-9 border-t border-rule pt-5">
                <p className="eyebrow text-ink-soft">Specific enquiries</p>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <Link
                      href="/get-support"
                      className="text-sm text-ink-soft underline decoration-rule underline-offset-4 transition-colors hover:text-saffron"
                    >
                      Support for you or your family
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/get-involved/volunteer"
                      className="text-sm text-ink-soft underline decoration-rule underline-offset-4 transition-colors hover:text-saffron"
                    >
                      Volunteering
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/get-involved/partner"
                      className="text-sm text-ink-soft underline decoration-rule underline-offset-4 transition-colors hover:text-saffron"
                    >
                      Partnerships and CSR
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/donate"
                      className="text-sm text-ink-soft underline decoration-rule underline-offset-4 transition-colors hover:text-saffron"
                    >
                      Donations and 80G receipts
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy"
                      className="text-sm text-ink-soft underline decoration-rule underline-offset-4 transition-colors hover:text-saffron"
                    >
                      Privacy or a photo concern
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="mt-9 border-t border-rule pt-5">
                <p className="eyebrow text-ink-soft">Elsewhere</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {ORG.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-rule underline-offset-4 transition-colors hover:text-saffron"
                    >
                      {social.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-4">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
