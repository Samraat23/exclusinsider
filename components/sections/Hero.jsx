"use client";

import { motion } from "framer-motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import RevealText from "@/components/motion/RevealText";
import FadeInUp from "@/components/motion/FadeInUp";
import homeData from "@/data/home.json";

export default function Hero() {
  const { hero } = homeData;

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-brass/10">
      <div className="vignette-spotlight" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,164,92,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201,164,92,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-32 text-center lg:px-10">
        <FadeInUp>
          <Badge>{hero.eyebrow}</Badge>
        </FadeInUp>

        <RevealText
          as="h1"
          text={hero.headline}
          className="mt-8 font-display text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.05] text-cream text-balance"
        />

        <FadeInUp delay={0.5}>
          <p className="mx-auto mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-cream-dim">
            {hero.subcopy}
          </p>
        </FadeInUp>

        <FadeInUp delay={0.65}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Button href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="ghost" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </FadeInUp>

        <FadeInUp delay={0.8}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {hero.credentials.map((c) => (
              <span key={c} className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-cream-dim">
                <span className="h-1 w-1 rounded-full bg-brass" />
                {c}
              </span>
            ))}
          </div>
        </FadeInUp>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-cream-dim"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-brass to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
