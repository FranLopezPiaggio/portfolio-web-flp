'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

interface ScrollSectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

/**
 * Scroll-choreographed SPA section wrapper.
 * Moves incoming content smoothly into focus and softly shifts outgoing content
 * using GPU compositor-only properties (transform, opacity) while keeping
 * text always legible and immediately available in the DOM.
 */
export function ScrollSection({ id, children, className = '' }: ScrollSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Smooth entry glide -> crisp centered stage -> subtle exit drift
  const y = useTransform(scrollYProgress, [0, 0.16, 0.84, 1], [44, 0, 0, -36]);
  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.86, 1], [0.22, 1, 1, 0.35]);
  const scale = useTransform(scrollYProgress, [0, 0.16, 0.84, 1], [0.985, 1, 1, 0.988]);

  return (
    <section
      id={id}
      ref={containerRef}
      className={`relative scroll-mt-20 border-t border-white/[0.08] py-28 sm:py-36 lg:py-44 ${className}`}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y, opacity, scale }}
        className="mx-auto max-w-[1200px] px-6 lg:px-8 will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
