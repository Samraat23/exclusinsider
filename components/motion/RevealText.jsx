"use client";

import { motion } from "framer-motion";

const TAGS = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  p: "p",
  span: "span",
};

/**
 * The signature ExclusInsider headline treatment: a solid brass "redaction"
 * bar sits over the line, then slides fully clear on scroll-in — as if a
 * classified document is being declassified in front of you.
 */
export default function RevealText({
  text,
  as = "h2",
  className = "",
  barClassName = "bg-brass",
  delay = 0,
  duration = 0.75,
}) {
  const Tag = TAGS[as] || "h2";

  return (
    <Tag className={`relative inline-block overflow-hidden ${className}`}>
      <span aria-hidden>{text}</span>
      <motion.span
        aria-hidden
        className={`absolute inset-y-0 left-0 w-full ${barClassName}`}
        initial={{ x: "0%" }}
        whileInView={{ x: "101%" }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration, delay, ease: [0.65, 0, 0.35, 1] }}
      />
      <span className="sr-only">{text}</span>
    </Tag>
  );
}
