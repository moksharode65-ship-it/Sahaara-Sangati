import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "How the Sahaara Sangati website is built for keyboard, screen reader and reduced-motion use, what is still imperfect, and how to report a barrier.",
};

const IN_PLACE = [
  {
    title: "Keyboard first",
    body: "Every link, button and form control can be reached by keyboard. The mobile menu closes with Escape and returns focus to the menu button.",
  },
  {
    title: "A way past the navigation",
    body: "A skip link is the first thing a keyboard user reaches on every page.",
  },
  {
    title: "Visible focus",
    body: "Focus outlines are kept, not removed. If you tab through a page, you can see where you are.",
  },
  {
    title: "Forms that explain themselves",
    body: "Every field has a label. Required fields are marked in text as well as colour. The browser’s own validation messages are used.",
  },
  {
    title: "Motion, on your terms",
    body: "Animations are brief and respect prefers-reduced-motion. Nothing autoplays.",
  },
  {
    title: "Text alternatives",
    body: "Photographs have descriptions. Decorative rules, numbers and marks are hidden from screen readers.",
  },
  {
    title: "Contrast and reflow",
    body: "Text is set against the paper background for contrast. The layout reflows on small screens and at increased text size.",
  },
  {
    title: "No surprises",
    body: "No pop-ups, no carousels, no autoplaying video, and no third-party tracking scripts.",
  },
];

const LIMITATIONS = [
  "The January 2023 PDF is an image-led document and may not be fully accessible to screen readers. The Impact page describes the same record in text.",
  "Photograph descriptions name the scene rather than every person, to protect privacy.",
  "External links to Facebook, Instagram, YouTube and OpenStreetMap are outside our control and may have their own barriers.",
  "Custom fonts fall back to system serif and sans faces if they fail to load.",
  "We have not yet tested every screen reader and browser combination.",
];

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        index="10"
        label="Accessibility"
        title="Built to be read."
        intro="What we have done, what we know is imperfect, and how to tell us when something gets in the way."
      />

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <SectionHeading index="01" label="What is in place" />
              <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                Accessibility is part of the build, not a separate version of
                the site.
              </p>
            </div>

            <div className="lg:col-span-8 lg:col-start-5">
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {IN_PLACE.map((item, index) => (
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

      <section className="border-b border-rule bg-forest text-paper">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHeading
                index="02"
                label="Known limitations"
                tone="dark"
              />
              <h2 className="mt-6 font-display text-3xl leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                What we have not solved.
              </h2>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="border-t border-paper/20">
                {LIMITATIONS.map((item, index) => (
                  <li
                    key={item}
                    className="grid gap-2 border-b border-paper/20 py-4 sm:grid-cols-12 sm:gap-5"
                  >
                    <span className="text-[10px] font-semibold tabular-nums text-saffron-light sm:col-span-1 sm:pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-paper/65 sm:col-span-11">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-saffron">Tell us</p>
              <h2 className="display-md mt-4">If something gets in the way.</h2>
              <p className="lede mt-4 max-w-xl">
                Tell us the page, what you were trying to do, and what happened.
                We will reply by email.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={`mailto:${ORG.email}?subject=Accessibility%20feedback%20%E2%80%94%20Sahaara%20Sangati`}
                  className="btn btn-solid"
                >
                  Email accessibility feedback
                </a>
                <Link
                  href="/privacy"
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-saffron"
                >
                  Privacy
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
                Last reviewed
                <br />
                December 2026
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
