'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { DUR, EASE_OUT_EXPO } from '@/shared/motion/physics';

/** Transición de entrada al navegar entre rutas (template.tsx se remonta en cada navegación). */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DUR.base, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}
