'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { CAPABILITIES } from '@/modules/services/data/capabilities';
import { SERVICES_COPY } from '@/data/i18n/services';
import { useI18n } from '@/shared/i18n';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import { ScrollSection } from '@/shared/ui';

function CapabilityList() {
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.65', 'end 0.65'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (prefersReducedMotion) {
      if (active !== -1) setActive(-1);
      return;
    }
    const index = Math.min(
      CAPABILITIES.length - 1,
      Math.max(0, Math.floor(progress * CAPABILITIES.length)),
    );
    if (index !== active) setActive(index);
  });

  return (
    <ol ref={listRef} className="border-t border-rule">
      {CAPABILITIES.map((cap, index) => {
        const isActive = index === active;
        return (
          <li key={cap.number}>
            <div
              className={`relative grid gap-3 border-b border-rule py-8 transition-colors duration-300 sm:gap-4 lg:grid-cols-12 lg:items-baseline lg:py-9 ${
                isActive ? 'bg-white/[0.02]' : 'hover:bg-white/[0.02]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-px transition-colors duration-300 ${
                  isActive ? 'bg-accent' : 'bg-transparent'
                }`}
              />
              <span
                className={`font-mono text-xs tabular-nums transition-colors duration-300 lg:col-span-1 ${
                  isActive ? 'text-accent' : 'text-ink-4'
                }`}
              >
                {cap.number}
              </span>
              <h3
                className={`text-2xl font-semibold tracking-tight transition-colors duration-300 sm:text-3xl lg:col-span-5 ${
                  isActive ? 'text-ink' : 'text-ink-2'
                }`}
              >
                {t(cap.title)}
              </h3>
              <p
                className={`max-w-2xl text-[15px] leading-relaxed transition-opacity duration-300 lg:col-span-6 ${
                  isActive ? 'text-ink-3 opacity-100' : 'text-ink-3 opacity-70'
                }`}
              >
                {t(cap.description)}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function ServicesSection() {
  const { t } = useI18n();

  return (
    <ScrollSection id="servicios" rhythm="default">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t(SERVICES_COPY.title)}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-3">
            {t(SERVICES_COPY.description)}
          </p>
          <Link
            href="/ai-integrations"
            className="mt-8 inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-rule-strong text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {t(SERVICES_COPY.aiLink)}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative lg:col-span-8">
          <CapabilityList />
        </div>
      </div>
    </ScrollSection>
  );
}
