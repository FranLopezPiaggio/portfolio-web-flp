'use client';

import { useCallback } from 'react';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import type { SectionId } from '@/shared/types/section';

export function useSectionNavigation() {
  const prefersReducedMotion = useReducedMotion();

  return useCallback(
    (sectionId: SectionId) => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    },
    [prefersReducedMotion]
  );
}
