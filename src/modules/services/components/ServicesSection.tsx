'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES } from '@/modules/services/data/capabilities';
import { SERVICES_COPY } from '@/data/i18n/services';
import { useI18n } from '@/shared/i18n';
import { ParallaxFrame } from '@/shared/motion';
import { ScrollSection } from '@/shared/ui';

export function ServicesSection() {
  const { t } = useI18n();

  return (
    <ScrollSection id="servicios" rhythm="airy">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {t(SERVICES_COPY.title)}
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-3">
          {t(SERVICES_COPY.description)}
        </p>
      </div>

      <ParallaxFrame distance={10}>
        <ol className="mt-16 border-t border-rule">
        {CAPABILITIES.map((cap) => (
          <li key={cap.number}>
            <div className="group grid gap-3 border-b border-rule py-8 transition-colors hover:bg-white/[0.02] sm:gap-4 lg:grid-cols-12 lg:items-baseline lg:py-9">
              <span className="font-mono text-xs text-ink-4 tabular-nums lg:col-span-1">
                {cap.number}
              </span>
              <h3 className="text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-white sm:text-3xl lg:col-span-5">
                {t(cap.title)}
              </h3>
              <p className="max-w-2xl text-[15px] leading-relaxed text-ink-3 lg:col-span-6">
                {t(cap.description)}
              </p>
            </div>
          </li>
        ))}
        </ol>
      </ParallaxFrame>

      <div className="mt-10 flex justify-end">
        <Link
          href="/ai-integrations"
          className="inline-flex min-h-[44px] items-center gap-2 border-b border-rule-strong text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {t(SERVICES_COPY.aiLink)}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </ScrollSection>
  );
}
