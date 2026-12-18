import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES } from '@/modules/services/data/capabilities';
import { ParallaxFrame } from '@/shared/motion';
import { ScrollSection } from '@/shared/ui';

export function ServicesSection() {
  return (
    <ScrollSection id="servicios">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Capacidades técnicas principales
          </h2>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-ink-3 lg:col-span-4 lg:justify-self-end">
          Un equipo senior por proyecto, sin capas intermedias entre la arquitectura y el
          código que corre en producción.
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
                {cap.title}
              </h3>
              <p className="max-w-2xl text-[15px] leading-relaxed text-ink-3 lg:col-span-6">
                {cap.description}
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
          Integraciones AI
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </ScrollSection>
  );
}
