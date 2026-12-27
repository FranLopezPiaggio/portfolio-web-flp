'use client';

import { motion } from 'motion/react';
import { DUR, EASE_OUT_EXPO } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';

interface MaskedTextProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'p';
  className?: string;
  delay?: number;
  stagger?: number;
}

export function MaskedText({
  lines,
  as: Tag = 'p',
  className,
  delay = 0,
  stagger = 0.045,
}: MaskedTextProps) {
  const prefersReducedMotion = useReducedMotion();
  let wordIndex = 0;

  return (
    <Tag className={className}>
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          {line.split(' ').map((word) => {
            const index = wordIndex++;
            return (
              <motion.span
                key={`${word}-${index}`}
                initial={prefersReducedMotion ? false : { y: '110%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : DUR.slow,
                  ease: EASE_OUT_EXPO,
                  delay: prefersReducedMotion ? 0 : delay + index * stagger,
                }}
                className="inline-block will-change-transform"
              >
                {word}
                {'\u00A0'}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
