'use client';

import { motion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import { NAV_ITEMS } from '@/modules/navigation/data/navItems';
import type { SectionId } from '@/shared/types/section';

interface HeroProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const reveal = prefersReducedMotion
    ? {}
    : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } };

  return (
    <section
      id="inicio"
      className="relative flex min-h-[88svh] items-end pt-32 pb-14 sm:pt-40 sm:pb-16"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
        <motion.div
          data-hero-reveal="true"
          {...reveal}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <p className="font-mono text-[11px] tracking-[0.18em] text-ink-4 uppercase">
            Software a medida · Buenos Aires / Madrid
          </p>

          <h1 className="mt-7 text-[clamp(2.6rem,6vw,5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-ink">
            Sistemas que escalan sin fricción.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-3 sm:text-lg">
            Construimos plataformas web y sistemas cloud de misión crítica para empresas en
            crecimiento.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-cta px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
            >
              <span>Agendar reunión</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('proyectos')}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink-2 transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent cursor-pointer"
            >
              <span>Ver trabajo</span>
              <ArrowDown className="h-4 w-4 text-ink-4" />
            </button>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-col gap-3 border-t border-rule pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-[0.12em] text-ink-4">
            TypeScript · Go · PostgreSQL · AWS / GCP · Remoto
          </p>
          <p className="font-mono text-[11px] text-ink-4">
            Casos reales · E-commerce, producto y presencia digital
          </p>
        </div>

        <nav
          aria-label="Índice de secciones"
          className="mt-12 grid grid-cols-2 gap-x-8 border-t border-rule sm:grid-cols-3 lg:grid-cols-5"
        >
          {NAV_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="group flex items-baseline justify-between gap-3 border-b border-rule py-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:border-b-0 sm:py-5"
            >
              <span className="font-mono text-[11px] tabular-nums text-ink-4 transition-colors group-hover:text-accent">
                0{index + 1}
              </span>
              <span className="text-sm font-medium text-ink-3 transition-colors group-hover:text-ink">
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
