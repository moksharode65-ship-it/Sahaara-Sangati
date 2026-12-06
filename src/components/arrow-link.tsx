import Link from "next/link";
import type { ReactNode } from "react";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

/**
 * A compact secondary call to action. It renders as a real button —
 * two-pixel outline, flat fill, offset shadow and a pressed state —
 * rather than an underlined text link, so the affordance is obvious
 * beside body copy.
 */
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
      className={`btn btn-sm ${isDark ? "btn-paper" : "btn-outline"} ${className}`}
    >
      {children}
    </Link>
  );
}
