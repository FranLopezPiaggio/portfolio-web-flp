'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';

export function MotionProvider({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const reducedMotion = shouldReduceMotion === false ? 'never' : 'always';

  return <MotionConfig reducedMotion={reducedMotion}>{children}</MotionConfig>;
}
