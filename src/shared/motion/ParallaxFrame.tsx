'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  distance?: number;
}

export function ParallaxFrame({ children, className = '', distance = 12 }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={`overflow-clip ${className}`}>
      <motion.div style={prefersReducedMotion === false ? { y } : undefined}>
        {children}
      </motion.div>
    </div>
  );
}
