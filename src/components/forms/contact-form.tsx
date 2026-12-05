"use client";

import { useState, type FormEvent } from "react";

import { FormNoScript } from "@/components/forms/form-noscript";
import { fieldValue, openEmail, ORG_EMAIL } from "@/lib/forms";

export function ContactForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    openEmail(`Website message — ${fieldValue(data, "subject")}`, [
      ["Name", fieldValue(data, "name")],
      ["Email", fieldValue(data, "email")],
      ["Subject", fieldValue(data, "subject")],
      ["Message", fieldValue(data, "message")],
    ]);

    setOpened(true);
  }

  return (
    <div className="relative border border-rule bg-cream p-6 sm:p-8 lg:p-10">
      <div
        aria-hidden="true"
        className="absolute right-6 top-6 hidden h-16 w-14 rotate-2 border border-saffron/45 p-1 sm:block"
      >
        <div className="flex h-full flex-col items-center justify-center border border-saffron/25 text-center">
          <span className="text-[6px] uppercase tracking-[0.16em] text-saffron">
            Sahaara
          </span>
          <span className="font-display text-lg leading-none text-saffron">
            SS
          </span>
          <span className="text-[6px] uppercase tracking-[0.1em] text-saffron">
            Vasai–Virar
          </span>
        </div>
      </div>

      <p className="eyebrow text-saffron">Correspondence</p>
      <h2 className="mt-4 max-w-sm font-display text-3xl tracking-[-0.02em] sm:text-4xl">
        Write to us directly.
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
        Use this form for general questions, media enquiries, or anything that
        does not fit the volunteer, partnership or giving pages.
      </p>

      <form onSubmit={handleSubmit} className="mt-9 space-y-6">
        <FormNoScript />
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="field-label">
              Name <span className="text-saffron">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your full name"
              className="input-line"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="field-label">
              Email <span className="text-saffron">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="input-line"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="field-label">
            Subject <span className="text-saffron">*</span>
          </label>
          <select
            id="contact-subject"
            name="subject"
            required
            defaultValue=""
            className="input-line"
          >
            <option value="" disabled>
              Choose one
            </option>
            <option>General question</option>
            <option>Volunteering</option>
            <option>Partnership</option>
            <option>Donation</option>
            <option>Media enquiry</option>
            <option>Privacy or photo concern</option>
            <option>Something else</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="field-label">
            Message <span className="text-saffron">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            placeholder="Write your message here."
            className="input-line resize-none"
          />
        </div>

        <button type="submit" className="btn btn-solid w-full sm:w-auto">
          Open message
        </button>

        <p
          aria-live="polite"
          className={`text-xs leading-relaxed ${
            opened ? "text-saffron" : "text-ink-soft"
          }`}
        >
          {opened
            ? "Your email app should have opened with the message filled in. If it did not, write to us directly."
            : "This opens your email app. Nothing is stored on this website."}
        </p>

        <p className="border-t border-rule pt-4 text-xs text-ink-soft">
          Direct email:{" "}
          <a
            href={`mailto:${ORG_EMAIL}`}
            className="text-saffron underline decoration-saffron/35 underline-offset-4"
          >
            {ORG_EMAIL}
          </a>
        </p>
      </form>
    </div>
  );
}
