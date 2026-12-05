"use client";

import Link from "next/link";
import { useEffect } from "react";

import { ORG } from "@/data/site";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="border-b border-rule">
      <div className="container-page py-16 md:py-24">
        <p className="eyebrow text-saffron">Something went wrong</p>
        <h1 className="display-lg mt-5 max-w-3xl">
          This page could not be shown.
        </h1>
        <p className="lede mt-5 max-w-xl">
          The rest of the site is still here. Try the page again, or write to us
          if the problem continues.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn-solid">
            Try again
          </button>
          <Link href="/" className="btn btn-outline">
            Back to home
          </Link>
        </div>

        <p className="mt-10 border-t border-rule pt-5 text-sm text-ink-soft">
          If you need to reach a person, email{" "}
          <a
            href={`mailto:${ORG.email}`}
            className="text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-saffron"
          >
            {ORG.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
