import { ORG_EMAIL } from "@/lib/forms";

type FormNoScriptProps = {
  tone?: "light" | "dark";
};

export function FormNoScript({ tone = "light" }: FormNoScriptProps) {
  const isDark = tone === "dark";

  return (
    <noscript>
      <p
        className={`border p-4 text-xs leading-relaxed ${
          isDark
            ? "border-paper/30 bg-paper/5 text-paper/80"
            : "border-rule bg-paper-deep/50 text-ink-soft"
        }`}
      >
        JavaScript is off, so this form cannot prepare an email. Write to{" "}
        <a
          href={`mailto:${ORG_EMAIL}`}
          className={`underline underline-offset-4 ${
            isDark ? "text-paper" : "text-ink"
          }`}
        >
          {ORG_EMAIL}
        </a>{" "}
        with the details instead.
      </p>
    </noscript>
  );
}
