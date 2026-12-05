"use client";

import { useState, type FormEvent } from "react";

import { FormNoScript } from "@/components/forms/form-noscript";
import { fieldValue, openEmail, ORG_EMAIL } from "@/lib/forms";

export function VolunteerForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    openEmail("Volunteer application — Sahaara Sangati", [
      ["Name", fieldValue(data, "name")],
      ["Email", fieldValue(data, "email")],
      ["Phone", fieldValue(data, "phone")],
      ["Area", fieldValue(data, "city")],
      ["Can help with", fieldValue(data, "interest")],
      ["Availability", fieldValue(data, "availability")],
      ["About them", fieldValue(data, "message")],
    ]);

    setOpened(true);
  }

  return (
    <div className="bg-forest p-6 text-paper sm:p-8 lg:p-10">
      <p className="eyebrow text-saffron-light">Volunteer application</p>
      <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] sm:text-4xl">
        Tell us what you can offer.
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/70">
        A few details help us find the right place for you. Fields marked with
        an asterisk are required.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <FormNoScript tone="dark" />
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="volunteer-name" className="field-label text-paper/75">
              Name <span className="text-saffron-light">*</span>
            </label>
            <input
              id="volunteer-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your full name"
              className="input-dark"
            />
          </div>
          <div>
            <label
              htmlFor="volunteer-email"
              className="field-label text-paper/75"
            >
              Email <span className="text-saffron-light">*</span>
            </label>
            <input
              id="volunteer-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="input-dark"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="volunteer-phone"
              className="field-label text-paper/75"
            >
              Phone
            </label>
            <input
              id="volunteer-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91"
              className="input-dark"
            />
          </div>
          <div>
            <label
              htmlFor="volunteer-city"
              className="field-label text-paper/75"
            >
              Where you are based
            </label>
            <input
              id="volunteer-city"
              name="city"
              type="text"
              autoComplete="address-level2"
              placeholder="Vasai, Nallasopara…"
              className="input-dark"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="volunteer-interest"
              className="field-label text-paper/75"
            >
              I can help with <span className="text-saffron-light">*</span>
            </label>
            <select
              id="volunteer-interest"
              name="interest"
              required
              defaultValue=""
              className="input-dark"
            >
              <option value="" disabled>
                Choose one
              </option>
              <option>Teaching and tuition</option>
              <option>Balwadi support</option>
              <option>Event days</option>
              <option>Administration</option>
              <option>Communications and design</option>
              <option>Health and medical support</option>
              <option>Something else</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="volunteer-availability"
              className="field-label text-paper/75"
            >
              Availability
            </label>
            <select
              id="volunteer-availability"
              name="availability"
              defaultValue=""
              className="input-dark"
            >
              <option value="" disabled>
                Choose one
              </option>
              <option>Weekday mornings</option>
              <option>Weekday afternoons</option>
              <option>Weekends</option>
              <option>Flexible</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="volunteer-message"
            className="field-label text-paper/75"
          >
            Anything we should know?
          </label>
          <textarea
            id="volunteer-message"
            name="message"
            rows={4}
            placeholder="Your skills, experience, or the kind of work you would like to do."
            className="input-dark resize-none"
          />
        </div>

        <button type="submit" className="btn btn-paper w-full">
          Open volunteer application
        </button>

        <p
          aria-live="polite"
          className={`text-xs leading-relaxed ${
            opened ? "text-saffron-light" : "text-paper/65"
          }`}
        >
          {opened
            ? "Your email app should have opened with the application filled in. If it did not, write to us directly."
            : "This opens your email app with the details filled in. Nothing is stored on this website."}
        </p>

        <p className="border-t border-paper/15 pt-4 text-xs text-paper/65">
          Prefer email?{" "}
          <a
            href={`mailto:${ORG_EMAIL}?subject=Volunteer%20application%20%E2%80%94%20Sahaara%20Sangati`}
            className="text-paper/75 underline decoration-paper/30 underline-offset-4 hover:text-saffron-light"
          >
            {ORG_EMAIL}
          </a>
        </p>
      </form>
    </div>
  );
}
