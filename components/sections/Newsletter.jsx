"use client";

import { useState } from "react";
import FadeInUp from "@/components/motion/FadeInUp";
import { IconArrowRight } from "@/components/ui/Icons";
import homeData from "@/data/home.json";

export default function Newsletter() {
  const { newsletter } = homeData;
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitted");
  };

  return (
    <section className="relative overflow-hidden border-b border-brass/10 py-24">
      <div className="vignette-spotlight opacity-70" />
      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
        <FadeInUp>
          <span className="eyebrow">{newsletter.eyebrow}</span>
        </FadeInUp>
        <FadeInUp delay={0.1}>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl leading-tight text-cream text-balance">
            {newsletter.heading}
          </h2>
        </FadeInUp>
        <FadeInUp delay={0.2}>
          <p className="mx-auto mt-4 max-w-xl text-cream-dim">{newsletter.body}</p>
        </FadeInUp>

        <FadeInUp delay={0.3}>
          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@company.com"
              className="focus-gold hairline-frame w-full rounded-sm bg-midnight-light/60 px-5 py-3.5 text-sm text-cream placeholder:text-cream-dim/60 outline-none"
            />
            <button
              type="submit"
              className="focus-gold inline-flex items-center justify-center gap-2 rounded-sm bg-brass px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-midnight transition-colors hover:bg-brass-light"
            >
              {newsletter.ctaLabel}
              <IconArrowRight className="h-4 w-4" />
            </button>
          </form>
          {status === "submitted" && (
            <p className="mt-4 text-sm text-brass">You&apos;re on the list. Watch your inbox.</p>
          )}
        </FadeInUp>
      </div>
    </section>
  );
}
