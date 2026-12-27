'use client';

import { motion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { HERO_COPY } from '@/data/i18n/hero';
import { useI18n } from '@/shared/i18n';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import { DUR, EASE_OUT_EXPO } from '@/shared/motion/physics';
import type { SectionId } from '@/shared/types/section';

interface HeroProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { y: 10 },
          animate: { y: 0 },
          transition: { duration: DUR.slow, ease: EASE_OUT_EXPO, delay },
        };

  return (
    <section
      id="inicio"
      className="relative flex min-h-[88svh] items-end pt-24 pb-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-[1200px]" data-hero-reveal="true">
          <motion.p
            data-hero-reveal="true"
            {...reveal(0.04)}
            className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase"
          >
            {t(HERO_COPY.eyebrow)}
          </motion.p>

          <motion.h1
            data-hero-reveal="true"
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { y: 10 },
                  animate: { y: 0 },
                  transition: { duration: DUR.slow, ease: EASE_OUT_EXPO, delay: 0.06 },
                })}
            className="mt-7 text-[clamp(2.1rem,3.4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink"
          >
            <span className="block">{t(HERO_COPY.h1Line1)}</span>
            <span className="block">{t(HERO_COPY.h1Line2)}</span>
          </motion.h1>

          <motion.p
            data-hero-reveal="true"
            {...reveal(0.12)}
            className="mt-7 max-w-2xl text-base leading-relaxed text-ink-3 sm:text-lg"
          >
            {t(HERO_COPY.subtitle)}
          </motion.p>

          <motion.div
            data-hero-reveal="true"
            {...reveal(0.18)}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('diagnostico')}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-cta px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-cta-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
            >
              <span>{t(HERO_COPY.primaryCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('muestra-ig')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-rule-strong px-5 py-3 text-sm font-medium text-ink-2 transition-colors duration-150 hover:border-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
            >
              <span>{t(HERO_COPY.secondaryCta)}</span>
              <ArrowDown className="h-4 w-4 text-ink-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
