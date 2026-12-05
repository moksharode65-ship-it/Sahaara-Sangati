type SectionHeadingProps = {
  index: string;
  label: string;
  className?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  index,
  label,
  className = "",
  tone = "light",
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={`section-heading flex items-center gap-4 ${
        isDark ? "text-paper/65" : "text-ink-soft"
      } ${className}`}
    >
      <span
        className={`text-[11px] font-semibold tabular-nums ${
          isDark ? "text-saffron-light" : "text-saffron"
        }`}
      >
        {index}
      </span>
      <span className="eyebrow shrink-0">{label}</span>
      <span
        aria-hidden="true"
        className={`h-px flex-1 ${isDark ? "bg-paper/20" : "bg-rule"}`}
      />
    </div>
  );
}
