import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Sahaara Sangati handles information: no analytics, no advertising cookies, and forms that open your own email app.",
};

const SECTIONS = [
  {
    id: "website",
    title: "This website",
    paragraphs: [
      "This website does not have user accounts, advertising cookies, or analytics tracking. We do not build a profile of you or follow you across other sites.",
      "The fonts and images are served from this site. There is no third-party tracking script on these pages.",
    ],
  },
  {
    id: "forms",
    title: "When you use a form",
    paragraphs: [
      "The forms on this site do not send data to a server. When you press submit, your email app opens with a pre-filled message. Nothing you typed is stored by this website.",
      "If you send that email, it arrives in the organisation’s inbox. We use it to reply to you and to keep a record of the enquiry. We do not sell or rent your details.",
    ],
  },
  {
    id: "photographs",
    title: "Photographs and consent",
    paragraphs: [
      "Photographs on this site come from Sahaara Sangati’s own archive, with faces blurred. This site does not name children in programme photographs.",
      "If you appear in a photograph and want it removed, write to us with the page and a description of the image. We will remove it or explain what we can do.",
    ],
  },
  {
    id: "donations",
    title: "Donations",
    paragraphs: [
      "The giving page shows the trust’s UPI QR code and bank details so you can give directly through your own payment app. We do not process payments or collect card, UPI or bank details on this website.",
      "Donation records are kept so that we can issue an 80G receipt and account for the funds. Ask us if you need to know what we hold about your gift.",
    ],
  },
  {
    id: "links",
    title: "External links",
    paragraphs: [
      "This site links to Facebook, Instagram, YouTube and OpenStreetMap. Those services have their own privacy policies and may set cookies when you visit them. We do not control what they collect.",
    ],
  },
  {
    id: "changes",
    title: "Changes",
    paragraphs: [
      "If this policy changes, the date at the top of this page will change. We will not quietly broaden what we collect.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        index="07"
        label="Privacy"
        title="Your information, plainly."
        intro="No tracking, no advertising cookies, and no payment details collected on this site. Here is what happens when you write to us."
      />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow text-ink-soft">On this page</p>
                <ul className="mt-4 border-t border-rule">
                  {SECTIONS.map((section) => (
                    <li key={section.id} className="border-b border-rule py-2.5">
                      <a
                        href={`#${section.id}`}
                        className="text-sm text-ink-soft transition-colors hover:text-saffron"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-ink-soft">
                  Last updated
                  <br />
                  December 2026
                </p>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <div className="space-y-10">
                {SECTIONS.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-32 border-t border-rule pt-6"
                  >
                    <h2 className="font-display text-2xl tracking-[-0.02em] sm:text-3xl">
                      {section.title}
                    </h2>
                    <div className="mt-3 space-y-3 text-[15px] leading-[1.75] text-ink-soft">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                ))}

                <section
                  id="contact"
                  className="scroll-mt-32 border-t border-rule pt-6"
                >
                  <h2 className="font-display text-2xl tracking-[-0.02em] sm:text-3xl">
                    Contact
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.75] text-ink-soft">
                    For any privacy question, or to ask what information we hold
                    about you, write to{" "}
                    <a
                      href={`mailto:${ORG.email}?subject=Privacy%20question`}
                      className="text-saffron underline decoration-saffron/35 underline-offset-4"
                    >
                      {ORG.email}
                    </a>
                    .
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
