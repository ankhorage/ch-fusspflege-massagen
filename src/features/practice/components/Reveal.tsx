'use client';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
/*** Animate page entry while honoring reduced motion. */
export default function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0.85, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
