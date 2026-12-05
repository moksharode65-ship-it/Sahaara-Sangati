"use client";

import { useState, type FormEvent } from "react";

import { FormNoScript } from "@/components/forms/form-noscript";
import { fieldValue, openEmail, ORG_EMAIL } from "@/lib/forms";

export function PartnerForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    openEmail("Partnership enquiry — Sahaara Sangati", [
      ["Organisation", fieldValue(data, "organisation")],
      ["Contact name", fieldValue(data, "name")],
      ["Role", fieldValue(data, "role")],
      ["Email", fieldValue(data, "email")],
      ["Phone", fieldValue(data, "phone")],
      ["Partnership interest", fieldValue(data, "interest")],
      ["About the enquiry", fieldValue(data, "message")],
    ]);

    setOpened(true);
  }

  return (
    <div className="border border-rule border-t-4 border-t-saffron bg-cream p-6 sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <p className="eyebrow text-saffron">Partnership enquiry</p>
        <span className="text-[10px] uppercase tracking-[0.16em] text-ink-soft">
          Form 02
        </span>
      </div>
      <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] sm:text-4xl">
        Start a conversation.
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        Tell us a little about your organisation and what you have in mind. We
        will reply by email.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <FormNoScript />
        <div>
          <label htmlFor="partner-organisation" className="field-label">
            Organisation <span className="text-saffron">*</span>
          </label>
          <input
            id="partner-organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            required
            placeholder="Company, foundation or institution"
            className="input-box"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="partner-name" className="field-label">
              Contact name <span className="text-saffron">*</span>
            </label>
            <input
              id="partner-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your name"
              className="input-box"
            />
          </div>
          <div>
            <label htmlFor="partner-role" className="field-label">
              Role
            </label>
            <input
              id="partner-role"
              name="role"
              type="text"
              autoComplete="organization-title"
              placeholder="CSR lead, director…"
              className="input-box"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="partner-email" className="field-label">
              Email <span className="text-saffron">*</span>
            </label>
            <input
              id="partner-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@organisation.com"
              className="input-box"
            />
          </div>
          <div>
            <label htmlFor="partner-phone" className="field-label">
              Phone
            </label>
            <input
              id="partner-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91"
              className="input-box"
            />
          </div>
        </div>

        <div>
          <label htmlFor="partner-interest" className="field-label">
            Partnership interest <span className="text-saffron">*</span>
          </label>
          <select
            id="partner-interest"
            name="interest"
            required
            defaultValue=""
            className="input-box"
          >
            <option value="" disabled>
              Choose one
            </option>
            <option>CSR programme support</option>
            <option>Sponsor a balwadi</option>
            <option>Monthly ration for families</option>
            <option>Employee volunteering</option>
            <option>In-kind support</option>
            <option>Institutional collaboration</option>
            <option>Not sure yet</option>
          </select>
        </div>

        <div>
          <label htmlFor="partner-message" className="field-label">
            What do you have in mind? <span className="text-saffron">*</span>
          </label>
          <textarea
            id="partner-message"
            name="message"
            rows={4}
            required
            placeholder="A short outline of the partnership, timeline or support you are considering."
            className="input-box resize-none"
          />
        </div>

        <button type="submit" className="btn btn-solid w-full">
          Send partnership enquiry
        </button>

        <p
          aria-live="polite"
          className={`text-xs leading-relaxed ${
            opened ? "text-saffron" : "text-ink-soft"
          }`}
        >
          {opened
            ? "Your email app should have opened with the enquiry filled in. If it did not, write to us directly."
            : "This opens your email app. Nothing is stored on this website."}
        </p>

        <p className="border-t border-rule pt-4 text-xs text-ink-soft">
          Prefer email?{" "}
          <a
            href={`mailto:${ORG_EMAIL}?subject=Partnership%20enquiry%20%E2%80%94%20Sahaara%20Sangati`}
            className="text-saffron underline decoration-saffron/35 underline-offset-4"
          >
            {ORG_EMAIL}
          </a>
        </p>
      </form>
    </div>
  );
}
