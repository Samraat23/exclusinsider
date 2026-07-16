"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import contactData from "@/data/contact.json";
import servicesData from "@/data/services.json";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const { formFields } = contactData;

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitted");
  };

  if (status === "submitted") {
    return (
      <div className="hairline-frame flex flex-col items-center gap-3 rounded-sm bg-midnight-light/50 p-12 text-center">
        <span className="eyebrow">Application Received</span>
        <h3 className="font-display text-2xl text-cream">Your File Is Under Review</h3>
        <p className="max-w-sm text-sm text-cream-dim">
          We read every submission personally. Expect a reply within three business days —
          accepted or not.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="hairline-frame flex flex-col gap-6 rounded-sm bg-midnight-light/50 p-8 sm:p-10">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field id="name" label={formFields.name} type="text" required />
        <Field id="email" label={formFields.email} type="email" required />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field id="company" label={formFields.company} type="text" required />
        <SelectField id="budget" label={formFields.budget} options={formFields.budgetOptions} />
      </div>
      <SelectField
        id="service"
        label={formFields.service}
        options={servicesData.map((s) => s.title)}
      />
      <div>
        <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.12em] text-cream-dim">
          {formFields.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="focus-gold w-full rounded-sm border border-brass/25 bg-midnight/50 px-4 py-3 text-sm text-cream outline-none placeholder:text-cream-dim/50"
          placeholder="Tell us where you're headed and what's in the way."
        />
      </div>
      <Button type="submit" className="w-full justify-center sm:w-auto">
        Submit Application
      </Button>
    </form>
  );
}

function Field({ id, label, type, required }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs uppercase tracking-[0.12em] text-cream-dim">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="focus-gold w-full rounded-sm border border-brass/25 bg-midnight/50 px-4 py-3 text-sm text-cream outline-none placeholder:text-cream-dim/50"
      />
    </div>
  );
}

function SelectField({ id, label, options }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs uppercase tracking-[0.12em] text-cream-dim">
        {label}
      </label>
      <select
        id={id}
        name={id}
        defaultValue=""
        required
        className="focus-gold w-full rounded-sm border border-brass/25 bg-midnight/50 px-4 py-3 text-sm text-cream outline-none"
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
