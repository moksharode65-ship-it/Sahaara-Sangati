"use client";

import { useState, type FormEvent } from "react";

import { FormNoScript } from "@/components/forms/form-noscript";
import { fieldValue, openEmail, ORG_EMAIL } from "@/lib/forms";

const QUICK_AMOUNTS = ["500", "1000", "2500", "5000"];

export function DonationForm() {
  const [amount, setAmount] = useState("");
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    openEmail("Donation enquiry — Sahaara Sangati", [
      ["Name", fieldValue(data, "name")],
      ["Email", fieldValue(data, "email")],
      ["Phone", fieldValue(data, "phone")],
      ["Intention", fieldValue(data, "intent")],
      ["Amount (INR)", fieldValue(data, "amount")],
      ["Message", fieldValue(data, "message")],
    ]);

    setOpened(true);
  }

  return (
    <div className="border border-rule border-l-4 border-l-saffron bg-paper-deep p-6 sm:p-8">
      <p className="eyebrow text-saffron">Giving enquiry</p>
      <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] sm:text-4xl">
        Request transfer details.
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        We will reply with the trust&rsquo;s verified bank details and the
        information needed for your 80G receipt.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <FormNoScript />
        <fieldset>
          <legend className="field-label">
            A gift of <span className="text-saffron">*</span>
          </legend>
          <div className="relative">
            <label htmlFor="donation-amount" className="sr-only">
              Amount in rupees
            </label>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-display text-xl text-ink-soft"
            >
              ₹
            </span>
            <input
              id="donation-amount"
              name="amount"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="Enter an amount"
              className="input-box pl-8 font-display text-lg"
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {QUICK_AMOUNTS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setAmount(value)}
                aria-pressed={amount === value}
                className={`border px-3 py-1.5 text-[11px] font-semibold tabular-nums transition-colors ${
                  amount === value
                    ? "border-saffron bg-saffron text-cream"
                    : "border-rule bg-cream text-ink-soft hover:border-saffron hover:text-saffron"
                }`}
              >
                ₹{Number(value).toLocaleString("en-IN")}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="donation-intent" className="field-label">
            This gift is for <span className="text-saffron">*</span>
          </label>
          <select
            id="donation-intent"
            name="intent"
            required
            defaultValue=""
            className="input-box"
          >
            <option value="" disabled>
              Choose one
            </option>
            <option>One-time giving</option>
            <option>Monthly giving</option>
            <option>Sponsor monthly ration</option>
            <option>Sponsor education</option>
            <option>Where it is needed most</option>
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="donation-name" className="field-label">
              Name <span className="text-saffron">*</span>
            </label>
            <input
              id="donation-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your full name"
              className="input-box"
            />
          </div>
          <div>
            <label htmlFor="donation-email" className="field-label">
              Email <span className="text-saffron">*</span>
            </label>
            <input
              id="donation-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="input-box"
            />
          </div>
        </div>

        <div>
          <label htmlFor="donation-phone" className="field-label">
            Phone
          </label>
          <input
            id="donation-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            className="input-box"
          />
        </div>

        <div>
          <label htmlFor="donation-message" className="field-label">
            Anything we should know?
          </label>
          <textarea
            id="donation-message"
            name="message"
            rows={3}
            placeholder="A dedication, a question about 80G, or how you would like the gift to be used."
            className="input-box resize-none"
          />
        </div>

        <button type="submit" className="btn btn-solid w-full">
          Request giving details
        </button>

        <p
          aria-live="polite"
          className={`text-xs leading-relaxed ${
            opened ? "text-saffron" : "text-ink-soft"
          }`}
        >
          {opened
            ? "Your email app should have opened with the enquiry filled in. If it did not, write to us directly."
            : "This opens your email app. We do not collect payment details on this website."}
        </p>

        <p className="border-t border-rule pt-4 text-xs text-ink-soft">
          Prefer email?{" "}
          <a
            href={`mailto:${ORG_EMAIL}?subject=Donation%20enquiry%20%E2%80%94%20Sahaara%20Sangati`}
            className="text-saffron underline decoration-saffron/35 underline-offset-4"
          >
            {ORG_EMAIL}
          </a>
        </p>
      </form>
    </div>
  );
}
