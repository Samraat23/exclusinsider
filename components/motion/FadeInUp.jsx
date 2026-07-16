"use client";

import { motion } from "framer-motion";

/**
 * Viewport-triggered fade + rise, the base reveal used across every section.
 * `once` is always true — we don't want content re-animating on scroll-back,
 * it reads as jittery rather than cinematic.
 */
export default function FadeInUp({
  children,
  delay = 0,
  duration = 0.7,
  y = 28,
  className = "",
  as: Component = motion.div,
  viewportAmount = 0.2,
}) {
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: viewportAmount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
}
