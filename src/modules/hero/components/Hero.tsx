'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { HERO_METRICS } from '@/modules/hero/data/metrics';
import type { SectionId } from '@/shared/types/section';

interface HeroProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(heroScrollProgress, [0, 1], [0, -72]);
  const heroOpacity = useTransform(heroScrollProgress, [0, 0.78, 1], [1, 0.55, 0.15]);
  const heroScale = useTransform(heroScrollProgress, [0, 1], [1, 0.97]);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between pt-32 pb-20 sm:pt-40 sm:pb-24"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: heroY, opacity: heroOpacity, scale: heroScale }
        }
        className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-6 lg:px-8 will-change-transform"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm font-medium text-[#A1A1AA]"
          >
            Software a medida · Arquitectura escalable
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-[clamp(2.45rem,5.4vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-white"
          >
            Software diseñado para escalar sin fricción.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            Construimos plataformas web y sistemas cloud de misión crítica para empresas en
            crecimiento.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-7"
          >
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#060607] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E4E4E7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <span>Agendar reunión</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('proyectos')}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#D4D4D8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
            >
              <span>Ver proyectos</span>
              <ArrowDown className="h-4 w-4 text-[#8E8E98]" />
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-28 grid grid-cols-2 gap-y-8 border-t border-white/[0.08] pt-10 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-white/[0.08]"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="lg:px-8 lg:first:pl-0">
              <p className="font-mono text-2xl font-medium tracking-tight text-white tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-2 text-sm text-[#8E8E98]">{metric.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
