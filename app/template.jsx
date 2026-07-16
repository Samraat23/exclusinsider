"use client";

import { motion } from "framer-motion";

/**
 * Runs on every route change (App Router re-mounts template.jsx per
 * navigation). A quiet fade + rise keeps transitions cinematic without
 * blocking perceived load time.
 */
export default function Template({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
