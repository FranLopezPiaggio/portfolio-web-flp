import { ArrowUpRight } from 'lucide-react';
import { MAILTO_HREF } from '@/modules/contact/data/channels';
import { ProjectBrowser } from '@/modules/projects';

export function PortfolioPage() {
  return (
    <section className="pb-28 sm:pb-36">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <header className="grid gap-10 border-b border-rule pb-14 pt-16 sm:pt-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.14em] text-ink-4">
              Portfolio · Casos demostrativos
            </p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-ink">
              Sistemas construidos para operar y escalar
            </h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink-3 lg:col-span-4 lg:justify-self-end">
            Cuatro casos representativos de plataformas, integraciones y productos diseñados para
            resolver restricciones reales de operación.
          </p>
        </header>

        <div className="mt-12">
          <ProjectBrowser id="proyectos" />
        </div>

        <div className="mt-24 grid gap-8 border-t border-rule pt-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              ¿Su operación necesita un sistema con este nivel de exigencia?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-3">
              Conversemos sobre el problema, las restricciones y el próximo paso técnico.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <a
              href={MAILTO_HREF}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Conversemos
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
