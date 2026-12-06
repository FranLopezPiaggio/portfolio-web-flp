import { AGENCY_PRINCIPLES } from '@/modules/about/data/principles';
import { ScrollSection } from '@/shared/ui';

export function AboutSection() {
  return (
    <ScrollSection id="nosotros">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Células compactas de ingenieros y diseñadores senior
          </h2>
        </div>
        <p className="max-w-lg text-base leading-relaxed text-ink-3 lg:col-span-5 lg:justify-self-end">
          Acompañamos a compañías que superaron las herramientas genéricas. Diseñamos software a
          medida con arquitectura limpia y código preparado para evolucionar con autonomía.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 border-t border-rule sm:grid-cols-3">
        {AGENCY_PRINCIPLES.map((principle, idx) => (
          <article
            key={principle.title}
            className="border-b border-rule py-8 sm:border-r sm:border-b-0 sm:px-7 sm:last:border-r-0 sm:first:pl-0"
          >
            <span className="font-mono text-xs text-ink-4 tabular-nums">0{idx + 1}</span>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
              {principle.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-3">{principle.detail}</p>
          </article>
        ))}
      </div>
    </ScrollSection>
  );
}
