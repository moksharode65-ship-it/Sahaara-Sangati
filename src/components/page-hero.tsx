import type { ReactNode } from "react";

import { BloomMotif } from "@/components/brand-motif";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { SectionHeading } from "@/components/section-heading";

type PageHeroProps = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  size?: "lg" | "xl";
  breadcrumbs?: Crumb[];
};

export function PageHero({
  index,
  label,
  title,
  intro,
  children,
  size = "lg",
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-rule bg-cream">
      <BloomMotif className="pointer-events-none absolute -right-28 -top-32 h-[28rem] w-[28rem] text-flame opacity-[0.13] sm:-right-20 sm:-top-40 sm:h-[40rem] sm:w-[40rem]" />
      {/^\d+$/.test(index) && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 right-3 hidden select-none font-display text-[13rem] leading-none tracking-[-0.06em] text-ink/[0.035] lg:block"
        >
          {index}
        </span>
      )}
      <div className="container-page relative pb-12 pt-12 md:pb-16 md:pt-16 lg:pb-20">
        {breadcrumbs && (
          <Breadcrumbs items={breadcrumbs} className="mb-8" />
        )}
        <SectionHeading index={index} label={label} />
        <div className="mt-9 grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1
            className={`lg:col-span-8 ${
              size === "xl" ? "display-xl" : "display-lg"
            }`}
          >
            {title}
          </h1>
          {(intro || children) && (
            <div className="lg:col-span-4 lg:pb-2">
              {intro && <p className="lede">{intro}</p>}
              {children}
            </div>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="motif-strip" />
    </section>
  );
}
