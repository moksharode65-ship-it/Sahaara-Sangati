import Link from "next/link";
import type { ReactNode } from "react";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

export function ArrowLink({
  href,
  children,
  className = "",
  tone = "light",
}: ArrowLinkProps) {
  const isDark = tone === "dark";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.17em] transition-colors ${
        isDark
          ? "text-paper/75 hover:text-saffron-light"
          : "text-ink hover:text-saffron"
      } ${className}`}
    >
      <span
        className={`border-b pb-1 transition-colors ${
          isDark
            ? "border-paper/25 group-hover:border-saffron-light"
            : "border-ink/30 group-hover:border-saffron"
        }`}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
