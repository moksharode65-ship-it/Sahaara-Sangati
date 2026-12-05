import type { ReactNode } from "react";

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
    <section className="border-b border-rule">
      <div className="container-page pb-12 pt-12 md:pb-16 md:pt-16 lg:pb-20">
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
    </section>
  );
}
