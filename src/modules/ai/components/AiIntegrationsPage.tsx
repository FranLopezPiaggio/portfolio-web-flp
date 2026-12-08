import { ArrowUpRight } from 'lucide-react';
import { MAILTO_HREF } from '@/modules/contact/data/channels';
import { AI_USE_CASES } from '@/modules/ai/data/useCases';

export function AiIntegrationsPage() {
  return (
    <section className="pb-28 sm:pb-36">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <header className="grid gap-10 border-b border-rule pb-14 pt-16 sm:pt-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.14em] text-ink-4">
              Capacidades · Integraciones AI
            </p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-ink">
              AI integrada en flujos de trabajo
            </h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink-3 lg:col-span-4 lg:justify-self-end">
            Integramos AI en flujos existentes para reducir tareas repetitivas, ordenar información
            y asistir decisiones, con permisos, trazabilidad y revisión humana donde el riesgo lo
            exige.
          </p>
        </header>

        <section aria-label="Casos de uso" className="mt-16">
          <ol className="border-t border-rule">
            {AI_USE_CASES.map((useCase) => (
              <li key={useCase.number}>
                <div className="grid gap-3 border-b border-rule py-10 sm:gap-4 lg:grid-cols-12 lg:items-start lg:py-12">
                  <span className="font-mono text-xs text-ink-4 tabular-nums lg:col-span-1">
                    {useCase.number}
                  </span>
                  <div className="lg:col-span-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                      {useCase.title}
                    </h2>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-2">
                      {useCase.description}
                    </p>
                  </div>
                  <ul className="space-y-3 border-t border-rule pt-5 text-sm leading-relaxed text-ink-3 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                    {useCase.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid gap-8 border-t border-rule pt-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Un piloto comienza con un flujo acotado
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-3">
              Una línea de base medible, criterios de calidad definidos y validación humana antes
              de ampliar la automatización. Sin demo interactiva ni cifras proyectadas.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <a
              href={MAILTO_HREF}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Conversemos sobre su flujo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
